import fs from 'node:fs';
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
await wait(1800);
for (let i = 0; i < 3 && await tapLabel(/^(Continue|Start Browsing|Get Started)$/i); i++) {}
await tapLabel(/^Browse$/i);
if (!controls().some(c => /^(On My iPhone|Workshop)(?:,|$)/i.test(c.label))) await tapLabel(/^Browse$/i);
await tapLabel(/^On My iPhone(?:,|$)/i);
await tapLabel(/^Workshop(?:,|$)/i);
shot('files-folder');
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
