import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawn} from 'node:child_process';
import {performance} from 'node:perf_hooks';
import {adb, shell, sleep, ui, match, mid, tap, until, connectPage, labels, photoTiles} from './android.mjs';

const out=path.resolve(process.argv[2]);
fs.mkdirSync(out,{recursive:true});
assert([shell('getprop','ro.kernel.qemu'),shell('getprop','ro.boot.qemu')].includes('1'),'Use a disposable Android emulator');
const cli=process.env.ADB||'adb';
const deviceVideo='/sdcard/Download/phoenix-workshop-capture.mp4';
const screenshot=name=>fs.writeFileSync(path.join(out,name+'.png'),execFileSync(cli,['exec-out','screencap','-p'],{maxBuffer:8e6}));
const page=await connectPage();
const evalJs=page.evaluate;
const clip=[];
const {url,agent}=await evalJs('({url:location.href,agent:navigator.userAgent})');
const browserBottom=Math.max(...(await until(()=>ui(),'Chrome accessibility bounds')).filter(n=>n.packageName==='com.android.chrome').map(n=>n.bottom));
const rows=()=>evalJs("Array.from(document.querySelectorAll('#jpgPdfList li[data-state=ready]'),el=>({id:el.dataset.imageId,name:el.querySelector('.png-pdf-name').textContent}))");
async function align(selector, y) {
  await evalJs(`(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();window.scrollTo({top:window.scrollY+r.top-${y},behavior:'instant'});})()`);
  await sleep(250);
}
async function point(selector,yFraction=0.5) {
  const b=await evalJs(`(()=>{const el=document.querySelector(${JSON.stringify(selector)});const r=el.getBoundingClientRect();return {left:r.left,top:r.top,width:r.width,height:r.height,scale:devicePixelRatio,vh:visualViewport.height}})()`);
  assert(b.width>0 && b.height>0,'Invisible '+selector);
  const p={x:Math.round((b.left+b.width/2)*b.scale),y:Math.round(browserBottom-b.scale*b.vh+(b.top+b.height*yFraction)*b.scale)};
  assert(p.x>0 && p.x<720 && p.y>45 && p.y<browserBottom,'Offscreen '+selector);
  return p;
}
async function viewNodes(test,label,seconds=22){return until(()=>{const ns=ui();if(test(ns))return ns;},label,seconds);}
const isViewer=()=>/PdfViewer|PdfActivity|PdfViewActivity/i.test(shell('dumpsys','activity','activities').split('\n').find(x=>/topResumedActivity|mResumedActivity/.test(x))||'');
const pdfs=()=>shell('ls','-1','/sdcard/Download').split('\n').filter(n=>/\.pdf$/i.test(n));
const priorPdfs=new Set(pdfs());
let origin,active,recorder,finishRecording;
const now=()=>(performance.now()-origin)/1000;
function markTap(p){active.touches.push({start:now(),at:p});tap(p);}
async function shot(label,caption,perform) {
  active={label,caption,start:now(),touches:[]};clip.push(active);
  await perform();active.end=now();console.log(label,(active.end-active.start).toFixed(2)+'s');
}
async function stop() {
  if(!recorder)return;
  const pid=shell('pidof','screenrecord');
  if(pid) shell('kill','-2',pid);
  await finishRecording;
  adb('pull',deviceVideo,path.join(out,'raw.mp4'));recorder=null;
}
try{
  // These two selected files and all gestures go through Android itself.
  await until(()=>evalJs("document.querySelector('#jpgPdfChoose')?.disabled===false"),'the live converter');
  await evalJs("document.addEventListener('change',e=>{if(e.target.type==='file')window.__capturedPhotos=Array.from(e.target.files);},{capture:true,once:true})");
  await evalJs("window.scrollTo({top:0,behavior:'instant'})");
  await sleep(250);
  const choose=await point('#jpgPdfChoose');
  origin=performance.now();
  recorder=spawn(cli,['shell','screenrecord','--size','720x1440','--bit-rate','6000000','--time-limit','170',deviceVideo],{stdio:['ignore','ignore','inherit']});
  finishRecording=new Promise((resolve,reject)=>{recorder.once('error',reject);recorder.once('close',resolve);});
  await until(()=>shell('pidof','screenrecord'),'Android screen recorder');
  await sleep(800);
  await shot('choose','Tap Choose JPG files.',async()=>{await sleep(1050);markTap(choose);await sleep(950);});
  const gallery=await viewNodes(ns=>photoTiles(ns).length===2,'Android photo picker');
  const more=mid(gallery.find(n=>match(n,/^More options$/i)));
  await shot('menu','Tap More options (⋮).',async()=>{await sleep(720);markTap(more);await sleep(550);});
  const menu=await viewNodes(ns=>ns.some(n=>match(n,/^Browse(?: files)?(?:…|\.\.\.)?$/i)),'Browse menu');
  const browse=mid(menu.find(n=>match(n,/^Browse(?: files)?(?:…|\.\.\.)?$/i)));
  await shot('browse','Tap Browse to open Files.',async()=>{await sleep(650);markTap(browse);await sleep(780);});
  const tile=(nodes,name)=>nodes.find(n=>n.description?.startsWith(name+',')) || nodes.find(n=>n.text===name);
  const files=await viewNodes(ns=>tile(ns,'materials.jpg') && tile(ns,'registration.jpg'),'both original JPEGs in Files');
  const firstTile=mid(tile(files,'materials.jpg')),secondTile=mid(tile(files,'registration.jpg'));
  await shot('select','Hold the materials list.\nTap the registration sheet.',async()=>{
    await sleep(750);const start=now();
    shell('input','swipe',String(firstTile.x),String(firstTile.y),String(firstTile.x),String(firstTile.y),'700');
    active.gesture=[{t:start,...firstTile},{t:start+.70,...firstTile}];
    await sleep(450);markTap(secondTile);await sleep(760);
  });
  const selected=await viewNodes(ns=>ns.some(n=>n.text==='2 selected')&&ns.some(n=>n.id==='action_menu_select'),'two selected files');
  const add=mid(selected.find(n=>n.id==='action_menu_select'));
  await shot('add','Tap Select.',async()=>{await sleep(620);markTap(add);await sleep(850);});
  const before=await until(async()=>{const rs=await rows();return rs.length===2 && rs;},'two prepared JPGs in the converter');
  assert.deepEqual(before.map(r=>r.name),['materials.jpg','registration.jpg']);
  await align('#jpgPdfList',66);
  const source=await point('#jpgPdfList li:nth-child(2) canvas'),dest=await point('#jpgPdfList li:first-child canvas',0.25);
  // Observe the actual touch timing for the touch marker added during encoding.
  await evalJs(`(()=>{window.__workshopTouch=[];for(const type of ['touchstart','touchmove','touchend']) addEventListener(type,e=>{const t=e.changedTouches[0];if(t)window.__workshopTouch.push([e.timeStamp,t.clientX,t.clientY]);},{capture:true,passive:true});})()`);
  await shot('drag','Hold the registration photo.\nDrag it to Page 1.',async()=>{
    await sleep(1000);const start=now();
    shell('input','draganddrop',String(source.x),String(source.y),String(dest.x),String(dest.y),'1120');
    const samples=await evalJs('window.__workshopTouch');
    assert(samples.length>=4,'Android did not deliver a continuous touch gesture');
    const [t0,x0,y0]=samples[0],scale=await evalJs('devicePixelRatio');
    active.gesture=samples.map(([t,x,y])=>({t:start+(t-t0)/1000,x:source.x+scale*(x-x0),y:source.y+scale*(y-y0)}));
    const after=await rows();assert.deepEqual(after.map(r=>r.id),before.map(r=>r.id).reverse());
    await sleep(1500);
  });
  screenshot('order');
  for(let attempt=0;attempt<2;attempt++) {
    await align('#jpgPdfBuild',190);
    const build=await point('#jpgPdfBuild');
    await shot('create','Tap Create PDF.',async()=>{await sleep(930);markTap(build);await sleep(1050);});
    const result=await until(()=>evalJs(`(()=>{if(!document.querySelector('#jpgPdfDownload').hidden)return 'ready';
      const e=document.querySelector('#jpgPdfError');return e&&!e.hidden&&e.textContent.trim()||false;})()`),'the generated download',40);
    if(result==='ready') break;
    if(attempt===1) throw new Error('The published converter reported '+result);
    console.log('Retrying the native Create PDF button after:',result);
    clip.pop();
    await sleep(900);
  }
  const download=await point('#jpgPdfDownload');
  await shot('download','Tap Download PDF.',async()=>{await sleep(930);markTap(download);await sleep(850);});
  let ns=await until(()=>ui(),'Android download screen');
  if(!isViewer()){
    const confirmation=ns.find(n=>match(n,/^(Download|Download again|Open)$/i) && n.packageName!=='com.android.systemui');
    if(confirmation) {await shot('confirm','Open the saved PDF.',async()=>{await sleep(450);markTap(mid(confirmation));await sleep(650);});}
  }
  const file=await until(()=>pdfs().find(name=>!priorPdfs.has(name)),'a new PDF in Android Downloads',25);
  if(!isViewer()) {
    // Use the native Downloads listing if this version of Chrome stays on the page.
    shell('am','start','-W','-a','android.intent.action.VIEW_DOWNLOADS');
    ns=await viewNodes(nodes=>nodes.some(n=>n.text===file),'the saved file in Downloads');
    const saved=mid(ns.find(n=>n.text===file));
    await shot('open','In Downloads, open the saved PDF.',async()=>{await sleep(600);markTap(saved);await sleep(700);});
  }
  await until(isViewer,'the native PDF viewer');
  // Drive exposes a page label until its text extractor finishes. An image-only
  // PDF can then have an empty description; the numbered page boxes still exist.
  const pageBoxes=nodes=>nodes.filter(n=>n.className==='android.view.ViewGroup' && !n.id &&
    n.packageName==='com.google.android.apps.docs' && n.right-n.left>=480 && n.right-n.left<720 && n.bottom-n.top>100
  ).sort((a,b)=>a.top-b.top);
  const first=await viewNodes(nodes=>pageBoxes(nodes).length===2,'the two rendered PDF page boxes');
  const firstPageTwo=pageBoxes(first)[1].top;
  await shot('pages','Swipe up to page 2.\nLook for “Materials list.”',async()=>{
    await sleep(1530);const start=now();shell('input','swipe','380','1170','380','485','640');
    active.gesture=[{t:start,x:380,y:1170},{t:start+.64,x:380,y:485}];await sleep(2180);
  });
  const last=await viewNodes(nodes=>pageBoxes(nodes).length>0,'the PDF pages after the swipe');
  assert(pageBoxes(last).at(-1).top < firstPageTwo-180,'Page two did not move into view');
  screenshot('result');
  await sleep(250);
  await stop();
  // adb shell uses a remote shell. Pass the exact system-created name through a quoted path.
  assert(/^[\w ().-]+\.pdf$/i.test(file),'Unexpected download filename');
  adb('pull','/sdcard/Download/'+file,path.join(out,'saved.pdf'));
  fs.writeFileSync(path.join(out,'take.json'),JSON.stringify({url,agent,android:shell('getprop','ro.build.version.release'),recordedAt:new Date().toISOString(),clip},null,2));
}catch(err){
  try {
    screenshot('failure');
    console.error('Converter messages:',await evalJs("Array.from(document.querySelectorAll('#jpgPdfError,.png-pdf-message'),el=>el.textContent)"));
    console.error('Selected photo reads:',await evalJs("Promise.all((window.__capturedPhotos||[]).map(async f=>{try{return [f.name,f.size,(await f.arrayBuffer()).byteLength]}catch(e){return [f.name,e.name,e.message]}}))"));
    console.error(labels(ui()).slice(0,30));
  }catch{}
  throw err;
}finally{try{if(recorder)await stop();}finally{page.close();}}
