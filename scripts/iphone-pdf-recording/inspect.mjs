import {createRequire} from 'node:module';
import path from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
const require=createRequire(path.join(process.env.RUNNER_TEMP,'safari-inspector/package.json'));
export async function connect(sim,udid,url) {
  const manifest=require.resolve('appium-remote-debugger/package.json');
  const {createRemoteDebugger}=await import(pathToFileURL(path.resolve(path.dirname(manifest),require(manifest).main)).href);
  const socketPath=sim('spawn',udid,'launchctl','getenv','RWI_LISTEN_SOCKET');
  const rd=createRemoteDebugger({bundleId:'com.apple.mobilesafari',isSafari:true,platformVersion:'26.2',socketPath,
    garbageCollectOnExecute:false,targetCreationTimeoutMs:15000,pageReadyTimeout:10000},false);
  try {
    await rd.connect(15000);
    let page;
    for(let i=0;i<8&&!page;i++){page=(await rd.selectApp(url)).find(p=>p.url?.startsWith(url));if(!page)await wait(350);}
    if(!page)throw Error('The converter is not listed by Safari');
    const [appId,pageId]=String(page.id).split('.').map(Number);
    await rd.selectPage(appId,pageId);
    const js=(code,...args)=>rd.executeAtom('execute_script',[code,args]);
    return {
      frame:selector=>js('const e=document.querySelector(arguments[0]);if(!e)return false;e.scrollIntoView({block:"center",behavior:"instant"});return true',selector),
      point:selector=>js('const e=document.querySelector(arguments[0]);if(!e)return null;const b=e.getBoundingClientRect();return {x:Math.round(b.x+b.width/2),y:Math.round(b.y+b.height/2)}',selector),
      names:()=>js('return Array.from(document.querySelectorAll("#jpgPdfList .png-pdf-name"),e=>e.textContent)'),
      close:()=>rd.disconnect()
    };
  }catch(error){await rd.disconnect().catch(()=>{});throw error;}
}
