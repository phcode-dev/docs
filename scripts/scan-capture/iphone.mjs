import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import {execFileSync, spawn} from 'node:child_process';
import {once} from 'node:events';
import {setTimeout as wait} from 'node:timers/promises';

const temp = process.env.RUNNER_TEMP;
const out = path.join(temp, 'scan-capture');
fs.mkdirSync(out, {recursive: true});
const device = process.env.IPHONE_UDID;
const run = (program, args) => execFileSync(program, args, {
  encoding: 'utf8', timeout: 45000, maxBuffer: 8 * 1024 * 1024,
}).trim();
const sim = (...args) => run('xcrun', ['simctl', ...args]);
const axe = (...args) => run(process.env.IPHONE_AXE, [...args, '--udid', device]);
const shot = name => sim('io', device, 'screenshot', path.join(out, name + '.png'));

function controls() {
  const results = [];
  const visit = node => {
    if (!node || typeof node !== 'object') return;
    const r = node.frame;
    if (r?.width > 0 && r.height > 0) {
      for (const label of [node.AXLabel, node.AXValue, node.AXUniqueId]) {
        if (typeof label === 'string' && label.length > 0 && label.length < 180) {
          results.push({label, x: r.x + r.width / 2, y: r.y + r.height / 2});
        }
      }
    }
    for (const child of Object.values(node)) if (child && typeof child === 'object') visit(child);
  };
  visit(JSON.parse(axe('describe-ui')));
  return results.filter(item => item.x > 0 && item.x < 402 && item.y > 38 && item.y < 866);
}

async function tapLabel(pattern) {
  const found = controls().find(item => pattern.test(item.label));
  if (!found) return false;
  axe('tap', '-x', String(Math.round(found.x)), '-y', String(Math.round(found.y)));
  await wait(700);
  return true;
}

async function record(name, action) {
  const recorder = spawn('xcrun', ['simctl', 'io', device, 'recordVideo', '--codec=h264', '--force', path.join(out, name + '.mp4')], {stdio: 'inherit'});
  const stopped = once(recorder, 'close');
  try { await wait(1200); await action(); } finally { recorder.kill('SIGINT'); await stopped; }
}

const report = {platform: 'iOS 26.2', device: 'iPhone 17 Pro simulator', app: 'Files'};
const helper = path.join(temp, 'scan-camera-info');
run('xcrun', ['--sdk', 'iphonesimulator', 'clang', '-fobjc-arc', '-fmodules',
  '-target', 'arm64-apple-ios17.0-simulator', '-isysroot', run('xcrun', ['--sdk', 'iphonesimulator', '--show-sdk-path']),
  'scripts/scan-capture/camera-info.m', '-framework', 'AVFoundation', '-framework', 'VisionKit', '-framework', 'Foundation', '-o', helper]);
run('codesign', ['--force', '--sign', '-', helper]);
report.hardware = JSON.parse(sim('spawn', device, helper));
const folder = sim('get_app_container', device, 'dev.phcode.qa.workshop', 'data');
fs.copyFileSync('scripts/scan-capture/workshop-scan-practice.pdf', path.join(folder, 'Documents', 'Workshop scan practice.pdf'));
sim('launch', device, 'com.apple.DocumentsApp');
await wait(1700);
let button;
const file = /^Workshop scan practice(?:,|$)/i;
for (let attempt = 0; attempt < 16 && !button; attempt++) {
  const screen = controls();
  if (screen.some(c => file.test(c.label))) {
    button = screen.find(c => /^More$/i.test(c.label) && c.x > 290 && c.y < 180);
    if (button) break;
  }
  const next = [/^(Continue|Start Browsing|Get Started)$/i, /^Workshop(?:, folder|$)/i, /^On My iPhone(?:,|$)/i, /^Browse$/i]
    .find(pattern => screen.some(c => pattern.test(c.label)));
  if (next) await tapLabel(next);
  await wait(500);
}
assert(button, 'The sample file and upper-right More button must both be visible in Files');
shot('iphone-files-folder');
fs.writeFileSync(path.join(out,'iphone-more.json'),JSON.stringify({x:button.x,y:button.y,width:402,height:874}));
let menu;
await record('files-menu-observation', async () => {
  report.openedMenu = await tapLabel(/^(More|More Options|More actions|Show more options|DOC\.moreActions)$/i);
  await wait(650);
  menu = controls();
  report.scanCommandVisible = menu.some(c => /^Scan Documents$/i.test(c.label));
  shot('files-more');
  fs.writeFileSync(path.join(out, 'files-more-controls.json'), JSON.stringify(menu, null, 2));
  if (report.scanCommandVisible) {
    await tapLabel(/^Scan Documents$/i);
    shot('scan-command-result');
  }
  await wait(600);
});
report.scanResult = report.hardware.cameraCount === 0
  ? 'Blocked. The simulator reported no camera. A completed paper scan cannot be recorded here.'
  : 'Camera hardware reported. Review the captured scanner screen before the camera-to-PDF take.';
fs.writeFileSync(path.join(out, 'capture.json'), JSON.stringify(report, null, 2));
fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, '### iPhone Files\n\n' + report.scanResult +
  '\n\nCamera devices: ' + report.hardware.cameraCount + '. VisionKit document camera: ' + report.hardware.documentCameraSupported +
  '. Scan Documents shown in the captured menu: ' + report.scanCommandVisible + '.\n');
console.log(JSON.stringify(report));
