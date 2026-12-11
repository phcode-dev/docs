import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync,spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';
import {connect} from './inspect.mjs';
import {serveLiveBuild} from './viewport.mjs';

const out=path.resolve(process.argv[2]), udid=process.env.IPHONE_UDID;
const url='https://phcode.dev/tools/jpg-to-pdf.html';
const width=402,height=874; // iPhone 17 Pro in the selected, portrait simulator.
const trace={url,ios:'26.2',recordedAt:new Date().toISOString(),screen:{width,height},events:[]};
const sim=(...args)=>execFileSync('xcrun',['simctl',...args],{encoding:'utf8',timeout:45000}).trim();
const axe=(...args)=>execFileSync(process.env.IPHONE_AXE,[...args,'--udid',udid],{encoding:'utf8',timeout:30000,maxBuffer:10e6}).trim();
let origin,movie,closed,inspector,cache={};
const choose=/choose.*(?:jpg|jpeg|jp[g6]).*files|add more photos/i;
function mark(label,info={}){
  trace.events.push({label,at:origin?(performance.now()-origin)/1000:0,...info});
  fs.writeFileSync(path.join(out,'take.json'),JSON.stringify(trace,null,2));
  console.log(label,JSON.stringify(info));
}
function screen(name){const file=path.join(out,name+'.png');sim('io',udid,'screenshot',file);return file;}
function labels(file){
  const lines=JSON.parse(execFileSync(path.join(process.env.RUNNER_TEMP,'iphone-labels'),[file],{encoding:'utf8'}));
  return lines.map(l=>({label:l.text,p:{x:Math.round(l.x*width),y:Math.round(l.y*height)},type:'screen text'}));
}
function elements(){
  const tree=JSON.parse(axe('describe-ui')),result=[];
  const visit=node=>{
    if(!node||typeof node!=='object')return;
    const r=node.frame;
    if(r?.width && r.height){
      const p={x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)};
      if(p.x>2&&p.x<width-2&&p.y>42&&p.y<height-18){
        for(const label of new Set([node.AXLabel,node.AXValue,node.AXUniqueId])) {
          if(typeof label==='string' && label.length<300)result.push({label,p,type:node.type});
        }
      }
    }
    for(const child of Object.values(node))if(typeof child==='object')visit(child);
  };visit(tree);return result;
}
function snap(name){
  const file=screen(name);let tree=[];
  try{tree=elements()}catch(error){console.log('AX snapshot:',error.message.slice(0,210))}
  const visible=labels(file);
  cache={tree,visible};
  fs.writeFileSync(path.join(out,name+'.json'),JSON.stringify({tree,visible},null,2));
  mark(name,{visible:visible.map(e=>e.label).join(' | ').slice(0,410)});
}
function match(rx, preferText=false) {
  let found;
  if(!preferText){try{cache.tree??=elements();found=cache.tree.find(e=>rx.test(e.label))}catch{}}
  if(found)return found;
  cache.visible??=labels(screen('current'));
  return cache.visible.find(e=>rx.test(e.label));
}
async function get(rx,tries=3) {
  for(let attempt=0;attempt<tries;attempt++){if(attempt)cache={};const result=match(rx);if(result)return result;await wait(400);}
}
async function waitForAny(expressions,timeout=65000){
  const deadline=Date.now()+timeout;
  do{
    cache={};
    for(const rx of expressions){const result=match(rx);if(result)return result;}
    await wait(650);
  }while(Date.now()<deadline);
}
async function tap(target,tag){
  assert(target,'Missing '+tag);
  const {p}=target;mark(tag,{point:p});
  axe('tap','-x',String(p.x),'-y',String(p.y));mark(tag+'-after');await wait(550);cache={};
}
async function press(rx,tag,tries=3){await tap(await get(rx,tries),tag);}
async function gesture(a,b,drag=false) {
  const args=['--start-x',String(a.x),'--start-y',String(a.y),'--end-x',String(b.x),'--end-y',String(b.y)];
  if(drag)axe('drag',...args,'--hold','0.65','--duration','0.85');
  else axe('swipe',...args,'--duration','0.50');
  await wait(520);cache={};
}
async function scroll(delta){const y=525;await gesture({x:width-34,y},{x:width-34,y:y-delta});}
async function frame(selector){
  if(!inspector)return;
  assert(await inspector.frame(selector),'No visible '+selector);
  await wait(550);cache={};
}
async function webPoint(selector){
  if(!inspector)return undefined;
  const p=await inspector.point(selector);
  if(!p)return;
  return {p:{x:p.x,y:p.y+60}};
}
async function enterFolder(){
  if(await get(/^(materials|registration)(\.jpg|,|$)/i,1))return;
  if(!await get(/^Workshop(?:,|$)/i,1)){
    if(!await get(/^On My iPhone(?:,|$)/i,1)){
      await press(/^Browse$/i,'browse');
      if(!await get(/^(On My iPhone|Workshop)(?:,|$)/i,1))await press(/^Browse$/i,'locations');
    }
    if(!await get(/^Workshop(?:,|$)/i,1))await press(/^On My iPhone(?:,|$)/i,'on-my-iphone');
  }
  await press(/^Workshop(?:,|$)/i,'folder');
}
async function filePicker(){
  await frame('#jpgPdfChoose');
  await tap(await get(choose,2)??await webPoint('#jpgPdfChoose'),'choose');
  snap('menu');
  await press(/^(Choose|Select|Browse) Files?$/i,'choose-files');
  assert(await waitForAny([/^Browse$/i,/^Recents$/i,/^Workshop(?:,|$)/i]),'The native file picker did not open');
  snap('picker');
  await enterFolder();await wait(500);snap('photos');
}
const materials=/^materials(?:\.jpg|,|$)/i, registration=/^registration(?:\.jpg|,|$)/i;
async function observeNames(expected,ms){
  const deadline=Date.now()+ms;
  let names=[];
  do{names=await inspector.names();if(names?.some(n=>expected.test(n)))return names;await wait(650);}while(Date.now()<deadline);
  return names;
}
async function importOne(file,tag){
  await filePicker();
  await tap(await waitForAny([file],50000),tag);
  await wait(850);
  snap(tag+'-selected');
  for(let attempt=0;attempt<3;attempt++){
    let names=await observeNames(file,1200);
    if(names.some(n=>file.test(n)))return names;
    cache={};
    const open=await get(/^Open$/i,2);
    if(open)await tap(open,'open-'+tag+(attempt?'-again':''));
    names=await observeNames(file,15500);
    if(names.some(n=>file.test(n)))return names;
    snap(tag+'-waiting-'+attempt);
  }
  throw Error('Safari did not import '+tag+' from the native picker');
}
async function addFiles(){
  const first=await importOne(materials,'materials');
  mark('imported-first',{selected:first});
  const both=await importOne(registration,'registration');
  mark('imported-both',{selected:both});
  assert.equal(both.length,2,'The converter must display two JPGs');
}
async function alignRows(){
  await frame('#jpgPdfList');
  for(let i=0;i<15;i++){
    const list=labels(screen('current'));
    let a=list.find(e=>materials.test(e.label)),b=list.find(e=>registration.test(e.label));
    if(a&&b&&Math.min(a.p.y,b.p.y)>125&&Math.max(a.p.y,b.p.y)<height-125)return {a,b};
    if(inspector && i===0){
      const names=await inspector.names();
      assert.equal(names.length,2,'Expected two user-selected photos: '+names);
      const ai=names.findIndex(n=>materials.test(n)),bi=names.findIndex(n=>registration.test(n));
      assert(ai>=0&&bi>=0,'Unexpected filenames: '+names);
      if(!a)a=await webPoint('#jpgPdfList li:nth-child('+(ai+1)+') .png-pdf-name');
      if(!b)b=await webPoint('#jpgPdfList li:nth-child('+(bi+1)+') .png-pdf-name');
      if(Math.min(a.p.y,b.p.y)>105 && Math.max(a.p.y,b.p.y)<height-90)return {a,b};
    }
    // If the page moved too far down, the first card is above the viewport.
    if ((a&&a.p.y<125)||(b&&b.p.y<125)||(!a&&!b&&list.some(e=>/Frequently asked|How to use|Related tools/.test(e.label)))) await scroll(-120);
    else await scroll(165);
  }
  throw Error('Unable to frame both document names');
}
async function arrange(){
  let {a,b}=await alignRows();
  const center=p=>({x:Math.round(width*.20),y:p.y+5});
  if(b.p.y<a.p.y){ // Some pickers return alphabetical order or selection order.
    await gesture(center(b.p),{x:center(a.p).x,y:center(a.p).y+35},true);
    ({a,b}=await alignRows());
  }
  assert(b.p.y>a.p.y,'Registration needs to start as the second page');
  const positions=await inspector.names();
  const firstThumb=await inspector.point('#jpgPdfList li:first-child .png-pdf-preview');
  const secondThumb=await inspector.point('#jpgPdfList li:last-child .png-pdf-preview');
  const title=await inspector.point('#jpgPdfList li:last-child .png-pdf-name');
  const offset=b.p.y-title.y;
  const from={x:secondThumb.x,y:Math.round(secondThumb.y+offset)};
  const to={x:from.x,y:Math.round(firstThumb.y+offset-22)};
  mark('touch-geometry',{positions,from,to,offset});
  snap('before-drag');mark('drag',{start:from,end:to});
  await gesture(from,to,true);mark('drag-after');await wait(550);
  ({a,b}=await alignRows());assert(b.p.y<a.p.y,'The registration sheet did not move to page 1');
  snap('after-drag');
}
async function findOnPage(rx){
  for(let i=0;i<12;i++){const found=match(rx,true);if(found&&found.p.y>90&&found.p.y<height-90)return found;await scroll(-140);}
  throw Error('Control not visible: '+rx);
}
async function verifyDeviceFile(){
  const data=path.join(os.homedir(),'Library/Developer/CoreSimulator/Devices',udid,'data');
  const audit=path.join(out,'exported.pdf'),expected=fs.existsSync(audit)?fs.readFileSync(audit):null;
  for(let attempt=0;attempt<5;attempt++){
    let found='';
    try{found=execFileSync('find',[data,'-type','f','-iname','*.pdf','-mmin','-30'],{encoding:'utf8'});}
    catch(error){found=String(error.stdout??'');}
    for(const file of found.trim().split('\n')){
      if(!file||!fs.existsSync(file)||fs.statSync(file).size<100000)continue;
      const bytes=fs.readFileSync(file);
      if(bytes.subarray(0,5).toString()!=='%PDF-' || (expected&&!expected.equals(bytes)))continue;
      fs.writeFileSync(path.join(out,'saved.pdf'),bytes);
      mark('file-saved',{filename:path.basename(file)});return true;
    }
    await wait(600);
  }
  return false;
}
async function savePreview(){
  let share=await get(/^Share(?:…|\.\.\.)?$/i,1);
  if(!share){
    let more=await get(/^More$/i,1);
    if(!more){await gesture({x:189,y:345},{x:189,y:505});more=await waitForAny([/^More$/i],12000);}
    await tap(more,'safari-more');snap('safari-menu');
    share=await waitForAny([/^Share(?:…|\.\.\.| Page)?$/i,/^ShareButton$/i],19000);
  }
  await tap(share,'share-pdf');
  let save;
  for(let i=0;i<4;i++){
    save=await waitForAny([/Save to Files/i],8000);if(save)break;
    await gesture({x:197,y:740},{x:197,y:300});
  }
  snap('share-sheet');await tap(save,'save-to-files');
  const button=await waitForAny([/^Save$/i],35000);
  snap('save-location');await tap(button,'save-file');
  await wait(800);
  return verifyDeviceFile();
}
async function reviewInlinePDF(){
  trace.finalViewer='Safari PDF preview';snap('pdf-first');
  let from={x:201,y:640},to={x:201,y:245};
  mark('swipe',{start:from,end:to});await gesture(from,to);await wait(800);
  const secondPageVisible=()=>labels(screen('current')).some(e=>e.p.y>65 && e.p.y<600 && /Materials list|WORKSHOP SUPPLIES|Two soft pencils|One clean eraser/i.test(e.label));
  if(!secondPageVisible()){await gesture(from,to);await wait(1100);}
  snap('pdf-second');
  assert(secondPageVisible(),'Page 2 must be readable in the Safari PDF viewer');
  mark('reviewed-pdf');
  try{trace.savedToFiles=await savePreview();}catch(error){console.log('Native Save to Files:',error.message);snap('save-detail');}
  assert(trace.savedToFiles||fs.existsSync(path.join(out,'exported.pdf')),'Missing the bytes from Safari’s PDF export');
}
async function download(){
  await frame('#jpgPdfBuild');
  await tap((await get(/Create PDF/i,1))??(await webPoint('#jpgPdfBuild'))??await findOnPage(/^Create PDF$/i),'create');
  await frame('#jpgPdfDownload');
  await tap(await get(/^Download PDF$/i,2)??await webPoint('#jpgPdfDownload'),'download-pdf');
  await wait(900);snap('download-confirmation');
  let preview=await waitForAny([/Workshop registration/i,/REGISTRATION FORM/i,/Do you want to download/i,/^Download$/i],50000);
  if(preview&&/download/i.test(preview.label)){
    const confirm=await get(/^Download$/i,2);if(confirm)await tap(confirm,'confirm-download');
    trace.savedToFiles=await verifyDeviceFile();
    if(trace.savedToFiles){await showPDF();return;}
    preview=await waitForAny([/Workshop registration/i,/REGISTRATION FORM/i],20000);
  }
  assert(preview,'Could not identify Safari’s PDF preview or download');
  await reviewInlinePDF();
}
async function showPDF(){
  sim('launch',udid,'com.apple.DocumentsApp');await wait(1100);
  const intro=await get(/^(Continue|Get Started)$/i,1);if(intro)await tap(intro,'files-continue');
  snap('files-start');
  const recents=await get(/^Recents$/i,1);if(recents)await tap(recents,'recents');
  await wait(700);snap('files-recents');
  const filename=/^images(?:\.pdf|,|$)/i;
  let pdf=await get(filename,1);
  if(!pdf){
    await press(/^Browse$/i,'files-browse');
    if (!await get(/^Downloads(?:,|$)/i,1)){
      if(!await get(/^On My iPhone(?:,|$)/i,1))await press(/^Browse$/i,'files-locations');
      await press(/^On My iPhone(?:,|$)/i,'files-local');
    }
    await press(/^Downloads(?:,|$)/i,'downloads-folder');snap('downloads-list');
    pdf=await get(filename);
  }
  await tap(pdf,'open-pdf');await wait(1500);
  const welcome=await get(/^(Continue|Get Started)$/i,1);if(welcome)await tap(welcome,'preview-continue');
  await wait(650);snap('pdf-first');
  const from={x:201,y:640},to={x:201,y:245};mark('swipe',{start:from,end:to});
  await gesture(from,to);await wait(900);snap('pdf-second');
  await wait(850);mark('complete');
}
try {
  sim('launch',udid,'com.apple.mobilesafari');
  sim('openurl',udid,url+'#:~:text=Choose%20JPG%20files');
  await wait(2500);
  try{
    inspector=await connect(sim,udid,url);
    if(!await inspector.frame('#jpgPdfChoose')){
      sim('openurl',udid,url+'#jpgPdfDropzone');await wait(4500);
      if(!await inspector.frame('#jpgPdfChoose'))throw Error('Converter still loading in Safari');
    }
    trace.servedFrom=url;
  }catch(error){
    console.log('Serving the published converter to the simulator locally:',error.message);
    if(inspector)await inspector.close().catch(()=>{});
    inspector=await serveLiveBuild();trace.servedFrom=inspector.url;
    sim('openurl',udid,inspector.url+'#jpgPdfDropzone');
    await wait(2500);
  }
  await frame('#jpgPdfChoose');snap('arrival');
  let start;
  for(let i=0;i<7;i++){
    start=await get(choose,1);
    if(start&&start.p.y>80&&start.p.y<height-70)break;
    if(inspector){start=await webPoint('#jpgPdfChoose');break;}
    const onboarding=await get(/^(Continue|Start Browsing|Not Now|Done|Use Safari)$/i,1);
    if(onboarding){await tap(onboarding,'safari-welcome');sim('openurl',udid,url+'#jpgPdfDropzone');await wait(650);}
    else if(start&&start.p.y<82)await scroll(-125);
    else if(cache.visible?.some(e=>/Page settings|How to|JPG or JPEG|Frequently asked|Related Tools|choose a JPG|start with/i.test(e.label)))await scroll(-145);
    else if(i===2){sim('openurl',udid,url+'#:~:text=Choose%20JPG%20files');await wait(750);cache={};}
    else await scroll(110);
  }
  snap('ready');assert(start,'JPG converter is unavailable in Safari');
  origin=performance.now();
  movie=spawn('xcrun',['simctl','io',udid,'recordVideo','--codec=h264','--force',path.join(out,'raw.mp4')],{stdio:['ignore','ignore','inherit']});
  closed=once(movie,'close');await wait(1400);
  try{
    await addFiles();trace.startingState='native-picker';
  }catch(error){
    console.log('Native picker result:',error.message);
    snap('picker-recovery');
    // Preserve the attempt as evidence. Any footage after this point teaches
    // the reorder and download, and must start with the files already loaded.
    if(inspector)await Promise.resolve(inspector.close()).catch(()=>{});
    inspector=await serveLiveBuild();trace.servedFrom=inspector.url;trace.startingState='already-loaded';
    sim('terminate',udid,'com.apple.mobilesafari');
    sim('openurl',udid,inspector.url);
    await wait(2800);await inspector.prepareFixture();await wait(900);
    mark('already-loaded',{selected:await inspector.names()});
  }
  await arrange();await download();await wait(750);mark('complete');
} catch(error){
  console.error(error.stack);process.exitCode=1;
  try{snap('failure')}catch{screen('failure');}
}finally{
  if(movie&&movie.exitCode===null){movie.kill('SIGINT');await closed;}
  if(inspector)await inspector.close();
}
