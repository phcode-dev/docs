module.exports=()=>{const mac=false;
 const cmd=mac?'META':'CONTROL',tap=(x,y)=>['cursor '+x+' '+y+' 465',220,'click',660];
 const act=(x,y)=>['cursor '+x+' '+y+' 874',365,'click',755];
 return [
 12800,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7800,'snap first',
 'tour',620,'snap second','tour',620,'snap third','tour',1380,'snap fourth','tour',780,'snap bye',
 ...tap(583,mac?275:292),...tap(560,mac?207:223),'key '+cmd+'+W',1090,'snap closed',
 'cursor 482 411 400','press',135,'cursor 268 411 680',260,'release',950,'snap ready',
 'cursor 216 158 472',320,470,
 ...act(13,mac?68:40),'snap dialog',...act(582,438),815,'snap picker',
 ...act(71,155),'snap documents',
 ...act(243,104),'snap select',
 ...act(974,737),725,'snap project',
 ...act(63,mac?244:210),1650,'snap page',
 ...act(662,mac?67:37),240,'snap design',
 'cursor 345 '+(mac?67:37)+' 710',1080,'snap pen',
'cursor 531 245 500',270,'double',960,'snap edit'
 ];
};
