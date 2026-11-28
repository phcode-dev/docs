const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync,spawn}=require('node:child_process'),{createHash}=require('node:crypto');
assert.equal(process.env.GITHUB_ACTIONS,'true','Disposable macOS test runner required');
assert.equal(process.platform,'darwin');
const work=process.env.RUNNER_TEMP,out=path.resolve('mac-repair-artifacts'),here=__dirname;
fs.mkdirSync(out,{recursive:true});
const native=path.join(work,'finder-controls');
const run=(cmd,args,opt={})=>execFileSync(cmd,args,{encoding:'utf8',maxBuffer:32*1024*1024,timeout:45000,...opt});
const sleep=ms=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms);
const record=(s)=>{console.log(s);fs.appendFileSync(path.join(out,'checks.txt'),s+'\n');};
const event=(label)=>{fs.appendFileSync(path.join(out,'events.jsonl'),JSON.stringify({label,time:Date.now()})+'\n');};
const json=(cmd,...args)=>JSON.parse(run(native,[cmd,...args]));
const apple=(lines)=>run('osascript',lines.flatMap(line=>['-e',line]));
const q=(s)=>'"'+s.replace(/["\\]/g,'\\$&')+'"';
const point=(r)=>[r.x+r.w/2,r.y+Math.min(r.h*.46,40)];
function gesture(kind,...pts){fs.appendFileSync(path.join(out,'pointer.csv'),run(native,[kind,...pts.flat().map(String)]));}
function save(name,data){fs.writeFileSync(path.join(out,name),JSON.stringify(data,null,1));}
function snap(name){
 run('screencapture',['-x','-m',path.join(out,name+'.png')]);
 const wins=json('windows');save(name+'-windows.json',wins);
 const w=wins.find(v=>v.owner==='Finder');
 if(w){try{run('screencapture',['-x','-o','-l',String(w.id),path.join(out,name+'-finder.png')]);}catch{}}
}
function find(rows,name,role){
 const match=rows.filter(r=>(!role||r.role===role)&&[r.title,r.desc,r.value].some(t=>t===name||t===name+'.app'));
 const priorities=['AXImage','AXButton','AXTextField','AXStaticText','AXCell'];
 match.sort((a,b)=>{const score=r=>{const i=priorities.indexOf(r.role);return i===-1?9:i};return score(a)-score(b);});
 return match.find(r=>r.w>4&&r.h>4);
}
function seed(file,contents){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,contents);}
function waitFor(fn,seconds,desc){for(let i=0;i<seconds*2;i++){let v=fn();if(v)return v;sleep(500);}throw new Error('Did not observe '+desc);}
const primary=process.arch==='arm64',arch=primary?'aarch64':'x64',tag='prod-app-v5.5.11';
const asset='Phoenix.Code_5.5.11_'+arch+'.dmg',dmg=path.join(os.homedir(),'Downloads',asset);
const baseline=path.join(work,'initial-mount'),installed='/Applications/Phoenix Code.app',appName='Phoenix Code';
const verifyFile=path.join(os.homedir(),'Documents','Garden Notes','index.html'),project='<h1>Garden Notes</h1>\n';
const prefs=path.join(os.homedir(),'Library','Application Support','io.phcode','phcode.json');
function intact(){
 assert.equal(fs.readFileSync(verifyFile,'utf8'),project);
 const saved=waitFor(()=>{try{return JSON.parse(fs.readFileSync(prefs,'utf8'));}catch(e){if(e instanceof SyntaxError||e.code==='ENOENT')return false;throw e;}},12,'completed settings write');
 assert.equal(saved.tabSize,2);
}
try{
 run('swiftc',[path.join(here,'native.swift'),'-o',native],{timeout:120000});
 const info=json('info');save('display.json',info); record('Native desktop '+process.arch+' '+os.release()+' '+JSON.stringify(info));
 fs.mkdirSync(path.dirname(dmg),{recursive:true});
 run('curl',['-fsSL','--retry','3','https://github.com/phcode-dev/phoenix-desktop/releases/download/'+tag+'/'+asset,'-o',dmg],{timeout:160000});
 const sha=createHash('sha256').update(fs.readFileSync(dmg)).digest('hex');
 assert.equal(sha,primary?'911abf90c1d1972c54d4fa010af691e6c05354f942b495719392a2413129299e':'531843aa53127001ea0e8fc2825e79342ad300e9e42bb990ae09a283aad20428');
 assert(!fs.existsSync(installed));
 run('hdiutil',['attach','-readonly','-nobrowse','-mountpoint',baseline,dmg],{input:'Y\n',timeout:90000});
 run('ditto',[path.join(baseline,appName+'.app'),installed],{timeout:100000});run('hdiutil',['detach',baseline]);
 const binary=run('defaults',['read',path.join(installed,'Contents/Info'),'CFBundleExecutable']).trim(),exe=path.join(installed,'Contents','MacOS',binary);
 const expected=createHash('sha256').update(fs.readFileSync(exe)).digest('hex');
 fs.renameSync(exe,exe+'.missing-for-docs-test');assert(!fs.existsSync(exe));
 seed(verifyFile,project);seed(prefs,'{"tabSize":2}\n');
 run('open',[dmg]);event('opened-dmg');
 let volume;
 for(let n=0;n<45;n++){
  const found=fs.readdirSync('/Volumes').find(f=>fs.existsSync(path.join('/Volumes',f,appName+'.app')));
  if(found){volume=path.join('/Volumes',found);break;}
  const visible=json('windows');if(n===4){save('mount-windows.json',visible);snap('opening');}
  for(const owner of [...new Set(visible.map(w=>w.owner))].filter(w=>/disk|finder|license|agreement/i.test(w))){
   const tree=json('tree',owner);const agree=find(tree,'Agree','AXButton');
   if(agree){snap('license');gesture('click',point(agree));record('The disk image asked for Agree before opening.');}
  }
  sleep(500);
 }
 if(!volume){record('Finder opening state: '+JSON.stringify(json('windows')).slice(0,800));throw Error('Disk image did not mount in Finder');}
 assert(fs.existsSync(path.join(volume,'Applications')));run('open',[volume]);sleep(1300);
 apple(['tell application "Finder" to activate','tell application "Finder" to set bounds of front Finder window to {82, 94, 812, 480}']);
 sleep(800);let tree=json('tree','Finder');save('disk-ax.json',tree);snap('disk');
 let source=find(tree,'Phoenix Code','AXImage')||find(tree,'Phoenix Code.app','AXImage');let target=find(tree,'Applications','AXImage');
 const win=json('windows').find(w=>w.owner==='Finder'&&w.w>400);
 assert(win);
 // The fallback offsets come from the previously verified arrangement of this exact disk image.
 const start=source?point(source):[win.x+262,win.y+66];const end=target?point(target):[win.x+94,win.y+66];
 record('Mounted '+volume+'. Drag points '+JSON.stringify({start,end,source,target}));
 if(primary){spawn(process.execPath,[path.join(here,'frames.cjs'),out],{stdio:'ignore'}).unref();waitFor(()=>fs.existsSync(path.join(out,'frames.json')),10,'screen capture');}
 event('disk-window');sleep(1400);event('start-drag');gesture('drag',start,end);event('dropped');sleep(500);
 const replace=waitFor(()=>find(json('tree','Finder'),'Replace','AXButton'),12,'Finder Replace button');
 tree=json('tree','Finder');save('replace-ax.json',tree);snap('replace');
 record('Observed native Replace dialog: '+tree.filter(r=>r.window===replace.window&&['AXStaticText','AXButton'].includes(r.role)).map(r=>r.title||r.value||r.desc).filter(Boolean).join(' | ').slice(0,450));
 event('replace-dialog');sleep(1100);gesture('click',point(replace));event('clicked-replace');
 waitFor(()=>fs.existsSync(exe)&&fs.statSync(exe).size>1000000,80,'restored installed executable');
 waitFor(()=>!json('tree','Finder').some(r=>r.role==='AXProgressIndicator'),45,'Finder copy completion');
 sleep(1200);assert.equal(createHash('sha256').update(fs.readFileSync(exe)).digest('hex'),expected);intact();record('Finder replaced the missing app executable; the saved document and tab-size setting survived.');
 event('copy-finished');
 // Use the same visible Finder Go menu that appears in the written steps.
 apple(['tell application "Finder" to activate','tell application "Finder" to close front Finder window']);sleep(700);
 const go=find(json('menu'),'Go','AXMenuBarItem');assert(go);event('go-menu-opening');gesture('click',point(go));
 const menuChoice=waitFor(()=>find(json('menu'),'Applications','AXMenuItem'),6,'Applications in the Go menu');
 save('go-menu-ax.json',json('menu'));snap('go-menu');event('go-menu-visible');sleep(1000);
 gesture('click',point(menuChoice));event('go-applications-clicked');
 const inApplications=()=>{try{return apple(['tell application "Finder" to get POSIX path of (target of front Finder window as alias)']).trim()==='/Applications/';}catch{return false;}};
 for(let n=0;n<8&&!inApplications();n++)sleep(350);
 if(!inApplications()){
  // Use the same named visible menu item through Finder's standard accessibility interface.
  apple(['tell application "Finder" to activate','tell application "System Events" to tell process "Finder" to click menu bar item "Go" of menu bar 1','delay 0.4','tell application "System Events" to tell process "Finder" to click menu item "Applications" of menu "Go" of menu bar item "Go" of menu bar 1']);
 }
 waitFor(inApplications,12,'Finder Applications');
 apple(['tell application "Finder" to set bounds of front Finder window to {82, 94, 812, 480}','tell application "Finder" to set current view of front Finder window to list view','tell application "Finder" to select (POSIX file '+q(installed)+' as alias)']);
 sleep(700);tree=json('tree','Finder');save('applications-ax.json',tree);snap('applications');
 event('applications');sleep(1100);
 const appRow=find(tree,'Phoenix Code','AXTextField')||find(tree,'Phoenix Code','AXStaticText')||find(tree,'Phoenix Code','AXImage');
 if(appRow){gesture('double',point(appRow));}else {apple(['tell application "Finder" to open (selection as alias list)']);}
 event('opened-installed-app');
 waitFor(()=>json('running',appName).includes(installed),20,'installed app running from /Applications');
 waitFor(()=>{const windows=json('windows');return windows.some(w=>/Phoenix Code/i.test(w.owner)&&w.w>360)&&windows;},45,'Phoenix Code window');
 // Let startup complete before recording the result.
 sleep(3500);snap('editor');event('editor-visible');sleep(1800);intact();
 record('Verified the running Phoenix Code bundle came from /Applications. The native editor opened and the project and preference survived launch.');
}catch(e){
 try{snap('failure');save('failure-ax.json',json('tree','Finder'));}catch{}
 console.error(e);process.exitCode=1;
}finally{fs.writeFileSync(path.join(out,'STOP'),'');}
