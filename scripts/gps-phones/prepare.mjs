import assert from 'node:assert/strict';
import path from 'node:path';
import {statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {adb, shell, ui, match, mid, tap, sleep, connectPage, until, photoTiles} from './device.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const url = 'https://phcode.dev/tools/image-resizer.html';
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
for (const [i,name] of ['workshop.jpg'].entries()) {
  const source=path.join(here,name);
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
  if (nodes.some(n=>n.id==='url_bar' && n.text.includes('image-resizer'))) break;
  const dismiss = nodes.find(n=>match(n,/^(No thanks|Use without an account|Continue without an account|Got it)$/i));
  if (dismiss) { tap(mid(dismiss)); await sleep(800); open(); }
  await sleep(800);
}
