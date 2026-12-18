module.exports=()=>{
 const m=(x,y,t=800)=>'cursor '+x+' '+y+' '+t;
 return [m(644,370,260),480,'start',600,m(548,246,950),230,'click',420,'snap selected',785,
 'key CONTROL+C',400,'snap copied',920,m(388,246,875),240,'double',430,m(619,368,840),475,'snap folder',
 450,m(723,244,965),255,'double',345,m(705,352,900),625,'snap target',
 460,'key CONTROL+V',1000,'snap paste',1675,'stop'];
};
