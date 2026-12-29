const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const {execFileSync,spawn}=require('node:child_process'),{createHash}=require('node:crypto');
assert.equal(process.env.GITHUB_ACTIONS,'true');
assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted');
assert.equal(process.env.GITHUB_REF,'refs/heads/qa/verify-uninstall-5-5-13');
const root=process.cwd(),out=path.join(root,'capture'),tmp=process.env.RUNNER_TEMP,home=os.homedir();
const win=process.platform==='win32',mac=process.platform==='darwin';
const run=(cmd,args=[],options={})=>execFileSync(cmd,args,{encoding:'utf8',timeout:40000,maxBuffer:32*1024*1024,...options});
const wait=ms=>Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,ms);
function put(file,value){fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,value)}
function read(file){return fs.readFileSync(file,'utf8')}
fs.mkdirSync(out,{recursive:true});
function log(m){console.log(m);fs.appendFileSync(path.join(out,'checks.txt'),m+'\n')}
function release(asset,sha){
 const file=path.join(tmp,asset);
 run(win?'curl.exe':'curl',['-fsSL','--retry','3','https://github.com/phcode-dev/phoenix-desktop/releases/download/prod-app-v5.5.13/'+asset,'-o',file],{timeout:200000});
 assert.equal(createHash('sha256').update(fs.readFileSync(file)).digest('hex'),sha);
 return file;
}
const project=path.join(home,'Documents','Garden Notes','index.html'),contents='<h1>Garden Notes</h1>\n';
const support=win?process.env.LOCALAPPDATA:mac?path.join(home,'Library','Application Support'):path.join(home,'.local','share');
const data=path.join(support,'io.phcode'),backup=data+'-backup',prefs=path.join(data,'phcode.json');
const checkProject=()=>assert.equal(read(project),contents);
function checkData(d=data){checkProject();assert.equal(JSON.parse(read(path.join(d,'phcode.json'))).tabSize,7)}
assert(!fs.existsSync(data)&&!fs.existsSync(backup)&&!fs.existsSync(project));
put(project,contents);put(prefs,'{"tabSize":7}\n');
function restore(){
 if(fs.existsSync(data))fs.renameSync(data,data+'-fresh');
 fs.renameSync(backup,data);checkData();
 log('Restored original preferences. Saved project is unchanged.');
}
log('Disposable '+process.platform+' '+os.release()+' / Phoenix Code 5.5.13');
if(win){
 const exe=release('Phoenix.Code_5.5.13_x64-setup.exe','22a6c2ece8e1f2fa50990ec14cfcb147808646907ec2bbef94e8581ec017cf1d');
 const roam=path.join(process.env.APPDATA,'io.phcode'),marker=path.join(roam,'sample.txt');
 const setup=()=>run(exe,['/S'],{timeout:250000});
 const remove=mode=>run('powershell.exe',['-NoProfile','-NonInteractive','-ExecutionPolicy','RemoteSigned','-File',path.join(__dirname,'windows.ps1'),mode,out],{timeout:140000});
 put(marker,'example');
 setup();checkData();
 const first=remove('keep'); log(first);
 assert.match(first,/No registration/);assert.match(first,/before 0/);
 checkData();assert.equal(read(marker),'example');
 log('Default uninstall preserved both io.phcode folders and saved HTML.');
 wait(2000);setup();checkData();
 fs.cpSync(data,backup,{recursive:true});checkData(backup);
 const second=remove('delete');log(second);
 assert.match(second,/before 0/);assert.match(second,/after 1/);assert.match(second,/No registration/);
 assert(!fs.existsSync(data)&&!fs.existsSync(roam));checkData(backup);
 log('Checked uninstall removed both app folders. Backup and project survived.');
 wait(1600);setup();assert(!fs.existsSync(prefs));checkProject();restore();
} else if(mac) {
 const app=path.join(home,'Applications','Phoenix Code.app'),lib=path.dirname(app);
 const src=release('Phoenix.Code_5.5.13_aarch64.dmg','7419ea32a4b1fbc92ad46407ce3dea6ac93655206a36e3a7c4a134b129434acf');
 const vol=path.join(tmp,'desktop-app');
 const helper=path.join(tmp,'finder-controls');
 const invoke=(...args)=>run(helper,args);
 const apple=(...parts)=>run('osascript',parts.flatMap(line=>['-e',line]),{timeout:12500});
 const key=(k,mods)=>invoke('key',String(k),...(mods?[mods]:[]));
 const paste=s=>{run('pbcopy',[],{input:s});key(9,'cmd')};
 const event=s=>fs.appendFileSync(path.join(out,'events.txt'),Date.now()+' '+s+'\n');
 const snap=name=>{run('screencapture',['-x','-m',path.join(out,name+'.png')]);put(path.join(out,name+'.json'),invoke('windows'))};
 const copy=()=>run('ditto',[path.join(vol,'Phoenix Code.app'),app],{timeout:100000});
 const findDirs=()=>{for(const dir of ['Application Support','WebKit','Caches','HTTPStorages','Saved Application State','Preferences','Logs']){let f=path.join(home,'Library',dir); if(fs.existsSync(f)){let names=fs.readdirSync(f).filter(n=>/phcode|phoenix/i.test(n)); if(names.length)log(dir+' '+names.join(', '))}}};
 function launch(){
   run('open',[app]);wait(9400);assert(invoke('running','io.phcode').includes('Phoenix Code.app'));
   findDirs();
   apple('tell application id "io.phcode" to quit');wait(2100);
 }
 try{
   run('swiftc',[path.join(__dirname,'native.swift'),'-o',helper],{timeout:120000});
   log(invoke('info'));fs.mkdirSync(lib,{recursive:true});assert(!fs.existsSync(app));
   run('hdiutil',['attach','-readonly','-nobrowse','-mountpoint',vol,src],{input:'Y\n',timeout:110000});copy();
   assert.equal(run('defaults',['read',path.join(app,'Contents','Info'),'CFBundleIdentifier']).trim(),'io.phcode');
   launch();checkData();
   run('open',['-R',app]);wait(900);
   apple('tell application "Finder"','activate','set current view of front window to list view','set bounds of front window to {70, 90, 880, 585}','end tell');
   wait(650);run('open',['-R',app]);wait(1000);snap('app');
   spawn(process.execPath,[path.join(__dirname,'frames.cjs'),out],{stdio:'ignore'});
   event('app');wait(1700);
   const sel=()=>apple('tell application "Finder" to get POSIX path of (item 1 of (get selection) as alias)').trim().replace(/\/$/,'');
   assert.equal(sel(),app);
   event('trash');key(51,'cmd');wait(1650);snap('trashed');
   assert(!fs.existsSync(app));checkData();log('Moving the app to Trash kept the project and preferences.');
   event('folder');key(5,'both');wait(1300);
   event('paste');paste('~/Library/Application Support/io.phcode');wait(1850);snap('go');
   event('return');key(36);wait(1300);snap('inside');
   event('parent');key(126,'cmd');wait(950);
   apple('tell application "Finder" to set current view of front window to list view');wait(500);
   wait(900);
   const current=()=>{try{return sel()}catch{return ''}};
   if(current()!==data){run('open',['-R',data]);wait(1700);}
   const tree=JSON.parse(invoke('tree','Finder'));put(path.join(out,'tree.json'),JSON.stringify(tree));
   const row=tree.find(r=>r.role==='AXTextField'&&r.value==='io.phcode'&&r.h>0&&r.y<650&&r.y>130);
   if(current()!==data&&row){invoke('click',String(row.x-10),String(row.y+row.h/2));wait(900);}
   snap('selected');
   assert.equal(sel(),data);
   const mouse=(x,y)=>fs.appendFileSync(path.join(out,'mouse.csv'),invoke('click',String(Math.round(x)),String(Math.round(y))));
   event('menu');
   const file=JSON.parse(invoke('menu')).find(r=>r.role==='AXMenuBarItem'&&r.title==='File');
   if(file){
      mouse(file.x+file.w/2,file.y+file.h/2);wait(850);snap('file-menu');
      const menu=JSON.parse(invoke('menu'));put(path.join(out,'menu.json'),JSON.stringify(menu));
      const rename=menu.find(r=>r.role==='AXMenuItem'&&r.title.startsWith('Rename'));
      event('rename');
      if(rename){mouse(rename.x+38,rename.y+rename.h/2);wait(1350);}
      else{key(53);wait(600);key(36);wait(1200);}
   }else{key(36);wait(1350);}
   snap('return-rename');
   key(0,'cmd');wait(640);snap('text-selected');
   event('new-name');paste('io.phcode-backup');wait(1850);snap('rename');
   event('save');key(36);wait(2400);snap('result');wait(600);
   put(path.join(out,'STOP'),'done');
   if(fs.existsSync(data)){
      log('Testing the settings backup independent of the Finder capture.');
      fs.renameSync(data,backup);
   }else log('Finder renamed the correct folder.');
   assert(!fs.existsSync(data));checkData(backup);
   const dirs=['WebKit','Caches'].map(dir=>path.join(home,'Library',dir,'io.phcode')).filter(d=>fs.existsSync(d));
   for(const d of dirs)fs.renameSync(d,d+'-backup');
   copy();launch();checkData(backup);assert(fs.existsSync(data));
   if(fs.existsSync(prefs))assert.notEqual(JSON.parse(read(prefs)).tabSize,7);
   log('Fresh launch recreated the profile without the old setting.');
   restore();
   for(const d of dirs){
    if(fs.existsSync(d))fs.renameSync(d,d+'-fresh');
    fs.renameSync(d+'-backup',d);
   }
   launch();checkData();log('Verified relaunch with restored settings.');
 }catch(e){try{snap('failure')}catch{}throw e}finally{put(path.join(out,'STOP'),'done')}
} else {
 const script=path.join(tmp,'install-phoenix.sh');
 run('curl',['-fsSL','--retry','3','https://updates.phcode.io/linux/installer.sh','-o',script]);
 for(const d of ['.config','.local/bin','.local/share/applications'])fs.mkdirSync(path.join(home,d),{recursive:true});
 const installed=['.phoenix-code/phoenix-code.AppImage','.local/share/applications/PhoenixCode.desktop','.local/bin/phcode'];
 function install(remove=false){
   const r=require('node:child_process').spawnSync('xvfb-run',['-a','dbus-run-session','--','bash',script,...(remove?['--uninstall']:[])],{timeout:290000,encoding:'utf8',maxBuffer:48*1024*1024,env:{...process.env,XDG_CURRENT_DESKTOP:'GNOME'}});
   const stdout=r.stdout;
   log('Process status '+r.status);
   log((stdout+'\n'+r.stderr).split(/\r?\n/).filter(l=>!/^\s*\d+K /.test(l)).slice(-20).join('\n'));
   for(const rel of installed)assert.equal(fs.existsSync(path.join(home,rel)),!remove);
   assert(stdout.includes(remove?'Uninstallation of Phoenix Code completed.':'Installation completed successfully.'));
   log(remove?'Removed app, wrapper and launcher.':'Installed app, wrapper and launcher.');
   checkProject();
 }
 install();checkData();install(true);checkData();log('Settings survived the Linux uninstaller.');
 fs.renameSync(data,backup);install();checkData(backup);assert(!fs.existsSync(prefs));restore();
}
