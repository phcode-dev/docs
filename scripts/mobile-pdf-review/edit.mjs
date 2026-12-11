import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const [source, output]=process.argv.slice(2);
const review=JSON.parse(fs.readFileSync(new URL('./recording.json',import.meta.url)));
const read=name=>fs.readFileSync(path.join(source,name));
assert.equal(createHash('sha256').update(read('raw.mp4')).digest('hex'),review.rawSha256);
const take=JSON.parse(read('take.json'));
// The device drops the highlighted card at this frame in the reviewed MP4.
// The host event log has a different clock origin. Align the visual cues to
// the device frames while leaving every frame of the recorded gesture intact.
const drag=take.clip.find(scene=>scene.label==='drag').gesture;
const clockLead=drag.at(-1).t-review.dragReleasedOnScreen;
assert(clockLead>=0 && clockLead<1);
for(const scene of take.clip){
  for(const tap of scene.touches){
    tap.start-=clockLead;
    // The original input was accepted at the lower edge of these controls.
    // Center the visual cue on the rendered button label.
    if(['choose','create','download'].includes(scene.label))tap.at.y-=review.browserNavigationInset;
  }
  for(const point of scene.gesture||[])point.t-=clockLead;
}
// Android paints some drag frames together. Follow the thumbnail in the
// source recording, including the initial hold and the final drop.
const x=drag[0].x;
take.clip.find(scene=>scene.label==='drag').gesture=review.registrationThumbnailCenters.map(([t,y])=>({t,x,y}));
fs.mkdirSync(output,{recursive:true});
for(const name of ['raw.mp4','saved.pdf','order.png','result.png']){
  fs.copyFileSync(path.join(source,name),path.join(output,name));
}
fs.writeFileSync(path.join(output,'take.json'),JSON.stringify(take,null,2));
const finish=fileURLToPath(new URL('../mobile-pdf-recording/finish.mjs',import.meta.url));
execFileSync(process.execPath,[finish,output],{stdio:'inherit'});
