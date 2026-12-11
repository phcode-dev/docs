import assert from 'node:assert/strict';
import path from 'node:path';
import {statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {adb, shell, ui, match, mid, tap, sleep, connectPage, until, photoTiles} from './android.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const url = 'https://phcode.dev/tools/jpg-to-pdf.html';
assert([shell('getprop','ro.kernel.qemu'),shell('getprop','ro.boot.qemu')].includes('1'),
  'Run the recording only on a disposable Android emulator.');
shell('wm','size','720x1440');
shell('wm','density','300');
shell('settings','put','system','accelerometer_rotation','0');
shell('settings','put','system','user_rotation','0');
shell('settings','put','system','show_touches','1');
shell('settings','put','secure','immersive_mode_confirmations','confirmed');
shell('settings','put','system','screen_off_timeout','1800000');
shell('settings','put','global','stay_on_while_plugged_in','7');
shell('settings','put','global','development_settings_enabled','1');
shell('settings','put','global','animator_duration_scale','1');
shell('cmd','uimode','night','no');
shell('input','keyevent','KEYCODE_WAKEUP');
shell('wm','dismiss-keyguard');
const collection='content://media/external_primary/images/media';
const columns='_id:_display_name:_size:mime_type:relative_path:is_pending:datetaken';
for (const [i,name] of ['registration.jpg','materials.jpg'].entries()) {
  const source=path.join(here,'photos',name);
  const staged='/data/local/tmp/workshop-'+name;
  adb('push',source,staged);
  shell('content','insert','--uri',collection,'--bind','_display_name:s:'+name,
    '--bind','relative_path:s:DCIM/Camera/','--bind','mime_type:s:image/jpeg','--bind','is_pending:i:1');
  const lines=shell('content','query','--uri',collection+'?includePending=1','--projection',columns).split('\n');
  const pending=lines.find(l=>l.includes('_display_name='+name+',') && l.includes('is_pending=1'));
  assert(pending,'Missing draft media row for '+name);
  const row=collection+'/'+pending.match(/_id=(\d+)/)[1];
  shell('content write --uri '+row+' < '+staged);
  const day=86400000;
  shell('content','update','--uri',row,'--bind','is_pending:i:0','--bind','datetaken:l:'+Math.floor(Date.now()-(2-i)*day));
  const saved=shell('content','query','--uri',row,'--projection',columns);
  assert(saved.includes('_size='+statSync(source).size) && saved.includes('mime_type=image/jpeg') && saved.includes('is_pending=0'),saved);
  console.log(saved);
}
shell('content','call','--uri','content://media','--method','wait_for_idle');
shell('am','force-stop','com.android.chrome');
shell('am','set-debug-app','--persistent','com.android.chrome');
shell("echo 'chrome --disable-fre --no-first-run --no-default-browser-check --force-renderer-accessibility --remote-debugging-socket-name=chrome_devtools_remote' > /data/local/tmp/chrome-command-line");
const open = () => shell('am','start','-W','-a','android.intent.action.VIEW','-d',url,'-p','com.android.chrome');
open();
await sleep(1500);
for (let i=0; i<7; i++) {
  const nodes = await until(()=>ui(), 'Chrome startup');
  if (nodes.some(n=>n.id==='url_bar' && n.text.includes('jpg-to-pdf'))) break;
  const dismiss = nodes.find(n=>match(n,/^(No thanks|Use without an account|Continue without an account|Got it)$/i));
  if (dismiss) { tap(mid(dismiss)); await sleep(800); open(); }
  await sleep(800);
}
const page=await connectPage();
try {
  await until(()=>page.evaluate("document.querySelector('#jpgPdfChoose')?.disabled === false"),'the actual JPG file picker control',35);
  console.log('Ready',await page.evaluate('location.href'),shell('getprop','ro.build.version.release'),await page.evaluate('navigator.userAgent'));
  // Load the deployed converter's on-demand PDF library once on the fresh
  // Android network. The take still creates its own PDF in the real interface.
  const checkLibrary=async()=>{
    const entry=Array.from(document.scripts,s=>s.src).find(src=>src.includes('/tool-jpg-to-pdf-'));
    async function asset(url) {
      const response=await fetch(url);
      if(!response.ok) throw Error(response.status+' '+url);
      return response.text();
    }
    const match=(text,re)=>{const name=text.match(re)?.[1];if(!name)throw Error('Could not identify the published PDF library');return name;};
    const worker=new URL(match(await asset(entry),/["'](jpg-pdf-worker-[^"']+\.js)["']/),entry);
    const lib=new URL(match(await asset(worker),/import\(["'](\.\/index-[^"']+\.js)["']\)/),worker);
    const bytes=(await asset(lib)).length;
    const pdf=await import(lib.href);
    const doc=await pdf.PDFDocument.create();doc.addPage();
    return {library:lib.pathname,bytes,createdPdfBytes:(await doc.save()).length};
  };
  console.log('Published PDF library',await page.evaluate('('+checkLibrary.toString()+')()',45000));
  // A freshly booted emulator can open the picker before its first media sync.
  // Warm it here so the tutorial starts with two photos, as a reader would.
  let ready=false;
  for(let visit=0;visit<3&&!ready;visit++){
    const choose=await until(()=>ui().find(n=>match(n,/^Choose JPG files$/i)), 'Chrome file-picker button');
    tap(mid(choose));
    try {
      await until(()=>photoTiles(ui()).length===2,'two visible camera photos',12);
      ready=true;
    } catch(error) {console.log(error.message);}
    if(!ready && visit===2) throw new Error('The Android photo picker has no two camera photos');
    shell('input','keyevent','KEYCODE_BACK');
    await sleep(600);
  }
} finally {page.close();}
