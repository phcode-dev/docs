import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';

const out = path.join(process.env.RUNNER_TEMP, 'scan-capture');
const run = (exe, args) => execFileSync(exe, args, {encoding: 'utf8', timeout: 35000, maxBuffer: 8000000}).trim();
const adb = (...args) => run('adb', args);
const shell = (...args) => adb('shell', ...args);
function screenshot(name) {
  const file = path.join(out, name + '.png');
  fs.writeFileSync(file, execFileSync('adb', ['exec-out', 'screencap', '-p'], {maxBuffer: 12000000}));
  return file;
}
function controls() {
  shell('uiautomator', 'dump', '/sdcard/scan-guide.xml');
  const xml = shell('cat', '/sdcard/scan-guide.xml');
  return Array.from(xml.matchAll(/<node\b[^>]+>/g), ([tag]) => {
    const attr = name => tag.match(new RegExp(' '+name+'="([^"]*)"'))?.[1] || '';
    const b = attr('bounds').match(/\d+/g)?.map(Number);
    return {text: attr('text') || attr('content-desc'), x: b && Math.round((b[0] + b[2]) / 2), y: b && Math.round((b[1] + b[3]) / 2)};
  });
}
function active() { return shell('dumpsys', 'activity', 'activities').split('\n').find(l => /topResumedActivity|mResumedActivity/.test(l)) || ''; }
function datePosition(file) {
  const words = run('tesseract', [file, 'stdout', '--psm', '11', 'tsv']).split('\n').slice(1).map(r=>r.split('\t'));
  const year = words.find(w => /^2027\W*$/.test(w[11] || ''));
  const month = words.find(w => /^March$/i.test(w[11] || ''));
  if (!year || !month || Math.abs(Number(month[7])-Number(year[7])) > 15) return;
  return {x: Math.round(Number(month[6])+Number(month[8])/2), y: Math.round(Number(month[7])+Number(month[9])/2), height:Number(year[9])};
}

shell('wm', 'size', '720x1440');
shell('wm', 'density', '280');
shell('settings', 'put', 'system', 'show_touches', '1');
const localFilesPackage = shell('pm', 'list', 'packages', 'com.google.android.apps.nbu.files');
fs.writeFileSync(path.join(out, 'files-by-google.json'), JSON.stringify({installed: localFilesPackage.includes('com.google.android.apps.nbu.files')}));
adb('push', 'scripts/scan-capture/workshop-scan-practice.pdf', '/sdcard/Download/Workshop.pdf');
shell('am', 'broadcast', '-a', 'android.intent.action.MEDIA_SCANNER_SCAN_FILE', '-d', 'file:///sdcard/Download/Workshop.pdf');
shell('am', 'start', '-W', '-a', 'android.intent.action.VIEW_DOWNLOADS');
let tapped = false;
for (let i = 0; i < 4 && !tapped; i++) {
  await wait(550);
  const target = controls().find(n => /^Workshop(?:\.pdf)?$/i.test(n.text));
  if (target) {
    screenshot('check-file-list');
    shell('input', 'tap', String(target.x), String(target.y)); tapped = true;
  }
}
if (!tapped) {
  const uri = 'content://com.android.externalstorage.documents/document/primary%3ADownload%2FWorkshop.pdf';
  shell('am', 'start', '-W', '-a', 'android.intent.action.VIEW', '-d', uri, '-t', 'application/pdf', '-f', '1', '-p', 'com.google.android.apps.docs');
}
let target;
for (let i = 0; i < 12; i++) {
  const nodes = controls();
  const choice = nodes.find(n => /^(Drive PDF Viewer|Just once|Open with Drive)$/i.test(n.text));
  if (choice) shell('input', 'tap', String(choice.x), String(choice.y));
  await wait(400);
  target = datePosition(screenshot('check-page'));
  if (target) break;
}
fs.writeFileSync(path.join(out, 'check-viewer.txt'), active());
assert(target, 'The PDF viewer did not show the practice form and its date');
shell('am', 'start', '-W', '-a', 'android.intent.action.VIEW_DOWNLOADS');
await wait(550);
const pdf = controls().find(n => /^Workshop(?:\.pdf)?$/i.test(n.text));
assert(pdf, 'The practice PDF must be visible in Downloads for the recording');
const remote = '/sdcard/Movies/application-pdf-check.mp4';
const started = new Date().toISOString();
const proc = spawn('adb', ['shell', 'screenrecord', '--size', '720x1440', '--bit-rate', '5000000', '--time-limit', '40', remote], {stdio:'inherit'});
const closed = once(proc, 'close');
const begin = performance.now();
const seconds = () => (performance.now()-begin)/1000;
let open, ready, start, pan, end;
try {
  await wait(2700);
  open = seconds();
  shell('input', 'tap', String(pdf.x), String(pdf.y));
  // The activity can be open several seconds before it has painted its PDF.
  // Wait for text from the actual document before touching the screen.
  let loaded;
  for (let i=0; i<12 && !loaded; i++) {
    await wait(400);
    loaded = datePosition(screenshot('check-page'));
  }
  assert(loaded, 'The reopened PDF must finish rendering before the gesture');
  ready = seconds();
  target = loaded;
  await wait(2450);
  start = seconds();
  shell('cmd input tap '+target.x+' '+target.y+'; cmd input tap '+target.x+' '+target.y);
  await wait(850);
  let enlarged = datePosition(screenshot('check-position'));
  if (!enlarged) {
    pan = seconds();
    shell('input', 'swipe', '355', '565', '355', '915', '760');
  }
  end = seconds();
  await wait(3450);
} finally {
  const pid = shell('pidof', 'screenrecord');
  if (pid) shell('kill', '-2', pid);
  await closed;
}
adb('pull', remote, path.join(out, 'check-raw.mp4'));
const zoom = datePosition(screenshot('check-zoom'));
assert(zoom, 'The full date is not visible in the PDF after the double tap');
assert(zoom.height > target.height*1.28, 'The year should enlarge after the real double tap: '+target.height+' to '+zoom.height);
fs.writeFileSync(path.join(out, 'check-take.json'), JSON.stringify({
  platform: 'android', started, point: {x:target.x/720, y:target.y/1440}, start, end, open, ready,
  openPoint: {x:pdf.x/720, y:pdf.y/1440}, pan,
  gesture: 'double-tap', source: active()
}, null, 2));
