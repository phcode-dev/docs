import fs from 'node:fs';
import path from 'node:path';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const temp=process.env.RUNNER_TEMP,d=process.env.IPHONE_UDID,out=path.join(temp,'gps');
fs.mkdirSync(out,{recursive:true});
const exec=(p,...args)=>execFileSync(p,args,{encoding:'utf8',timeout:45000,maxBuffer:18000000}).trim();
const sim=(...p)=>exec('xcrun','simctl',...p);
const axe=(...p)=>exec(process.env.IPHONE_AXE,...p,'--udid',d);
const docs=path.join(sim('get_app_container',d,'dev.phcode.qa.workshop','data'),'Documents');
const sample=path.resolve('scripts/gps-phones/workshop.jpg');
sim('addmedia',d,sample);
await wait(1700);
sim('launch',d,'com.apple.mobileslideshow');
await wait(2300);
let nodes=[],t0=0,n=0,movie,end;
const trace={date:new Date().toISOString(),screen:[402,874],shots:[],taps:[]};
const write=()=>fs.writeFileSync(path.join(out,'trace.json'),JSON.stringify(trace,null,2));
const time=()=>t0?(performance.now()-t0)/1000:0;
async function snap(tag,ms=870) {
 await wait(ms);
 const name=String(++n).padStart(2,'0')+'-'+tag;
 const png=path.join(out,name+'.png');
 sim('io',d,'screenshot',png);
 const at=time();
 let tree={};try{tree=JSON.parse(axe('describe-ui'))}catch(e){console.log(e.message.slice(0,105))}
 const found=[];
 function visit(o){
   if(!o||typeof o!=='object')return;
   if(o.frame?.width>0&&o.frame?.height>0){
    const f=o.frame,x=Math.round(f.x+f.width/2),y=Math.round(f.y+f.height/2);
    if(x>0&&x<402&&y>42&&y<871)found.push({x,y,w:f.width,h:f.height,label:o.AXLabel||'',value:o.AXValue,id:o.AXUniqueId,type:o.type,traits:o.traits});
   }
   for(const child of Object.values(o))if(typeof child==='object')visit(child);
 }
 visit(tree);
 const text=JSON.parse(exec(path.join(temp,'iphone-labels'),png)).map(r=>({x:Math.round(r.x*402),y:Math.round(r.y*874),label:r.text,type:'OCR'}));
 fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify({found,text},null,2));
 nodes=[...found,...text];
 trace.shots.push({name,at});write();
 console.log(name,at.toFixed(1),nodes.map(p=>p.label||p.id).filter(Boolean).join(' | ').slice(0,510));
}
function get(rx,cond=()=>true){return nodes.find(o=>cond(o)&&[o.label,o.id,o.value].some(txt=>typeof txt==='string'&&rx.test(txt)))}
const button=(rx)=>get(rx,o=>/button|switch/i.test(o.type))||get(rx);
async function tap(node,tag,ms=900){
 assert(node,tag+' missing');
 const {x,y}=node;
 const ev={tag,at:time(),x,y};trace.taps.push(ev);
 console.log('TAP',tag,x,y);axe('tap','-x',String(x),'-y',String(y));ev.after=time();write();
 await snap(tag,ms);
}
async function swipe(tag){
 const ev={tag,at:time(),x:342,y:707,to:[342,400]};trace.taps.push(ev);
 axe('swipe','--start-x','342','--start-y','707','--end-x','342','--end-y','400','--duration','0.53');ev.after=time();write();await snap(tag);
}
await snap('photos');
for(let i=0;i<4;i++){
 const intro=button(/^(continue|get started|start exploring|allow|not now|skip|no thanks|use photos)$/i);
 if(!intro)break;await tap(intro,'intro',1450);
}
if(!get(/^Share$/i)){
 let tiles=nodes.filter(o=>/photo|image|screenshot|thumbnail/i.test(o.label+' '+o.id+' '+o.type)&&o.w>42&&o.w<202&&o.h>42&&o.h<245&&o.y<780);
 console.log('tiles',JSON.stringify(tiles.slice(-8)).slice(0,1200));
 const pick=tiles.find(o=>/october 22|22 october|oct 22/i.test(o.label))||tiles.at(-1);
 if(pick)await tap(pick,'photo');
}
if(!get(/^Share$/i))await snap('check-photo');
assert(get(/^Share$/i),'Open sample before recording');
try{
 t0=performance.now();
 movie=spawn('xcrun',['simctl','io',d,'recordVideo','--codec=h264','--force',path.join(out,'raw.mp4')],{stdio:'inherit'});end=once(movie,'close');await wait(1400);await snap('start',60);
 await tap(button(/^Share$/i),'share',1500);
 await tap(button(/^options(?:[,… ].*)?$/i),'options');
 const loc=get(/^Location$/i,p=>/switch/i.test(p.type))||button(/^Location$/i);
 assert(loc,'Location option missing');
 console.log('Location',loc);
 await tap({...loc,x:loc.x>240?loc.x:347},'location');
 await tap(button(/^(Done|OK|Confirm|Close)$/i),'confirm',1150);
 for(let i=0;i<2&&!get(/^Save to Files/i);i++)await swipe('actions');
 await tap(button(/^Save to Files/i),'files',1550);
 for(let i=0;i<5;i++){
   if(get(/^Workshop$/i,p=>p.y<155&&p.x<303))break;
   const folder=get(/^Workshop(?:,|$)/i,p=>p.y>120);
   const local=get(/^On My iPhone(?:,|$)/i,p=>p.y>120);
   const go=folder||local||get(/^(Back|Browse|Locations|On My iPhone)$/i,p=>p.x<115&&p.y<155);
   if(!go)break;await tap(go,'folder');
 }
 await tap(button(/^Save$/i),'save',2200);
 const destinations=[docs,path.join(process.env.HOME,'Library/Developer/CoreSimulator/Devices',d,'data/Media/Downloads')];
 for(const folder of destinations){
   const files=fs.readdirSync(folder,{recursive:true,withFileTypes:true,throwIfNoEntry:false})||[];
   console.log('Files',files.map(o=>o.name).slice(0,20));
   const copy=files.find(e=>e.isFile()&&/\.(jpg|jpeg|heic)$/i.test(e.name)&&!['registration.jpg','materials.jpg'].includes(e.name));
   if(copy){fs.copyFileSync(path.join(copy.parentPath,copy.name),path.join(out,'copy'+path.extname(copy.name)));trace.saved=copy.name;break}
 }
 await wait(600);
}finally{
 if(movie){movie.kill('SIGINT');await end}write();
}
assert(trace.saved,'Review actual destination in Files');
