import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {setTimeout as wait} from 'node:timers/promises';

const temp = process.env.RUNNER_TEMP;
const out = path.join(temp, 'scan-capture');
fs.mkdirSync(out, {recursive: true});
const android = (...args) => execFileSync('adb', args, {encoding: 'utf8', timeout: 30000, maxBuffer: 8 * 1024 * 1024}).trim();
const shell = (...args) => android('shell', ...args);
const shot = name => fs.writeFileSync(path.join(out, name + '.png'), execFileSync('adb', ['exec-out', 'screencap', '-p'], {maxBuffer: 12 * 1024 * 1024}));
const active = () => shell('dumpsys', 'activity', 'activities').split('\n').find(line => /topResumedActivity|mResumedActivity/.test(line)) || '';
function screenText() {
  shell('uiautomator', 'dump', '/sdcard/scan-capture-window.xml');
  return shell('cat', '/sdcard/scan-capture-window.xml');
}

const pkg = 'com.google.android.apps.docs';
const report = {platform: 'Android', version: shell('getprop', 'ro.build.version.release'), app: 'Google Drive'};
shell('input', 'keyevent', 'KEYCODE_WAKEUP');
shell('wm', 'dismiss-keyguard');
shell('settings', 'put', 'system', 'screen_off_timeout', '300000');
report.driveVersion = shell('dumpsys', 'package', pkg).match(/versionName=([^\s]+)/)?.[1] || null;
if (!report.driveVersion) throw Error('The Google Play system image does not include Drive.');
const scene = android('emu', 'virtualscene-image', 'wall', path.join(temp, 'practice-page.png'));
if (!scene.includes('OK')) throw Error('The virtual camera did not accept the sample form: ' + scene);
shell('am', 'start', '-W', '-a', 'android.intent.action.MAIN', '-c', 'android.intent.category.LAUNCHER', '-p', pkg);

let xml = '';
for (let i = 0; i < 12; i++) {
  await wait(1100);
  report.activity = active();
  xml = screenText();
  if (/Email or phone|Sign in.{0,80}Google|Sign in to Google Drive/i.test(xml) || /content-desc="(?:Scan|Camera)"/i.test(xml)) break;
  if (/com\.google\.android\.gms\/.*auth/i.test(report.activity) && i >= 5) break;
}
shot('drive-entry');
const signIn = /com\.google\.android\.gms\/.*auth/i.test(report.activity) || /Email or phone|Sign in to Google Drive/i.test(xml);
report.scanCommandVisible = /content-desc="(?:Scan|Camera)"/i.test(xml);
report.scanResult = signIn
  ? 'Blocked. The fresh runner opened Google account sign-in before the Drive camera. No account was added.'
  : report.scanCommandVisible
    ? 'Drive showed its camera control. Review this entry screen before the camera-to-PDF take.'
    : 'The Drive camera was not visible. Review the captured entry screen.';
fs.writeFileSync(path.join(out, 'capture.json'), JSON.stringify(report, null, 2));
fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, '### Google Drive on Android\n\n' + report.scanResult + '\n\nApp version: ' + report.driveVersion + '.\n');
console.log(JSON.stringify(report));
