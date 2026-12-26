module.exports=({share})=>{
 const tap=(x,y)=>['cursor '+x+' '+y+' 440',215,'click',650];
 const act=(x,y,d=760)=>['cursor '+x+' '+y+' '+d,300,'click',760];
 const actions=[
  2700,'key WINDOWS+UP',800,'cursor 249 202 390','snap explorer','start',530,
  'cursor 102 244 710',385,'right',780,'snap menu','cursor 179 414 745',420,'snap command','click',1100,'snap map',
  ...act(456,341,960),'set '+share,'key CONTROL+V',1180,'snap typed','cursor 688 566 953',410,'click',2420,
  'cursor 243 431 880',795,'snap done','stop',570,'key WINDOWS+D',830
 ];
 const setup=[
  700,'snap focused','key ESCAPE',1420,'key ESCAPE',950,'key ESCAPE',7700,'snap first',
  'tour',630,'tour',690,'tour',1470,'tour',820,'snap tour',
  ...tap(583,297),...tap(560,229),'key CONTROL+W',920,'key ESCAPE',1650,'snap editor',
 ];
 const open=[
  'cursor 266 192 420','start',450,...act(13,40,900),'snap dialog',...act(582,438,1260),550,'snap picker',
  ...act(266,438,945),'set Z:\\website','key CONTROL+V',1220,'snap folder',
  'cursor 452 467 710',311,'click',1720,'snap project','cursor 56 217 1180',427,'click',2350,'snap page',
  'cursor 522 233 680',550,'snap end',
  'key ESCAPE',950,'snap after',...tap(802,649),920,'snap dismiss',...tap(57,217),1830,'snap verify','stop'
 ];
 return {actions,verify:true,setup,open};
};
