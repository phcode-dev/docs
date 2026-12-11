import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const source = process.argv[2];
const output = process.argv[3];
const take = JSON.parse(fs.readFileSync(path.join(source, 'check-take.json'), 'utf8'));
const run = (program, args) => execFileSync(program, args, {encoding: 'utf8', maxBuffer: 10000000}).trim();
fs.mkdirSync(output, {recursive: true});
const stem = path.join(output, 'check-scan-' + take.platform);
const input = path.join(source, 'check-raw.mp4');
const ff = (...a) => run('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-filter_complex_threads', '1', '-y', ...a]);
const probe = file => JSON.parse(run('ffprobe', ['-v','error','-select_streams','v:0','-show_entries','stream=width,height:format=duration','-of','json',file]));
const width = 720, h = probe(input).streams[0];
const height = Math.round(width * h.height / h.width / 2) * 2;
function yearHeight(name) {
  const still = path.join(source, name + '.png');
  const tsv = run('tesseract', [still, 'stdout', '--psm', '11', 'tsv']);
  const year = tsv.split('\n').map(l => l.split('\t')).find(w => /(?:^|\s)2027[.,]?$/.test((w[11] || '').trim()));
  assert(year, 'The year 2027 must be legible on ' + name);
  return Number(year[9]);
}
const before = yearHeight('check-page'), after = yearHeight('check-zoom');
assert(after > before * 1.28, 'The date must actually get bigger. OCR heights: '+before+' to '+after);
// Keep the real tap and the first fully rendered page. Trim only PDF loading.
const openEnd = take.ready ? take.open + 0.55 : 0;
const fade = 0.16;
const removed = take.ready ? take.ready - openEnd + fade : 0;
for (const field of ['start','pan','end']) if (take[field]) take[field] -= removed;
const duration = Math.ceil(Math.max(8, take.end + 4.2) * 30) / 30;
assert(duration < 30, 'Trim unnecessary waiting before exporting this guide');
const marker = path.join(source, 'focus.png');
run('convert', ['-size','92x92','xc:none','-fill','none','-stroke','#233022','-strokewidth','7','-draw','circle 46,46 83,46',
  '-stroke','#ffc65a','-strokewidth','4','-draw','circle 46,46 83,46',marker]);
const x = Math.round(width * take.point.x) - 46, y = Math.round(height * take.point.y) - 46;
const focusFrom = Math.max(0.4, take.start - 1.35), focusTo = Math.max(focusFrom + 0.5, take.start - 0.02);
function ring(x, y, from, to) {
  return 'overlay='+x+':'+y+':enable=\'between(t,'+from+','+to+')\'';
}
let graph='[0:v]scale='+width+':'+height+',setsar=1,fps=30:start_time=0,tpad=stop_mode=clone:stop_duration=12';
if (take.ready) {
  graph += ',split[initial][loaded];[initial]trim=end='+openEnd+',setpts=PTS-STARTPTS[a0];[loaded]trim=start='+take.ready+',setpts=PTS-STARTPTS[b0];[a0][b0]xfade=transition=fade:duration='+fade+':offset='+(openEnd-fade);
}
graph += '[screen];';
if(take.openPoint) {
  const fx=Math.round(width*take.openPoint.x)-46, fy=Math.round(height*take.openPoint.y)-46;
  graph += '[1:v]split=2[a][b];[screen][a]'+ring(fx,fy,take.open-1.1,take.open+.12)+'[opened];[opened][b]';
} else {
  graph += '[screen][1:v]';
}
graph += ring(x,y,focusFrom,focusTo)+'[v]';
ff('-i',input,'-i',marker,'-filter_complex',
  graph,
  '-map','[v]','-t',String(duration),'-an','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-movflags','+faststart',stem+'.mp4');
ff('-i',path.join(source,'check-zoom.png'),'-vf','scale='+width+':'+height,'-frames:v','1','-q:v','2',stem+'.jpg');
ff('-ss',String(duration-0.65),'-i',stem+'.mp4','-frames:v','1',path.join(source,'encoded-result.png'));
const encoded = yearHeight('encoded-result');
assert(encoded >= after * width / h.width * 0.78, 'The exported video must finish on the enlarged, legible date');
function time(s) { return '00:00:' + s.toFixed(3).padStart(6,'0'); }
const cue2 = Math.max(1.45, take.start - 1.35), cue3 = Math.min(take.end + 1, duration - 2.4);
const cues = [
  [0,cue2,take.openPoint ? 'Open the workshop PDF.' : 'Start with the whole practice page in view.'],
  [cue2,take.pan ? take.pan-0.45 : cue3,take.gesture === 'pinch' ? 'Spread two fingers near the date to zoom in.' : 'Double-tap near the date to zoom in.'],
  ...(take.pan ? [[take.pan-0.45,cue3,'Drag the page down to see the top edge.']] : []),
  [cue3,duration,'Check that the full date reads 12 March 2027.']
];
fs.writeFileSync(stem+'.vtt','WEBVTT\n\n'+cues.map(([from,to,words])=>time(from)+' --> '+time(to)+'\n'+words).join('\n\n')+'\n');
fs.writeFileSync(stem+'.json',JSON.stringify({platform:take.platform,recordedAt:take.started,width,height,
  duration:Number(probe(stem+'.mp4').format.duration),beforeDatePixels:before,afterDatePixels:after,encodedDatePixels:encoded,source:take.source},null,2));
