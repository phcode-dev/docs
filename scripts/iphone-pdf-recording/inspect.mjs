import {createRequire} from 'node:module';
import path from 'node:path';
import {setTimeout as wait} from 'node:timers/promises';
import {pathToFileURL} from 'node:url';
const require=createRequire(path.join(process.env.RUNNER_TEMP,'safari-inspector/package.json'));
export async function connect(sim,udid,url) {
  const {createRemoteDebugger}=await import(pathToFileURL(require.resolve('appium-remote-debugger')).href);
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
    return {js:(code,...args)=>rd.executeAtom('execute_script',[code,args]),close:()=>rd.disconnect()};
  }catch(error){await rd.disconnect().catch(()=>{});throw error;}
}
