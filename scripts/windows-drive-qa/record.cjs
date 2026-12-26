// Use only the disposable runner, its own test files and the current account.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {spawn,execFileSync}=require('node:child_process');
const {createHash}=require('node:crypto');
assert.equal(process.env.GITHUB_ACTIONS,'true');
assert.equal(process.env.RUNNER_ENVIRONMENT,'github-hosted');
assert.equal(process.platform,'win32');
const out='results';
fs.mkdirSync(out);
const shell=(script)=>execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',"$ErrorActionPreference='Stop';"+script],{timeout:30000,encoding:'utf8'}).trim();
const run=(command,args)=>execFileSync(command,args,{timeout:120000,stdio:'inherit'});
const launch=(command,args=[])=>spawn(command,args,{stdio:'ignore',detached:true,cwd:path.dirname(path.resolve(command))}).unref();
const sha=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const drive=String.raw;
const share=drive`\\localhost\team`;
const source=path.resolve('static/tutorials/first-website');
const folder=fs.mkdtempSync(path.join(process.env.RUNNER_TEMP,'guide-'));
const project=path.join(folder,'website');
fs.cpSync(source,project,{recursive:true});
process.env.GUIDE_SAMPLES=folder;
assert(!fs.existsSync('Z:\\'));
run('javac',['-d','.',path.join(__dirname,'Desktop.java')]);
function desktop(folder,list){
  fs.writeFileSync('actions.txt',list.map(a=>typeof a==='number'?'wait '+a:a).join('\n'));
  run('java',['-cp','.','Desktop']);
  if(!list.includes('start'))return;
  const seen=new Map();
  const frames=fs.readFileSync(out+'/frames.txt','utf8').trim().split(/\r?\n/).map(line=>{
    const [i,time]=line.split(' '),file=out+'/frames/'+i+'.png',hash=sha(file);
    if(!seen.has(hash)){seen.set(hash,i);return line}
    fs.unlinkSync(file);return seen.get(hash)+' '+time;
  });
  fs.writeFileSync(out+'/frames.txt',frames.join('\n')+'\n');
  const target=path.join(out,folder);fs.mkdirSync(target);
  for(const f of ['motion.txt','frames','frames.txt']) fs.renameSync(path.join(out,f),path.join(target,f));
}
function openEditor(){
  const archive='Phoenix.Code_5.5.13_x64_windows_portable.zip';
  run('curl.exe',['--retry','2','-fsSL','https://github.com/phcode-dev/phoenix-desktop/releases/download/prod-app-v5.5.13/'+archive,'-o',archive]);
  assert.equal(sha(archive),'bbb3863c2a420f4a4c9bfd239d0add12b24a6491d5857c4b486eb431d558a546');
  fs.mkdirSync('editor');run('tar',['-xf',archive,'-C','editor']);
  const app=fs.readdirSync('editor',{recursive:true}).find(f=>/^phoenix[ -]?code.*\.exe$/i.test(path.basename(f)));
  assert(app);launch(path.resolve('editor',app));
}
const scripts=require('./actions.cjs')({share});
shell("New-SmbShare -Name team -Path $env:GUIDE_SAMPLES -ReadAccess ([Security.Principal.WindowsIdentity]::GetCurrent().Name) -Temporary | Out-Null");
try{
  assert.equal(sha(path.join(share,'website','index.html')),sha(path.join(source,'index.html')));
  console.log('Sample is readable on this runner via SMB.');

  launch(path.join(process.env.WINDIR,'explorer.exe'),['shell:MyComputerFolder']);
  desktop('map',scripts.actions);
  if (scripts.verify){
    assert.equal(sha('Z:\\website\\index.html'),sha(path.join(source,'index.html')));
    console.log('Confirmed Z:\\website\\index.html matches the sample.');
  }
  if(scripts.setup){
    openEditor();
    desktop('startup',[12000,'snap foreground']);
    // Read the top left of the disposable desktop, where Windows puts the app icon.
    const desktopPixelColors=shell("Add-Type -AssemblyName System.Drawing; $shot=[System.Drawing.Bitmap]::new((Resolve-Path results/foreground.png).Path); foreach($x in (3..23)){foreach($y in (2..21)){ $color=$shot.GetPixel($x,$y); Write-Output ($color.R.ToString()+','+$color.G+','+$color.B) }}; $shot.Dispose()");
    const active=desktopPixelColors.split(/\s+/).some(rgb=>{const [r,g,b]=rgb.split(',').map(Number);return r>226 && g>42 && g<188 && b<84});
    const showEditor=active?[]:['cursor 640 746 442','click',1350];
    console.log('Phoenix window was in front:',active);
    desktop('open',showEditor.concat(scripts.setup,scripts.open));
  }
}finally{
  shell("if(Test-Path Z:\\){net use Z: /delete /yes | Out-Null};Remove-SmbShare -Name team -Force");
}
