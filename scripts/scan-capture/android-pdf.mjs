import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {setTimeout as wait} from 'node:timers/promises';

const out = path.join(process.env.RUNNER_TEMP, 'scan-capture');
const adb = (...args) => execFileSync('adb', args, {encoding:'utf8', maxBuffer:6000000, timeout:25000}).trim();
const shell = (...args) => adb('shell', ...args);
const activity = () => shell('dumpsys','activity','activities').split('\n').find(l => /topResumedActivity|mResumedActivity/.test(l)) || '';
const screenshot = path.join(out, 'android-practice-page.png');

async function pageVisible(attempts) {
  for (let i = 0; i < attempts; i++) {
    await wait(800);
    if (!/PdfViewerActivity/.test(activity())) continue;
    fs.writeFileSync(screenshot,execFileSync('adb',['exec-out','screencap','-p'],{maxBuffer:12000000}));
    const words=execFileSync('tesseract',[screenshot,'stdout','--psm','11'],{encoding:'utf8'}).replace(/\s+/g,' ');
    if (/12\s+March\s+2027/i.test(words)&&/Workshop registration/i.test(words)) return true;
  }
  return false;
}
shell('wm','size','720x1440');
shell('wm','density','280');
adb('push','scripts/scan-capture/workshop-scan-practice.pdf','/sdcard/Download/Workshop.pdf');
shell('am','broadcast','-a','android.intent.action.MEDIA_SCANNER_SCAN_FILE','-d','file:///sdcard/Download/Workshop.pdf');
const uri='content://com.android.externalstorage.documents/document/primary%3ADownload%2FWorkshop.pdf';
let ok=false;
try {
  shell('am','start','-W','-a','android.intent.action.VIEW','-d',uri,'-t','application/pdf','--grant-read-uri-permission','-p','com.google.android.apps.docs');
  ok=await pageVisible(10);
} catch {
  console.log('Opening the same practice PDF through Android Downloads.');
}
for (let attempt=0; !ok && attempt<3; attempt++) {
  shell('am','start','-W','-a','android.intent.action.VIEW_DOWNLOADS');
  await wait(750);
  shell('uiautomator','dump','/sdcard/scan-guide-source.xml');
  const xml=shell('cat','/sdcard/scan-guide-source.xml');
  if (/1 selected/.test(xml)) {
    shell('input','keyevent','KEYCODE_BACK');
    await wait(400);
  }
  const tag=Array.from(xml.matchAll(/<node\b[^>]+>/g),m=>m[0]).find(t=>/text="Workshop(?:\.pdf)?"/i.test(t));
  if (!tag) continue;
  const box=tag.match(/bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/);
  if (!box) continue;
  const x=Math.round((Number(box[1])+Number(box[3]))/2);
  const y=Math.round((Number(box[2])+Number(box[4]))/2)-120;
  shell('input','tap',String(x),String(y));
  ok=await pageVisible(12);
}
assert(ok, 'The authentic Android viewer must show both the workshop title and the complete date');
console.log('Verified the date and title in the Android source screenshot.');
