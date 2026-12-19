/** @jsx localize */
import {localize} from "./zh/i18n.js"
import Board from "./paths/Boards"
import React from "react"

const ink="#1f3b5b",blue="#2667ad",teal="#0d7769",orange="#b94e17",sky="#d4e8fd",mint="#b8e7d9",sand="#ffdbb7",grid="#bbcdde",fog="#eef4fb"
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i))
const repeat=(n,f)=>seq(n,i=><g key={i}>{f(i)}</g>)
const line=(x1,y1,x2,y2,color=grid,w=2,dash)=><line {...{x1,y1,x2,y2}} stroke={color} strokeWidth={w} strokeDasharray={dash}/>
const dot=(cx,cy,r,fill=blue,stroke="none")=><circle {...{cx,cy,r,fill,stroke}} strokeWidth={1.5}/>
const words=(x,y,text,color=ink,size=16,anchor="middle")=><text {...{x,y}} dominantBaseline="central" textAnchor={anchor} fill={color} fontSize={size}>{text}</text>
const box=(x,y,width,height,fill,r=6,stroke="none")=><rect {...{x,y,width,height,fill,stroke}} strokeWidth={1.5} rx={r}/>
const path=(d,color=ink,w=2,fill="none")=><path {...{d,fill}} stroke={color} strokeWidth={w}/>
const poly=(points,color=blue,fill="none",w=2.5)=>path("M"+points.map(p=>p.join(" ")).join(" L"),color,w,fill)
function arrow(x,y,u,v,color=orange){
 if(Math.hypot(x-u,y-v)<.01)return null
 const angle=Math.atan2(v-y,u-x),L=Math.min(Math.hypot(x-u,y-v)*.7,10)
 const tip=d=>[u-L*Math.cos(angle+d),v-L*Math.sin(angle+d)]
 return <>{line(x,y,u,v,color,3)}{poly([tip(.46),[u,v],tip(-.46)],color,color,1.5)}</>
}
const point=(cx,cy,r,deg)=>[cx+r*Math.cos(deg*Math.PI/180),cy-r*Math.sin(deg*Math.PI/180)]
const wedge=(cx,cy,r,start,end,color,fill)=>path("M"+cx+" "+cy+" L"+point(cx,cy,r,start).join(" ")+" A"+r+" "+r+" 0 0 0 "+point(cx,cy,r,end).join(" ")+"Z",color,2,fill)
const pad=n=>+n.toFixed(2)

function Plot({e,v}){
 const area=e.kind==="area",fn=area?t=>e.base+t*(e.top-e.base)/e.span:e.fn
 const pts=seq(101,i=>fn(e.max*i/100)),lo=Math.min(0,...pts),hi=Math.max(...pts)
 const x=t=>49+310*t/e.max,y=u=>130-(u-lo)/(hi-lo)*97
 const X=x(v),Y=y(fn(v)),u=area?e.unit:e.variable,rate=area?e.rate:e.axis
 const dx=e.deriv?Math.min(1.3,24/Math.max(1,Math.abs(e.deriv(v))*97/(hi-lo))):0
 const left=Math.max(-.65,v-dx),right=Math.min(e.max+.65,v+dx)
 return <>
  {repeat(5,i=>line(49+77.5*i,33,49+77.5*i,130,grid,1))}
  {repeat(3,i=>line(49,33+i*48.5,359,33+i*48.5,grid,1))}
  {area&&poly([[49,y(0)],[49,y(fn(0))],[X,Y],[X,y(0)]],sky,sky,1)}
  {line(49,130,49,27,ink,1.75)}{line(49,y(0),366,y(0),ink,1.75)}
  {words(49,13,rate)}{words(389,151,u,ink,15,"end")}{words(37,33,pad(hi),ink,14,"end")}
  {e.limit&&<>{line(49,y(e.limit),360,y(e.limit),teal,2,"5 4")}{words(68,y(e.limit)-13,`E = ${e.limit} J`,teal,15,"start")}</>}
  {poly(pts.map((p,i)=>[x(i*e.max/100),y(p)]))}
  {line(X,Y,X,138,orange,2,"4 4")}
  {e.deriv&&line(x(left),y(fn(v)+(left-v)*e.deriv(v)),x(right),y(fn(v)+(right-v)*e.deriv(v)),orange,3)}
  {dot(X,Y,6,orange,"white")}
  {words(Math.min(X,376-8*String(u).length),151,v,orange,16,"end")}
  {area&&words(365,13,`${pad(fn(v))}`,blue,16,"end")}
 </>
}

function Scene({e,v}){
 const {a,b,c}=e
 switch(e.topic){
 case "signed":{
  const x=220,start=x-10*e.out,u=x-v*20
  return <>
   {line(29,124,357,124,grid)}
   {line(start,40,start,130,ink,1.5,"4 4")}
   {arrow(start,55,x,55,blue)}{arrow(x,98,u,98,orange)}
   {words((x+start)/2,33,e.out+" m",blue)}
   {dot(u,98,6,orange)}{words(start,145,"Start")}
   {words(x+22,77,"Turn",ink,15,"start")}{words(u,77,`${2*v} m`,orange)}
  </>
 }
 case "flight":{
  const tx=34+32*e.target/e.T,xx=34+v*32
  return <>
   {box(18,137,364,13,mint,3)}{line(tx,78,tx,137,ink,2.3)}
   {poly([[tx,78],[tx+24,86],[tx,94],[tx,78]],teal,mint)}
   {words(tx,61,e.target+" m",teal)}
   {poly(seq(61,i=>{const t=e.T*i/60;return [34+32*v*t/e.T,132-5*t*(e.T-t)*5.3]}),blue)}
   {dot(34,132,5,blue)}{dot(xx,132,7,orange,"white")}
  </>
 }
 case "ramp":{
  const θ=v*Math.PI/180,dx=Math.cos(θ),dy=Math.sin(θ),x=168+24*dx,y=88-24*dy
  return <>
   {poly([[x-77*dx,y+77*dy],[x+77*dx,y-77*dy],[x+77*dx,y+77*dy],[x-77*dx,y+77*dy]],blue,sky)}
   <g transform={`translate(${x} ${y}) rotate(${-v})`}>{box(-18,-29,36,29,mint,4,teal)}{arrow(0,-14,-68*dy,-14,orange)}</g>
   {arrow(x-14*dy,y-14*dx,x-14*dy,y+68-14*dx,ink)}
   {words(316,66,"Gravity",ink)}{words(316,101,"Downhill",orange)}
  </>
 }
 case "grip":case "drag":{
  const grip=e.topic==="grip",F=grip?v:e.drive,back=grip?Math.min(e.limit,v):v*b,unit=grip?5:4
  return <>
   {line(29,120,372,120,ink)}
   {box(164,65,72,55,sky,7,blue)}
   {arrow(200,82,200+F*unit,82,blue)}
   {arrow(200,104,200-back*unit,104,orange)}
   {words(286,50,`${grip?"Push":"Drive"}  ${F} N`,blue)}
   {words(100,50,`${grip?(v>e.limit?"Limit":"Friction"):"Drag"}  ${back} N`,orange)}
   {grip&&words(200,145,v>e.limit?"Static limit exceeded":"At rest")}
  </>
 }
 case "pulley":{
  const d=28*(v-e.left)/(v+e.left),y=88+d
  return <>
   {line(144,13,256,13,ink)}{dot(200,52,38,sky,blue)}{dot(200,52,6,ink)}
   {path(`M162 ${88-d} V52 A38 38 0 0 1 238 52 V${y}`,ink,2.5)}
   {box(129,88-d,66,42,mint,6,teal)}{box(205,y,66,42,sand,6,orange)}
   {words(162,109-d,e.left+" kg")}{words(238,y+21,v+" kg")}
   {arrow(104,104+d,104,104-d,teal)}{arrow(296,104-d,296,104+d,orange)}
  </>
 }
 case "orbit":{
  const R=v*4.65
  return <>
   {repeat(4,i=>dot(154,84,(i+1)**2*4.65,"none",grid))}
   {dot(154,84,R,"none",blue)}{dot(154,84,3,orange)}
   {line(157,84,154+R,84,blue,1.5,"3 4")}{dot(154+R,84,3.5,blue)}
   {arrow(154+R,77,154+R,77-64/Math.sqrt(v),teal)}
   {words(294,71,`${v}R`,blue,20)}{words(294,100,`${pad(12/Math.sqrt(v))} km/s`,teal)}
  </>
 }
 case "impulse":{
  const x=51+24*v,y=137-106/v
  return <>
   {poly([[51,137],[(x+51)/2,y],[x,137],[51,137]],blue,sky)}
   {line(51,26,51,137,ink)}{line(51,137,360,137,ink)}
   {words(51,12,"F (N)")}{words(361,150,"t (s)")}
   {dot((x+51)/2,y,5,orange)}{words(x,155,v)}
   {words(274,40,`${e.j} N·s`,blue,20)}
  </>
 }
 case "crash":{
  const cart=(x,y,m,color)=><g>{box(x,y,63,33,color)}{dot(x+13,y+34,5,ink)}{dot(x+50,y+34,5,ink)}{words(x+31,y+16,m+" kg")}</g>
  return <>
   {cart(44,24,2,sky)}{cart(262,24,e.right,mint)}
   {arrow(113,40,113+v*3.3,40,blue)}
   {cart(88,101,2,sky)}{cart(152,101,e.right,mint)}
   {arrow(218,117,218+v*14/(2+e.right),117,teal)}
   {line(26,64,370,64,ink)}{line(26,141,370,141,ink)}
   {words(329,85,"After",teal)}
  </>
 }
 case "center":{
  const x=64+272*v/e.L,θ=12*(e.answer-v)/e.L
  return <>
   {poly([[x,94],[x-18,132],[x+18,132],[x,94]],orange,sand)}
   <g transform={`rotate(${θ} ${x} 94)`}>
   {box(49,86,302,8,ink,3)}{dot(64,68,17,sky,blue)}{dot(336,60,25,mint,teal)}
   {words(64,35,"1 kg")}{words(336,60,a+" kg")}
   </g>
   {words(x,149,v+" m",orange)}
  </>
 }
 case "torque":case "rod":{
  const centered=e.topic==="rod",x=centered?200+24*v:56+36*v
  return <>
   {box(53,86,294,15,sky,4,blue)}
   {repeat(centered?13:9,i=>line(56+i*(centered?24:36),84,56+i*(centered?24:36),75,ink,1.3))}
   {centered?<>{dot(200,94,5,blue)}{words(200,48,"Center",blue)}</>:<>{dot(56,94,8,ink)}{words(56,131,"Hinge")}{arrow(x,35,x,80,orange)}{words(x,19,`${e.force} N`,orange)}</>}
   {centered?poly([[x,103],[x-17,131],[x+17,131],[x,103]],orange,sand):line(x,105,x,143,orange,1.5,"4 4")}
   {words(x,151,v+" m",orange)}
  </>
 }
 case "roll":case "swing":{
  const spring=e.topic==="swing",x=spring?v*v:v*v/2,y=spring?e.E-x:v*v/4,scale=294/(spring?e.E:108)
  return <>
   {words(55,31,spring?"Stored":"Travel",blue,16,"start")}{words(345,31,spring?"Motion":"Spin",teal,16,"end")}
   {box(53,58,294,47,fog,5)}{box(53,58,x*scale,47,sky,2)}{box(53+x*scale,58,y*scale,47,mint,2)}
   {x*scale>42&&words(53+x*scale/2,81,pad(x),blue)}{y*scale>42&&words(53+(x+y/2)*scale,81,pad(y),teal)}
   {spring?line(53+294/4,46,53+294/4,113,orange,2,"4 4"):line(53+scale*e.energy,46,53+scale*e.energy,113,orange,2,"4 4")}
   {words(200,139,spring?"Marker at ¼ stored":`Target  ${e.energy} J`,orange)}
  </>
 }
 case "spin":case "impact":{
  const spin=e.topic==="spin",r=v*12
  return <>
   {dot(176,84,72,spin?"none":sky,grid)}
   {spin&&dot(176,84,r,"none",teal)}
   {line(spin?176-r:176,84,176+r,84,ink,3)}
   {dot(176,84,5,ink)}
   {spin&&dot(176-r,84,9,orange)}{dot(176+r,84,9,orange)}
   {words(313,66,v+" m",orange,20)}
   {words(313,100,spin?`${pad(36*a*a/(v*v))} rad/s`:`${pad(e.I*e.speed/(e.I+v*v))} rad/s`,teal)}
  </>
 }
 case "pendulum":return <>
  {line(73,17,327,17,ink,3)}
  {repeat(2,i=>{const x=i?280:120,r=(i?v:1)*8;return <>
   {line(x,17,x,153,grid,1.5,"4 4")}
   {line(x,17,...point(x,17,r,-80),ink,2.5)}
   {dot(...point(x,17,r,-80),5,i?orange:blue)}
   {words(x-30,67,i?v+"L":"L",i?orange:blue)}
   </>})}
 </>
 case "sets":case "bounds":{
  const scale=312/(e.m+e.k),x=44+(e.m-v)*scale
  return <>
   {box(44,39,e.m*scale,36,sky,5,blue)}{box(x,83,e.k*scale,36,mint,5,teal)}
   {box(x,39,v*scale,80,sand,3)}
   {words(44+e.m*scale/2,21,e.m,blue,18)}
   {words(x+e.k*scale/2,142,e.k,teal,18)}
   {v>0&&words(x+v*scale/2,79,v,orange,16)}
  </>
 }
 case "clock":{
  return <>
   {dot(200,84,77,fog,grid)}
   {repeat(12,i=>line(...point(200,84,69,i*30),...point(200,84,75,i*30),ink))}
   {line(200,84,...point(200,84,43,90-e.hour*30-v*.5),orange,5)}
   {line(200,84,...point(200,84,64,90-v*6),blue,4)}{dot(200,84,5,ink)}
   {words(58,65,"Hours",orange)}{words(335,110,"Minutes",blue)}
  </>
 }
 case "chase":{
  const factor=311/(8*(b+3))
  return <>
   {repeat(2,i=>{const x=44+factor*(i?(b+3)*v:e.lead+b*v),y=i?121:61;return <>
    {line(44,y,355,y,grid,3)}{words(44,y-26,i?"You":"Runner",i?teal:blue,16,"start")}
    {dot(x,y,10,i?teal:blue)}
   </>})}
   {line(44+factor*(b+3)*v,61,44+factor*(b+3)*v,121,teal,1.5,"4 4")}
  </>
 }
 case "tank":{
  const fill=Math.min(1,5*(a+b+c-v)/e.cap)
  return <>
   {path("M80 52 V144 H320 V52",ink,3)}
   {box(84,140-84*fill,232,84*fill,sky,2)}
   {words(135,21,"+"+a,teal,20)}{arrow(135,39,135,68,teal)}
   {words(244,21,"+"+(b+c),teal,20)}{arrow(244,39,244,68,teal)}
   {words(350,98,"−"+v,orange,18)}{arrow(320,125,320+4*v,125,orange)}
   {words(200,102,e.cap+" L",ink,20)}
  </>
 }
 case "notch":{
  const s=13,x=200-s*e.w/2,X=200+s*e.w/2,y=12+e.h*s,d=12+v*s,z=s*e.cut/2
  return <>{poly([[x,12],[200-z,12],[200-z,d],[200+z,d],[200+z,12],[X,12],[X,y],[x,y],[x,12]],blue,sky)}
   {line(200-z,12,200-z,d,orange,3)}{line(200+z,12,200+z,d,orange,3)}
   {words(x-20,(y+12)/2,e.h)}{words(200,y+16,e.w)}
  </>
 }
 case "midline":{
  const h=124*v/e.H,w=124*e.B/e.H/2
  return <>
   {poly([[200,12],[200-w,136],[200+w,136],[200,12]],blue,sky)}
   {poly([[200,12],[200-w*v/e.H,12+h],[200+w*v/e.H,12+h],[200,12]],orange,sand)}
   {line(200,12,200,136,ink,1.5,"4 4")}{words(200,152,e.B)}
   {words(200+w*v/e.H+19,12+h,v,orange)}
  </>
 }
 case "sector":return <>
  {box(133,15,136,136,sand,0,ink)}
  {wedge(133,151,17*v,0,90,blue,sky)}
  {line(133,151,...point(133,151,17*v,45),teal,2)}{words(96,83,8)}
  {words(315,83,`r = ${v}`,teal)}
 </>

 case "divideWhole":return <>
  {repeat(e.p,i=>{const x=200+(i-(e.p-1)/2)*61;return <>
   {box(x-27,22,54,126,fog,12,grid)}
   {repeat(v,j=>dot(x+(j%2?10:-10),126-Math.floor(j/2)*27,8,blue))}
  </>})}
 </>
 case "round":{
  const X=t=>45+t*31
  return <>
   {line(45,88,355,88,ink,2.5)}
   {repeat(11,i=>line(X(i),i%5?80:74,X(i),i%5?96:102,ink,1.5))}
   {words(45,124,(e.lo/1000).toFixed(2))}{words(355,124,((e.lo+10)/1000).toFixed(2))}
   {dot(X(e.nth),88,6,blue)}{words(X(e.nth),30,(e.lo+e.nth)/1000,blue,18)}
   {line(X(e.nth),43,X(e.nth),78,blue,1.5,"5 3")}
   {arrow(X(v),151,X(v),103,orange)}
   {words(200,123,"Halfway",ink,14)}
  </>
 }
 case "add":{
  const digits=(m,y,color=ink)=>repeat(4,i=>words(135+i*45,y,m[i],color,21))
  return <>
   {box(205,10,40,145,sky)}{box(250,10,40,145,mint)}
   {digits((e.x/100).toFixed(2),37)}{digits((e.y/100).toFixed(2),79)}
   {words(88,79,"+",ink,23)}{line(79,105,316,105,ink)}
   {digits(`${Math.floor((e.x+e.y)/100)}.${v[0]}${v[1]}`,131,blue)}
  </>
 }
 case "decprod":return <>
  {repeat(100,i=>box(125+(i%10)*15,10+Math.floor(i/10)*15,14,14,i%10<v[0]&&Math.floor(i/10)<v[1]?blue:fog,1))}
  {words(80,82,v[1]/10,teal,19)}
  {words(320,82,v[0]/10,blue,19)}
  {line(114,10,114,10+v[1]*15,teal,3)}{line(125,5,125+v[0]*15,5,blue,3)}
 </>
 case "divideDecimal":return <>
  {repeat(8,i=>box(47+38*i,68,35,46,i<v?i<e.q?sky:sand:fog,4))}
  {path(`M47 58 V47 H${47+38*e.q-3} V58`,teal,2)}
  {words(47+19*e.q,25,e.q*e.p/10+" L",teal,19)}
  {words(199,141,e.p/10+" L per cup")}
 </>
 case "divideFrac":{
  const ticks=4*e.k,s=320/ticks
  return <>
   {repeat(ticks,i=>box(40+i*s,43,s-2,33,i<3*e.k?sky:fog,2))}
   {repeat(2*e.k,i=><>{box(40+i*2*s,91,2*s-2,33,fog,2)}
    {i<v&&box(40+i*2*s,91,2*Math.min(1,v-i)*s-2,33,i%2?mint:sand,2)}</>)}
   {line(280,32,280,130,ink,2,"4 4")}{words(280,15,"¾")}
   {words(200,147,`Scoops of 1/${2*e.k}`,teal)}
  </>
 }
 case "ratioTotal":{
  const w=43
  return <>
   {repeat(e.x,i=><>{box(67+i*w,39,w-3,43,i<e.y?sky:sand,4)}{words(86+i*w,61,v)}</>)}
   {repeat(e.y,i=><>{box(67+i*w,93,w-3,43,sky,4)}{words(86+i*w,114,v)}</>)}
   {words(67+(e.x-1)*w,19,"+"+2*v,orange,18)}
  </>
 }
 case "change":{
  return <>
   {box(54,39,190,33,sky,3)}{box(54,95,190,33,sky,3)}
   {box(244,95,190*v/100,33,mint,3)}
   {words(149,55,e.old,blue)}{words(149,111,e.old,blue)}
   {line(244+190*e.incr/100,29,244+190*e.incr/100,145,orange,2,"4 4")}
   {words(244+190*e.incr/100,15,"Goal",orange)}
  </>
 }
 case "balance":{
  const lhs=v*b+c,tilt=8*(e.total-lhs)/(e.total+lhs)
  return <>
   {poly([[200,114],[181,149],[219,149],[200,114]],orange,sand)}
   <g transform={`rotate(${tilt} 200 114)`}>
    {line(25,111,375,111,ink,6)}
    {repeat(b,i=><>{box(35+37*i,73,33,34,sky,4,blue)}{words(51+37*i,90,v)}</>)}
    {repeat(c,i=>dot(46+18*i,55,7,teal))}
    {box(262,58,80,49,mint,6,teal)}{words(302,82,e.total,teal,22)}
   </g>
  </>
 }
 case "angles":return <>
  {wedge(200,138,101,0,v,blue,sky)}
  {wedge(200,138,86,v,180,orange,sand)}
  {line(38,138,362,138,ink,2.5)}{line(200,138,...point(200,138,125,v),ink,2.5)}
  {words(68,88,180-v+"°",orange,17)}
  {words(337,88,v+"°",blue,17)}
 </>
 case "triangleAngles":return <>
  {wedge(200,132,98,0,e.right,teal,mint)}
  {wedge(200,132,98,180-e.left,180,blue,sky)}
  {wedge(200,132,113,e.right,e.right+v,orange,sand+"b0")}
  {line(54,132,346,132,ink)}
  {words(70,100,e.left+"°",blue)}{words(328,100,e.right+"°",teal)}{words(200,9,v+"°",orange)}
 </>
 case "triangle":{
  const w=17*e.base,h=17*v,x=200-w/2
  return <>
   {box(x,145-h,w,h,fog,0,grid)}
   {poly([[x,145],[x,145-h],[x+w,145],[x,145]],blue,sky)}
   {path(`M${x} 135 h10 v10`,ink,1.5)}
   {words(x-31,145-h/2,v+" cm",blue)}{words(200,159,e.base+" cm",blue)}
  </>
 }
 case "circle":{
  const r=v*9.2
  return <>{box(200-r,84-r,2*r,2*r,fog,0,grid)}
   {dot(200,84,r,sky,blue)}{line(200,84,200+r,84,teal,3)}{dot(200,84,3,ink)}
   {words(326,84,"r = "+v,teal,19)}
  </>
 }
 case "reverse":return <>
  {repeat(2,i=><>{box(39+64*i,43,57,79,i?mint:sky)}{words(67+64*i,82,v[i],ink,32)}
   {box(239+64*i,43,57,79,i?sky:mint)}{words(267+64*i,82,v[1-i],ink,32)}</>)}
  {arrow(171,82,227,82,ink)}
 </>
 default:throw Error("No visual for "+e.topic)
 }
}

export default function ExperimentVisual({e,v,change,solved}){
 if(e.draw)return <Board data={e.draw(v)} desc={e.read(v)} cls="xp-sketch"/>
 const plot=e.kind==="area"||e.kind==="curve"
 const choose=evt=>{
  const bounds=evt.currentTarget.getBoundingClientRect()
  const x=(evt.clientX-bounds.left)/bounds.width*400,step=e.step||1
  const target=e.max*Math.max(0,Math.min(1,(x-49)/310))
  change(Math.max(e.min,Math.min(e.max,Math.round(target/step)*step)))
 }
 return <svg className={"xp-sketch"+(plot&&!solved?" xp-plot":"")} viewBox="0 0 400 168" role="img" aria-label={e.read(v)} strokeLinejoin="round" strokeLinecap="round"
  onClick={plot&&!solved?choose:undefined}>
  {plot?<Plot e={e} v={v}/>:<Scene e={e} v={v}/>}
 </svg>
}
