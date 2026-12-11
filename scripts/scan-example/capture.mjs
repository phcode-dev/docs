import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {pathToFileURL} from 'node:url';

const out = path.resolve(process.env.RUNNER_TEMP, 'crop-example');
const work = path.join(out, 'work');
const ready = path.join(out, 'publish');
fs.mkdirSync(work, {recursive:true});
fs.mkdirSync(ready, {recursive:true});
const run = (exe, args) => execFileSync(exe, args, {cwd:work, encoding:'utf8', stdio:['ignore','pipe','pipe'], maxBuffer:8000000}).trim();
const source = path.resolve('scripts/scan-capture/workshop-scan-practice.pdf');
// The full workflow supplies fresh native screen grabs. The quick edit job
// uses the reviewed originals from docs Actions run 48862980680.
const inputs = path.resolve(process.env.SCAN_SOURCE_DIR || 'scripts/scan-example');
fs.copyFileSync(path.join(inputs,'android-practice-page.png'), path.join(work, 'phone.png'));
const iphone = path.join(inputs,'iphone-files-folder.png');
assert.equal(run('identify',['-format','%wx%h',iphone]),'1206x2622');
const locationFile=path.join(inputs,'iphone-more.json');
const button=fs.existsSync(locationFile) ? JSON.parse(fs.readFileSync(locationFile,'utf8')) : {x:1091/3,y:252/3,width:402};
const unit=1206/button.width;
const bx=Math.round(button.x*unit), top=Math.round(button.y*unit)-92;
assert(top>=135 && top<230 && bx>960 && bx+81<1206,'The iPhone More button must be in the folder header');
run('convert',[iphone,'-crop','1206x354+0+'+top,'+repage','-fill','none','-stroke','#965518','-strokewidth','6',
  '-draw','circle '+bx+',92 '+(bx+81)+',92','-resize','804x236','-strip',path.join(ready,'iphone-files-more.png')]);
// Preserve the genuine PDF text and alter only the crop box of the second file.
run('/usr/bin/python3', ['-c', [
  'from pypdf import PdfReader, PdfWriter',
  'import sys',
  'page=PdfReader(sys.argv[1]).pages[0]',
  'page.cropbox.right=526',
  'out=PdfWriter()',
  'out.add_page(page)',
  'out.write("tight.pdf")'
].join('\n'), source]);
const stem='check-document-scan-crop';
const recordedAt=new Date().toISOString();
const series=[
  {name:'tight', pdf:'tight.pdf', title:'The year is cut off', caption:'Move the right crop edge past the date before saving.'},
  {name:'whole', pdf:source, title:'The whole date is visible', caption:'Open the saved PDF and check that every digit is there.'}
];
for (const item of series) {
  run('pdftoppm',['-cropbox','-r','288','-png','-singlefile',item.pdf,item.name+'-page']);
  // Both close-ups start at the same printed position and use the same scale.
  // The extra width in the second image comes from the real PDF page.
  run('convert',[item.name+'-page.png','-crop','700x432+1712+32','+repage',item.name+'-detail.png']);
  const pixels=Number(run('identify',['-format','%w',item.name+'-detail.png']));
  const html=`<!doctype html><html lang="en"><meta charset="utf-8"><title>${item.title}</title><style>
  *{box-sizing:border-box}body{margin:0;width:960px;height:600px;padding:34px 38px;background:#f3f2ec;color:#162f2b;font-family:"DejaVu Sans",sans-serif}
  h1{font-size:43px;line-height:1.12;letter-spacing:-1.4px;margin:0 0 26px}
  main{display:grid;grid-template-columns:209px 1fr;gap:32px;align-items:start}
  figure{margin:0}figcaption{font-size:20px;font-weight:600;margin:0 0 11px}
  .phone{display:block;height:358px;width:auto;border:1px solid #bac6bf;border-radius:8px}
  .desk{height:258px;background:#d9e1da;border:1px solid #b9c7bd;padding-top:32px;overflow:hidden}
  .detail{display:block;max-width:none;height:auto;border-right:3px solid #604a24;box-shadow:2px 3px 5px #35463838}
  .caption{margin:22px 0 0;max-width:610px;font-size:27px;line-height:1.3}
  </style><h1>${item.title}</h1><main><figure><figcaption>Original on Android</figcaption><img class="phone" src="phone.png" alt=""></figure>
  <div><figure><figcaption>Top-right corner of the PDF</figcaption><div class="desk"><img class="detail" src="${item.name}-detail.png" style="width:${pixels*0.87+3}px" alt=""></div></figure>
  <p class="caption">${item.caption}</p></div></main></html>`;
  const htmlfile=path.join(work,item.name+'.html');
  fs.writeFileSync(htmlfile,html);
  run('google-chrome',['--headless','--no-sandbox','--disable-gpu','--hide-scrollbars','--force-device-scale-factor=1','--window-size=960,600','--user-data-dir='+path.join(work,'chrome-'+item.name),'--screenshot='+path.join(work,item.name+'.png'),pathToFileURL(htmlfile).href]);
}
function dateIn(file) {
  run('convert',[file,'-crop','600x190+285+210','+repage','-resize','150%','read-date.png']);
  return run('tesseract',['read-date.png','stdout','--psm','11']).replace(/\s+/g,' ');
}
assert.match(dateIn('tight.png'),/12\s*March/i);
assert.doesNotMatch(dateIn('tight.png'),/2027/);
assert.match(dateIn('whole.png'),/12\s*March\s*2027/i);
const movie=path.join(ready,stem+'.mp4');
const ff=(...args)=>run('ffmpeg',['-hide_banner','-loglevel','error','-threads','2','-filter_complex_threads','1','-y',...args]);
ff('-loop','1','-framerate','25','-t','5.4','-i','tight.png','-loop','1','-framerate','25','-t','5.8','-i','whole.png',
  '-filter_complex','[0:v][1:v]xfade=transition=fade:duration=0.4:offset=5.0,format=yuv420p[v]',
  '-map','[v]','-an','-frames:v','270','-c:v','libx264','-preset','fast','-crf','17','-threads','2','-movflags','+faststart',movie);
ff('-i','whole.png','-frames:v','1','-q:v','2',path.join(ready,stem+'.jpg'));
ff('-ss','1.2','-i',movie,'-frames:v','1','encoded-first.png');
ff('-ss','9','-i',movie,'-frames:v','1','encoded-last.png');
assert.match(dateIn('encoded-first.png'),/12\s*March/i);
assert.doesNotMatch(dateIn('encoded-first.png'),/2027/);
assert.match(dateIn('encoded-last.png'),/12\s*March\s*2027/i);
const media=JSON.parse(run('ffprobe',['-v','error','-show_entries','stream=codec_name,width,height,pix_fmt:format=duration','-of','json',movie]));
assert.equal(media.streams.length,1);
assert.deepEqual(media.streams[0],{codec_name:'h264',width:960,height:600,pix_fmt:'yuv420p'});
assert.equal(Number(media.format.duration),10.8);
fs.writeFileSync(path.join(ready,stem+'.vtt'),'WEBVTT\n\n00:00:00.000 --> 00:00:05.200\nThe scan stops after “12 March”. Move the right crop edge past the date before saving.\n\n00:00:05.200 --> 00:00:10.800\nThe full date reads 12 March 2027. Open the saved PDF and check every digit.\n');
fs.writeFileSync(path.join(ready,stem+'.json'),JSON.stringify({recordedAt,width:960,height:600,duration:10.8,first:dateIn('encoded-first.png'),last:dateIn('encoded-last.png')},null,2));
for(const item of series) fs.copyFileSync(path.join(work,item.name+'.png'),path.join(out,item.name+'.png'));
console.log('Verified the clipped date and the full date in the encoded video.');
