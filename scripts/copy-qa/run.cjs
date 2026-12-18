const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {spawn,execFileSync:run}=require('node:child_process');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
assert.equal(process.env.GITHUB_ACTIONS,'true');
assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted');
assert(['linux'].includes(process.platform));
const mac=process.platform==='darwin';
const out='results',dir=path.join(os.homedir(),'Documents','Practice');
const project=path.join(dir,'first-website'),src=path.join(dir,'photo.jpg');
fs.mkdirSync(out);assert(!fs.existsSync(dir));fs.mkdirSync(dir,{recursive:true});
fs.cpSync('static/tutorials/first-website',project,{recursive:true});
fs.copyFileSync('static/tutorials/photo.jpg',src);
run('javac',['-d','.',path.join(__dirname,'Desktop.java')],{stdio:'inherit'});
spawn('openbox',['--sm-disable'],{stdio:'ignore'}).unref();run('sleep',['1']);run('gsettings',['set','org.gnome.nautilus.preferences','default-folder-viewer','list-view']);run('gsettings',['set','org.gnome.desktop.interface','enable-animations','false']);spawn('nautilus',['--new-window',dir],{stdio:'ignore'}).unref();
const actions=[4700,'snap ready','key CONTROL+2',1100,'snap list',...require('./steps.cjs')(mac)];
fs.writeFileSync('actions.txt',actions.map(t=>typeof t==='number'?'wait '+t:t).join('\n'));
run('java',['-Dapple.awt.UIElement=true','-cp','.','Desktop'],{stdio:'inherit',timeout:50000});
if(actions.includes('start')){
 const frames=path.join(out,'frames.txt'),seen=new Map();
 const lines=fs.readFileSync(frames,'utf8').trim().split(/\r?\n/).map(line=>{
  const [idx,ts]=line.split(' '),file=path.join(out,'frames',idx+'.png');
  const k=createHash('sha256').update(fs.readFileSync(file)).digest('hex');
  if(seen.has(k)){fs.unlinkSync(file);return seen.get(k)+' '+ts}
  seen.set(k,idx);return line;
 });
 fs.writeFileSync(frames,lines.join('\n')+'\n');
 for(const f of [src,path.join(project,'images','photo.jpg')])assert.deepEqual(fs.readFileSync(f),fs.readFileSync('static/tutorials/photo.jpg'));
 for(const f of ['index.html','images/trail.svg','about.html','styles.css','contact.html'])assert.deepEqual(fs.readFileSync(path.join(project,f)),fs.readFileSync(path.join('static/tutorials/first-website',f)));
 console.log('Original files intact. Photo copied to images.');
}
