/** @jsx localize */
import {localize} from "../zh/i18n.js"
import React,{useState} from "react"
import {waveLength} from "./models.js"
const ink="#163b56",blue="#2663a3",blue2="#dbeeff",hot="#b44a1c",sun="#f8c879",warm="#ffe4bc",teal="#047364",mint="#caf1e6",gray="#b7cfdf",light="#eef6fa",white="#fff",red="#c34736"
const repeat=(n,fn)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>)
const text=(x,y,value,fill=ink,fontSize=17)=> <text {...{x,y,fill,fontSize}} fontWeight="500" textAnchor="middle" dominantBaseline="central">{value}</text>
const path=(d,stroke=ink,fill="none",strokeWidth=2.5)=> <path {...{d,stroke,fill,strokeWidth}}/>
const line=(x1,y1,x2,y2,stroke=ink,strokeWidth=2.5,dash)=> <line {...{x1,y1,x2,y2,stroke,strokeWidth}} strokeDasharray={dash}/>
const box=(x,y,width,height,fill=blue2,stroke=blue,rx=6)=> <rect {...{x,y,width,height,rx,fill,stroke}} strokeWidth="2"/>
const circle=(cx,cy,r,fill=white,stroke=ink,w=2.5)=> <circle {...{cx,cy,r,fill,stroke}} strokeWidth={w}/>
const arrow=(x,y,x1,y1,c=blue,w=3)=>{
 const l=Math.hypot(x1-x,y1-y)
 return <g transform={`translate(${x} ${y}) rotate(${Math.atan2(y1-y,x1-x)*180/Math.PI})`}>{line(0,0,l,0,c,w)}{path(`M${l-8} -5 L${l} 0 l-8 5`,c,"none",w)}</g>
}
const bulb=(x,y,on=true,r=16)=> <g transform={`translate(${x} ${y}) scale(${r/16})`}>
 {on&&circle(0,0,23,"#ffe6a450","none")}{circle(0,0,16,on?"#ffdd8c":light,on?hot:ink)}
 {path("M-11 -11L11 11M-11 11L11 -11",on?hot:ink)}</g>
const meter=(x,y,type)=> <>{circle(x,y,19,white,blue)}{text(x,y,type,blue,19)}</>
const cell=(x,y)=> <>{line(x-6,y-19,x-6,y+19,ink,3)}{line(x+6,y-10,x+6,y+10,ink,5)}{text(x-22,y-16,"+",teal,17)}</>
const magnet=(x,y,w,h,letters=true,reverse=false)=> <g transform={`translate(${x} ${y})`}>
 {box(0,0,w/2,h,reverse?blue:red,"none",1)}{box(w/2,0,w/2,h,reverse?red:blue,"none",1)}
 {letters&&<>{text(w/4,h/2,reverse?"S":"N",white,Math.min(17,w*.3))}{text(3*w/4,h/2,reverse?"N":"S",white,Math.min(17,w*.3))}</>}</g>
// Trace a single continuous wire, with both leads leaving the coil below.
const coil=(x,y,n,width,height=36)=>{
 const pts=Array.from({length:40*n+1},(_,i)=>{
  const phase=Math.PI*i/20
  return [x+width*i/(40*n)+13*Math.sin(phase),y+height*Math.cos(phase)]
 })
 return path("M"+pts.join(" L"),hot,"none",3)
}
const particles=(x,y,c,s=1)=>repeat(12,i=><g transform={`translate(${x+24*(i%4)+4*Math.sin(i)} ${y+20*Math.floor(i/4)}) rotate(${i*137})`}>
 {line(-10*s,0,0,0,c,1.5)}{circle(0,0,3.5,c,"none")}</g>)
function batteryBar(x,y,w,h,fraction){
 return <>{box(x+w,y+h/3,8,h/3,ink,ink,2)}{box(x,y,w,h,white,ink,7)}
 {box(x+5,y+5,Math.max(1,(w-10)*fraction),h-10,mint,teal,3)}</>
}
function generator(a,t,motion=1){
 return <>{path("M211 137 V178 H262 M300 178 H370 V137",ink)}
 {magnet(motion===0?66:31,79,124,52,true,true)}
 {motion?arrow(motion>0?100:197,52,motion>0?197:100,52,teal):text(130,52,"At rest",teal)}
 {coil(211,97,a,159,40)}
 {text(290,26,t?"3 × these turns":a+" turns",hot)}
 {text(97,154,t?2*a+" mV initially":motion===0?"0 mV per turn":motion<0?"−3 mV per turn":"3 mV per turn",ink,16)}
 {circle(281,178,23,white,ink)}{path("M266 170Q281 154 296 170",gray)}
 {arrow(281,186,281+motion*11,167,teal,2.3)}{circle(281,186,3,ink,ink)}
 </>
}
export default function JuniorDrawing({topic:k,a=4,stretch:t,focus}){
 const weight=focus>0?4:3
 switch(k){
 case "jHeat":return <>
  {box(164,58,129,112,warm,hot,9)}{particles(193,91,hot,.85)}
  {text(228,29,"Internal energy",hot,19)}
  {arrow(33,112,153,112,teal,weight+2)}{text(90,83,t?"Work ?":3*a+" J in",teal)}
  {arrow(303,112,425,112,blue,3)}{text(367,83,a+" J out",blue)}
  {text(91,142,t?"Compression":"Rubbing",ink,16)}{text(366,142,"To air",ink,16)}
  {text(229,193,t?"Gain "+2*a+" J":"Gain ?",ink,18)}</>
 case "jWater":return <>
  {path("M64 42H182L175 176Q174 187 163 187H84Q72 187 71 176Z",ink,light)}
  {path("M71 93Q122 85 175 93L170 175Q169 182 163 182H84Q77 182 76 175Z",blue,blue2,1.5)}
  {text(123,136,t?"2 kg":"1 kg",blue,22)}{text(124,23,t?42*a+" kJ in":"Water")}
  {arrow(205,121,279,121,hot,weight)}
  {text(242,96,"Heat",hot)}
  {box(309,22,18,156,white,ink,9)}{circle(318,178,17,red,ink)}
  {line(318,161,318,t?155:155-a*8,red,9)}
  {repeat(16,i=>line(332,155-8*i,i%5===0?347:339,155-8*i,ink,1.5))}
  {text(388,155,"20°C",blue)}{text(389,t?81:155-8*a,t?"Final ?":20+5*a+"°C",hot)}
  </>
 case "jEngine":case "jMotor":{
  const motor=k==="jMotor",total=motor?5*a:200
  const frac=t?(motor ? 0.75 : 0.25):motor ? 0.8 : a/20
  return <>
   {text(95,31,motor?"Electricity":"Fuel energy",ink)}
   {path("M35 62H190V158H35Z",blue,blue2,1)}
   {path(`M190 62C244 62 260 37 305 37H398V${37+96*frac}H305C260 ${37+96*frac} 244 ${62+96*frac} 190 ${62+96*frac}Z`,teal,mint,1.6)}
   {path(`M190 ${62+96*frac}C244 ${62+96*frac} 258 ${86+96*frac} 305 ${86+96*frac}H398V182H305C258 182 244 158 190 158Z`,hot,warm,1.6)}
   {arrow(40,110,175,110,blue,weight)}
   {text(106,88,t?(motor?"Input ?":a+" g fuel"):total+" J")}
   {text(348,19,t?(motor?3*a+" J useful":"25% useful"):motor?"Work ?":10*a+" J work",teal,16)}
   {text(334,201,t?(motor?"25% lost":"75% lost"):motor?a+" J heat":"Heat lost",hot,16)}
   {text(118,185,t?(motor?"75% efficient":"40 kJ/g"):motor?"Toy motor":"Engine",ink)}
   </>
 }
 case "jStatic":return <>
  {path("M140 151q-31 23 0 52",ink)}
  {path("M138 139l-10 17h20Z",blue,blue2)}
  <ellipse cx="138" cy="85" rx="75" ry="65" stroke={blue} strokeWidth="2.5" fill={blue2}/>
  {repeat(3,i=>text(111+27*i,57,"−",blue,20))}
  {text(138,95,t?a+" extra":"Excess ?",ink,17)}
  {t?<>{circle(317,85,59,light,blue)}{text(317,85,"?",blue,25)}{text(256,186,3*a+" extra electrons in all")}</>:<>
   {arrow(343,58,225,58,teal,weight)}{text(284,32,2*a+" in",teal)}
   {arrow(223,116,341,116,hot)}{text(283,140,"2 out",hot)}
   {box(368,22,50,157,light,gray)}{repeat(5,i=><>{text(381,40+30*i,"+",hot,17)}{text(405,40+30*i,"−",blue,17)}</>)}{text(392,199,"Wall",ink,15)}
  </>}</>
 case "jLoop":{
  const rows=t?2*a:a+1, n=t?3:2
  const h=Math.min(35,140/(rows-1)), top=42
  return <>
  {text(227,16,t?rows+" rows · "+3*a+" lamps on":rows+" rows · one break")}
  {path(`M218 199H64V${top} M230 199H387V${top}`)}{cell(224,199)}
  {repeat(rows,i=>{const y=top+i*h,off=t?i>=a:i===0
   return <>{line(64,y,88,y)}{line(88,y,113,y-(off?13:0),off?red:ink)}{line(113,y,387,y)}{circle(113,y,2.6,white,ink,1)}
   {repeat(n,j=>bulb(182+j*139/(n-1),y,!off,Math.min(12,h*.38)))}</>})}
  </>
 }
 case "jAmps":case "jHome":{
  const home=k==="jHome"
  return <>
   {path("M20 110H122V52H344V110H440 M122 110V168H344V110")}
   {arrow(20,110,48,110,teal)}{arrow(151,52,185,52,blue,weight)}{arrow(151,168,185,168,hot,weight)}
   {circle(122,110,4,ink)}{circle(344,110,4,ink)}{meter(77,110,"A")}
   {text(74,76,t&&!home?"0.5 A":"?",teal,20)}
   {box(203,40,66,24,blue2,blue,2)}{box(203,156,66,24,warm,hot,2)}
   {text(236,19,home?(t?220*a+" W":a+" A"):20*a+" mA",blue)}
   {text(235,199,home?(t?"440 W":"3 A"):t?"? mA":"30 mA",hot)}
   {home&&t&&text(386,140,"220 V",teal)}</>
 }
 case "jVolts":case "jOhm":case "jPower":{
  const ohm=k==="jOhm",lamp=k==="jPower",parallel=k==="jVolts"&&t
  return <>
   {path("M223 171H57V83H404V171H235")}{cell(229,171)}
   {text(231,203,ohm?a+" V":lamp?t?"12 V → 6 V":2*a+" V":parallel?2*a+" × 1.5 V":a+2+" V",teal)}
   {parallel?<>{line(57,132,404,132)}{bulb(229,132)}{bulb(229,83)}{path("M57 82V29H404V82",blue)}{meter(230,29,"V")}</>:<>
    {ohm?<>{meter(125,83,"A")}{text(127,122,t?"200 mA":"? mA",blue)}{box(247,71,86,24,warm,hot,1)}</>:<>
     {!lamp&&<>{bulb(150,83)}{text(150,125,"2 V")}</>}{bulb(290,83,true,lamp?21:16)}
     {lamp&&text(134,116,t?4*a+" W at 12 V":"Lamp",hot)}
    </>}
    {path("M214 83V29H365V83",blue)}{meter(290,29,"V")}
    {text(290,123,ohm?t?"R ?":"100 Ω":lamp?t?"Same R":"4 Ω":"? V",hot)}
   </>}
  </>
 }
 case "jWire":return t?<>{text(229,25,"Same length and material")}
  {box(90,61,277,18,blue2,blue,9)}{box(90,137,277,18*Math.sqrt(2),mint,teal,12)}
  {text(229,101,"Area A   ·   "+2*a+" Ω",blue)}{text(229,187,"Area 2A   ·   ? Ω",teal)}</>:<>
  {text(227,22,"3 Ω per centimeter")}
  {line(53,108,407,108,gray,12)}{line(53,108,53+22*a,108,hot,12)}
  {repeat(17,i=>line(53+22*i,124,53+22*i,132,ink,1.5))}
  {arrow(53+22*a,49,53+22*a,96,teal,weight)}{line(53+22*a,49,416,49,teal,weight)}
  {line(20,108,53,108,hot)}{circle(53,108,5,white,ink)}
  {text(53+11*a,156,a+" cm",hot)}{text(230,192,"Active wire",hot)}</>
 case "jNetwork":return <>
  {path("M23 110H154V58H369V160H154V110 M369 110H435")}
  {t&&<>{box(46,96,74,28,warm,hot,2)}{text(84,77,a+" Ω",hot)}</>}
  {repeat(2,i=><>{box(210,45+102*i,102,26,blue2,blue,2)}{text(261,25+165*i,(t?4:2)*a+" Ω",blue,18)}</>)}
  {circle(154,110,4,ink)}{circle(369,110,4,ink)}{text(260,108,"Two paths",teal)}
  </>

 case "jMeter":return t?<>{box(75,29,310,162,light,ink,18)}
  {box(109,51,242,60,mint,teal,9)}{text(230,81,150*a+" flashes",ink,22)}
  {circle(125,150,8,hot,hot)}{text(252,149,"600 flashes / kWh",ink)}
  </>:<>
  {box(81,56,22*a,108,blue2,blue,0)}{repeat(a,i=>line(81+22*i,56,81+22*i,164,blue,1.4,"4 5"))}
  {path("M81 24V164H429")}{text(43,56,"60 W",blue,16)}
  {text(81+11*a,190,a+" h",ink,18)}{text(81+11*a,110,"?",ink,22)}{text(243,28,"Energy = shaded area",teal,16)}</>
 case "jJoule":return <>
  {text(144,22,t?"2 A for "+a+" s":a+" A for 3 s",hot)}
  {box(35,89,232,59,warm,hot,28)}
  {repeat(9,i=><ellipse cx={70+i*20} cy="118" rx="13" ry="27" fill="none" stroke={hot} strokeWidth="2.4"/>)}
  {arrow(39,60,235,60,teal,weight)}{text(150,181,t?"1 Ω winding":"2 Ω resistor",ink)}
  {t?<>{text(351,85,10*a+" J in",teal)}{arrow(350,107,350,141,teal)}{text(350,166,"Work ?",ink)}</>:<>
   {repeat(a,i=>repeat(a,j=>box(295+134*j/a,43+134*i/a,134/a-2,134/a-2,sun,white,1)))}{text(360,196,"I × I",hot)}</>}
  </>
 case "jMagnet":{
  const n=t?a+1:a,w=354/n
  return <>
   {magnet(126,42,208,41)}
   {repeat(n-1,i=>line(126+208*(i+1)/n,33,126+208*(i+1)/n,91,ink,1.6,"4 3"))}
   {text(230,16,t?a+" cuts":a+" pieces")}{arrow(230,96,230,122,teal)}
   {repeat(n,i=>magnet(53+i*w,137,w-4,34,w>39))}
   {text(230,196,"N   ·   S",ink)}</>
 }
 case "jCoil":return <>
  {path("M58 109C58 19 397 19 397 109 M58 109C58 201 397 201 397 109",gray,"none",1.9)}
  {arrow(205,42,249,42,teal)}{arrow(205,176,249,176,teal)}
  {text(59,110,"N",red,22)}{text(397,110,"S",blue,22)}
  {line(98,109,358,109,ink,14)}{coil(113,109,t?2*a:a,228,41)}
  {arrow(282,109,173,109,white)}{text(230,17,t?2*a+" turns at 3 A":a+" turns at 2 A",hot)}
  {text(230,202,t?"How many turns at 6 A?":"Field inside the coil",teal,16)}
  </>
 case "jInduce":return generator(a,t)
 case "jWave":{
  const w=waveLength[a],period=t?116:85+30*Math.log2(w),x=47
  return <>
   {text(230,20,t?300/w+" MHz":"300 meters in 1 μs")}
   {line(x,121,420,121,gray,1.8)}{path("M"+Array.from({length:365},(_,i)=>[x+i,121-42*Math.cos(2*Math.PI*i/period)]).join("L"),blue,"none",weight)}
   {repeat(t?4:2,i=><>{line(x+i*period,61,x+i*period,82,teal,1.7,"4 3")}{circle(x+i*period,79,4,teal,teal)}</>)}
   {line(47,62,47+(t?3:1)*period,62,teal,2)}{text(x+(t?3:1)*period/2,46,t?"3 cycles":w+" m",teal,16)}
   {text(230,195,t?"Find the full span":"One wavelength between crests",ink)}
  </>
 }
 case "jEnergy":return <>
  {t?<>{batteryBar(30,72,111,64,.75)}{text(89,43,12*a+" Wh",teal)}{text(88,165,"75% usable",teal)}</>:<>
   {repeat(8,i=><g transform={`rotate(${i*45} 75 58)`}>{line(75,18,75,28,hot,3)}</g>)}
   {circle(75,58,22,sun,hot)}{path("M42 110H146L126 160H22Z",blue,blue2)}
   {repeat(3,i=>line(68+i*26,110,48+i*26,160,blue,1.6))}{line(32,135,136,135,blue,1.6)}
   {text(86,185,"10 W × "+a+" h",blue)}
  </>}
  {arrow(161,108,262,108,teal,weight)}{text(213,81,t?"Output":"Stored ?",teal)}
  {box(294,71,136,89,warm,hot,12)}{line(316,71,364,23,ink)}{circle(332,116,23,white,ink)}
  {repeat(4,i=>line(322+7*i,104,322+7*i,127,ink,2))}{circle(394,104,9,white,ink)}{circle(394,131,7,white,ink)}
  {text(357,186,t?"3 W radio":"8 Wh used",hot)}</>
 default:throw Error("Unknown junior drawing "+k)
 }
}

// A small comparison students can try before the guided numerical example.
export function HeatScene(){
 const [cup,pick]=useState(false)
 return <div className="scene-wrap junior-intro">
 <figure className="scene-play">
 <svg viewBox="0 0 460 209" role="img" aria-label={cup?"A hotter cup transfers heat to the cooler hand.":"Moving palms rub together. Work raises the internal energy of the hands."} strokeLinecap="round" strokeLinejoin="round">
 <g transform="translate(7 4)">
 {cup?<>{path("M118 86C186 60 184 146 125 141",ink,warm,5)}
  {path("M35 70H141L131 159Q130 172 115 172H60Q45 172 44 159Z",ink,sun)}
  <ellipse cx="88" cy="69" rx="53" ry="12" fill={warm} stroke={ink} strokeWidth="2.4"/>
  <ellipse cx="88" cy="71" rx="43" ry="7" fill={hot}/>
  {repeat(3,i=>path(`M${63+i*24} 48q8 -8 0 -16t0 -15`,hot,"none",2))}
  {path("M24 167L42 121Q46 110 56 114L94 122Q106 126 96 136L68 135L90 146Q101 154 90 158L65 153L75 161Q83 168 73 171L57 169L42 186Z",ink,"#f3b894")}
  {arrow(82,94,72,115,red,3.8)}
 </>:<>
  {path("M22 37L49 49L122 64Q131 70 124 76L94 72L152 90Q161 98 151 103L76 95Q53 91 36 73L15 66",ink,"#ffdbbc")}
  {path("M167 164L142 152L79 140Q60 133 72 125L104 130L36 112Q23 104 35 98L115 105Q138 108 151 127L175 135",ink,"#f0b691")}
  {line(48,99,137,105,hot,4)}
  {arrow(67,31,145,44,teal)}{arrow(111,169,33,153,teal)}
  {repeat(3,i=>path(`M${144+i*11} 77l${3+i*3} -13`,hot))}
 </>}
 {text(93,189,cup?"Heating":"Work",ink,17)}
 </g>
 {arrow(209,102,246,102,hot,4)}
 {box(266,43,165,122,warm,hot,14)}
 {particles(312,84,hot,1.24)}{text(348,193,"Faster motion",hot,17)}
 </svg></figure>
 <div className="scene-tabs" role="group" aria-label="Compare ways of warming">
  <button aria-pressed={!cup} onClick={()=>pick(false)}>Rub hands</button><button aria-pressed={cup} onClick={()=>pick(true)}>Hold a hot cup</button>
 </div>
 </div>
}

export function InductionScene(){
 const [motion,setMotion]=useState(1)
 const options=["Move away","Hold still","Move closer"]
 return <div className="scene-wrap junior-intro">
  <figure className="scene-play">
   <svg viewBox="0 0 460 220" role="img" aria-label={options[motion+1]+". "+(motion===0?"The meter settles to zero.":motion>0?"The meter points right.":"The meter points left.")} strokeLinecap="round" strokeLinejoin="round">
    {generator(4,false,motion)}
   </svg>
  </figure>
  <div className="scene-tabs" role="group" aria-label="Motion of the magnet">
   {options.map((option,i)=><button key={i} onClick={()=>setMotion(i-1)} aria-pressed={motion===i-1}>{option}</button>)}
  </div>
 </div>
}

// A small picture of the actual setup accompanies each public question.
// None of these assets come from the source posts.
export function CommunityFigure({id,desc,solved,zh}){
 const s=(en,cn)=>zh?cn:en
 const held=id===575856
 const value=v=>solved?v:"?"
 function draw(){
  switch(id){
  case 376340:return repeat(2,i=><g transform={`translate(${i*205+45} 0)`}>
   {box(12,74-23*i,105,34+23*i,blue2,"none",2)}
   {path("M10 40V108H119V40",ink)}
   {text(65,91,i?"200 g":"100 g",blue)}
   {arrow(65,9,65,42,hot,4)}
   {text(112,22,"Q",hot,20)}
   {text(153,61,i?value("4°C"):"8°C",teal,18)}
  </g>)
  case 759663:return <>{box(171,32,110,62,warm,hot,9)}{text(226,63,s("Engine","热机"),ink,18)}
   {arrow(32,60,158,60,hot,5)}{text(89,37,"500 J",hot)}
   {arrow(294,40,414,40,teal)}{text(355,20,"220 J",teal)}
   {arrow(414,89,294,89,blue)}{text(355,109,"70 J",blue)}</>
  case 208528:return <>
   {path("M171 98q-18 9 3 22",ink)}
   <ellipse cx="171" cy="57" rx="61" ry="46" fill={blue2} stroke={blue} strokeWidth="2.5"/>
   {repeat(4,i=>text(153+33*(i%2),46+24*Math.floor(i/2),"−",blue,25))}
   {box(232,7,88,109,light,gray)}
   {repeat(3,i=><>{text(249,30+31*i,"+",hot,21)}{text(303,30+31*i,"−",blue,21)}</>)}
   {text(364,60,s("Wall","墙壁"))}</>
  case 323595:return <>{path("M221 97H53V41H405V97H233")}{cell(227,97)}
   {meter(115,41,"A")}{meter(338,41,"A")}{bulb(227,41)}
   {text(113,77,"300 mA",blue)}{text(339,77,value("300 mA"),teal)}
   {arrow(151,41,187,41,teal)}{arrow(267,41,303,41,teal)}</>
  case 154925:return repeat(2,i=><g transform={`translate(${i*224} 0)`}>
   {path("M112 90H32V24H197V90H124")}{cell(118,90)}
   {i===0?<>{bulb(79,24,true,13)}{bulb(152,24,true,13)}</>:<>
    {line(32,57,197,57)}{bulb(118,24,true,13)}{bulb(118,57,true,13)}</>}
   {text(156,105,"6 V",blue)}
  </g>)
  case 183051:case 736829:{
   const stretch=id===183051
   return <>{box(51,27,107,20,blue2,blue,8)}{text(236,37,stretch?"L   ·   3 Ω":"L   ·   R",blue,18)}
    {box(51,82,stretch?214:321,stretch?14.14:20,mint,teal,7)}
    {text(stretch?344:406,90,stretch?"2L  ·  "+value("12")+" Ω":"3L",teal,18)}</>
  }
  case 810628:return <>
   {box(66,25,160,62,blue2,blue,0)}{path("M66 12V87H387")}{line(386,25,386,87,gray,1.5,"3 3")}
   {text(35,56,"2 kW",blue,16)}{text(225,106,"30 min")}{text(386,106,"1 h")}{text(146,57,value("1 kWh"),teal,19)}</>
  case 363109:return repeat(2,i=><g transform={`translate(${i*208+55} 0)`}>
   {text(81,16,i?"3 A":"1 A",ink)}{box(15,48,130,29,warm,hot,14)}
   {coil(36,62,6,86,14)}{text(81,106,i?value("54 J"):"6 J",hot)}
  </g>)
  case 404048:return <>
   {magnet(146,9,168,33)}{line(230,4,230,50,ink,2,"3 3")}
   {solved?<>{magnet(96,76,113,35)}{magnet(251,76,113,35)}</>:<>
    {box(96,76,113,35,light,gray,3)}{box(251,76,113,35,light,gray,3)}
    {text(118,93,"N",hot)}{text(343,93,"S",blue)}</>}
   {solved?<>{arrow(202,61,224,61,teal)}{arrow(258,61,236,61,teal)}</>:text(230,91,"?",ink,20)}</>
  case 696903:case 575856:return <>
   {magnet(50,40,143,51,true,true)}
   {held?text(124,18,s("Stopped","静止"),teal):<>{arrow(64,17,122,17,teal)}{arrow(139,17,197,17,teal)}</>}
   {coil(259,56,5,100,32)}{path("M259 88V110H359V88")}
   {text(310,14,s("Coil","线圈"),hot)}</>
  }
 }
 return <svg className="j-scene" viewBox="0 0 460 124" role="img" aria-label={desc} strokeLinecap="round" strokeLinejoin="round">{draw()}</svg>
}

// A cross section of a current loop. Field points from left to right.
// On the left, current out of the page gives an upward force (I × B).
export function MotorScene(){
 const [reversed,reverse]=useState(false)
 return <div className="scene-wrap junior-intro">
  <figure className="scene-play"><svg viewBox="0 0 460 215" role="img" aria-label={reversed?"The left side is pushed down and the right side up.":"The left side is pushed up and the right side down."} strokeLinecap="round" strokeLinejoin="round">
   {box(28,37,69,129,red,red,5)}{text(62,100,"N",white,26)}
   {box(363,37,69,129,blue,blue,5)}{text(398,100,"S",white,26)}
   {repeat(3,i=>arrow(109,52+49*i,351,52+49*i,gray,2.4))}
   {text(230,22,"Magnetic field →",ink)}
   {line(161,101,299,101,ink,7)}
   {circle(230,101,8,white,ink)}
   {repeat(2,i=>{
    const x=161+i*138,up=(i===0)!==reversed
    return <>
     {circle(x,101,15,white,ink)}
     {up?circle(x,101,4,ink,ink):<>{line(x-7,94,x+7,108,ink)}{line(x-7,108,x+7,94,ink)}</>}
     {arrow(x,up?81:121,x,up?32:170,teal,4)}
    </>
   })}
   {text(230,193,"⊙ current out     ⊗ current in",ink,16)}
  </svg></figure>
  <div className="scene-tabs" role="group" aria-label="Direction of current">
    <button aria-pressed={!reversed} onClick={()=>reverse(false)}>Forward</button>
    <button aria-pressed={reversed} onClick={()=>reverse(true)}>Reverse current</button>
  </div>
 </div>
}
