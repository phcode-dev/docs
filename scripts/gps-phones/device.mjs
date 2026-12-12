import {execFileSync} from 'node:child_process';
import {setTimeout as delay} from 'node:timers/promises';

export const sleep = delay;
export function adb(...args) {
  return execFileSync(process.env.ADB || 'adb', args, {encoding: 'utf8', timeout: 24000, maxBuffer: 12e6}).trim();
}
export function shell(...args) { return adb('shell', ...args); }
export async function until(check, label, seconds = 20) {
  const start = Date.now();
  let detail;
  do {
    try { const result = await check(); if (result) return result; }
    catch (error) { detail = error.message; }
    await delay(200);
  } while (Date.now() - start < seconds * 1000);
  throw new Error('Timed out waiting for ' + label + (detail ? ' (' + detail + ')' : ''));
}
function unescapeXml(value) {
  return value.replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>').replaceAll('&#10;', '\n').replaceAll('&amp;', '&');
}
export function ui() {
  const completed = shell('uiautomator', 'dump', '/sdcard/window-docs-capture.xml');
  if (!completed.includes('dumped to')) throw new Error('Android is changing activities');
  const xml = shell('cat', '/sdcard/window-docs-capture.xml');
  return Array.from(xml.matchAll(/<node\b([^>]+)>/g), ([, raw]) => {
    const fields = Object.fromEntries(Array.from(raw.matchAll(/([\w-]+)="([^"]*)"/g), ([, k, v]) => [k, unescapeXml(v)]));
    const coords = fields.bounds?.match(/-?\d+/g)?.map(Number) || [];
    return {text: fields.text, description: fields['content-desc'], id: fields['resource-id']?.split('/').at(-1),
      className: fields.class, selected: fields.selected === 'true', packageName: fields.package,
      left: coords[0], top: coords[1], right: coords[2], bottom: coords[3]};
  });
}
export function mid(box) { return {x: Math.round((box.left + box.right) / 2), y: Math.round((box.top + box.bottom) / 2)}; }
export function tap(point) { shell('input', 'tap', String(point.x), String(point.y)); }
export function labels(nodes) { return nodes.map(n => n.text || n.description || n.id).filter(Boolean); }
export function match(node, pattern) { return [node.text, node.description, node.id].some(s => s && pattern.test(s)); }
export function photoTiles(nodes) {
  const labelled=nodes.filter(n=>/Photo taken on|Image taken on/i.test(n.description||''));
  return (labelled.length?labelled:nodes.filter(n=>n.id==='icon_thumbnail')).sort((a,b)=>a.top-b.top||a.left-b.left);
}
async function channel(page) {
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    const limit = setTimeout(() => {ws.close(); reject(new Error('Chrome socket timed out'));}, 3500);
    ws.addEventListener('open', () => {clearTimeout(limit); resolve();}, {once:true});
    ws.addEventListener('error', () => {clearTimeout(limit); reject(new Error('Chrome socket failed'));}, {once:true});
  });
  const pending = new Map();
  let seq = 0;
  ws.addEventListener('message', event => {
    const res = JSON.parse(event.data);
    const item = pending.get(res.id);
    if (!item) return;
    pending.delete(res.id);
    if (res.error) item.reject(new Error(res.error.message)); else item.resolve(res.result);
  });
  async function evaluate(expression, timeout=3500) {
    const id = ++seq;
    const msg = new Promise((resolve, reject) => {
      const timer = setTimeout(() => {pending.delete(id); reject(new Error('Chrome tab did not respond'));}, timeout);
      pending.set(id, {
        resolve(value) {clearTimeout(timer); resolve(value);},
        reject(error) {clearTimeout(timer); reject(error);}
      });
    });
    ws.send(JSON.stringify({id, method: 'Runtime.evaluate', params: {expression, returnByValue: true, awaitPromise: true}}));
    const reply = await msg;
    if (reply.exceptionDetails) throw new Error(reply.exceptionDetails.exception?.description || reply.exceptionDetails.text);
    return reply.result.value;
  }
  return {evaluate, close() {ws.close();}};
}
export async function connectPage() {
  const port = adb('forward', 'tcp:0', 'localabstract:chrome_devtools_remote');
  try {
    const selected=await until(async()=>{
      const tabs=await (await fetch('http://127.0.0.1:'+port+'/json/list',{signal:AbortSignal.timeout(1800)})).json();
      for(const tab of tabs.filter(t=>t.type==='page' && t.url.includes('/tools/image-resizer.html'))) {
        const next=await channel(tab);
        try {if(await next.evaluate("document.visibilityState==='visible'")) return next;}
        catch { /* Android can freeze the renderer for an older background tab. */ }
        next.close();
      }
    },'the foreground converter in Android Chrome',65);
    return {evaluate:selected.evaluate,close(){selected.close();adb('forward','--remove','tcp:'+port);}};
  } catch(error) {adb('forward','--remove','tcp:'+port);throw error;}
}
