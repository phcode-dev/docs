module.exports=({share})=>{
 const tap=(x,y)=>['cursor '+x+' '+y+' 440',200,'click',680];
 const setup=[
  13200,'key ESCAPE',1460,'key ESCAPE',820,'key ESCAPE',7600,'snap first',
  'tour',620,'tour',620,'tour',1380,'tour',800,'snap tour',
  ...tap(583,297),...tap(560,229),'key CONTROL+W',1090,'snap editor',
 ];
 const open=[
  ...tap(13,40),'snap dialog',...tap(582,438),1130,'snap picker',
  'set Z:\\website','key CONTROL+V',830,'snap folder','key ENTER',920,'snap directory',
  ...tap(445,468),1550,'snap project',...tap(63,216),1810,'snap page'
 ];
 return {setup,open,verify:true,actions:[
  2900,'key WINDOWS+UP',800,'snap explorer','cursor 64 244 470','right',850,'snap menu','key ESCAPE',410,
  ...tap(94,36),'snap computer',...tap(244,70),1320,'snap map',
  'set '+share,'key CONTROL+V',960,'snap typed','key ENTER',3940,'snap done',
 ]};
};
