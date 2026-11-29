const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {execFileSync}=require('node:child_process');
const fs=require('node:fs/promises'), path=require('node:path'), os=require('node:os');
const {pathToFileURL}=require('node:url');
const {chromium}=require('../.qa-runtime/node_modules/playwright-core');
const root=path.resolve(__dirname,'..');
async function main(){
  const dir=await fs.mkdtemp(path.join(os.tmpdir(),'cafe-anchor-')),zip=path.join(root,'static/tutorials/cafe-hours.zip');
  if(process.platform==='win32'){
    execFileSync('pwsh.exe',['-NoProfile','-NonInteractive','-Command','Expand-Archive -LiteralPath $env:CAFE_ARCHIVE -DestinationPath $env:CAFE_DEST -ErrorAction Stop'],{env:{...process.env,CAFE_ARCHIVE:zip,CAFE_DEST:dir}});
  }else if(process.platform==='darwin'){execFileSync('ditto',['-x','-k',zip,dir]);}else{execFileSync('unzip',['-q',zip,'-d',dir]);}
  const project=path.join(dir,'cafe-hours'),entry=path.join(project,'index.html');
  const files=(await fs.readdir(project)).sort();assert.deepEqual(files,['breakfast.jpg','index.html','styles.css']);
  const text=await fs.readFile(entry,'utf8'),article=(await fs.readFile(path.join(root,'docs/10-Tutorials/12-link-to-section.md'),'utf8')).replace(/\r\n/g,'\n');
  const snippets=[...article.matchAll(/^ *`{3}html\n([^\n]+)\n *`{3}$/gm)].map(m=>m[1].trim());assert.equal(snippets.length,2);
  const originals=await Promise.all(['breakfast.jpg','styles.css'].map(f=>fs.readFile(path.join(project,f))));
  const browser=await chromium.launch({channel:'chrome'});
  try{
    const pg=await browser.newPage();await pg.goto(pathToFileURL(entry).href);
    assert.equal(await pg.locator('header a').getAttribute('href'),'#');assert.equal(await pg.locator('.hours h2').getAttribute('id'),null);
    for(const s of ['<a href="#">Opening hours</a>','<h2>Opening hours</h2>'])assert.equal(text.split(s).length,2);
    const edited=text.replace('<a href="#">Opening hours</a>',snippets[0]).replace('<h2>Opening hours</h2>',snippets[1]);
    await fs.writeFile(entry,edited);assert.equal(await fs.readFile(entry,'utf8'),edited);
    const savedByDesktopAI='6e76499b36d5c957094fd1b5a42597d05db9bd086ef15be0cb10f6f5f059cbdf';
    assert.equal(createHash('sha256').update(await fs.readFile(entry)).digest('hex'),savedByDesktopAI,
      'The tested menu must match the HTML saved by the desktop Visual AI walkthrough');
    for(const width of [320,390,1280]){
      await pg.setViewportSize({width,height:680});await pg.goto(pathToFileURL(entry).href);await pg.reload();
      await pg.locator('img').evaluate(img=>img.decode());
      assert.equal(await pg.locator('.intro img').evaluate(img=>img.naturalWidth),900);
      assert(await pg.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
      await pg.keyboard.press('Tab');assert(await pg.locator('header a').evaluate(a=>document.activeElement===a));await pg.keyboard.press('Enter');
      await pg.waitForFunction(()=>location.hash==='#opening-hours'&&scrollY>0);
      const landing=await pg.locator('#opening-hours').evaluate(n=>({y:n.getBoundingClientRect().top,h:innerHeight,count:document.querySelectorAll('#opening-hours').length,text:n.closest('section').innerText}));
      assert.equal(landing.count,1);assert(landing.y>=0&&landing.y<landing.h);assert.match(landing.text,/8 am – 4 pm/);assert.match(landing.text,/9 am – 2 pm/);
      await pg.goBack();assert.equal(new URL(pg.url()).hash,'');
      await pg.getByRole('link',{name:'Opening hours'}).click();await pg.waitForURL(url=>url.hash==='#opening-hours');
    }
    for(const [i,file]of ['breakfast.jpg','styles.css'].entries())assert.deepEqual(await fs.readFile(path.join(project,file)),originals[i]);
    console.log(process.platform,browser.version(),'tested native ZIP extraction, packaged image and CSS, both written edits, keyboard and click navigation at 320, 390, and 1280 pixels.');
  }finally{await browser.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
