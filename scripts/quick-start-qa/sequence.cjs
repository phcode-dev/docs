module.exports=({mac,docs})=>{
 const cmd=mac?'META':'CONTROL',tap=(x,y)=>['cursor '+x+' '+y+' 418',220,'click',660];
 return [
 12800,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7800,'snap first',
 'tour',620,'snap second','tour',620,'snap third','tour',1380,'snap fourth','tour',780,'snap bye',
 ...tap(423,mac?646:669),...tap(560,mac?207:229),'key '+cmd+'+W',1090,'snap ready',
 ...tap(13,mac?68:40),'snap dialog',...tap(582,438),1280,'snap picker',
 ...(mac?['key META+SHIFT+O']:['key ALT+D',300,'set '+docs,380,'key CONTROL+V',420,'key ENTER']),1250,'snap documents',
 'write first',900,'snap select','key ENTER',2800,'snap project',
 ...tap(63,mac?244:216),2900,'snap page'
 ];
};
