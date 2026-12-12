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
 // The system Files grid moves down once the provider shortcuts have finished loading.
 await waitUI(tile,'workshop.jpg');await sleep(8000);
 const file=await waitUI(a=>tile(a)&&tile(a).top>500&&tile(a),'stable workshop.jpg in Recent');
 snap('recent');
 await press(mid(file),'photo',1150);
 let selected=await until(()=>ui(),'selected photo',48);
 if(selected.some(n=>n.id==='action_menu_select'))await press(mid(selected.find(n=>n.id==='action_menu_select')),'select',1250);
 await until(()=>js("document.querySelector('#resizeList li') && !document.querySelector('#resizeSubmit').disabled"),'actual JPEG loaded',55);
 trace.input=await js('window.__sample');console.log('Original JPEG',trace.input);
 trace.photo=await js("document.querySelector('#resizeList').innerText");
 console.log('Selected',trace.photo);
 assert(await js("document.querySelector('[name=resizeMode]:checked').value==='fit' && document.querySelector('#resizeWidth').value==='1200' && !document.querySelector('#resizeHeight').value"));
 const byLabel=async name=>mid(await waitUI(a=>a.find(n=>(n.text===name||n.description===name)&&n.bottom>n.top&&n.top>138&&n.bottom<1400),name));
 const keyboard=()=>/mInputShown=true|mIsInputViewShown=true/.test(shell('dumpsys','input_method'));
 await sleep(1750);
 const visible=await until(()=>ui(),'Android resize controls',42);
 if(keyboard()||visible.some(n=>n.id==='url_bar')&&Math.max(...visible.filter(n=>n.packageName==='com.android.chrome').map(n=>n.bottom))<1100){
   snap('keyboard');
   await press({x:119,y:1395},'dismiss',2650);
   await sleep(1500);
 }
 const controls=await until(()=>ui(),'resizer after keyboard',40);
 if(!controls.some(n=>n.text==='Resize images'&&n.top>140&&n.bottom>n.top&&n.bottom<1380)){
   await js("document.querySelector('#resizeSubmit').scrollIntoView({block:'center',behavior:'instant'})",15000);await sleep(1800);
 }
 snap('settings');await sleep(1000);
 const resizeAt=await byLabel('Resize images').catch(async()=>{console.log('Button bounds',labels(ui()));return point('#resizeSubmit')});await press(resizeAt,'resize',2700);
 await until(()=>js("!document.querySelector('#resizeDownload').hidden"),'download link',50);await sleep(400);snap('result');
 trace.output=await js("document.querySelector('#resizeList').innerText");
 const downloadAt=await point('#resizeDownload');
 if(downloadAt.y>1360||downloadAt.y<236){await js("document.querySelector('#resizeDownload').scrollIntoView({block:'center',behavior:'instant'})");await sleep(1600);snap('link')}
 const links=await until(()=>ui(),'download UI',35); const link=links.find(n=>/^Download image/i.test(n.text||n.description)&&n.top>136&&n.bottom>n.top);await press(link?mid(link):await point('#resizeDownload'),'download',2900);
 const find=()=>shell('ls','-1','/sdcard/Download').split('\n').find(x=>/\.jpg$/i.test(x));
 if(!find()){
  const ok=(await until(()=>ui(),'Chrome download',35)).find(n=>match(n,/^(Download|Download again|Allow|Continue)$/i));if(ok)await press(mid(ok),'confirm');
 }
 const jpg=await until(find,'saved JPG',42);adb('pull','/sdcard/Download/'+jpg,path.join(out,'copy.jpg'));trace.saved=jpg;
 snap('saved');save();
 const open=(await until(()=>ui(),'Chrome download complete',32)).find(n=>match(n,/^Open$/i));
 if(open)await press(mid(open),'open',3300);
 else {
  const entry=shell('content','query','--uri','content://media/external_primary/images/media','--projection','_id:_display_name:relative_path').split('\n').find(l=>l.includes('relative_path=Download/')&&l.includes(jpg));
  if(entry){const id=entry.match(/_id=(\d+)/)[1];shell('am','start','-W','-a','android.intent.action.VIEW','-d','content://media/external_primary/images/media/'+id,'-t','image/jpeg','-f','1')}
 }
 await sleep(3000);snap('end');save();
}catch(e){snap('problem');try{fs.writeFileSync(path.join(out,'nodes.json'),JSON.stringify(ui()))}catch{}throw e}
finally{
 if(movie){const pid=shell('pidof','screenrecord');if(pid)shell('kill','-2',pid);await closed;adb('pull',mov,path.join(out,'raw.mp4'))}
 page.close();save();
}
