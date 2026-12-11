import assert from 'node:assert/strict';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {adb, shell, ui, match, mid, tap, sleep, connectPage, until} from './android.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const urls = [process.env.CONVERTER_URL || 'https://phcode.dev/tools/jpg-to-pdf.html',process.env.CONVERTER_FALLBACK_URL].filter(Boolean);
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
shell('mkdir','-p','/sdcard/Pictures/Workshop');
for (const [i,name] of ['materials.jpg','registration.jpg'].entries()) {
  const dest = '/sdcard/Pictures/Workshop/' + name;
  adb('push',path.join(here,'photos',name),dest);
  shell('touch','-t',i ? '202601010900' : '202601020900',dest);
  shell('am','broadcast','-a','android.intent.action.MEDIA_SCANNER_SCAN_FILE','-d','file://'+dest);
}
await until(() => {
  const rows=shell('content','query','--uri','content://media/external/images/media','--projection','_display_name');
  return rows.includes('materials.jpg') && rows.includes('registration.jpg');
},'both fictional workshop photos to be indexed');
shell('am','force-stop','com.android.chrome');
shell('am','set-debug-app','--persistent','com.android.chrome');
shell("echo 'chrome --disable-fre --no-first-run --no-default-browser-check --force-renderer-accessibility --remote-debugging-socket-name=chrome_devtools_remote' > /data/local/tmp/chrome-command-line");
for (const url of urls) {
  const open = () => shell('am','start','-W','-a','android.intent.action.VIEW','-d',url,'-p','com.android.chrome');
  open();
  await sleep(1400);
  let page;
  try {
    for (let i=0; i<7; i++) {
      const nodes = await until(()=>ui(), 'Chrome startup');
      const dismiss = nodes.find(n=>match(n,/^(No thanks|Use without an account|Continue without an account|Got it)$/i));
      if (!dismiss && nodes.some(n=>n.id==='url_bar' && n.text.includes('jpg-to-pdf'))) break;
      if (dismiss) tap(mid(dismiss));
      await sleep(800);
      open();
    }
    page=await connectPage();
    await until(()=>page.evaluate("document.querySelector('#jpgPdfChoose')?.disabled === false"),'the actual JPG file picker control',35);
    console.log('Ready',await page.evaluate('location.href'),shell('getprop','ro.build.version.release'));
    break;
  } catch(error) {
    if(url===urls.at(-1)) throw error;
    console.log('Trying the pinned production build on the runner:',error.message);
  } finally {page?.close();}
}
