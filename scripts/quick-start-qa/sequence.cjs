module.exports=({mac})=>{
 const cmd=mac?'META':'CONTROL',tap=(x,y)=>['cursor '+x+' '+y+' 465',220,'click',660];
 return [
 12800,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7800,'snap first',
 'tour',620,'snap second','tour',620,'snap third','tour',1380,'snap fourth','tour',780,'snap bye',
 ...tap(583,mac?275:297),...tap(560,mac?207:229),'key '+cmd+'+W',1090,'snap closed',
 'cursor 482 411 400','press',135,'cursor 196 411 680',260,'release',950,'snap ready',
 ...tap(13,mac?68:40),'snap dialog',...tap(582,438),1280,'snap picker',
 ...tap(mac?175:79,mac?270:226),670,'snap documents',
 ...tap(mac?319:232,mac?220:167),510,'snap select',...tap(mac?854:445,mac?558:468),2180,'snap project',
 ...tap(63,mac?244:216),2900,'snap page'
 ];
};
