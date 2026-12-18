module.exports=()=>{const mac=false;
 const cmd=mac?'META':'CONTROL',tap=(x,y)=>['cursor '+x+' '+y+' 465',220,'click',660];
 const act=(x,y)=>['cursor '+x+' '+y+' 450',205,'click',580];
 return [
 12800,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7800,'snap first',
 'tour',620,'snap second','tour',620,'snap third','tour',1380,'snap fourth','tour',780,'snap bye',
 ...tap(583,mac?275:297),...tap(560,mac?207:229),'key '+cmd+'+W',1090,'snap closed',
 'cursor 482 411 400','press',135,'cursor 268 411 680',260,'release',950,'snap ready',
 'cursor 216 158 472',320,210,
 ...act(13,mac?68:40),'snap dialog',...act(582,438),815,'snap picker',
'key CONTROL+L',390,'snap location'
 ];
};
