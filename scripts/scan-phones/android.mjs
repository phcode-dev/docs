import {temp,out,samples} from './examples.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';
import assert from 'node:assert/strict';
const run=(name,...args)=>execFileSync(name,args.map(String),{encoding:'utf8',timeout:60000,maxBuffer:14000000}).trim();
const apk=path.join(temp,'gesture.apk');
if(process.argv[2]==='build'){
 const src=path.resolve('scripts/scan-phones/Spread.java');
 const base=process.env.ANDROID_HOME;
 const tools=path.join(base,'build-tools',fs.readdirSync(path.join(base,'build-tools')).filter(v=>/^\d+\.\d+\.\d+$/.test(v)).sort().at(-1));
 const jar=path.join(base,'platforms','android-35','android.jar');
 const dir=fs.mkdtempSync(path.join(temp,'touch-'));process.chdir(dir);
 fs.writeFileSync('AndroidManifest.xml','<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="dev.phcode.touch"><uses-sdk android:minSdkVersion="29" android:targetSdkVersion="35"/><application android:label="Gesture input"/><instrumentation android:name="dev.phcode.touch.Spread" android:targetPackage="dev.phcode.touch"/></manifest>');
 run('javac','-source',8,'-target',8,'-cp',jar,'-d','.',src);
 run(tools+'/d8','--lib',jar,'--min-api',29,'--output','.','dev/phcode/touch/Spread.class');
 run(tools+'/aapt2','link','-o','base.apk','--manifest','AndroidManifest.xml','-I',jar);
 run('zip','-q','-0','base.apk','classes.dex');
 run(tools+'/zipalign','-f',4,'base.apk','unsigned.apk');
 run('keytool','-genkeypair','-alias','emulator','-keystore','temp.jks','-keyalg','RSA','-keysize',2048,'-validity',2,'-storepass','android','-keypass','android','-dname','CN=Disposable emulator');
 run(tools+'/apksigner','sign','--ks','temp.jks','--ks-pass','pass:android','--out',apk,'unsigned.apk');
 process.exit(0);
}
const adb=(...args)=>run('adb',...args),shell=(...args)=>adb('shell',...args);
const trace={date:new Date().toISOString(),screen:[720,1440],taps:[],shots:[]};
let begin=0,count=0;
const time=()=>begin?(performance.now()-begin)/1000:0;
const save=()=>fs.writeFileSync(path.join(out,'trace.json'),JSON.stringify(trace,null,2));
const activity=()=>shell('dumpsys','activity','activities').split('\n').find(s=>/topResumedActivity|mResumedActivity/.test(s))||'';
async function shot(tag,ms=950){
 await wait(ms);
 const name=String(++count).padStart(2,'0')+'-'+tag;
 const f=path.join(out,name+'.png'),at=time();
 fs.writeFileSync(f,execFileSync('adb',['exec-out','screencap','-p'],{maxBuffer:12000000}));
 const words=run('tesseract',f,'stdout','--psm','11','tsv').split('\n').slice(1).map(s=>s.split('\t')).filter(w=>w[11]?.trim()).map(w=>({x:+w[6]+Math.round(+w[8]/2),y:+w[7]+Math.round(+w[9]/2),h:+w[9],t:w[11]}));
 const app=activity();
 console.log(name,at.toFixed(2),words.map(w=>w.t).join(' ').slice(0,170),app.slice(-72));
 trace.shots.push({name,at,words,app});save();return words;
}
function nodes(){
 shell('uiautomator','dump','/sdcard/scan.xml');
 return Array.from(shell('cat','/sdcard/scan.xml').matchAll(/<node\b[^>]+>/g),([tag])=>{
   const attr=n=>tag.match(new RegExp(' '+n+'="([^"]*)"'))?.[1]||'';
   const [a,b,c,d]=attr('bounds').match(/\d+/g).map(Number);
   return {name:attr('text')||attr('content-desc'),x:Math.round((a+c)/2),y:Math.round((b+d)/2)};
 });
}
async function input(tag,p,fn,ms){
 const e={tag,at:time(),...p};trace.taps.push(e);console.log(e);
 const response=fn();if(response)console.log(response.slice(0,200));
 e.after=time();save();return shot(tag,ms);
}
const month=words=>words.find(w=>/^March/i.test(w.t)&&w.y>140);
const tap=(pt,tag)=>input(tag,pt,()=>shell('input','tap',pt.x,pt.y),1100);
const downloads=()=>shell('am','start','-W','-a','android.intent.action.VIEW_DOWNLOADS');

const names=['First-scan.pdf','Rescan.pdf'];
function pick(ns,i){return ns.find(n=>n.name.startsWith(names[i].split('.')[0]))}
async function list(){
 downloads();await wait(1600);
 for(let i=0;i<4;i++){
  const ns=nodes();console.log('Downloads',ns.filter(n=>n.name).map(n=>n.name).join('|').slice(-186));
  if(pick(ns,0)&&pick(ns,1))return ns;
  await wait(1300);
 }
}
async function open(i,ns){
 const tag=i?'second':'first',item=ns&&pick(ns,i),pos=item&&{x:item.x,y:item.y-171};let words=[];
 if(pos)words=await tap(pos,tag);
 for(let j=0;j<9&&!month(words);j++){
  if(!/PdfViewerActivity/.test(activity())&&/selected/i.test(words.map(w=>w.t).join(' '))&&pos){
     shell('input','keyevent','KEYCODE_BACK');await wait(1800);words=await tap({...pos,y:pos.y-85},tag);continue
   }
  if(j===1&&!/PdfViewerActivity/.test(activity())){
    const choice=nodes().find(p=>/^(Drive PDF Viewer|Just once|Open with Drive)$/i.test(p.name));
    if(choice)await tap(choice,'viewer');
  }
  words=await shot('opening',1050);
 }
 const target=month(words)||{x:580,y:365,h:12};
 if(!/PdfViewerActivity/.test(activity()))return false;
 await wait(1550);
 const x=Math.min(550,target.x),y=Math.max(290,Math.min(545,target.y)),radius=44,finish=153;
 let enlarged=await input('spread',{x,y,radius,finish},()=>shell('am','instrument','-w','-e','x',x,'-e','y',y,'-e','a',radius,'-e','b',finish,'dev.phcode.touch/.Spread'),1950);
 if(month(enlarged)&&month(enlarged).h<target.h*1.2){
   const point=Math.min(635,target.x);
   enlarged=await input('double',{x:point,y},()=>shell('am','instrument','-w','-e','x',point,'-e','y',y,'-e','type','double','-e','a',0,'-e','b',0,'dev.phcode.touch/.Spread'),1950);
 }
 if(!month(enlarged)||month(enlarged).y<218||month(enlarged).x>620){
   enlarged=await input('pan',{x:516,y:530,to:[151,824]},()=>shell('input','swipe',516,530,151,824,820),1700);
 }
 if(!month(enlarged))enlarged=await shot('check',1800);
 console.log('Before and after',target,month(enlarged));
 await wait(2000);
 return month(enlarged)?.h>target.h*1.35;
}
shell('input','keyevent','KEYCODE_WAKEUP');shell('wm','dismiss-keyguard');
shell('settings','put','system','screen_off_timeout','1800000');
shell('settings','put','secure','long_press_timeout','1600');
shell('settings','put','system','show_touches','1');
shell('wm','size','720x1440');shell('wm','density','280');
adb('install','-t',apk);
shell('mkdir','-p','/sdcard/Download','/sdcard/Movies');
for(let i=0;i<2;i++){
 const target='/sdcard/Download/'+names[i];
 adb('push',path.join(out,samples[i][0]),target);
 shell('am','broadcast','-a','android.intent.action.MEDIA_SCANNER_SCAN_FILE','-d','file://'+target);
}
const before=await list(),entry=before&&pick(before,0);
if(entry){shell('input','tap',entry.x,entry.y-171);await shot('warm',8500);shell('input','keyevent','KEYCODE_BACK');await wait(2500)}
const listing=await list();
await shot('start');
const file='/sdcard/Movies/application-check.mp4';
begin=performance.now();
const movie=spawn('adb',['shell','screenrecord','--size','720x1440','--bit-rate','5800000','--time-limit','179',file],{stdio:'inherit'}),closed=once(movie,'close');
try{
 await wait(3600);
 trace.firstZoom=await open(0,listing);
 await input('back',{x:48,y:98},()=>shell('input','tap',48,98),1500);
 const after=await list();
 await shot('list');
 trace.secondZoom=await open(1,after);
 await shot('result');
}finally{let pid=shell('pidof','screenrecord');if(pid)shell('kill','-2',pid);await closed;adb('pull',file,path.join(out,'raw.mp4'));save()}
console.log('Results',trace.firstZoom,trace.secondZoom);
