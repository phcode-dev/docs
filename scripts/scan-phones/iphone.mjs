import {samples,temp,out} from './examples.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const d=process.env.IPHONE_UDID;
const exec=(p,...args)=>execFileSync(p,args,{encoding:'utf8',timeout:120000,maxBuffer:24000000}).trim();
const sim=(...args)=>exec('xcrun','simctl',...args);
const axe=(...args)=>exec(process.env.IPHONE_AXE,...args,'--udid',d);
const docs=path.join(sim('get_app_container',d,'dev.phcode.qa.workshop','data'),'Documents');
for(const file of ['materials.jpg','registration.jpg'])if(fs.existsSync(path.join(docs,file)))fs.renameSync(path.join(docs,file),path.join(docs,'..','tmp',file));
for(const [file,pdf] of samples)fs.writeFileSync(path.join(docs,file),pdf);
const trace={date:new Date().toISOString(),screen:[402,874],taps:[],shots:[]};
let n=0,t0=0,nodes=[],words=[],movie,closed;
const time=()=>t0?(performance.now()-t0)/1000:0;
const save=()=>fs.writeFileSync(path.join(out,'trace.json'),JSON.stringify(trace,null,2));
async function snap(tag,ms=1250,ax=true){
 await wait(ms);
 const name=String(++n).padStart(2,'0')+'-'+tag;
 const png=path.join(out,name+'.png');
 sim('io',d,'screenshot',png);
 const at=time();
 nodes=[];
 if(ax){
 const visit=o=>{
  if(!o||typeof o!=='object')return;
  const r=o.frame;
  if(r?.width>0&&r.height>0){
   const x=Math.round(r.x+r.width/2),y=Math.round(r.y+r.height/2);
   if(x>1&&x<402&&y>38&&y<865)for(const label of [o.AXLabel,o.AXValue,o.AXUniqueId]){
    if(typeof label==='string'&&label.trim()&&label.length<300)nodes.push({x,y,label,type:o.type,w:r.width,h:r.height});
   }
  }
  for(const v of Object.values(o))if(v&&typeof v==='object')visit(v);
 };
 try{visit(JSON.parse(axe('describe-ui')))}catch(e){console.log('AX',e.message.slice(0,100))}
 }
 words=JSON.parse(exec(path.join(temp,'iphone-labels'),png)).map(w=>({label:w.text,x:Math.round(w.x*402),y:Math.round(w.y*874),type:'Vision'}));
 nodes.push(...words);trace.shots.push({at,name});save();
 fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify({nodes,words},null,2));console.log(name,at,words.map(p=>p.label).join(' | ').slice(0,320));
}
const get=(rx,cb=()=>true)=>nodes.find(p=>cb(p)&&rx.test(p.label.trim()));
const date=()=>words.find(n=>/12\s*March|March\s*(?:2027)?$/i.test(n.label)&&n.y<750&&n.x>90);
const hasPaper=()=>!!date()||words.some(n=>/paper cutting|two|30 am to noon|PAPER-204/i.test(n.label));
async function action(tag,pt,args,ms,ax=true){
 const e={tag,at:time(),...pt};trace.taps.push(e);save();console.log('input',e);
 try{axe(...args.map(String))}catch(err){e.error=err.message.slice(-240);save();return false}
 e.after=time();save();await snap(tag,ms,ax);return true;
}
const tap=(p,tag,ms=1200,hold=0)=>action(tag,{x:p.x,y:p.y,hold},['tap','-x',p.x,'-y',p.y,...(hold?['--hold',hold]:[])],ms);
const file=(rx)=>get(rx,p=>p.y>146&&p.y<706);
const first=/^First scan(?:\.pdf)?(?:,|$)/i, second=/^Rescan(?:\.pdf)?(?:,|$)/i;
const inside=()=>!!(file(first)&&file(second)&&!get(/^QLOverlay/i)&&!hasPaper()&&!get(/^Quick Look$/i));
const dismiss=()=>get(/^(Continue|Get Started|Start Browsing|Start Using Preview|Got It|Not Now|Start Exploring)$/i);
async function folder(){
 sim('launch',d,'com.apple.DocumentsApp');await snap('files',2300);
 let browsed=0;
 for(let i=0;i<9&&!inside();i++){
   const welcome=dismiss();
   const next=welcome||get(/^Workshop(?:,|$)/i,n=>n.y>143&&n.y<650)||get(/^On My iPhone(?:,|$)/i,n=>n.y>100)||browsed<2&&get(/^Browse$/i,n=>n.y>690);
   if(!next){await snap('files-loaded',1800);continue}
   if(next.label==='Browse')browsed++;
   await tap(next,'browse',1800);
 }
 return inside();
}
async function open(rx,tag){
 assert(file(rx),'Find '+tag+' in Workshop');
 await wait(1650);
 await tap(file(rx),tag,1700,1.05);
 const preview=()=>get(/^(Quick Look|QuickLook|Preview with Quick Look|Quick Look Preview|Quick Look Item|Open in Quick Look)$/i);
 if(!preview()&&get(/^Open With/i))await tap(get(/^Open With/i),'openwith',1400);
 if(preview()){await wait(1900);await tap(preview(),'quicklook',3500)}
 else if(get(/^Share(?:…)?$/i)){
   await tap(get(/^Share(?:…)?$/i),'share',1800);
   if(preview())await tap(preview(),'quicklook',2300);
 }
 for(let i=0;i<2&&!hasPaper();i++){
  if(dismiss())await tap(dismiss(),'welcome',2400);
  else if(preview())await tap(preview(),'quicklook',1800);
  else await snap('render',2100);
 }
 if(!date())await snap('document',2100);
 return !!date();
}
async function zoom(){
 const p=date();if(!p)return false;
 const x=Math.min(364,p.x),y=Math.min(640,Math.max(160,p.y+10));
 const pt='tap -x '+x+' -y '+y;
 await wait(1550);
 await action('double',{x,y},['batch','--step',pt,'--step','sleep 0.062','--step',pt],2700,false);
 if(!date()&&!words.some(n=>/PAPER CLUB/i.test(n.label))){
   await action('pan',{x:256,y:280,to:[85,487]},['swipe','--start-x',256,'--start-y',280,'--end-x',85,'--end-y',487,'--duration','0.73'],2100,false);
 }
 const now=date();
 await wait(2400);
 return !!(now&&!words.some(n=>/PAPER CLUB/i.test(n.label)));
}
async function close(){
 await snap('return',1400);
 for(let i=0;i<3&&!inside();i++){
   const back=get(/^(close|QLOverlayDoneButtonAccessibilityIdentifier|done)$/i,p=>p.y<148&&p.x>315);
   if(back)await tap(back,'back',2600);
   else if(i===1)await tap({x:364,y:84},'back',1950);
   else await tap({x:172,y:432},'toolbar',1400);
 }
 if(inside())return true;
 try{sim('terminate',d,'com.apple.DocumentsApp')}catch{}
 return folder();
}
assert(await folder(),'Open the folder with both samples before recording');
t0=performance.now();
movie=spawn('xcrun',['simctl','io',d,'recordVideo','--codec=h264','--force',path.join(out,'raw.mp4')],{stdio:'inherit'});closed=once(movie,'close');
try{
 await wait(2200);
 if(await open(first,'first'))trace.firstZoom=await zoom();else if(!inside())await snap('menu-check',1000);
 await wait(1600);
 if(await close()){
  if(await open(second,'second'))trace.secondZoom=await zoom();
  else if(get(/^Quick Look$/i))await tap(get(/^Quick Look$/i),'quicklook',2700);
  await snap('result',2700,false);
 }
}finally{movie.kill('SIGINT');await closed;save()}
console.log('Review both results',trace.firstZoom,trace.secondZoom);
