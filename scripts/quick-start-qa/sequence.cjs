module.exports=({mac})=>{
 const cmd=mac?'META':'CONTROL',tap=(x,y)=>['cursor '+x+' '+y+' 465',220,'click',660];
 const act=(x,y)=>['cursor '+x+' '+y+' 874',365,'click',755];
 return [
 12800,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7800,'snap first',
 'tour',620,'snap second','tour',620,'snap third','tour',1380,'snap fourth','tour',780,'snap bye',
 ...tap(583,mac?275:297),...tap(560,mac?207:229),'key '+cmd+'+W',1090,'snap closed',
 'cursor 482 411 400','press',135,'cursor 268 411 680',260,'release',950,'snap ready',
 'cursor 216 158 472',320,'start',710,
 ...act(13,mac?68:40),'snap dialog',...act(582,438),815,'snap picker',
 ...act(mac?175:79,mac?270:226),'snap documents',
 ...act(mac?319:232,mac?220:167),'snap select',
 ...act(mac?854:445,mac?558:468),725,'snap project',
 ...act(63,mac?244:216),1650,'snap page',
 'cursor 532 '+(mac?483:453)+' 1100',429,'double',480,'snap word','cursor 552 570 495',200,
 'write away',1950,'snap heading','key '+cmd+'+S',2720,'snap saved','stop'
 ];
};
