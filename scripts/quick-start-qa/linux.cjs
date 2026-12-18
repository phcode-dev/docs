module.exports=()=>{const mac=false;
 const cmd=mac?'META':'CONTROL',tap=(x,y)=>['cursor '+x+' '+y+' 465',220,'click',660];
 const act=(x,y)=>['cursor '+x+' '+y+' 874',365,'click',755];
 return [
 12800,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7800,'snap first',
 'tour',620,'snap second','tour',620,'snap third','tour',1380,'snap fourth','tour',780,'snap bye',
 ...tap(583,332),'key '+cmd+'+W',1090,'snap closed',
 'cursor 482 411 400','press',135,'cursor 268 411 680',260,'release',950,'snap closed2', ...tap(13,35),...tap(515,404),...tap(840,180),980,'snap ready',
 'cursor 216 158 472',320,'start',710,
 ...act(13,35),'snap dialog',...act(582,438),815,'snap picker',
 ...act(71,155),'snap documents',
 ...act(239,126),'snap select',
 ...act(974,737),725,'snap project',
 ...act(63,214),1650,'snap page',
 ...act(662,35),240,'snap design',
 'cursor 345 '+(35)+' 710',1080,'snap pen',
 'cursor 525 '+(242)+' 819',350,'double',1100,'snap edit',
 'cursor 605 '+(242)+' 624',320,'double',510,'snap chosen',
 'cursor 817 '+(mac?334:304)+' 495',140,'write away',1130,'snap new',
 'key ENTER',1470,'snap changed',
 ...act(250,170),'cursor 292 398 637',1250,'snap saved','stop'
 ];
};
