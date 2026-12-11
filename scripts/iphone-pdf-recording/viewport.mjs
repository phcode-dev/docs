import http from 'node:http';
import fs from 'node:fs';
import {setTimeout as wait} from 'node:timers/promises';

// Serve the published bytes if Safari's inspection protocol is unavailable.
// Frame and measure controls. The optional off-camera starting fixture is
// used only for a clearly labelled clip that begins with both photos loaded.
function bridge(){
  let seen=0;
  const createObjectURL=URL.createObjectURL;
  URL.createObjectURL=function(blob){
    const result=createObjectURL.call(this,blob);
    if(blob instanceof Blob && blob.type==='application/pdf'){
      fetch('/__record/export',{method:'POST',body:blob}).catch(()=>{});
    }
    return result;
  };
  // Preserve the exact bytes sent to Safari from the genuine Download PDF
  // action so that the file shown in the preview can be checked independently.
  document.addEventListener('click',e=>{
    const link=e.target.closest?.('a[download]');
    if(link?.href.startsWith('blob:') && link.download.endsWith('.pdf')){
      fetch(link.href).then(r=>r.blob()).then(file=>fetch('/__record/export',{method:'POST',body:file})).catch(()=>{});
    }
  },true);
  async function check(){
    try{
      const req=await (await fetch('/__record/frame?seen='+seen,{cache:'no-store'})).json();
      if(req.id<=seen)return;
      seen=req.id;
      const el=req.selector?document.querySelector(req.selector):null;
      let value=null;
      if(req.op==='frame'&&el){el.scrollIntoView({block:'center',behavior:'instant'});value=true;}
      if(req.op==='point'&&el){const r=el.getBoundingClientRect();value={x:Math.round(r.x+r.width/2),y:Math.round(r.y+r.height/2)};}
      if(req.op==='names')value=Array.from(document.querySelectorAll('#jpgPdfList .png-pdf-name'),n=>n.textContent);
      if(req.op==='prepare-fixture'){
        const transfer=new DataTransfer();
        for(const name of ['materials.jpg','registration.jpg']){
          const bytes=await (await fetch('/__record/sample/'+name)).blob();
          transfer.items.add(new File([bytes],name,{type:'image/jpeg'}));
        }
        const input=document.querySelector('#jpgPdfFiles');
        input.files=transfer.files;input.dispatchEvent(new Event('change',{bubbles:true}));value=true;
      }
      await fetch('/__record/position',{method:'POST',body:JSON.stringify({id:req.id,value})});
    }catch{}
  }
  setInterval(check,160);
}
export async function serveLiveBuild(){
  let id=0,command={id},result;
  const root='https://phcode.dev';
  const server=http.createServer(async(req,res)=>{
    const target=new URL(req.url,'http://localhost');
    if(target.pathname==='/__record/export' && req.method==='POST'){
      const chunks=[];let size=0;
      for await(const p of req){size+=p.length;if(size>4000000){res.writeHead(413);return res.end();}chunks.push(p);}
      const file=Buffer.concat(chunks);
      if(file.subarray(0,5).toString()==='%PDF-')fs.writeFileSync(process.env.RUNNER_TEMP+'/iphone-take/exported.pdf',file);
      res.writeHead(204);return res.end();
    }
    if(/^\/__record\/sample\/(materials|registration)\.jpg$/.test(target.pathname)){
      const name=target.pathname.split('/').pop();
      res.writeHead(200,{'Content-Type':'image/jpeg'});
      return fs.createReadStream('scripts/mobile-pdf-recording/photos/'+name).pipe(res);
    }
    if(target.pathname==='/__record/frame'){res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});return res.end(JSON.stringify(command));}
    if(target.pathname==='/__record/position'){
      let body='';for await(const segment of req){body+=segment.toString();if(body.length>15000){res.writeHead(413);return res.end();}}
      try{result=JSON.parse(body)}catch{}res.writeHead(204);return res.end();
    }
    if(target.pathname==='/__record/position.js'){res.writeHead(200,{'Content-Type':'application/javascript'});return res.end('('+bridge.toString()+')();');}
    try{
      const remote=await fetch(root+target.pathname+target.search);
      const mime=remote.headers.get('content-type')||'application/octet-stream';
      let data=Buffer.from(await remote.arrayBuffer());
      if(target.pathname==='/tools/jpg-to-pdf.html'&&remote.ok)
        data=Buffer.from(data.toString().replace('</body>','<script src="/__record/position.js"></script></body>'));
      res.writeHead(remote.status,{'Content-Type':mime,'Cache-Control':'no-cache','Access-Control-Allow-Origin':'*'});res.end(data);
    }catch{res.writeHead(502);res.end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  async function measure(op,selector){
    command={id:++id,op,selector};result=null;
    for(let n=0;n<120;n++){if(result?.id===id)return result.value;await wait(125);}
    throw Error('Safari viewport timed out: '+op);
  }
  return {url:'http://127.0.0.1:'+server.address().port+'/tools/jpg-to-pdf.html',
    frame:selector=>measure('frame',selector),point:selector=>measure('point',selector),names:()=>measure('names'),
    prepareFixture:()=>measure('prepare-fixture'),close:()=>server.close()};
}
