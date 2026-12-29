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
   run('open',['-R',data]);wait(1200);snap('selected');
   assert.equal(sel(),data);
   event('rename');key(36);wait(690);key(0,'cmd');wait(680);
   event('new-name');paste('io.phcode-backup');wait(1650);snap('rename');
   event('save');key(36);wait(2100);snap('result');wait(600);
   put(path.join(out,'STOP'),'done');
   assert(!fs.existsSync(data));checkData(backup);log('Finder renamed the correct folder.');
   copy();launch();checkData(backup);assert(fs.existsSync(data));
   if(fs.existsSync(prefs))assert.notEqual(JSON.parse(read(prefs)).tabSize,7);
   log('Fresh launch recreated the profile without the old setting.');
   restore();
 }catch(e){try{snap('failure')}catch{}throw e}finally{put(path.join(out,'STOP'),'done')}
} else {
 const script=path.join(tmp,'install-phoenix.sh');
 run('curl',['-fsSL','--retry','3','https://updates.phcode.io/linux/installer.sh','-o',script]);
 for(const d of ['.config','.local/bin','.local/share/applications'])fs.mkdirSync(path.join(home,d),{recursive:true});
 const installed=['.phoenix-code/phoenix-code.AppImage','.local/share/applications/PhoenixCode.desktop','.local/bin/phcode'];
 function install(remove=false){
   const stdout=run('xvfb-run',['-a','bash',script,...(remove?['--uninstall']:[])],{timeout:290000,env:{...process.env,XDG_CURRENT_DESKTOP:'GNOME'},stdio:['ignore','pipe','pipe']});
   for(const rel of installed)assert.equal(fs.existsSync(path.join(home,rel)),!remove);
   assert(stdout.includes(remove?'Uninstallation of Phoenix Code completed.':'Installation completed successfully.'));
   log(remove?'Removed app, wrapper and launcher.':'Installed app, wrapper and launcher.');
   checkProject();
 }
 install();checkData();install(true);checkData();log('Settings survived the Linux uninstaller.');
 fs.renameSync(data,backup);install();checkData(backup);assert(!fs.existsSync(prefs));restore();
}
