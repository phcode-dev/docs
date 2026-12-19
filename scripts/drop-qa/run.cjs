const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawn,execFileSync:run}=require('node:child_process');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
assert.equal(process.env.GITHUB_ACTIONS,'true');
assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted');
assert(['win32','darwin','linux'].includes(process.platform));
const linux=process.platform==='linux';
const mac=process.platform==='darwin';
const [archive,hash]=linux ? ['phoenix-code_5.5.13.AppImage','64fd347bbff2c6f51e194fb9efa4863788e4976f90375936c4a1de454a6b384b'] : mac
? ['Phoenix.Code_aarch64.app.tar.gz','e3e364e60b1d297af0d1cb4daaa3c3f0a660223b7921ce27dcf2b89184c5105c']
: ['Phoenix.Code_5.5.13_x64_windows_portable.zip','bbb3863c2a420f4a4c9bfd239d0add12b24a6491d5857c4b486eb431d558a546'];
const out='results',bin=path.resolve('desktop');
const docs=path.join(os.homedir(),'Documents'),practice=path.join(docs,'Practice'),project=path.join(practice,'first-website'),page=path.join(project,'index.html');
fs.mkdirSync(out);fs.mkdirSync(bin);fs.mkdirSync(docs,{recursive:true});
assert(!fs.existsSync(project));fs.cpSync('static/tutorials/first-website',project,{recursive:true});fs.copyFileSync('static/tutorials/photo.jpg',path.join(practice,'photo.jpg'));
const exec=(cmd,args)=>run(cmd,args,{stdio:'inherit',timeout:130000});
exec('curl',['--retry','2','-fsSL','https://github.com/phcode-dev/phoenix-desktop/releases/download/prod-app-v5.5.13/'+archive,'-o',archive]);
assert.equal(createHash('sha256').update(fs.readFileSync(archive)).digest('hex'),hash);
exec('javac',['-d','.',path.join(__dirname,'Desktop.java')]);
if(linux){
 fs.chmodSync(archive,0o755);
 process.env.GTK_USE_PORTAL='0';process.env.GDK_BACKEND='x11';process.env.XDG_CURRENT_DESKTOP='Openbox';
 spawn('openbox',['--sm-disable'],{stdio:'ignore'}).unref();
 run('sleep',['1']);
 run('gnome-keyring-daemon',['--unlock','--components=secrets'],{input:require('node:crypto').randomBytes(24).toString('hex'),stdio:['pipe','ignore','ignore'], timeout:4000});
 const log=fs.openSync('desktop.log','w');
 spawn(path.resolve(archive),['--disable-gpu','--ozone-platform=x11'],{cwd:bin,stdio:['ignore',log,log]}).unref();
}else{
exec('tar',[mac?'-xzf':'-xf',archive,'-C',bin]);
const apps=fs.readdirSync(bin,{recursive:true}).filter(f=>mac?/^[^/]+\.app$/.test(f):/^(phoenix[ -]?code[^\\]*)\.exe$/i.test(path.basename(f)));
console.log('Phoenix Code packages',apps);
assert(apps.length);
const app=path.resolve(bin,apps[0]);
if(mac)exec('open',['-a',app]);else spawn(app,[],{cwd:path.dirname(app),detached:true,stdio:'ignore'}).unref();
}
const setup=linux?require('./linux.cjs')({docs,project}):require('./sequence.cjs')({mac,docs,project});
function perform(actions){
 fs.writeFileSync('actions.txt',actions.map(s=>typeof s==='number'?'wait '+s:s).join('\n'));
 exec('java',['-Dapple.awt.UIElement=true','-cp','.','Desktop']);
}
perform(setup);
fs.renameSync('results/motion.txt','results/setup.txt');
if(linux){
 run('gsettings',['set','org.gnome.nautilus.preferences','default-folder-viewer','icon-view']);
 run('gsettings',['set','org.gnome.desktop.interface','enable-animations','false']);
 run('gsettings',['set','org.gnome.nautilus.window-state','start-with-sidebar','false']);
 spawn('nautilus',['--new-window',practice],{stdio:'ignore'}).unref();
 run('sleep',['3']);
 const list=run('wmctrl',['-lx'],{encoding:'utf8'}).split('\n');
 const win=list.find(s=>/nautilus/i.test(s));
 if(!win) throw Error('Practice window not found');
 run('wmctrl',['-ir',win.split(' ')[0],'-e','0,605,88,595,445']);
}
const actions=require('./drop.cjs')({mac,linux});
perform(actions);
if(actions.includes('start')){
 // Preserve each frame and its capture time. Identical PNGs can share a file.
 const frames=path.join(out,'frames.txt'),seen=new Map();
 const lines=fs.readFileSync(frames,'utf8').trim().split(/\r?\n/).map(line=>{
  const [idx,ts]=line.split(' '),file=path.join(out,'frames',idx+'.png');
  const k=createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  if(!seen.has(k)){seen.set(k,idx);return line}
  fs.unlinkSync(file);
  return seen.get(k)+' '+ts;
 });
 fs.writeFileSync(frames,lines.join('\n')+'\n');
 const eq=(src,tgt)=>assert.deepEqual(fs.readFileSync(src),fs.readFileSync(tgt));
 for(const name of ['index.html','styles.css','about.html','contact.html','images/trail.svg'])
   eq(path.join('static/tutorials/first-website',name),path.join(project,name));
 eq('static/tutorials/photo.jpg',path.join(practice,'photo.jpg'));
 eq('static/tutorials/photo.jpg',path.join(project,'images/photo.jpg'));
 console.log('Original photograph, project copy, and all five starter files verified');
}
