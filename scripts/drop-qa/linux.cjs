module.exports=({project})=>{const mac=false;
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
 'cursor 235 126 450',300,'double',1140,'snap practice',...tap(238,103),...act(974,737),1100,'snap project',
 ...tap(1007,40),...tap(65,214),1600,'snap index',...tap(18,144),855,'snap expanded'
 ];
};
