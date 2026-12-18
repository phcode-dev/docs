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
 ...act(662,mac?67:37),240,'snap design',
 'cursor 345 '+(mac?67:37)+' 710',1080,'snap pen',
 'cursor 525 '+(mac?274:244)+' 819',350,'double',1100,'snap edit',
 'cursor 638 '+(mac?274:244)+' 624',320,'double',510,'snap chosen',
 'cursor 817 '+(mac?334:304)+' 495',140,'write away',1130,'snap new',
 'key ENTER',1470,'snap changed',
 ...act(250,mac?203:173),'cursor 292 398 637',1250,'snap saved','stop'
 ];
};
