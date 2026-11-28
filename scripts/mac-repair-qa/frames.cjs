const fs=require('node:fs'),path=require('node:path'),{execFileSync}=require('node:child_process');
const dest=process.argv[2],folder=path.join(dest,'frames');
fs.mkdirSync(folder,{recursive:true});
const times=[];
while(!fs.existsSync(path.join(dest,'STOP'))&&times.length<900){
 const file=String(times.length+1).padStart(5,'0')+'.jpg',start=Date.now();
 try{execFileSync('screencapture',['-x','-m','-C','-t','jpg',path.join(folder,file)],{stdio:'ignore',timeout:5000});}catch{break;}
 times.push([file,Math.round((start+Date.now())/2)]);fs.writeFileSync(path.join(dest,'frames.json'),JSON.stringify(times));
 Atomics.wait(new Int32Array(new SharedArrayBuffer(4)),0,0,50);
}
