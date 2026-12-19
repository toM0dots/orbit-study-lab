/** @jsx localize */
import {localize} from "./zh/i18n.js"
import {jInfo} from "./junior/outline.js"
import {modelInfo} from "./geometry/outline.js"
import Board,{demo} from "./paths/Boards"
import {additions} from "./paths/catalog.js"
import React,{useId} from "react"

// Each plate represents the worked example, so lengths, samples and counts
// are constructed from data rather than baked into decorative artwork.
const ink="#213d60",blue="#3068ae",teal="#168373",warm="#ca591d",soft="#d1e3fa",mint="#b7e6dd",peach="#ffd6ac",grid="#b9cde0"
const N=(n,fn)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>)
const t=(x,y,s,size=23,color=ink,anchor="middle")=><text x={x} y={y} textAnchor={anchor} fill={color} fontSize={size} dominantBaseline="central">{s}</text>
const line=(x1,y1,x2,y2,c=grid,w=2,dash)=> <line {...{x1,y1,x2,y2}} stroke={c} strokeWidth={w} strokeDasharray={dash}/>
const dot=(cx,cy,r,fill,stroke="none")=><circle {...{cx,cy,r,fill,stroke}} strokeWidth="2"/>
const rect=(x,y,width,height,fill,r=8,stroke="none")=><rect {...{x,y,width,height,fill,stroke}} rx={r} strokeWidth="2"/>
const path=(d,stroke,width=3,fill="none",dash)=> <path {...{d,stroke,fill}} strokeWidth={width} strokeDasharray={dash}/>
const curve=(points,col=blue,w=4)=>path(points.map(([x,y],i)=>(i?"L":"M")+x+" "+y).join(" "),col,w)
const seq=(n,fn)=>Array.from({length:n},(_,i)=>fn(i))
const arc=(x,y,r,deg)=>[x+Math.cos(deg*Math.PI/180)*r,y+Math.sin(deg*Math.PI/180)*r]
function arrow(x,y,u,v,color=warm,w=4){
 const a=Math.atan2(v-y,u-x),tip=b=>[u-14*Math.cos(a+b),v-14*Math.sin(a+b)]
 return <>{line(x,y,u-Math.cos(a)*5,v-Math.sin(a)*5,color,w)}<polygon fill={color} points={[tip(.47),[u,v],tip(-.47)].join(" ")}/></>
}
function axes(x,y,X,Y,u,v){
 return <>{arrow(x,y,X,y,ink,2)}{arrow(x,y,x,Y,ink,2)}{t(X+8,y+27,u,21)}{t(x-14,Y-18,v,21)}</>
}
function cart(x,y,label,color=blue){
 return <>{rect(x-51,y-40,102,52,color,10)}{dot(x-28,y+17,11,ink)}{dot(x+28,y+17,11,ink)}{t(x,y-14,label,22,"white")}</>
}
function graphic(k,focus,shine){
 const gold="url(#"+shine+")"
 switch(k){
 case "vertex":{
  const x=i=>139+82*i,y=v=>176-40*v
  return <>
   {N(5,i=>line(x(i),30,x(i),225,grid,1.5))}
   {N(5,i=>line(139,y(i-1),467,y(i-1),grid,1.5))}
   {axes(139,176,491,29,"x","y")}{line(139,176,139,227,ink)}
   {N(5,i=>t(115,y(i-1),i-1,19))}
   {N(4,i=>t(x(i+1)+(i===1?13:0),i===1?155:194,i+1,19))}
   {line(x(2),26,x(2),222,warm,focus===0?4:2.5,"5 5")}
   {curve(seq(41,i=>[x(i/20),y((i/20-2)**2-1)]),blue)}
   {curve(seq(41,i=>[x(2+i/20),y((i/20)**2-1)]),teal)}
   {dot(x(1),176,5,blue)}{dot(x(3),176,5,teal)}
   {dot(x(2),216,focus===1?10:7,warm)}
   {line(139,56,467,56,ink,2,"4 6")}{dot(139,56,6,blue)}{dot(467,56,6,teal)}
   {t(191,29,"(0, 3)",21,blue)}{t(413,29,"(4, 3)",21,teal)}
   {rect(209,78,189,40,"white",6)}{t(303,97,"y = (x − 2)² − 1",22)}
   {t(303,252,"(2, −1)",23,warm)}
  </>
 }
 case "slope":{
  const x=i=>120+90*i,y=v=>181-44*v
  return <>{N(4,i=>line(x(i+1),34,x(i+1),245))}{N(5,i=>line(120,y(i-1),493,y(i-1)))}
  {axes(120,181,526,28,"t (s)","x (m)")}{line(120,182,120,248,ink)}
  {N(5,i=>t(97,y(i-1),i-1,20))}{N(4,i=>t(x(i+1),i===1?161:201,i+1,20))}
  {curve(seq(81,i=>[x(i/20),y((i/20-2)**2-1)]))}
  {line(x(2),181,x(2),225,warm,2,"5 5")}{line(207,225,393,225,warm,focus===0?6:3)}
  {dot(300,225,7,warm)}{t(300,260,"tangent at t = 2",22,warm)}
  {rect(194,37,214,38,"white",6)}{t(301,56,"x = t² − 4t + 3",25,ink)}</>
 }
 case "ramp":return <>
  {path("M94 238 L460 26.7 V238 Z",blue,3,soft)}
  <g transform="translate(274 134) rotate(-30)">{rect(-42,-56,84,56,blue,6)}{dot(0,-28,5,"white")}</g>
  {path("M167 238 A73 73 0 0 0 157.2 201.5",blue,2)}{t(202,210,"30°",23)}
  {arrow(260,110,260,235,warm)}{t(286,219,"mg",22,warm)}
  {arrow(260,110,206,141,teal)}{t(141,128,"mg sin θ",22,teal)}
  {arrow(260,110,216,34,blue)}{t(192,38,"N",22,blue)}
  </>
 case "drag":return <>{axes(98,230,518,38,"t (s)","v (m/s)")}{line(98,64,511,64,warm,2,"8 7")}
  {t(74,64,"4",22,warm)}{t(382,39,"terminal speed",22,warm)}
  {curve(seq(101,i=>[98+4*i,64+166*Math.exp(-i/20)]))}{line(178,230,178,125,blue,2,"5 6")}
  {dot(178,64+166/Math.E,6,blue)}{t(178,252,"1")}{t(265,167,"2.53 m/s",24,blue)}{t(424,197,"F = 12 − 3v",24)}</>
 case "orbit":return <>{dot(262,143,108,"none",grid)}{dot(262,143,48,gold)}{t(262,215,"M")}
 {dot(370,143,12,blue)}{arrow(370,126,370,29,blue)}{t(395,50,"v",25,blue)}
 {arrow(355,143,311,143,warm)}{t(332,117,"a",25,warm)}
 {line(262,165,370,165,ink,1.5,"4 4")}{t(325,184,"r",22)}
 {t(479,116,"speed",22,blue)}{t(479,151,"constant",22,blue)}</>
 case "work":case "impulse":{
  const work=k==="work"
  return <>{path("M116 224 "+(work?"L465 55":"L290.5 55")+" L465 224 Z",blue,3,soft)}
  {line(116,55,work?465:290.5,55,grid,2,"6 6")}
  {work&&N(8,i=>line(116+(i+1)*38.78,222,116+(i+1)*38.78,224-(i+1)*18.78,"#88b3e3"))}
  {axes(116,224,525,32,work?"x (m)":"t (s)","F (N)")}{t(96,55,work?5:6,22)}{t(110,248,0,22)}{t(465,248,work?14:2,22)}
  {!work&&t(291,247,1,22)}
  {rect(work?303:226,153,work?108:130,44,"#f7fbff",22)}{t(work?357:291,175,work?"Work":"Impulse",22,blue)}</>
 }
 case "crash":return <>{line(78,121,532,121,grid,3)}{line(78,246,532,246,grid,3)}{cart(155,93,"3 kg")}{cart(430,93,"5 kg",teal)}
 {arrow(215,71,318,71,blue)}{t(264,43,"8 m/s",22,blue)}{t(430,31,"at rest",20,teal)}
 {cart(261,218,"3 kg")}{cart(363,218,"5 kg",teal)}{arrow(424,199,475,199,warm)}{t(447,168,"v ?",22,warm)}</>
 case "torque":return <>
 {rect(106,169,254,17,ink,7)}{dot(115,178,17,blue)}{dot(115,178,6,"white")}
 {line(350,178,546,178,grid,2,"5 5")}{line(350,71,536,71,grid,2,"4 6")}
 {arrow(350,178,536,71,blue)}{arrow(350,178,350,71,warm)}
 {path("M414 178 A64 64 0 0 0 405.4 146",blue,2)}{t(441,153,"30°")}
 {t(485,48,"12 N",23,blue)}{t(285,105,"F⊥",26,warm)}{t(232,214,"0.5 m",23)}{t(115,224,"pivot",21)}
 </>
 case "roll":return <>
 {line(51,230,549,230,grid,3)}{dot(225,143,86,soft,blue)}
 {N(8,i=>line(225,143,...arc(225,143,84,i*45),"white",4))}
 {dot(225,143,8,blue)}{arrow(225,143,396,143,blue)}{t(370,117,"v",25,blue)}
 {path("M161 61 A104 104 0 0 1 315 91",warm,4)}
 {arrow(302,73,316,92,warm)}{t(323,56,"ω",25,warm)}
 {line(225,146,225,230,ink,3)}{t(247,184,"R")}{dot(225,230,6,warm)}{t(405,189,"v = Rω",26)}</>
 case "spin":return <>
 {N(2,i=>{let cx=153+294*i,d=i?42:84;return <>
 {dot(cx,132,d,"none",grid)}{line(cx-d,132,cx+d,132,ink,6)}
 {dot(cx-d,132,17,gold)}{dot(cx+d,132,17,gold)}{dot(cx,132,7,blue)}
 {t(cx,246,i?"r / 2":"r",24)}
 {path("M"+(cx-29)+" "+(135-d)+" q29 -14 58 0",blue,3)}{arrow(cx+19,129-d,cx+32,136-d,blue)}</>})}
 {arrow(272,132,330,132,teal)}</>
 case "spring":return <>
 {axes(98,145,520,41,"t (s)","x (cm)")}{line(98,145,98,244,ink)}
 {N(2,i=>line(98,63+i*164,490,63+i*164,grid,2,"5 5"))}{t(74,63,"3")}{t(67,227,"−3")}
 {curve(seq(121,i=>[98+392*i/120,145-82*Math.sin(2*Math.PI*i/120)]))}
 {dot(196,63,6,warm)}{dot(392,227,6,warm)}
 {t(294,169,"π/2",20)}{t(490,170,"π",21)}{t(384,40,"x = 3 sin(2t)",24)}
 </>
 case "pairs":return <>{N(3,r=><>{t(170,83+r*72,"S"+(r+1),24,blue)}
 {N(2,c=>{const x=266+c*126,y=83+r*72;return <>{rect(x-53,y-29,106,58,"#f0f5fb",15)}
 {path(`M${x-36} ${y+15} l15 -31 26 31 Z`,"#b96524",2,"#ffcf85")}
 {line(x-31,y+6,x-4,y+6,teal,4)}{path(`M${x+10} ${y-11} h25 l-3 27 h-19 Z`,c?blue:teal,2,c?soft:mint)}
 {line(x+22,y-4,x+30,y-22,ink,2)}</>})}</>)}
 {t(266,25,"D1",22,teal)}{t(392,25,"D2",22,blue)}</>
 case "teams":return <>{N(5,i=><>{dot(108+96*i,62,28,i===1||i===3?blue:soft)}{t(108+96*i,61,"ABCDE"[i],24,i===1||i===3?"white":ink)}</>)}
 {N(2,i=><>{rect(90+i*222,118,198,107,i?mint:soft,16)}{t(189+i*222,148,i?"Deputy":"Captain",21)}{t(189+i*222,192,i?"D":"B",32,ink)}</>)}</>
 case "zero":return <>{N(3,i=><>{rect(124+i*124,61,104,118,i===2?peach:soft,15)}{t(176+i*124,117,i===2?"0":"?",54,i===2?warm:ink)}</>)}
 {N(6,i=><>{dot(138+i*65,230,21,i===0?peach:mint)}{t(138+i*65,230,i)}</>)}{line(124,244,152,216,warm,3)}</>
 case "gaps":return <>{N(4,i=><>{dot(153+98*i,136,26,blue)}{t(153+98*i,136,"ABCD"[i],22,"white")}</>)}
 {N(5,i=><>{line(104+98*i,102,104+98*i,170,warm,3,"5 5")}{t(104+98*i,198,i+1,20,warm)}</>)}
 {N(3,i=><>{dot(254+48*i,53,19,peach)}{t(254+48*i,53,"XYZ"[i],21)}</>)}</>
 case "block":return <>{line(73,223,527,223,ink,6)}{rect(103,44,166,176,"#fff0d8",14,warm)}
 {N(5,i=>{const x=116+i*75,y=65+[12,2,19,0,8][i];return <>{rect(x,y,64,220-y,[warm,"#95411a",blue,teal,"#496195"][i],6)}{t(x+32,133,"ABCDE"[i],26,"white")}{line(x+9,191,x+55,191,"white",2)}</>})}
 {t(184,245,"AB or BA",20,warm)}</>
 case "chance":return <>
  {N(3,i=>{
   const count=[20,6,4][i],x=[135,359,498][i],color=[blue,teal,warm][i]
   const active=focus===0?i===2:focus===1?i===0:true
   return <g opacity={active?1:.45}>
    {t(x,34,["One sport","Both","Neither"][i],23,color)}
    {N(count,j=>{const columns=[5,3,2][i],cx=x+(j%columns-(columns-1)/2)*42,cy=(i?122:80)+42*Math.floor(j/columns)
     return <>{dot(cx,cy-6,6.5,color)}{path("M"+(cx-12)+" "+(cy+12)+" a12 11 0 0 1 24 0Z",color,1.2,color)}</>})}
   </g>})}
   {line(261,56,261,224,grid,1.5)}{line(429,56,429,224,grid,1.5)}
   {t(300,250,"30 equally likely choices",20)}
 </>
 case "sets":return <>
 {rect(68,13,464,252,"#f7f9fd",16,grid)}
 {dot(239,152,100,soft,blue)}{dot(361,152,100,mint,teal)}
 {path("M300 72.76 A100 100 0 0 1 300 231.24 A100 100 0 0 1 300 72.76Z",blue,2,peach)}
 {t(200,38,"Football",22,blue)}{t(401,38,"Basketball",22,teal)}
 {t(200,152,"12",30)}{t(300,152,"6",30)}{t(400,152,"8",30)}{t(493,222,"4",26,warm)}</>
 case "multiples":return <>{N(30,i=>{
  const j=i+1,m=j%2&&j%3&&j%5,x=84+i%10*48,y=46+Math.floor(i/10)*54
  return <>{rect(x-21,y-23,42,46,m?"white":soft,7,m?warm:"none")}{t(x,y,j,20,m?warm:ink)}</>})}
 {rect(96,207,17,17,soft,4)}{t(129,216,"multiple of 2, 3 or 5",20,ink,"start")}{rect(365,207,17,17,"white",4,warm)}{t(397,216,"survives",20,warm,"start")}</>
 case "reverse":return <>
 {N(4,i=><>{rect(77+82*i+(i>=2?132:0),73,73,98,i===0||i===3?soft:peach,10)}{t(113+82*i+(i>=2?132:0),120,i===0||i===3?"a":"b",43)}</>)}
 {arrow(250,123,350,123,blue)}{t(300,92,"+27",26,blue)}{t(155,204,"10a + b",24)}{t(448,204,"10b + a",24)}</>
 case "clock":return <>{N(2,i=>{
  const x=159+i*282,m=i?120/5.5:0,angle=30+m*.5-90
  return <>{dot(x,124,102,"#f5f9ff",grid)}{N(12,j=>line(...arc(x,124,86,j*30),...arc(x,124,98,j*30),ink,2))}
  {line(x,124,...arc(x,124,58,angle),warm,7)}{line(x,124,...arc(x,124,80,6*m-90),blue,5)}{dot(x,124,6,ink)}
  {i===1&&path("M"+(x+18.3)+" 102.8 l21.2 18.3 -18.3 21.2",ink,2)}{t(x,250,i?"First right angle":"1 o’clock",22)}</>})}</>
 case "notch":return <>{path("M150 40 H325 V115 H450 V240 H150 Z",blue,3,soft)}
 {path("M325 40 H450 V115",warm,3,"none","6 6")}{t(300,261,"12 cm",22)}{t(110,139,"8 cm",22)}
 {t(384,23,"5 cm",22,warm)}{t(490,75,"3 cm",22,warm)}</>
 case "cancel":return <>{N(3,i=>{
  let x=144+156*i
  return <>{t(x,68,i===0?"1":"1/"+(i+1),26,i===0?blue:ink)}{t(x+39,68,"−",25)}{t(x+78,68,"1/"+(i+2),26,i===2?blue:ink)}
  {i<2&&t(x+117,68,"+",24)}{i>0&&line(x-18,89,x+18,47,warm,3)}{i<2&&line(x+60,89,x+96,47,warm,3)}</>})}
  {t(300,140,"⋮",34,teal)}{t(300,202,"1 − 1/41",34,blue)}{t(300,244,"after 40 pairs",21)}</>

 case "array":return <>{N(42,i=>dot(186+38*(i%7),44+38*Math.floor(i/7),14,i<35?blue:warm))}
 {path("M151 26 H136 V213 H151",teal)}{t(83,121,"5 × 7",24,teal)}{t(83,235,"1 × 7",23,warm)}
 {path("M448 26 h15 V252 h-15",ink)}{t(518,139,"6 × 7",24)}</>
 case "place":return <>
 {N(7,i=>{let x=82+70*i+(i>2?23:0);return <>{rect(x-30,65,60,85,i<3?soft:i===4?peach:mint,10)}{t(x,106,"2583916"[i],39)}</>})}
 {dot(265,139,4,ink)}{line(385,154,385,191,warm,3)}{t(385,218,"hundredths",24,warm)}{line(222,154,222,191,blue,3)}{t(222,218,"ones",24,blue)}</>
 case "add":return <>{N(3,i=><>{rect(161+102*i,26,92,228,[soft,mint,peach][i],13)}
 {t(207+i*102,52,["ones","tenths","hundredths"][i],16)}
 {t(207+i*102,108,"460"[i],33)}{t(207+i*102,166,"275"[i],33)}
 {t(207+i*102,224,"?",30)}</>)}{dot(258,119,4,ink)}{dot(258,178,4,ink)}{t(125,166,"+",36)}
 {line(135,195,465,195,ink,3)}</>
 case "parts":return <>{N(3,r=><>{N(r?8:4,i=>rect(148+i*(r?48:96),41+76*r,(r?48:96)-3,49,(!r&&!i||r===2&&i<2)?blue:(r===1&&i<3||r===2&&i>=2&&i<5)?peach:"#e7eef6",5))}
 {t(99,65+76*r,["1/4","3/8","?"][r],27)}</>)}{line(105,179,528,179,ink)}</>
 case "product":return <>{N(15,i=>rect(139+i%5*66,44+Math.floor(i/5)*65,61,60,i%5<4?i<10?teal:soft:i<10?peach:"#ebf0f7",5))}
 {t(267,20,"4/5",22,blue)}{t(97,108,"2/3",22,warm)}{path("M141 36 V32 H397 V36",blue,2)}{path("M132 44 h-9 v125 h9",warm,2)}</>
 case "ratio":return <>{N(4,i=><>{N(3,j=>dot(137+i*99+j*27,78,11,blue))}{N(5,j=>dot(137+i*99+j%3*27,159+28*Math.floor(j/3),11,warm))}{rect(121+i*99,43,87,179,"none",12,grid)}</>)}
 {t(78,78,"12",26,blue)}{t(78,173,"?",26,warm)}{t(313,248,"4 equal batches",22)}</>
 case "percent":return <>{N(100,i=>rect(135+i%10*23,24+Math.floor(i/10)*23,21,21,i<30?blue:i<35?warm:"#e2ebf5",3))}
 {t(445,91,"30%",32,blue)}{t(445,139,"+ 5%",30,warm)}{line(391,166,500,166,grid)}{t(445,195,"of 80",24)}</>
 case "balance":return <>
 {path("M255 235 L300 143 345 235 Z",ink,3,soft)}{rect(64,133,472,12,ink,6)}{dot(300,139,9,warm)}
 {N(3,i=><>{rect(82+49*i,88,43,43,blue,7)}{t(103+i*49,109,"x",24,"white")}</>)}{rect(229,88,43,43,peach,7)}{t(250,109,"5",25)}
 {rect(364,63,133,68,mint,9)}{t(430,96,"20",32)}{t(300,29,"3x + 5 = 20",28)}</>
 case "angles":return <>{path("M180 209 A119 119 0 0 1 254.4 98.7 L299 209 Z","none",0,soft)}{path("M254.4 98.7 A119 119 0 0 1 418 209 L299 209 Z","none",0,peach)}
 {line(67,209,531,209,ink,4)}{line(299,209,...arc(299,209,181,-112),ink,4)}{dot(299,209,6,ink)}
 {t(231,166,"68°",23,blue)}{t(347,145,"?",31,warm)}{t(67,235,"A")}{t(299,235,"O")}{t(531,235,"C")}{t(224,23,"B")}</>
 case "triangle":return <>{path("M90 65 H510 V215 H90 Z",grid,3,"#e9f2fa","6 5")}
 {path("M90 65 L510 215 H90 Z",blue,3,mint)}{t(300,244,"14 cm")}{t(51,141,"5 cm")}
 {path("M90 195 h20 v20",blue,2)}{t(207,168,"A",27,teal)}{t(390,110,"A",27,teal)}</>
 case "expand":return <>{rect(150,46,165,165,soft,1)}{rect(318,46,130,165,mint,1)}
 {rect(150,214,165,53,mint,1)}{rect(318,214,130,53,peach,1)}
 {t(233,24,"x")}{t(383,24,"5")}{t(128,128,"x")}{t(128,240,"3")}{t(233,128,"x²",38)}
 {t(383,128,"5x",27)}{t(233,239,"3x",27)}{t(383,239,"?",27,warm)}</>

 case "signed":return <>
  {rect(104,53,232,93,soft,0)}{rect(336,146,174,62,peach,0)}
  {axes(104,146,550,31,"t (s)","v (m/s)")}{line(104,146,104,221,ink)}
  {curve([[104,53],[336,53],[336,146]])}{curve([[336,146],[336,208],[510,208]],warm)}
  {line(510,146,510,208,warm,2,"4 5")}{t(78,53,"3")}{t(71,208,"−2")}
  {t(320,166,"4",19)}{t(510,127,"7",19)}{t(220,99,"+12 m",25,blue)}{t(423,177,"−6 m",25,warm)}
  {arrow(103,240,357,240,blue)}{arrow(357,259,230,259,warm)}
 </>
 case "vary":return <>
  {path("M78 219 L248 58 V219Z","none",0,soft)}{axes(78,219,278,43,"t","a (m/s²)")}
  {line(78,58,248,58,grid,2,"4 5")}{curve([[78,219],[248,58]])}{t(47,58,"6")}{t(248,241,"3")}
  {t(200,172,"+9",23,blue)}{t(142,83,"a = 2t",21,blue)}
  {axes(350,219,555,43,"t","v (m/s)")}{curve(seq(61,i=>[350+170*i/60,219-14*(2+(i/20)**2)]),teal)}
  {t(328,191,2)}{t(520,241,3)}{line(350,65,520,65,grid,2,"4 5")}{t(323,65,"?",22,teal)}
  {dot(350,191,6,teal)}{dot(520,65,6,teal)}{t(446,258,"seconds",18)}
 </>
 case "grip":return <>
  {line(62,194,538,194,ink,3)}{N(24,i=>line(68+20*i,204,78+20*i,195))}
  {rect(226,64,148,129,soft,9,blue)}{path("M230 68 L370 189 M370 68 L230 189",blue,2)}
  {rect(251,109,98,40,"white")}{t(300,129,"5 kg")}
  {arrow(377,116,502,116,blue,5)}{t(441,88,"12 N",24,blue)}
  {arrow(223,181,98,181,warm,5)}{t(158,151,"friction",22,warm)}
  {rect(177,228,246,13,grid)}{rect(177,228,148,13,warm)}{t(177,259,"0",19)}{t(423,259,"20 N limit",19)}
 </>
 case "pulley":return <>
  {line(230,21,370,21,ink,4)}{line(300,21,300,79,ink,5)}
  {dot(300,83,54,soft,blue)}{dot(300,83,8,ink)}{path("M246 141V83 A54 54 0 0 1 354 83V185",ink,4)}
  {rect(205,141,82,62,mint,8,teal)}{rect(305,185,98,75,peach,8,warm)}{t(246,172,"3 kg")}{t(354,223,"5 kg")}
  {arrow(168,201,168,117,teal)}{arrow(441,170,441,254,warm)}{t(145,154,"a",23,teal)}{t(468,208,"a",23,warm)}
  {arrow(227,138,227,82,blue,3)}{arrow(374,182,374,126,blue,3)}{t(206,101,"T",21,blue)}{t(395,144,"T",21,blue)}
 </>
 case "well":return <>
  {axes(90,216,529,34,"x (m)","U (J)")}{line(300,216,300,43,grid,2,"5 4")}
  {line(91,88,520,88,teal,3)}{t(63,88,8,23,teal)}{t(301,62,"E = 8 J",22,teal)}
  {curve(seq(95,i=>[300+84*(i-47)/20,216-32*((i-47)/20)**2]))}
  {N(5,i=><>{line(132+84*i,216,132+84*i,222,ink)}{t(132+84*i,243,i-2,20)}</>)}
  {dot(132,88,6,blue)}{dot(468,88,6,blue)}{dot(384,184,12,gold)}{arrow(366,184,302,184,warm)}
  {line(384,169,384,88,teal,2,"5 4")}{t(362,130,"K",22,teal)}
 </>
 case "watts":return <>
  {rect(108,182,366,40,mint,0)}{path("M108 182 L474 62 V182Z","none",0,soft)}
  {axes(108,222,536,38,"t (s)","P (W)")}{curve([[108,182],[474,62]])}{line(474,62,474,222,blue,2,"5 5")}
  {line(108,62,474,62,grid,2,"5 5")}{line(108,182,474,182,teal,2,"4 4")}
  {t(81,62,8)}{t(81,182,2)}{t(108,246,0)}{t(474,246,3)}{t(300,203,"steady output",20,ink)}{t(392,143,"increase",20,blue)}
 </>
 case "center":return <>
  {rect(71,146,458,14,ink,4)}{path("M405 160 L375 204 H435Z",warm,3,peach)}
  {dot(90,119,26,soft,blue)}{dot(510,101,44,mint,teal)}
  {t(90,66,"1 kg")}{t(510,31,"3 kg")}
  {N(9,i=><>{line(90+i*52.5,216,90+i*52.5,226,ink,2)}{t(90+i*52.5,246,i,20,i===6?warm:ink)}</>)}
  {line(90,221,510,221,ink,2)}{t(552,246,"m",20)}{line(300,94,300,204,grid,2,"4 6")}
  {t(300,76,"middle",19)}{t(405,108,"support",20,warm)}{arrow(405,122,405,146,warm,3)}
 </>
 case "angular":return <>
  {path("M86 226 L293 56 V226Z","none",0,soft)}{axes(86,226,320,40,"t (s)","ω (rad/s)")}
  {line(86,56,293,56,grid,2,"4 4")}{curve([[86,226],[293,56]])}{t(61,56,6)}{t(293,249,4)}
  {t(237,175,"Δθ",32,blue)}
  {dot(464,141,93,"white",grid)}{dot(464,141,46,"none",grid)}
  {path("M464 141 H557 A93 93 0 0 0 417.5 60.46 Z",blue,2,soft)}
  {path("M510 141 A46 46 0 0 0 441 101.16",teal,5)}
  {dot(464,141,6,ink)}{dot(557,141,7,warm)}{dot(510,141,6,teal)}{t(466,258,"same angle",19)}
 </>
 case "rod":return <>
  {N(2,i=><>{rect(121,63+123*i,358,25,soft,5,blue)}{dot(300,76+123*i,6,blue)}
  {dot(i?121:300,76+123*i,12,gold,warm)}{t(300,36+122*i,i?"End pivot":"Center pivot",21)}
  {arrow(i?136:315,76+123*i,479,76+123*i,warm,3)}{t(i?300:391,112+123*i,i?"2 m":"1 m",21,warm)}</>)}
 </>
 case "impact":return <>
  {path("M110 161 V188 A190 62 0 0 0 490 188 V161Z",blue,3,soft)}
  <ellipse cx="300" cy="161" rx="190" ry="62" fill="#e6f1ff" stroke={blue} strokeWidth="3"/>
  {line(300,66,300,161,ink,3,"6 5")}{dot(300,161,8,ink)}{line(308,161,490,161,warm,3)}
  {t(398,183,"1 m",21,warm)}{path("M130 157 C134 120 244 109 272 119",blue,4)}
  {arrow(247,115,277,120,blue)}{t(175,86,"6 rad/s",23,blue)}
  {dot(490,51,27,gold,warm)}{t(442,51,"1 kg",21,ink,"end")}{arrow(490,85,490,156,warm)}
 </>
 case "pendulum":return <>
  {line(67,35,528,35,ink,4)}
  {N(2,i=>{const x=i?364:174,r=i?196:49;return <>
   {line(x,35,x,35+r+20,grid,2,"4 5")}
   {path("M"+arc(x,35,r,78).join(" ")+" A"+r+" "+r+" 0 0 1 "+arc(x,35,r,102).join(" "),teal,3,"none","5 5")}
   {line(x,35,...arc(x,35,r,78),ink,3)}{dot(x,35,5,ink)}{dot(...arc(x,35,r,78),14,gold)}
   {t(x-32,35+r/2,i?"4L":"L",23,blue)}
   {t(x+10,35+r+37,i?"Long":"Short",20)}</>})}
 </>
 case "swing":return <>
  {rect(68,42,15,82,ink,3)}{curve([[84,86],[105,86],...seq(21,i=>[112+12*i,i%2?107:65]),[365,86],[380,86]],blue,3)}
  {rect(374,54,62,64,peach,8,warm)}{line(90,121,510,121,ink,3)}
  {N(5,i=><>{line(90+i*105,126,90+i*105,134,ink)}{t(90+i*105,151,2*i-4,19,i===3?warm:ink)}</>)}
  {t(547,150,"cm",18)}{line(300,27,300,124,teal,2,"4 6")}{arrow(300,35,405,35,warm,3)}
  {N(4,i=>rect(101+i*101,194,96,36,i?soft:peach,5))}{t(147,253,"Spring",21,warm)}{t(350,253,"Motion",21,blue)}
 </>


 case "routes":return <>
  {N(4,i=>{const [x,y,u,v,n]=[[84,140,300,58,2],[300,58,516,140,4],[84,140,300,222,3],[300,222,516,140,2]][i]
   return N(n,j=>path("M"+x+" "+y+" Q"+(x+u)/2+" "+((y+v)/2+41*(j-(n-1)/2))+" "+u+" "+v,i<2?blue:teal,3))})}
  {N(4,i=>{const [x,y]=[[84,140],[300,58],[300,222],[516,140]][i];return <>{dot(x,y,25,ink)}{t(x,y,"ABCD"[i],22,"white")}</>})}
  {t(169,61,"2",22,blue)}{t(421,43,"4",22,blue)}{t(178,228,"3",22,teal)}{t(421,222,"2",22,teal)}
 </>
 case "banana":return <>
  {N(6,i=><>{rect(75+76*i,48,68,79,"BANANA"[i]==="A"?soft:i===0?peach:mint,10)}
   {t(106+76*i,84,"BANANA"[i],33)}{i>0&&t(126+76*i,100,Math.ceil(i/2),15)}</>)}
  {N(6,i=><>{arrow(109+76*i,139,109+76*i,166,grid,3)}
   {rect(75+76*i,178,68,70,"BANANA"[i]==="A"?soft:i===0?peach:mint,10)}{t(109+76*i,213,"BANANA"[i],32)}</>)}
 </>
 case "seating":return <>
  {dot(300,142,78,soft,blue)}{dot(300,142,67,"none","white")}
  {N(5,i=>{const [x,y]=arc(300,142,109,-90+72*i);return <>{dot(x,y,23,i?mint:peach,i?teal:warm)}{t(x,y,"ABCDE"[i])}</>})}
  {path("M262 131 A42 42 0 0 1 340 134",blue,4)}{arrow(335,121,344,144,blue)}
  {t(300,162,"order",19,blue)}{t(390,33,"fixed",21,warm)}{line(328,33,355,33,warm,2)}
 </>
 case "exclude":return <>
  {N(5,i=><>{rect(67+95*i,39,84,81,soft)}{t(109+95*i,81,"ABCDE"[i],30,blue)}
  {rect(67+95*i,160,84,81,peach)}{t(109+95*i,200,"BCDEB"[i],30,ink)}</>)}
  {line(63,235,540,164,warm,4)}{t(298,141,"remove codes with no A",19,warm)}
 </>
 case "bounds":return <>
  {t(75,34,"Least overlap",21,ink,"start")}{t(525,34,"45 people",19,ink,"end")}
  {rect(75,54,280,42,soft,5)}{rect(285,97,240,32,mint,5)}
  {rect(285,54,70,75,peach,5,warm)}{t(177,75,"Apples · 28",21,blue)}{t(442,112,"Bananas · 24",20,ink)}
  {t(320,90,"?",24,warm)}
  {t(75,161,"Most overlap",21,ink,"start")}{rect(75,183,450,58,"#e6eef5",5)}{rect(75,183,280,58,soft,5,blue)}{rect(75,194,240,36,mint,5,teal)}
  {t(193,213,"24 in both",20)}{t(335,212,4,19)}{t(436,213,"17 neither",19)}
 </>
 case "three":return <>
  <g fillOpacity=".58">{dot(244,109,83,soft,blue)}{dot(356,109,83,peach,warm)}{dot(300,186,83,mint,teal)}</g>
  {t(155,44,"Art",21,blue)}{t(466,44,"Music",21,warm)}{t(427,245,"Drama",21,teal)}
  {t(215,98,9)}{t(385,98,8)}{t(300,222,8)}{t(300,82,7)}{t(250,164,5)}{t(350,164,4)}
  {dot(300,131,17,ink)}{t(300,131,5,21,"white")}{t(131,213,"4 outside",19)}
 </>
 case "cycle":return <>
  {N(4,i=><>{dot(99+i*134,131,40,i===1?peach:soft,i===1?warm:blue)}{t(99+i*134,131,[3,9,7,1][i],33)}
   {t(99+i*134,62,["3¹","3²","3³","3⁴"][i],24,blue)}
   {i<3&&arrow(145+134*i,131,187+134*i,131,ink,3)}</>)}
  {path("M501 179 V190 Q501 222 469 222 H131 Q99 222 99 190",teal,3)}
  {arrow(99,201,99,175,teal,3)}{rect(196,202,208,44,"white")}{t(300,224,"× 3, last digit",21,teal)}
 </>
 case "chase":return <>
  {axes(106,228,542,36,"min","km")}
  {curve([[106,168],[496,12]],blue)}{curve([[106,228],[389,48.77]],teal)}
  {line(363.14,65.14,363.14,228,grid,2,"5 4")}{dot(363.14,65.14,7,gold)}
  {t(80,168,3)}{t(104,251,0)}{t(363,251,"catch",20,warm)}
  {t(202,92,"Alex · 12",21,blue)}{t(428,133,"Ben · 19",21,teal)}
  {line(384,121,338,88,teal,2)}{arrow(135,221,135,173,warm,3)}{t(195,203,"lead",19,warm)}
 </>
 case "tank":return <>
  {path("M126 113 V229 Q126 242 139 242 H461 Q474 242 474 229 V113",ink,5)}
  {rect(132,150,336,86,soft,5)}{path("M134 149 q21 -10 42 0 t42 0 t42 0 t42 0 t42 0 t42 0 t42 0 t40 0",blue,3)}
  {N(2,i=><>{rect(192+146*i,65,61,16,mint,5)}{arrow(222+146*i,81,222+146*i,135,teal,i?5:8)}{t(222+146*i,41,i?"+10":"+15",26,teal)}</>)}
  {t(300,195,"180 parts",24)}{arrow(472,208,550,208,warm,5)}{t(515,175,"−6",25,warm)}
 </>
 case "midline":return <>
  {path("M66 229 L286 33 L507 229 Z",blue,3,soft)}
  {path("M176 131 L286 33 L396.5 131 Z",warm,3,peach)}
  {line(286,33,286,229,ink,2,"4 5")}{path("M286 215 H300 V229",ink,2)}
  {t(286,255,"18")}{line(529,33,529,229,teal)}{line(520,33,538,33,teal)}{line(520,229,538,229,teal)}{t(551,131,8)}
  {t(313,109,"?",21,warm)}{t(353,183,"?",24,blue)}
  {dot(176,131,6,ink)}{dot(396.5,131,6,ink)}
 </>
 case "sector":return <>
  {rect(193,30,215,215,peach,0,ink)}
  {path("M193 245 V30 A215 215 0 0 1 408 245 Z",blue,3,"#f4f8fd")}
  {path("M193 224 H214 V245",ink,3)}{line(193,245,345,93,teal,3)}{dot(193,245,5,ink)}
  {t(242,157,"r = 6",20,teal)}{t(163,137,6)}{t(300,262,6)}{t(377,60,"?",26,warm)}
 </>
 case "chain":return <>
  {N(5,i=>{const x=[79,180,281,382,517][i];return <>
   {t(x,80,[1,2,3,4,99][i],30,i===0?blue:ink)}
   {line(x-31,120,x+31,120,ink,3)}
   {t(x,158,[2,3,4,5,100][i],30,i===4?blue:ink)}
   {i<3&&t(x+51,120,"×",21)}
   {i<3&&line(x-13,176,x+114,63,warm,3)}</>})}
   {t(450,119,"⋯",30)}{t(300,228,"first numerator · last denominator",21,blue)}
 </>


 case "divideWhole":return <>
  {N(9,i=>{const x=82+i%3*151,y=23+Math.floor(i/3)*80;return <>
   {rect(x,y,136,72,i===8?peach:soft,13)}{N(8,j=>dot(x+27+(j%4)*27,y+22+28*Math.floor(j/4),9,i===8?warm:blue))}</>})}
 </>
 case "order":return <>
  {N(18,i=>dot(95+i%6*24,113+24*Math.floor(i/6),9,blue))}{t(155,208,"18 loose",21,blue)}
  {t(262,136,"+",30)}
  {N(6,i=>{const x=301+i%3*79,y=58+80*Math.floor(i/3);return <>
    {rect(x,y,70,70,mint,10)}{N(4,j=>dot(x+21+j%2*28,y+21+Math.floor(j/2)*28,10,teal))}</>})}
  {t(415,237,"6 packs of 4",21,teal)}
 </>
 case "compare":return <>
  {N(2,i=>{const x=77+263*i;return <>
  {N(100,j=>rect(x+19*Math.floor(j/10),28+19*(9-j%10),17,17,j<(i?68:70)?(i?teal:blue):i&&j<70?peach:"#e0eaf3",2))}
  {t(x+94,248,i?"0.68":"0.70",26,i?teal:blue)}</>})}
 </>
 case "round":return <>
  {line(70,148,530,148,ink,3)}
  {N(11,i=><>{line(70+46*i,i%5?138:127,70+46*i,i%5?158:169,ink,2)}</>)}
  {t(70,194,"4.37")}{t(300,194,"4.375",21)}{t(530,194,"4.38")}
  {line(300,103,300,127,grid,2,"4 4")}{dot(346,148,10,warm)}
  {t(346,49,"4.376",27,warm)}{arrow(346,72,346,130,warm,3)}
  {arrow(360,112,525,112,teal,3)}{arrow(332,112,76,112,blue,3)}
  {t(203,91,"6 steps",19,blue)}{t(448,91,"4 steps",19,teal)}{t(300,228,"halfway",19)}
 </>
 case "decprod":return <>
  {N(120,i=>rect(186+i%12*20,43+20*Math.floor(i/12),18,18,i<72?"#e2ebf5":i%12<10?blue:teal,2))}
  {line(385,43,385,241,ink,2)}{t(285,22,"1",21,blue)}{t(405,22,"0.2",19,teal)}
  {line(168,163,168,241,warm,3)}{t(135,203,"0.4",22,warm)}
  {line(186,253,424,253,ink)}{t(469,249,"1.2",22)}
 </>
 case "divideDecimal":return <>
  {N(21,i=>{let x=106+(i%7)*57,y=27+68*Math.floor(i/7)
   return <>{path("M"+x+" "+y+" h12 v10 l9 10 v32 h-30 v-32 l9 -10 Z",i===20?warm:blue,2,i===20?peach:soft)}
   {rect(x-5,y+28,22,20,i===20?warm:blue,2)}</>})}
  {t(238,248,"20 bottles = 12 L",22,blue)}{t(447,248,"+ 0.6 L",22,warm)}
 </>
 case "divideFrac":return <>
  {N(2,i=><>{N(20,j=>rect(69+j*23,60+91*i,21,42,j<(i?8:15)?(i?teal:j<8?blue:peach):"#e2ebf5",3))}
   {N(i?4:3,j=>line(68+(j+1)*(i?92:115),56+91*i,68+(j+1)*(i?92:115),106+91*i,ink,2))}
   {t(38,80+91*i,i?"2/5":"3/4",21)}</>)}
  {t(162,31,"8 pieces",20,blue)}{t(333,31,"7 left",20,warm)}{path("M70 207 v9 h181 v-9",teal,2)}{t(161,245,"one group",21,teal)}
 </>
 case "ratioTotal":return <>
  {N(5,i=>rect(83+87*i,72,81,61,i<2?soft:peach,7))}
  {N(2,i=>rect(83+87*i,145,81,61,soft,7))}
  {path("M258 61 V49 H510 V61",warm,3)}{t(383,26,"18 extra",21,warm)}
  {N(5,i=>t(124+87*i,102,"?",24,i<2?blue:warm))}
  {N(2,i=>t(124+87*i,175,"?",24,blue))}{t(300,244,"5 parts to 2 parts",21)}
 </>
 case "change":return <>
  {N(2,i=><>{N(5+i,j=>rect(104+j*66,62+96*i,62,52,j===5?peach:soft,6))}
  {t(65,88+96*i,i?"72":"60",21)}</>)}
  {t(266,35,"100%",22,blue)}{path("M105 53 V46 H429 V53",blue,2)}
  {t(465,184,"12",20,warm)}{t(465,246,"increase",21,warm)}{N(5,j=>t(135+j*66,88,"12",18,blue))}
 </>
 case "brackets":return <>
  {N(4,i=>{const x=75+i*150;return <>
   {rect(x-36,102,72,72,i===3?mint:soft,13)}{t(x,139,["x","2","−4","4"][i],29)}
   {i<3&&<>{arrow(x+41,123,x+108,123,blue,3)}{t(x+75,85,["− 3","× (−2)","+ 8"][i],21,blue)}
   {arrow(x+108,156,x+41,156,warm,3)}{t(x+75,193,["+ 3","÷ (−2)","− 8"][i],21,warm)}</>}</>})}
  {t(300,28,"Forward",19,blue)}{t(300,249,"Undo",19,warm)}
 </>
 case "triangleAngles":return <>
  {path("M137 235 L331.5 19 L423.2 235 Z",ink,3,"#f1f6fe")}
  {line(130,19,473,19,blue,3)}
  {path("M137 235 h79 A79 79 0 0 0 189.86 176.29 Z",blue,2,soft)}
  {path("M423.2 235 h-75 A75 75 0 0 1 393.89 165.96 Z",teal,2,mint)}
  {path("M331.5 19 h-75 A75 75 0 0 0 281.3 74.73Z",blue,2,soft)}
  {path("M331.5 19 h75 A75 75 0 0 1 360.8 88.04Z",teal,2,mint)}
  {path("M331.5 19 L281.3 74.73 A75 75 0 0 0 360.8 88.04Z",warm,2,peach)}
  {t(185,215,"48°",19)}{t(384,208,"67°",19)}{t(321,65,"?",23,warm)}
  {t(285,40,"48°",18)}{t(373,45,"67°",18)}
 </>
 case "circle":{
  const r=86,w=2*r*Math.sin(Math.PI/16),h=r*Math.cos(Math.PI/16)
  return <>
   {N(16,i=>path("M125 140 L"+arc(125,140,r,i*22.5).join(" ")+" A86 86 0 0 1 "+arc(125,140,r,(i+1)*22.5).join(" ")+"Z","white",1.6,i%2?soft:mint))}
   {line(125,140,211,140,ink,2)}{t(166,124,"5",21)}{dot(125,140,4,ink)}{arrow(223,140,264,140,ink,3)}
   {N(16,i=>{const x=290+i*w/2,y=140+(i%2?-h/2:h/2),z=y+(i%2?h:-h);return path("M"+x+" "+y+" L"+(x-w/2)+" "+z+" A86 86 0 0 "+(i%2?0:1)+" "+(x+w/2)+" "+z+"Z","white",1.2,i%2?mint:soft)})}
   {line(274,82,542,82,blue,2)}{t(407,59,"πr",23,blue)}{line(572,98,572,182,teal,2)}{t(585,139,"r",21,teal)}
   {t(412,219,"16 wedges",19)}
  </>
 }

 default:throw Error("Unrecognized diagram "+k)
 }
}

export function ClassFigure({l,focus}){
 const uid=useId().replace(/\W/g,""),shine="gold"+uid
 if(jInfo[l.topic]||modelInfo[l.topic])return <figure className="class-plate"><Board data={[l.topic,4]} desc={l.story.hook+" "+l.story.insight} focus={focus}/></figure>
 if(additions[l.topic])return <figure className="class-plate"><Board focus={focus} data={demo[l.topic]||[l.topic]} desc={l.title+". "+l.story.hook+" "+l.story.insight}/></figure>
 return <figure className="class-plate">
 <svg viewBox="0 0 600 280" role="img" aria-label={l.title+". "+l.summary+" "+l.idea} strokeLinejoin="round" strokeLinecap="round">
 <defs><radialGradient id={shine} cx=".34" cy=".26" r=".72"><stop offset="0" stopColor="#ffe5a7"/><stop offset=".55" stopColor="#efa23f"/><stop offset="1" stopColor="#ce661e"/></radialGradient></defs>
 {graphic(l.topic,focus,shine)}
 </svg></figure>
}
