const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {execFileSync, spawn, spawnSync} = require('node:child_process');

assert.equal(process.env.GITHUB_ACTIONS, 'true', 'Only exercise the installer on the disposable runner');
const work = process.env.RUNNER_TEMP;
const user = os.homedir();
const out = path.resolve('ubuntu-repair-artifacts');
const docs = path.join(user, 'Documents', 'Garden Notes');
const file = path.join(docs, 'garden.html');
const saved = '<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <title>Garden Notes</title>\n</head>\n<body>\n  <h1>My kitchen garden</h1>\n  <p>Plant basil by the window.</p>\n</body>\n</html>\n';
const prefs = path.join(user, '.local/share/io.phcode/phcode.json');
const binary = path.join(user, '.phoenix-code/phoenix-code.AppImage');
const launcher = path.join(user, '.local/bin/phcode');
const desktopEntry = path.join(user, '.local/share/applications/PhoenixCode.desktop');
const cmd = 'wget -qO- https://updates.phcode.io/linux/installer.sh | bash';
const terminalLog = path.join(work, 'recorded-terminal.txt');
const started = Date.now();
const events = [];
let encoder, shell;
fs.mkdirSync(out,{recursive:true});
const log = message => {console.log(message); fs.appendFileSync(path.join(out,'verified.txt'),message+'\n');};
function run(bin,args,opts={}) {return execFileSync(bin,args,{encoding:'utf8',maxBuffer:60*1024*1024,timeout:90000,...opts});}
function query(bin,args) {try{return run(bin,args).trim();}catch{return '';}}
function background(bin,args,name) {const fd=fs.openSync(path.join(out,name+'.log'),'w');const p=spawn(bin,args,{stdio:['ignore',fd,fd]});fs.closeSync(fd);return p;}
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(label,fn,seconds=30) {
  const end=Date.now()+seconds*1000;
  do {try{const result=await fn();if(result)return result;}catch(e){} await pause(350);}while(Date.now()<end);
  throw Error('Timed out waiting for '+label);
}
const key=(...keys)=>run('xdotool',['key','--clearmodifiers',...keys]);
const type=(value,delay=65)=>run('xdotool',['type','--clearmodifiers','--delay',String(delay),value]);
function click(x,y) {run('xdotool',['mousemove','--sync',String(x),String(y)]);run('xdotool',['click','1']);}
function windows(){return query('wmctrl',['-l']);}
function snap(name){const file=path.join(out,name+'.png');run('scrot',['-o',file]);return file;}
function ocr(image){return query('tesseract',[image,'stdout','--psm','11','quiet']);}
function visibleText(name){return ocr(snap(name));}
function event(name){const time=Date.now();events.push({name,time});fs.writeFileSync(path.join(out,'events.json'),JSON.stringify(events,null,2));log(name+' '+(time-started)+' ms');}
function screenshotWord(rx,name){
  const img=snap(name);
  const tsv=query('tesseract',[img,'stdout','--psm','11','quiet','tsv']);
  for(const line of tsv.split('\n')){const c=line.split('\t');if(c[0]==='5'&&rx.test(c[11]||'')&&+c[10]>30)return [Math.round(+c[6]+c[8]/2),Math.round(+c[7]+c[9]/2)];}
  return null;
}
const digest=p=>createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const appWindow=()=>windows().split('\n').find(l=>/Garden Notes|default project|Phoenix Code/i.test(l)&&!/Terminal|Record the Ubuntu|ubuntu@/i.test(l));
const termWindow=()=>query('xdotool',['search','--onlyvisible','--class','gnome-terminal']).split('\n').filter(Boolean).at(-1);
function focusEditor(){
  const id=appWindow().split(/\s/)[0];run('wmctrl',['-ia',id]);run('wmctrl',['-ir',id,'-b','add,maximized_vert,maximized_horz']);
}
async function pageEval(expression){
  const targets=await (await fetch('http://127.0.0.1:9431/json/list',{signal:AbortSignal.timeout(1600)})).json();
  const target=targets.find(t=>t.type==='page'&&t.webSocketDebuggerUrl&&/Phoenix|project|index[.]html/i.test(t.title+' '+t.url))||targets.find(t=>t.type==='page');
  assert(target);const socket=new WebSocket(target.webSocketDebuggerUrl);
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>{socket.close();reject(Error('Local renderer did not respond'));},15000);
    socket.onopen=()=>socket.send(JSON.stringify({id:1,method:'Runtime.evaluate',params:{expression,returnByValue:true,awaitPromise:true}}));
    socket.onerror=()=>{clearTimeout(timer);reject(Error('Could not open local renderer'));};
    socket.onmessage=({data})=>{const reply=JSON.parse(data);if(reply.id!==1)return;clearTimeout(timer);socket.close();if(reply.result.exceptionDetails)reject(Error(reply.result.exceptionDetails.text));else resolve(reply.result.result.value);};
  });
}
async function chooseFolder(){
  const native=/choose a folder|open folder|select folder|open directory|select a folder/i;
  await until('native folder chooser',()=>native.test(windows()),12);
  log('Native folder picker windows: '+windows());snap('folder-chooser');event('folder-chooser');
  key('ctrl+l');await pause(280);type(docs,30);await pause(900);snap('folder-selection');event('folder-selected');key('Return');await pause(1200);
  if(native.test(windows())){key('Return');await pause(1400);}
  log('After selecting the saved folder: '+windows());
}
function phrase(label,shot){
  const raw=snap(shot);
  for(const mode of ['11','6']){
    const rows=query('tesseract',[raw,'stdout','--psm',mode,'quiet','tsv']).split('\n').map(l=>l.split('\t')).filter(c=>c[0]==='5');
    const groups=new Map();
    for(const c of rows){const id=c.slice(1,5).join('-');if(!groups.has(id))groups.set(id,[]);groups.get(id).push(c);}
    for(const line of groups.values()){
      for(let i=0;i<line.length;i++){
        const words=line.slice(i,i+2),s=words.map(c=>c[11]).join(' ').replace(/[^a-z ]/gi,'').trim();
        if(label.test(s)){const c=words[0];return [Math.round(+c[6]+c[8]/2),Math.round(+c[7]+c[9]/2)];}
      }
    }
  }
  return null;
}
async function baselineProject(){
  key('Escape');focusEditor();await pause(900);
  const clickUi=async(label)=>{
    const result=await pageEval('(() => {const visible=e=>e.getBoundingClientRect().width>0 && e.getBoundingClientRect().height>0; const all=[...document.querySelectorAll("button,a,div,span")]; const found=all.filter(e=>visible(e)&&e.innerText&&e.innerText.trim().replace(/[.\\u2026]+$/,"").toLowerCase()==='+JSON.stringify(label.toLowerCase())+').sort((a,b)=>a.getBoundingClientRect().height-b.getBoundingClientRect().height)[0]; if(!found)return false; found.click();return true;})()');return result;
  };
  log('Initial editor controls: '+(await pageEval('document.body.innerText')).slice(-850));
  for(const label of ['OK','OK','Not now','OK']){await clickUi(label);await pause(400);}
  key('Escape');await pause(350);
  // Set up the pre-existing project in the real editor before filming the repair.
  const projectOpened=await pageEval('Promise.resolve(brackets.getModule("project/ProjectManager").openProject(Phoenix.VFS.getTauriVirtualPath('+JSON.stringify(docs)+'))).then(()=>brackets.getModule("project/ProjectManager").getProjectRoot().fullPath)');
  log('Opened sample project before recording: '+projectOpened);
  assert(projectOpened.includes('Garden Notes'));await pause(900);
  for(const label of ['Not now','OK','Next','Next','Next','Done','Finish','Got it','OK']){await clickUi(label);await pause(260);}
}
async function searchApp(term,name){
  key('Escape');await pause(250);key('Super_L');await pause(750);event(name+'-overview');
  type(term,110);await pause(950);const shot=snap(name+'-search');event(name+'-result');
  const rows=query('tesseract',[shot,'stdout','--psm','11','quiet','tsv']).split('\n').map(l=>l.split('\t'));
  const choices=rows.filter(c=>c[0]==='5'&&+c[7]>145&&+c[7]<340&&(name==='terminal'?/^Terminal$/i:/^Phoenix$/i).test(c[11]||'')).sort((a,b)=>+a[6]-+b[6]);
  // Ubuntu can show Byobu Terminal before Terminal. Select the GNOME Terminal tile.
  const word=choices.at(-1), pos=word?[Math.round(+word[6]+word[8]/2),Math.round(+word[7]-48)]:(name==='terminal'?[668,184]:[580,184]);
  log('Selected '+term+' in Ubuntu application search at '+pos.join(','));
  run('xdotool',['mousemove',String(pos[0]),String(pos[1])]);await pause(700);run('xdotool',['click','1']);event(name+'-launch');
}
async function ensureProject(){
  if(!/Garden Notes/i.test(windows())){
    focusEditor();await pause(400);click(16,88);await pause(1000);snap('project-menu');event('project-menu');
    const recent=phrase(/^garden notes$/i,'recent-folder');
    if(recent){log('Opening the visible Garden Notes recent project at '+recent);click(...recent);event('open-recent-project');await pause(1200);}
    if(!/Garden Notes/i.test(windows())){
      const folder=phrase(/^open folder$/i,'open-folder-menu')||screenshotWord(/^Folder[.…]*$/i,'find-open-folder');
      assert(folder,'Open Folder in the project menu. Screen: '+visibleText('no-folder-found'));
      log('Opening the visible Open Folder control at '+folder);click(...folder);event('open-folder-action');await chooseFolder();
    }
  }
  await until('Garden Notes project in the actual editor',()=>/Garden Notes/i.test(windows()),30);
  await pause(2200);
  focusEditor();await pause(450);
  let point=screenshotWord(/garden[.,]?htm[lI1!|]?/i,'project-sidebar');
  if(!point||point[0]>300){
    // Choose the only HTML file in this verified project tree. OCR can drop the final l.
    const rows=query('tesseract',[path.join(out,'project-sidebar.png'),'stdout','--psm','11','quiet','tsv']).split('\n').map(l=>l.split('\t'));
    const item=rows.find(c=>c[0]==='5'&&Number(c[6])<275&&/garden.*ht/i.test(c[11]||''));
    if(item)point=[Math.round(+item[6]+item[8]/2),Math.round(+item[7]+item[9]/2)];
    else point=[79,192]; // location observed on this fixed-size, maximized GNOME desktop
  }
  event('saved-file-visible');await pause(500);click(...point);event('saved-file-click');await pause(1700);
  const contents=visibleText('saved-project');
  fs.writeFileSync(path.join(out,'editor-visible-text.txt'),contents);
  assert.match(contents,/kitchen garden/i);
  assert.match(contents,/basil by the window/i);
  assert.match(windows(),/garden[.]html/i);
  assert.equal(fs.readFileSync(file,'utf8'),saved);
  await until('saved editor preference after startup',()=>JSON.parse(fs.readFileSync(prefs)).tabSize===2,8);
  event('verified-project');log('The repaired app shows the saved file and both original text lines. Its file bytes and tab-size preference match.');
}
(async()=>{
  try{
    run('dbus-update-activation-environment',['DISPLAY','XAUTHORITY','XDG_CURRENT_DESKTOP','XDG_SESSION_TYPE','LANG']);
    fs.mkdirSync(path.join(user,'.config'),{recursive:true});fs.mkdirSync(path.dirname(launcher),{recursive:true});
    fs.mkdirSync(path.join(user,'.local/share/keyrings'),{recursive:true});
    run('gnome-keyring-daemon',['--unlock'],{input:'ubuntu-example-password\n'});
    query('gnome-keyring-daemon',['--start','--components=secrets']);
    for(const setting of [
      ['org.gnome.desktop.session','idle-delay','0'],['org.gnome.desktop.screensaver','lock-enabled','false'],
      ['org.gnome.desktop.notifications','show-banners','false'],
      ['org.gnome.desktop.interface','enable-animations','false'],['org.gnome.desktop.interface','gtk-theme','Yaru'],
      ['org.gnome.desktop.interface','icon-theme','Yaru'],['org.gnome.shell','welcome-dialog-last-shown-version',"'99.0'"],
      ['org.gnome.desktop.wm.preferences','button-layout',"'appmenu:minimize,maximize,close'"],
    ])query('gsettings',['set',...setting]);
    const profile=query('gsettings',['get','org.gnome.Terminal.ProfilesList','default']).replaceAll("'","");
    assert(profile.length>10);
    const schema='org.gnome.Terminal.Legacy.Profile:/org/gnome/terminal/legacy/profiles:/:'+profile+'/';
    for(const [k,v] of [['use-system-font','false'],['font','DejaVu Sans Mono 13'],['default-size-columns','83'],['default-size-rows','20'],['use-custom-command','true'],['custom-command',"script -q -f -c 'bash -i' "+terminalLog]])run('gsettings',['set',schema,k,v]);
    fs.appendFileSync(path.join(user,'.bashrc'),"\nPS1='ubuntu:~$ '\n");
    shell=background('gnome-shell',['--x11','--replace','--mode=ubuntu'],'gnome-shell');
    await until('GNOME window manager',()=>/GNOME Shell/i.test(query('wmctrl',['-m'])),35);await pause(2000);
    key('Escape');await pause(400);
    const wallpaper='/usr/share/backgrounds/warty-final-ubuntu.png';
    if(fs.existsSync(wallpaper)){query('gsettings',['set','org.gnome.desktop.background','picture-uri','file://'+wallpaper]);}
    log('Ubuntu '+query('lsb_release',['-rs'])+'; '+query('gnome-shell',['--version'])+'; '+os.arch());
    const installer=path.join(work,'official-installer.sh');
    run('curl',['-fsSL','--retry','3','https://updates.phcode.io/linux/installer.sh','-o',installer]);
    const initial=spawnSync('bash',['-s'],{input:fs.readFileSync(installer),encoding:'utf8',timeout:270000,maxBuffer:50*1024*1024});
    assert.match(initial.stdout||'',/Installation completed successfully/);
    assert(fs.existsSync(binary)&&fs.existsSync(launcher)&&fs.existsSync(desktopEntry));
    const expected=digest(binary);const manifest=JSON.parse(run('curl',['-fsSL','https://updates.phcode.io/tauri/update-latest-stable-prod.json']));const version=manifest.version;
    log('Official AppImage '+version+' sha256 '+expected);
    fs.writeFileSync(path.join(out,'product.json'),JSON.stringify({version,digest:expected,installerDigest:digest(installer)}));
    fs.mkdirSync(docs,{recursive:true});fs.writeFileSync(file,saved);fs.mkdirSync(path.dirname(prefs),{recursive:true});fs.writeFileSync(prefs,'{"tabSize":2}\n');
    background(launcher,['--remote-debugging-address=127.0.0.1','--remote-debugging-port=9431',docs],'first-app');await until('initial editor window',appWindow,50);
    await pause(5500);log('Before repair windows: '+windows());snap('before-repair');
    await baselineProject();await ensureProject();
    for(let i=0;i<18;i++){
      const tour=await pageEval('(() => {const overlay=document.querySelector(".phoenix-tour-tooltip"); if(!overlay||!overlay.getBoundingClientRect().width)return false; const b=overlay.querySelector(".phoenix-tour-btn"); if(b)b.click();return true;})()');
      if(!tour)break;await pause(480);
    }
    await baselineProject();await ensureProject();
    const divider=await pageEval('(() => { const all=[...document.querySelectorAll(".horz-resizer")].map(e=>e.getBoundingClientRect()).filter(r=>r.width>0&&r.width<25&&r.height>170&&r.left>180&&r.left<525).sort((a,b)=>a.left-b.left); if(!all.length)return null; const r=all[0];return [Math.round(window.screenX+r.left+r.width/2), Math.round(window.screenY+window.outerHeight-window.innerHeight+r.top+100)];})()');
    if(divider){run('xdotool',['mousemove',String(divider[0]),String(divider[1]),'mousedown','1','sleep','0.16','mousemove','235',String(divider[1]),'sleep','0.22','mouseup','1']);await pause(500);}
    log('Immediately before normal exit: '+windows());
    // Exit normally so the editor can store which project was open.
    key('ctrl+q');await pause(1200);
    if(appWindow())run('wmctrl',['-ic',appWindow().split(/\s/)[0]]);
    await until('initial editor closed',()=>!appWindow(),15);
    fs.renameSync(binary,path.join(work,'original.AppImage'));assert(!fs.existsSync(binary));log('Moved only the test AppImage aside in this disposable runner. The desktop launcher and user files remain.');
    key('Escape');await pause(400);
    event('capture-start');
    encoder=background('ffmpeg',['-nostdin','-hide_banner','-loglevel','warning','-y','-f','x11grab','-draw_mouse','1','-framerate','12','-video_size','1160x720','-i',process.env.DISPLAY,'-c:v','libx264','-threads','2','-preset','ultrafast','-crf','19','-pix_fmt','yuv420p',path.join(out,'desktop.mkv')],'recording');
    await pause(1200);
    await searchApp('Terminal','terminal');
    const id=await until('Terminal from the applications search',termWindow,18);
    run('xdotool',['windowactivate','--sync',id]);await pause(650);event('terminal-ready');
    const clip=spawn('xclip',['-selection','clipboard','-in','-loops','0'],{stdio:['pipe','ignore','ignore']});clip.stdin.end(cmd);await pause(250);
    key('ctrl+shift+v');await pause(1200);snap('command');event('pasted-command');await pause(700);key('Return');event('run-repair');
    const audit=()=>fs.existsSync(terminalLog)?fs.readFileSync(terminalLog,'utf8'):'';
    await until('reinstall message in native terminal',()=>audit().includes('Reinstalling Phoenix Code')||/Reinstalling Phoenix Code/i.test(visibleText('early-terminal')),18);
    snap('reinstalling');event('reinstalling');
    await until('installation completed',()=>audit().includes('Installation completed successfully')||/Installation completed successfully/i.test(visibleText('complete-terminal')),170);
    await pause(650);snap('installed');event('repair-complete');await pause(1600);
    assert(fs.existsSync(binary)&&fs.existsSync(launcher)&&fs.existsSync(desktopEntry));assert.equal(digest(binary),expected);
    assert.equal(fs.readFileSync(file,'utf8'),saved);assert.equal(JSON.parse(fs.readFileSync(prefs)).tabSize,2);
    log('Terminal showed Reinstalling Phoenix Code then Installation completed successfully. The restored official AppImage hash matches.');
    await searchApp('Phoenix Code','phoenix');
    await until('repaired editor launched from its desktop entry',appWindow,55);event('repaired-window');
    await pause(4500);log('After release windows: '+windows());snap('reopened');await ensureProject();
    await pause(2200);event('capture-end');
  }catch(e){
    log(String(e.stack));log('Windows: '+windows());try{log('Screen: '+visibleText('failure').slice(0,900));}catch{}
    process.exitCode=1;
  }finally{
    if(encoder){encoder.kill('SIGINT');await Promise.race([new Promise(r=>encoder.once('close',r)),pause(4000)]);}
    if(shell)shell.kill('SIGTERM');
    setTimeout(()=>process.exit(process.exitCode||0),300);
  }
})();
