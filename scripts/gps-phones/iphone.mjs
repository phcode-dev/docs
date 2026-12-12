import fs from 'node:fs';
import path from 'node:path';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const temp=process.env.RUNNER_TEMP,d=process.env.IPHONE_UDID,out=path.join(temp,'gps');
fs.mkdirSync(out,{recursive:true});
const exec=(p,...args)=>execFileSync(p,args,{encoding:'utf8',timeout:args.includes('addmedia')?245000:98000,maxBuffer:18000000}).trim();
const sim=(...p)=>exec('xcrun','simctl',...p);
const axe=(...p)=>exec(process.env.IPHONE_AXE,...p,'--udid',d);
const docs=path.join(sim('get_app_container',d,'dev.phcode.qa.workshop','data'),'Documents');
const sample=path.resolve('scripts/gps-phones/workshop.jpg');
fs.writeFileSync(path.join(out,'startup.json'),JSON.stringify({file:path.basename(sample),start:new Date().toISOString()}));
try{sim('addmedia',d,sample)}catch(err){
 if(err.code!=='ETIMEDOUT')throw err;
 console.log('Check library after slow initial photo import');
 await wait(4200);
 const images=path.join(process.env.HOME,'Library/Developer/CoreSimulator/Devices',d,'data/Media/DCIM');
 const present=fs.existsSync(images)&&fs.readdirSync(images,{recursive:true}).some(f=>/\.jpg$/i.test(f)&&fs.statSync(path.join(images,f)).size===fs.statSync(sample).size);
 if(!present)sim('addmedia',d,sample);
}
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
await snap('photos',4800);
if(get(/WhatsNewWelcome|what.s new in photos/i)||!get(/^(Continue|Get Started)$/i))await snap('welcome',1600);
for(let i=0;i<4;i++){
 const intro=button(/^(continue|get started|start exploring|allow|not now|skip|no thanks|use photos)$/i);
 if(!intro)break;await tap(intro,'intro',1450);
}
const share=()=>button(/^(?:Share(?: Photo| This Photo|…|\.\.\.)?|ShareButton|PhotoShareButton)$/i);
for(let attempt=0;attempt<6&&!share();attempt++){
 const intro=button(/^(continue|get started|start exploring|allow|not now|skip|no thanks|use photos)$/i);
 if(intro){await tap(intro,'intro',2050);continue}
 let tiles=nodes.filter(o=>/photo|image|screenshot|thumbnail/i.test(o.label+' '+o.id+' '+o.type)&&o.w>42&&o.w<202&&o.h>42&&o.h<245&&o.y<780);
 console.log('tiles',JSON.stringify(tiles.slice(-8)).slice(0,1200));
 const pick=tiles.find(o=>/october 22|22 october|oct 22/i.test(o.label));
 if(pick)await tap(pick,'photo',1800);else await snap('find-photo',1800);
}
assert(share(),'Open sample before recording');
async function ready(fn,name,count=3){
 for(let i=0;i<count&&!fn();i++) await snap(name+'-loaded',1300);
 return fn();
}
try{
 t0=performance.now();
 movie=spawn('xcrun',['simctl','io',d,'recordVideo','--codec=h264','--force',path.join(out,'raw.mp4')],{stdio:'inherit'});end=once(movie,'close');await wait(1400);await snap('start',60);
 await tap(share(),'share',2900);
 const opts=()=>button(/^options(?:[,… >].*)?$/i)||get(/options/i,p=>p.y<620&&p.x>80);
 await tap(await ready(opts,'sheet'),'options',1500);
 const loc=await ready(()=>get(/^Location(?:,.*)?$/i,p=>/switch/i.test(p.type))||button(/^Location$/i)||get(/^Include Location/i),'location');
 assert(loc,'Location option missing');
 console.log('Location',loc);
 const toggle=()=>get(/^Location$/i,p=>/switch|checkbox/i.test(p.type)&&p.x>250);
 const excluded=()=>[false,0,'0','Off'].includes(toggle()?.value);
 for(let i=0;i<3&&!excluded();i++){
   const sw=await ready(toggle,'switch',2);
   assert(sw,'Location toggle missing');
   console.log('Toggle',sw);
   if(excluded())break;
   if(i===0||i===2){
     const ev={tag:'location',at:time(),x:sw.x+16,y:sw.y,to:[sw.x-19,sw.y]};trace.taps.push(ev);
     axe('swipe','--start-x',String(ev.x),'--start-y',String(ev.y),'--end-x',String(ev.to[0]),'--end-y',String(ev.y),'--duration','0.45');ev.after=time();write();await snap('location',1900);
   }else await tap({x:sw.x-(i===1?18:0),y:sw.y},'location',1750);
 }
 assert(excluded(),'Check the Location switch is off before confirming');
 const done=await ready(()=>button(/^(Done|OK|Confirm|Close|Apply|checkmark)$/i)||nodes.find(p=>/button/i.test(p.type)&&p.y<183&&p.x>320),'options-after',1);
 if(!opts()||done?.x>300)await tap(done||{x:355,y:97},'confirm',2100);
 assert(!get(/Location Is Included/i),'Photos still reports the location is included');
 for(let i=0;i<3&&!get(/Save to Files/i);i++)await swipe('actions');
 await tap(button(/Save to Files/i),'files',2700);
 await ready(()=>button(/^Save$/i),'picker',4);
 for(let i=0;i<3;i++){
   if(get(/^Downloads(?:,.*)?$/i,p=>p.y<162&&p.x<295))break;
   if(get(/^Workshop$/i,p=>p.y<155&&p.x<303))break;
   const folder=get(/^Workshop(?:,|$)/i,p=>p.y>155&&p.y<455);
   if(!folder&&get(/^On My iPhone$/i,p=>p.y<155&&p.x<250)){await snap('wait-folder',2100);continue}
   const local=get(/^On My iPhone(?:,|$)/i,p=>p.y>120);
   const go=folder||local||get(/^(Back|Browse|Locations|On My iPhone)$/i,p=>p.x<115&&p.y<155);
   if(!go)break;await tap(go,'folder');
 }
 await tap(button(/^Save$/i),'save',3100);
 const destinations=[docs,path.join(process.env.HOME,'Library/Developer/CoreSimulator/Devices',d,'data/Media/Downloads')];
 const groups=path.join(process.env.HOME,'Library/Developer/CoreSimulator/Devices',d,'data/Containers/Shared/AppGroup');
 if(fs.existsSync(groups))for(const app of fs.readdirSync(groups))destinations.push(path.join(groups,app,'File Provider Storage'));
 for(let tick=0;tick<60&&!trace.saved;tick++){
 if(tick)await wait(2450);
 for(const folder of destinations){
   if(!fs.existsSync(folder))continue;
   const files=fs.readdirSync(folder,{recursive:true,withFileTypes:true,throwIfNoEntry:false})||[];
   if(tick%12===0)console.log('Files',files.map(o=>o.name).slice(0,20));
   const copy=files.find(e=>e.isFile()&&/\.(jpg|jpeg|heic)$/i.test(e.name)&&!['registration.jpg','materials.jpg'].includes(e.name));
   if(copy&&fs.statSync(path.join(copy.parentPath,copy.name)).size>20000){await wait(1000);fs.copyFileSync(path.join(copy.parentPath,copy.name),path.join(out,'copy'+path.extname(copy.name)));trace.saved=copy.name;break}
 }
 if(trace.saved)break;
 if(tick===13||tick===34||tick===59)await snap('saving',550);
 }
 await snap('saved',1900);
 if(!trace.saved){
   const data=path.join(process.env.HOME,'Library/Developer/CoreSimulator/Devices',d,'data');
   for(const base of ['Containers/Data/Application','Containers/Shared/AppGroup','Mobile Documents','Library/Mobile Documents']){
    const parent=path.join(data,base);if(!fs.existsSync(parent))continue;
    const match=exec('/usr/bin/find',parent,'-type','f','(','-iname','workshop*.jpg','-o','-ipath','*/Downloads/*.jpg',')').split('\n').find(f=>f&&fs.statSync(f).size>20000);
    if(match){trace.saved=path.basename(match);fs.copyFileSync(match,path.join(out,'copy.jpg'));break}
   }
 }
 await wait(700);
}finally{
 if(movie){movie.kill('SIGINT');await end}write();
}
assert(trace.saved,'Review actual destination in Files');
