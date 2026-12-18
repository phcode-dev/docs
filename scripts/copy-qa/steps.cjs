module.exports=mac=>{
 const m=(x,y,t=800)=>'cursor '+x+' '+y+' '+t;
 return [m(458,303,210),400,'start',500,m(315,233,900),140,'click',360,'snap selected',890,
 'key CONTROL+C',410,'snap copied',920,m(316,212,680),150,'double',240,m(463,253,510),535,'snap folder',
 360,m(316,212,820),145,'double',310,m(455,288,720),700,'snap target',
 350,'key CONTROL+V',1000,'snap paste',1750,'stop'];
};
