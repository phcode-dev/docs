import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {adb,shell,ui,match,mid,tap,sleep,connectPage,until,photoTiles,labels} from './device.mjs';
const out=path.join(process.env.RUNNER_TEMP,'gps'),mov='/sdcard/Movies/workshop.mp4';
const page=await connectPage(),js=page.evaluate;
const trace={date:new Date().toISOString(),screen:[720,1440],shots:[],taps:[]};
let origin=0,movie,closed;
const now=()=>origin?(performance.now()-origin)/1000:0;
const save=()=>fs.writeFileSync(path.join(out,'trace.json'),JSON.stringify(trace,null,2));
function snap(name){
 const at=now();fs.writeFileSync(path.join(out,name+'.png'),execFileSync('adb',['exec-out','screencap','-p'],{maxBuffer:8e6}));
 trace.shots.push({name,at});save();console.log(name,at.toFixed(2));
}
const waitUI=(fn,label)=>until(()=>{const ns=ui();return fn(ns)},label,52);
async function press(p,tag,ms=950){
 assert(p&&p.x>0&&p.y>0&&p.y<1440,tag);await sleep(600);
 const e={tag,at:now(),...p};trace.taps.push(e);tap(p);e.after=now();save();await sleep(ms);snap(tag);
}
const bottom=Math.max(...(await until(()=>ui(),'Chrome viewport')).filter(n=>n.packageName==='com.android.chrome').map(n=>n.bottom));
async function point(s){
 const {x,y}=await js('(()=>{const r=document.querySelector('+JSON.stringify(s)+').getBoundingClientRect();return {x:Math.round((r.left+r.width/2)*devicePixelRatio),y:Math.round('+bottom+'+(r.top+r.height/2-visualViewport.height)*devicePixelRatio)}})()');
 console.log(s,x,y);return {x,y};
}
try{
 await until(()=>js("document.querySelector('#resizeChoose')?.disabled===false"),'published resizer',45);
 trace.url=await js('location.href');trace.chrome=await js('navigator.userAgent');
 await js("window.scrollTo({top:0,behavior:'instant'})");await sleep(1200);
 const choose=await point('#resizeChoose');
 // Let the first-run system picker populate, then film a fresh selection from the same tool.
 tap(choose);await waitUI(a=>photoTiles(a).length>0||a.some(n=>n.text==='workshop.jpg'),'first Android media sync');
 shell('input','keyevent','KEYCODE_BACK');await sleep(1800);
 await js("document.querySelector('#resizeInput').addEventListener('change',async e=>{const file=e.target.files[0];window.__sample={name:file.name,bytes:file.size,hash:Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',await file.arrayBuffer())),b=>b.toString(16).padStart(2,'0')).join('')}},{once:true,capture:true})");
 shell('mkdir','-p','/sdcard/Movies');
 origin=performance.now();movie=spawn('adb',['shell','screenrecord','--size','720x1440','--bit-rate','6000000','--time-limit','179',mov],{stdio:'inherit'});closed=once(movie,'close');
 await until(()=>shell('pidof','screenrecord'),'Android recording');await sleep(1200);snap('start');
 await press(choose,'choose',1350);
 const ns=await waitUI(a=>a.some(n=>match(n,/^(More options|workshop.jpg)$/i)||n.description?.startsWith('workshop.jpg,'))&&a,'Android picker');
 console.log(labels(ns).slice(-20));
 const tile=a=>a.find(n=>n.description?.startsWith('workshop.jpg,')||n.text==='workshop.jpg');
 if(!tile(ns)){
   await press(mid(ns.find(n=>match(n,/^More options$/i))),'menu');
   const browse=await waitUI(a=>a.find(n=>match(n,/^Browse(?: files)?(?:…|\.\.\.)?$/i)),'Browse');
   await press(mid(browse),'browse',1200);
 }
 const file=await waitUI(tile,'workshop.jpg');
 await press(mid(file),'photo',1150);
 let selected=await until(()=>ui(),'selected photo',48);
 if(selected.some(n=>n.id==='action_menu_select'))await press(mid(selected.find(n=>n.id==='action_menu_select')),'select',1250);
 await until(()=>js("document.querySelector('#resizeList li') && !document.querySelector('#resizeSubmit').disabled"),'actual JPEG loaded',55);
 trace.input=await js('window.__sample');console.log('Original JPEG',trace.input);
 trace.photo=await js("document.querySelector('#resizeList').innerText");
 console.log('Selected',trace.photo);
 assert(await js("document.querySelector('[name=resizeMode]:checked').value==='fit' && document.querySelector('#resizeWidth').value==='1200' && !document.querySelector('#resizeHeight').value"));
 const b=await point('#resizeSubmit');
 if(b.y>1170){const e={tag:'scroll',at:now(),x:651,y:1100,to:[651,734]};trace.taps.push(e);shell('input','swipe','651','1100','651','734','630');e.after=now();await sleep(990)}
 snap('settings');await sleep(1000);
 await press(await point('#resizeSubmit'),'resize');
 await until(()=>js("!document.querySelector('#resizeDownload').hidden"),'download link',50);await sleep(400);snap('result');
 trace.output=await js("document.querySelector('#resizeList').innerText");
 await press(await point('#resizeDownload'),'download',1850);
 const find=()=>shell('ls','-1','/sdcard/Download').split('\n').find(x=>/\.jpg$/i.test(x));
 if(!find()){
  const ok=(await until(()=>ui(),'Chrome download',35)).find(n=>match(n,/^(Download|Download again)$/i));if(ok)await press(mid(ok),'confirm');
 }
 const jpg=await until(find,'saved JPG',42);adb('pull','/sdcard/Download/'+jpg,path.join(out,'copy.jpg'));trace.saved=jpg;
 snap('saved');save();const open=(await until(()=>ui(),'Chrome download complete',35)).find(n=>match(n,/^Open$/i));if(open)await press(mid(open),'open',2100);await sleep(1300);snap('end');save();
}catch(e){snap('problem');try{fs.writeFileSync(path.join(out,'nodes.json'),JSON.stringify(ui()))}catch{}throw e}
finally{
 if(movie){const pid=shell('pidof','screenrecord');if(pid)shell('kill','-2',pid);await closed;adb('pull',mov,path.join(out,'raw.mp4'))}
 page.close();save();
}
