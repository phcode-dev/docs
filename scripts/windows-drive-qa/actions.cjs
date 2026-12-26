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

 return {setup,verify:true,actions:[
  2400,'key WINDOWS+UP',810,'cursor 63 244 460','right',800,'snap menu','key ESCAPE',380,
  ...tap(94,36),...tap(244,70),1200,'snap map',
  'set '+share,'key CONTROL+V',970,'snap typed','key ENTER',3050,'snap done',
  'key ALT+F4',790,'snap closed','key ALT+F4',840,'snap closed2',
  ...open
 ]};
};
