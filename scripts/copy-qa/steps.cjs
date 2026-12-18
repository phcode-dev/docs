module.exports=()=>{
 const m=(x,y,t=800)=>'cursor '+x+' '+y+' '+t;
 return [m(515,377,280),400,'start',540,m(336,285,930),230,'click',465,'snap selected',760,
 'key CONTROL+C',410,'snap copied',955,m(336,233,785),240,'double',420,m(550,258,770),510,'snap folder',
 370,m(336,335,975),275,'double',365,m(541,385,885),670,'snap target',
 440,'key CONTROL+V',1100,'snap paste',1690,'stop'];
};
