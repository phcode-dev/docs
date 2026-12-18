module.exports=()=>{const mac=false;
 const cmd=mac?'META':'CONTROL',tap=(x,y)=>['cursor '+x+' '+y+' 465',220,'click',660];
 const act=(x,y)=>['cursor '+x+' '+y+' 874',365,'click',755];
 return [
 12800,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7800,'snap first',
 'tour',620,'snap second','tour',620,'snap third','tour',1380,'snap fourth','tour',780,'snap bye',
 ...tap(583,332),'key '+cmd+'+W',1090,'snap closed',
 'cursor 482 411 400','press',135,'cursor 268 411 680',260,'release',950,'snap closed2', ...tap(13,35),...tap(515,404),...tap(840,180),980,'snap ready',
 'cursor 216 158 472',320,710,
 ...act(13,35),'snap dialog',...act(582,438),815,'snap picker',
 ...act(71,155),'snap documents',
 ...act(239,126),'snap select',
 ...act(974,737),725,'snap project',
 ...act(63,168),1650,'snap page',
 ...act(662,35),240,'snap design',
 'cursor 732 236 540',400,'start',720,
 ...act(724,430),'snap outer',1190,
 ...act(803,743),'snap panel',920,
 ...act(866,639),'snap display',750,
 ...act(871,511),'snap flex',1400,
 ...act(902,504),'snap centered',1140,
 ...act(960,363),'snap closedPanel',930,
 'key CONTROL+S',1350,'snap saved',
 'cursor 345 35 1260',225,'click',440,'cursor 876 177 1090',1910,'snap final','stop'
 ];
};
