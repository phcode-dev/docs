import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const out=path.resolve(process.argv[2]), photos=path.join(path.dirname(fileURLToPath(import.meta.url)),'photos');
const take=JSON.parse(fs.readFileSync(path.join(out,'take.json')));
const run=(bin,args,options={})=>execFileSync(bin,args,{cwd:out,maxBuffer:6e6,...options});
const read=(bin,args)=>run(bin,args,{encoding:'utf8'}).trim();
const ff=args=>run('ffmpeg',['-hide_banner','-v','error','-y','-threads','2','-filter_threads','2','-filter_complex_threads','1',...args],{stdio:['ignore','ignore','inherit']});
const fps=25,fadeFrames=4,fade=fadeFrames/fps;
const name='jpg-to-pdf-android';

// Compare the actual downloaded pages with the two selected originals, including order.
assert.equal(Number(/^Pages:\s+(\d+)$/m.exec(read('pdfinfo',['saved.pdf']))?.[1]),2);
function pixels(filename){return run('convert',[filename,'-resize','180x180!','-colorspace','sRGB','-depth','8','RGB:-']);}
const originals=['registration.jpg','materials.jpg'].map(s=>pixels(path.join(photos,s)));
for(const [i,original] of originals.entries()){
  const n=String(i+1),file='checked-page-'+n;
  run('pdftoppm',['-f',n,'-l',n,'-scale-to','1000','-singlefile','-png','saved.pdf',file]);
  const a=pixels(file+'.png');
  function error(b){assert.equal(a.length,b.length);let sum=0;for(let j=0;j<a.length;j++)sum+=(a[j]-b[j])**2;return Math.sqrt(sum/a.length);}
  assert(error(original)<5 && error(original)*2<error(originals[1-i]),'Unexpected image on PDF page '+n);
}
const stamp=(s,decimals)=>'0'+(decimals===3?'0':'')+':00:'+s.toFixed(decimals).padStart(3+decimals,'0');
const style='[Script Info]\nScriptType: v4.00+\nPlayResX: 720\nPlayResY: 1440\nScaledBorderAndShadow: yes\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\nStyle: Touch,DejaVu Sans,30,&HC3B9DAFF,&H00FFFFFF,&H002E9AFF,&H70000000,0,0,0,0,100,100,0,0,1,4,1,7,0,0,0,1\n[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n';
const circle='m 26 0 b 40 0 52 12 52 26 b 52 40 40 52 26 52 b 12 52 0 40 0 26 b 0 12 12 0 26 0';
function ring(from,to,start,end,pulse){
  const xy=p=>Math.round(p.x-26)+','+Math.round(p.y-26);
  if(end-start<.012)return '';
  const motion=xy(from)===xy(to)?'\\pos('+xy(from)+')':'\\move('+xy(from)+','+xy(to)+')';
  return 'Dialogue: 0,'+stamp(Math.max(0,start),2)+','+stamp(end,2)+',Touch,,0,0,0,,{'+motion+'\\an7\\p1'+(pulse?'\\fad(20,100)':'')+'}'+circle+'\n';
}
// Android encodes only changed screen frames. Make static intervals explicit
// before seeking, so each shot begins on the screen the reader actually saw.
ff(['-i','raw.mp4','-map','0:v:0','-an','-vf','fps=25:start_time=0,setsar=1,tpad=stop_mode=clone:stop=-1',
  '-frames:v',String(Math.ceil((take.clip.at(-1).end+1)*fps)),'-c:v','libx264','-preset','veryfast','-crf','15','-threads','2','timeline.mp4']);
// Some Android activities briefly show a black surface as the PDF viewer opens.
// End the shot on its last useful frame if the blank screen follows the tap.
ff(['-i','timeline.mp4','-an','-vf','scale=90:180,blackdetect=d=0.12:pix_th=0.05:pic_th=0.93,metadata=print:file=blanks.txt','-f','null','-']);
const blackTimes=Array.from(fs.readFileSync(path.join(out,'blanks.txt'),'utf8').matchAll(/lavfi\.black_(start|end)=([\d.]+)/g));
const blacks=[];
for(const [,kind,value] of blackTimes){
  if(kind==='start') blacks.push({start:+value,end:Infinity});
  else if(blacks.length) blacks.at(-1).end=+value;
}
for(const s of take.clip){
  const tap=s.touches.at(-1);
  const blank=tap && blacks.find(b=>b.start>tap.start+.12 && b.start<s.end && b.end>=s.end);
  if(blank) s.end=blank.start-1/fps;
}
const frames=take.clip.map(s=>Math.round((s.end-s.start)*fps));
const originalLength=frames.reduce((a,b)=>a+b,0)-fadeFrames*(frames.length-1);
const extra=Math.max(0,Math.ceil(21*fps)-originalLength);
const holds=take.clip.map((s,i)=>['select','drag','create','pages'].includes(s.label)?i:-1).filter(i=>i>=0);
for(let i=0;i<extra;i++) frames[holds[i%holds.length]]++;
const inputs=[],filters=[],cues=[];
let cursor=0;
for(const [i,s] of take.clip.entries()){
  let effects=style;
  for(const t of s.touches){const start=t.start-s.start;effects+=ring(t.at,t.at,start,start+.40,true);}
  const gesture=s.gesture||[];
  if(gesture.length>1){
    let prev=gesture[0];
    for(const [j,p] of gesture.entries()){
      if(p.t-prev.t<.085 && j!==gesture.length-1)continue;
      effects+=ring(prev,p,prev.t-s.start,p.t-s.start,false);prev=p;
    }
    effects+=ring(prev,prev,prev.t-s.start,prev.t-s.start+.22,true);
  }
  const file='part-'+i+'.mp4', ass='ring-'+i+'.ass';
  fs.writeFileSync(path.join(out,ass),effects);
  ff(['-ss',s.start.toFixed(3),'-i','timeline.mp4','-an','-vf','trim=duration='+(s.end-s.start).toFixed(3)+',tpad=stop_mode=clone:stop=-1,ass='+ass+',format=yuv420p',
    '-frames:v',String(frames[i]),'-c:v','libx264','-preset','veryfast','-crf','17','-threads','2',file]);
  inputs.push('-i',file);
  if(i)filters.push((i===1?'[0:v]':'[mix'+(i-1)+']')+'['+i+':v]xfade=transition=fade:duration='+fade+':offset='+(cursor/fps).toFixed(3)+'[mix'+i+']');
  cues.push({start:cursor/fps,caption:s.caption,position:s.label==='pages'?'13':'68'});
  cursor+=frames[i]-(i===take.clip.length-1?0:fadeFrames);
}
assert(cursor/fps>=20 && cursor/fps<=25,'Recording length '+cursor/fps+' is outside 20–25 seconds.');
ff([...inputs,'-filter_complex',filters.join(';'),'-map','[mix'+(take.clip.length-1)+']','-an','-frames:v',String(cursor),'-r','25','-pix_fmt','yuv420p','-c:v','libx264','-preset','veryfast','-crf','18','-threads','2','-movflags','+faststart',name+'.mp4']);
const probe=JSON.parse(read('ffprobe',['-v','error','-show_entries','stream=codec_type,codec_name,width,height,nb_frames:format=duration','-of','json',name+'.mp4']));
assert.equal(probe.streams.length,1);const [v]=probe.streams;
assert.equal(v.codec_name,'h264');assert.equal(v.width,720);assert.equal(v.height,1440);
assert.equal(+v.nb_frames,cursor);assert.equal(+probe.format.duration,cursor/fps);
const vtt='WEBVTT\n\n'+cues.map((c,i)=>stamp(c.start,3)+' --> '+stamp(cues[i+1]?.start??cursor/fps,3)+' line:'+c.position+'%,center position:50% align:center size:92%\n'+c.caption).join('\n\n')+'\n';
fs.writeFileSync(path.join(out,name+'.vtt'),vtt);
run('convert',['order.png','-strip','-sampling-factor','4:4:4','-quality','92',name+'.jpg']);
fs.writeFileSync(path.join(out,'recording.json'),JSON.stringify({platform:'Android '+take.android+' emulator',browser:take.agent,converter:take.url,recordedAt:take.recordedAt,width:v.width,height:v.height,duration:cursor/fps,pageOrder:['registration.jpg','materials.jpg']},null,2));
console.log('Verified PDF page order and '+(cursor/fps)+' seconds of portrait Android footage');
