module.exports=mac=>{
 const mod=mac?'META':'CONTROL',m=(x,y,t=800)=>'cursor '+x+' '+y+' '+t;
 const x=mac?282:350,y=mac?203:233;
 return [m(x+118,y+75,220),600,'start',500,m(x+24,y,860),270,'click',480,'snap selected',830,
 'key '+mod+'+C',300,'snap copied',780,m(x+36,y-21,680),290,'double',1270,'snap folder',
 ...(mac?['key META+2',560,'snap folder2']:[]),330,m(x+20,mac?222:212,820),365,'double',1220,'snap target',
 ...(mac?['key META+2',500,'snap target2']:[]),m(x+132,y+76,740),660,'key '+mod+'+V',1000,'snap paste',1750,'stop'];
};
