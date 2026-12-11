import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync, spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';

const temp = process.env.RUNNER_TEMP;
const device = process.env.IPHONE_UDID;
const out = path.join(temp, 'scan-capture');
const run = (cmd, args) => execFileSync(cmd, args, {encoding: 'utf8', timeout: 45000, maxBuffer: 9000000}).trim();
const sim = (...args) => run('xcrun', ['simctl', ...args]);
const axe = (...args) => run(process.env.IPHONE_AXE, [...args, '--udid', device]);
function screenshot(name) {
  const file = path.join(out, name + '.png');
  sim('io', device, 'screenshot', file);
  return file;
}
function ocr(file) {
  return JSON.parse(run(path.join(temp, 'iphone-labels'), [file]));
}
function elements() {
  const matches = [];
  function visit(node) {
    if (!node || typeof node !== 'object') return;
    const frame = node.frame;
    if (frame?.width && frame.height) {
      for (const label of [node.AXLabel, node.AXValue, node.AXUniqueId]) {
        if (typeof label === 'string' && label.length < 260) {
          matches.push({label, x: Math.round(frame.x + frame.width / 2), y: Math.round(frame.y + frame.height / 2)});
        }
      }
    }
    for (const child of Object.values(node)) if (child && typeof child === 'object') visit(child);
  }
  visit(JSON.parse(axe('describe-ui')));
  return matches.filter(p => p.x > 1 && p.x < 402 && p.y > 38 && p.y < 865);
}
function tap(label) {
  const p = elements().find(e => label.test(e.label));
  if (p) axe('tap', '-x', String(p.x), '-y', String(p.y));
  return p;
}

sim('terminate', device, 'com.apple.DocumentsApp');
sim('launch', device, 'com.apple.DocumentsApp');
await wait(1000);
const filename = /^Workshop scan practice(?:,|$)/i;
if (!elements().some(e => filename.test(e.label))) {
  for (const locator of [/^Browse$/i, /^Browse$/i, /^On My iPhone(?:,|$)/i, /^Workshop(?:,|$)/i]) {
    if (elements().some(e => filename.test(e.label))) break;
    if (tap(locator)) await wait(450);
  }
}
screenshot('check-file-list');
const file = elements().find(e => filename.test(e.label));
assert(file, 'The practice PDF was missing from Files');
axe('tap', '-x', String(file.x), '-y', String(file.y), '--hold', '0.85');
await wait(650);
screenshot('file-actions');
fs.writeFileSync(path.join(out, 'file-actions.json'), JSON.stringify(elements(), null, 2));
const quickLook = tap(/^(Quick Look|QuickLook|Preview with Quick Look)$/i);
let lines = [];
function readDate(name) {
  lines = ocr(screenshot(name));
  return lines.find(l => /12\s*March\s*2027/i.test(l.text));
}
async function findDate(attempts) {
  for (let i = 0; i < attempts; i++) {
    await wait(500);
    const d = readDate('check-page');
    if (d) return d;
    if (tap(/^(Continue|Get Started|Start Browsing|Start Using Preview)$/i)) await wait(450);
  }
}
let date = quickLook && await findDate(3);
let viewer = 'Files Quick Look';
if (!date) {
  // Safari also opens the public article's PDF link in its native viewer.
  // Serve identical fixture bytes from the runner while this draft is private.
  const host = spawn(process.execPath, ['scripts/scan-capture/serve-practice.mjs'], {stdio: 'inherit'});
  process.on('exit', () => host.kill());
  host.unref();
  run('curl', ['-fsS', '--retry', '4', '--retry-connrefused', '-o', '/dev/null', 'http://127.0.0.1:8937/Workshop.pdf']);
  sim('launch', device, 'com.apple.mobilesafari');
  const url = 'http://127.0.0.1:8937/Workshop.pdf';
  sim('openurl', device, url);
  await wait(1200);
  date = await findDate(4);
  if (!date) {
    sim('openurl', device, url);
    date = await findDate(5);
  }
  viewer = 'Safari PDF viewer';
}
fs.writeFileSync(path.join(out, 'check-visible.json'), JSON.stringify(lines, null, 2));
assert(date, 'The viewer did not display the practice form and its date');
const x = Math.round(date.x * 402);
const y = Math.round(date.y * 874);
const radius = 12, scale = 2.7;
const started = new Date().toISOString();
const proc = spawn('xcrun', ['simctl', 'io', device, 'recordVideo', '--codec=h264', '--force', path.join(out, 'check-raw.mp4')], {stdio: 'inherit'});
const closed = once(proc, 'close');
const begin = performance.now();
const seconds = () => (performance.now() - begin) / 1000;
let start, end, pan;
try {
  await wait(3500);
  start = seconds();
  axe('gesture', 'pinch', '-x', String(x), '-y', String(y), '--radius', String(radius), '--scale', String(scale), '--duration', '0.85');
  end = seconds();
  await wait(780);
  if (!readDate('zoom-position')) {
    pan = seconds();
    axe('swipe', '--start-x', '200', '--start-y', '365', '--end-x', '200', '--end-y', '555', '--duration', '0.75');
    end = seconds();
  }
  await wait(3350);
} finally {
  proc.kill('SIGINT');
  await closed;
}
const result = ocr(screenshot('check-zoom'));
fs.writeFileSync(path.join(out, 'check-result-visible.json'), JSON.stringify(result, null, 2));
assert(result.some(l => /12\s*March\s*2027/i.test(l.text)), 'The full date is not visible after zooming');
fs.writeFileSync(path.join(out, 'check-take.json'), JSON.stringify({
  platform: 'iphone', started, point: {x: x / 402, y: y / 874}, radius: radius / 402, scale, start, end,
  pan, gesture: 'pinch', source: viewer
}, null, 2));
