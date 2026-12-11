import assert from 'node:assert/strict';
import {execFileSync, spawn} from 'node:child_process';
import {once} from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';

const out = path.resolve(process.argv[2]);
const udid = process.env.IPHONE_UDID;
const converter = 'https://phcode.dev/tools/jpg-to-pdf.html';
const elementKey = 'element-6066-11e4-a52e-4f735466cecf';
const trace = {url: converter, recordedAt: new Date().toISOString(), events: []};
let session, movie, movieDone, origin, context, webContext;

function sim(...args) {
  return execFileSync('xcrun', ['simctl', ...args], {encoding:'utf8', timeout:40000}).trim();
}
const clock = () => origin ? (performance.now() - origin) / 1000 : 0;
function mark(label, info = {}) {
  const event = {label, at:clock(), ...info};
  trace.events.push(event);
  fs.writeFileSync(path.join(out, 'take.json'), JSON.stringify(trace, null, 2));
  console.log(label, JSON.stringify(info));
}
async function request(method, route, body, timeout = 50000) {
  const response = await fetch('http://127.0.0.1:4723' + route, {
    method, headers:{'Content-Type':'application/json'},
    body:body === undefined ? undefined : JSON.stringify(body), signal:AbortSignal.timeout(timeout)
  });
  const {value} = await response.json();
  if (!response.ok) throw Error(method + ' ' + route + ': ' + JSON.stringify(value).slice(0,1400));
  return value;
}
const call = (method, route, body) => request(method,'/session/'+session+route,body);
const execute = (script,...args) => call('POST','/execute/sync',{script,args});
async function switchTo(name) {
  if (context !== name) { await call('POST','/context',{name}); context = name; }
}
async function web(script,...args) {
  await switchTo(webContext);
  return execute(script,...args);
}
async function findNative(predicate, timeout = 6000) {
  await switchTo('NATIVE_APP');
  const deadline = Date.now() + timeout;
  do {
    const elements = await call('POST','/elements',{using:'-ios predicate string',value:predicate});
    if (elements.length) return elements[0][elementKey];
    if (!timeout) break;
    await wait(180);
  } while (Date.now() < deadline);
}
function labelPredicate(name, begins = false) {
  const op = begins ? 'BEGINSWITH[c]' : '==[c]';
  return 'visible == 1 AND (label ' + op + ' ' + JSON.stringify(name) + ' OR name ' + op + ' ' + JSON.stringify(name) + ')';
}
async function named(label, timeout, begins = false) { return findNative(labelPredicate(label,begins),timeout); }
async function coordinate(element) {
  const r = await call('GET','/element/'+element+'/rect');
  return {x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)};
}
async function action(items) {
  return call('POST','/actions',{actions:[{type:'pointer',id:'reader',parameters:{pointerType:'touch'},actions:items}]});
}
const move = (point, duration=0) => ({type:'pointerMove',origin:'viewport',...point,duration});
const down = {type:'pointerDown',button:0}, up = {type:'pointerUp',button:0};
const pause = duration => ({type:'pause',duration});
async function tap(element, label) {
  assert(element,'Missing control for '+label);
  await switchTo('NATIVE_APP');
  const point = await coordinate(element);
  mark(label,{point});
  await action([move(point),down,pause(110),up]);
  mark(label+'-after');
}
async function required(label, event=label, timeout=7000, begins=false) {
  await tap(await named(label,timeout,begins),event);
}
function screenshot(label) {
  sim('io',udid,'screenshot',path.join(out,label+'.png'));
}
async function snapshot(label) {
  await switchTo('NATIVE_APP');
  screenshot(label);
  fs.writeFileSync(path.join(out,label+'.xml'),await call('GET','/source'));
  mark(label);
}
async function position(selector, block='center') {
  await web('document.querySelector(arguments[0]).scrollIntoView({block:arguments[1],behavior:"instant"})',selector,block);
  await wait(700);
}
async function sceneTap(label, event) {
  await required(label,event);
  await wait(550);
}
async function pageOrder() {
  return web('return Array.from(document.querySelectorAll("#jpgPdfList .png-pdf-name"),e=>e.textContent)');
}
async function findDownload() {
  const deviceData = path.join(os.homedir(),'Library/Developer/CoreSimulator/Devices',udid,'data');
  const deadline=Date.now()+30000;
  while (Date.now()<deadline) {
    const found=execFileSync('find',[deviceData,'-iname','images*.pdf','-type','f'],{encoding:'utf8'}).trim().split('\n')
      .find(file=>file && fs.statSync(file).size>1000 && fs.readFileSync(file).subarray(0,5).toString() === '%PDF-');
    if(found) { fs.copyFileSync(found,path.join(out,'saved.pdf')); return; }
    await wait(600);
  }
  throw Error('Could not locate the Safari download on this simulator');
}

try {
  const caps={platformName:'iOS',browserName:'Safari','appium:automationName':'XCUITest','appium:udid':udid,
    'appium:deviceName':'iPhone','appium:safariInitialUrl':converter,'appium:noReset':true,
    'appium:newCommandTimeout':150,'appium:wdaLaunchTimeout':130000,'appium:webviewConnectTimeout':20000};
  const created=await request('POST','/session',{capabilities:{alwaysMatch:caps,firstMatch:[{}]}},280000);
  session=created.sessionId;
  const contexts=await call('GET','/contexts');
  webContext=contexts.find(c=>c.startsWith('WEBVIEW'));
  assert(webContext,'Safari web context missing: '+JSON.stringify(contexts));
  trace.ios=created.capabilities.platformVersion;
  trace.agent=await web('return navigator.userAgent');
  assert.equal(await web('return location.origin+location.pathname'),converter);
  await switchTo('NATIVE_APP');
  trace.screen=await call('GET','/window/rect');
  // Keep unrelated first-run dialogs and the scroll to the converter out of the take.
  await position('#jpgPdfChoose');
  await snapshot('ready');
  origin=performance.now();
  movie=spawn('xcrun',['simctl','io',udid,'recordVideo','--codec=h264','--force',path.join(out,'raw.mp4')],{stdio:['ignore','ignore','inherit']});
  movieDone=once(movie,'close');
  await wait(1800);
  await sceneTap('Choose JPG files','choose');
  await snapshot('menu');
  await sceneTap('Choose Files','choose-files');
  await snapshot('picker');
  if (!(await named('Workshop',0,true))) {
    if (!(await named('On My iPhone',0,true))) {
      await sceneTap('Browse','browse');
      if (!(await named('On My iPhone',700,true)) && !(await named('Workshop',0,true))) await sceneTap('Browse','locations');
    }
    if (!(await named('Workshop',350,true))) await required('On My iPhone','on-my-iphone',4000,true);
  }
  await required('Workshop','folder',7000,true);
  await wait(750);
  await snapshot('photos');
  await required('materials','materials',7000,true);
  await wait(450);
  await required('registration','registration',5500,true);
  await wait(450);
  await snapshot('selection');
  const open=await named('Open',1000) || await named('Done',500) || await named('Add',500);
  await tap(open,'open-jpgs');
  await wait(1200);
  let names=await pageOrder();
  assert.deepEqual(names.map(n=>n.toLowerCase()),['materials.jpg','registration.jpg']);
  await position('#jpgPdfList');
  // Calibrate against the same visible filename in the DOM and native screen.
  const geometry=await web('const pts=Array.from(document.querySelectorAll("#jpgPdfList li"),li=>{const rect=s=>{const r=li.querySelector(s).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}};return {name:rect(".png-pdf-name"),thumb:rect(".png-pdf-preview")}}); return {pts,scale:window.visualViewport.scale}');
  const reference=await named('registration.jpg',5000);
  assert(reference,'Visible registration filename required to align touch');
  const actual=await coordinate(reference);
  const [first,second]=geometry.pts;
  const scale=geometry.scale;
  const native=point=>({x:Math.round(actual.x+(point.x-second.name.x)*scale),
    y:Math.round(actual.y+(point.y-second.name.y)*scale)});
  // DOM headings may occupy more width than their native text, but their
  // vertical centres agree. The viewport starts at the screen's left edge.
  const start=native(second.thumb), end=native(first.thumb);
  start.x=end.x=Math.round(second.thumb.x*scale);
  end.y-=12;
  await snapshot('before-drag');
  mark('drag',{start,end});
  await action([move(start),down,pause(580),move(end,850),pause(180),up]);
  mark('drag-after');
  await wait(650);
  assert.deepEqual((await pageOrder()).map(n=>n.toLowerCase()),['registration.jpg','materials.jpg']);
  await snapshot('after-drag');
  await position('#jpgPdfBuild');
  await sceneTap('Create PDF','create');
  await sceneTap('Download PDF','download-pdf');
  await snapshot('download-confirmation');
  const confirm=await named('Download',4200);
  if(confirm) await tap(confirm,'confirm-download');
  await findDownload();
  mark('file-saved');
  // Files > Recents is an accessible route to the actual Safari download.
  await execute('mobile: launchApp',{bundleId:'com.apple.DocumentsApp'});
  const intro=await named('Continue',1200); if(intro) await tap(intro,'files-continue');
  await snapshot('files-start');
  await sceneTap('Recents','recents');
  await wait(950);
  await snapshot('files-recents');
  let pdf=await findNative('visible == 1 AND type == "XCUIElementTypeCell" AND label BEGINSWITH[c] "images"',5500);
  if(!pdf) {
    await sceneTap('Browse','files-browse');
    if(!await named('Downloads',500,true)) {
      if(!await named('On My iPhone',400,true)) await sceneTap('Browse','files-locations');
      await required('On My iPhone','files-local',5000,true);
    }
    await required('Downloads','downloads-folder',4000,true);
    await snapshot('downloads-list');
    pdf=await named('images',6000,true);
  }
  await tap(pdf,'open-pdf');
  await wait(2300);
  await snapshot('pdf-first');
  const {width,height}=trace.screen;
  const from={x:Math.round(width*.50),y:Math.round(height*.72)};
  const to={x:from.x,y:Math.round(height*.26)};
  mark('swipe',{start:from,end:to});
  await action([move(from),down,pause(100),move(to,640),up]);
  await wait(1250);
  await snapshot('pdf-second');
  await wait(1000);
  mark('complete');
} catch(error) {
  console.error(error.stack);
  process.exitCode=1;
  try{await snapshot('failure')}catch{try{screenshot('failure')}catch{}}
} finally {
  if(movie && movie.exitCode===null) { movie.kill('SIGINT'); await movieDone; }
  if(session) await call('DELETE','').catch(()=>{});
}
