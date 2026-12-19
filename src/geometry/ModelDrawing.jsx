/** @jsx localize */
import {localize} from "../zh/i18n.js"
import React from "react"

// Geometric constructions in a 460 by 220 view box. A plotted function
// uses independent x and y scales. Length labels follow the problem seed.
const ink="#183752",blue="#285eac",rust="#b4531e",jade="#077561",sky="#dbeafc",mint="#c8ebdf",sand="#ffdeb0",soft="#aebfd4"
const rad=Math.PI/180
const pt=(p,r,degrees)=>[p[0]+r*Math.cos(rad*degrees),p[1]-r*Math.sin(rad*degrees)]
const line=([x1,y1],[x2,y2],stroke=ink,strokeWidth=2.3,dash)=> <line {...{x1,y1,x2,y2,stroke,strokeWidth}} strokeDasharray={dash}/>
const aux=(p,q,c=rust)=>line(p,q,c,2,"6 5")
const edge=(pts,c=blue,fill="none",w=2.4)=> <polyline points={pts.join(" ")} stroke={c} fill={fill} strokeWidth={w}/>
const shape=(pts,c=blue,fill=sky)=>edge([...pts,pts[0]],c,fill)
const circle=([cx,cy],r,stroke=blue,fill="none",w=2.1)=> <circle {...{cx,cy,r,stroke,fill}} strokeWidth={w}/>
const label=(x,y,value,fill=ink,size=17)=> <text x={x} y={y} fill={fill} fontSize={size} fontWeight="500" textAnchor="middle" dominantBaseline="central" stroke="#fff" strokeWidth="4" paintOrder="stroke">{value}</text>
const pin=(p,name,dx=0,dy=-16,c=ink)=> <>{circle(p,4.3,"white",c,1.2)}{name&&label(p[0]+dx,p[1]+dy,name,c)}</>
const angle=(p,r,from,to,c=rust)=> <path d={`M${pt(p,r,from)} A${r} ${r} 0 ${+(to-from>180)} 0 ${pt(p,r,to)}`} stroke={c} fill="none" strokeWidth="2.5"/>
const axes=(x,y)=> <>{line([44,y],[415,y],soft,1.6)}{line([x,203],[x,15],soft,1.6)}{label(427,y,"x")}{label(x-16,16,"y")}</>
const mark=([x,y],r=10,sy=1)=>edge([[x+r,y],[x+r,y+r*sy],[x,y+r*sy]],ink,"none",1.5)
const points=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n))
export default function ModelDrawing({topic:k,a=4,stretch:t,focus}){
 const origin=[230,110],s=72+Math.min(16,a*2),accent=focus>0?4.5:3.3
 switch(k){
 case "gArms":{
  const o=[196,141],A=pt(o,s*1.68,-16),C=pt(o,s,91),B=pt(o,s*1.68,44),D=pt(o,s,151)
  return <>{shape([o,A,C],blue,sky)}{shape([o,B,D],rust,"#fed6a184")}{line(A,C,blue,3.6)}{line(B,D,rust,accent)}
   {angle(o,45,-16,44)}{angle(o,30,91,151)}{label(260,132,"60°",rust,15)}
   {pin(o,"O",-10,17)}{pin(A,"A",17,0)}{pin(B,"B",14,-9)}{pin(C,"C",0,-17)}{pin(D,"D",-16,-5)}
   {!t&&label((A[0]+C[0])/2+19,(A[1]+C[1])/2-10,a,blue)}{t&&label(273,191,"AC + BD = "+2*a)}
  </>
 }
 case "gFold":{
  const r=66+Math.min(a,10)*7,A=[230-r,130],B=[230+r,130],P=[230,36],M=[230,130]
  return <>{shape([A,P,M])}{shape([P,M,B],jade,mint)}{line(A,B)}{aux([230,12],[230,185])}{mark(M,11,-1)}
   {pin(A,"A",-16,4)}{pin(B,"A′",17,4)}{pin(P,"P",17,-8)}{pin(M,"M",0,16)}
   {t?label(230,197,"AA′ = "+2*a):label(230-r/2,147,a,blue)}{label(278,178,"crease",rust)}
  </>
 }
 case "gCycle":{
  const u=78/Math.max(a,3),A=[230+u*a,110-2*u],B=[230-2*u,110-a*u],C=[230-a*u,110+2*u]
  return <>{axes(230,110)}{circle(origin,Math.hypot(a,2)*u,soft)}{line(origin,A,blue,3)}{line(origin,B,rust,3)}
  {t&&line(origin,C,jade,3)}{pin(A,`(${a}, 2)`,37,-9,blue)}{pin(B,t?"1":"P",-16,-10,rust)}
  {t&&pin(C,"P",-14,13,jade)}{label(341,174,t?"202 × 90°":"101 × 90°",ink,16)}{pin(origin,"O",11,16)}</>
 }
 case "gRiver":case "gEqual":{
  const h=s-6,d=h*4/3,A=[230-d,110-h],B=[230+d,110-h],R=[230-d,110+h],P=[230,110],equal=k==="gEqual"
  return <>{equal&&shape([A,B,[B[0],110],[A[0],110]],soft,"#eef5ff")}
  {!equal&&<path d="M40 110H420V128 Q370 118 322 132 T222 132 T116 132 T40 132Z" fill={sky}/>}
  {line([45,110],[415,110],jade)}{aux(A,R)}{line(A,P,blue,3)}{line(P,B,blue,3)}{line(R,B,rust,accent)}
  {equal?<>{aux([B[0],110],[230,A[1]],jade)}{pin([230,A[1]],"F",0,-16)}{pin([A[0],110],"B",-15,-6)}{pin([B[0],110],"C",16,0)}</>:aux(B,[B[0],110],soft)}
  {pin(A,"A",-14,-5)}{pin(B,equal?"D":"B",17,-5)}{pin(P,equal?"E":"P",3,20)}{pin(R,"A′",-20,1,rust)}
  {label(A[0]-32,110-h/2,t&&!equal?"?":3*a)}{label(230,equal?197:23,equal?"BC = "+8*a:"AB = "+8*a)}</>
 }
 case "gPinwheel":{
  const d=s*2,x=230-s,y=110-s,b=d*3/7
  return <>{shape([[x,y],[x+d,y],[x+d,y+d],[x,y+d]])}{shape([[x+b,y],[x+d,y+b],[x+d-b,y+d],[x,y+d-b]],rust,"#fff9ec")}
  {label(x+b/2,y-15,3*a)}{label(x+(b+d)/2,y-15,4*a)}{label(230,110,t?"Perimeter?":"Area?",rust)}
  {mark([x,y])}{mark([x,y+d],10,-1)}</>
 }
 case "gMid":{
  const h=52+Math.min(a,10)*3,A=[205,33],B=[230-1.8*h,175],C=[230+1.8*h,175],M=[(205+B[0])/2,104],N=[(205+C[0])/2,104]
  return <>{shape([A,B,C])}{shape([A,M,N],jade,mint)}{line(M,N,rust,accent)}
   {pin(A,"A")}{pin(B,"B",-18,2)}{pin(C,"C",18,2)}{pin(M,"M",-17,-8)}{pin(N,"N",16,-8)}
   {label((M[0]+N[0])/2,90,t?a:"?",rust)}{label(230,194,t?"?":2*a)}</>
 }
 case "gSpin":{
  const o=[153,110],ang=t?45:30,A=pt(o,s*1.4,-ang),B=pt(o,s*1.4,ang)
  return <>{shape([o,A,B])}{angle(o,s*1.4,-ang,ang,soft)}{angle(o,32,-ang,ang)}{line(A,B,rust,accent)}
   {pin(A,"A",16,8)}{pin(B,"B",16,-7)}{pin(o,"O",-17,0)}{label(210,110,2*ang+"°")}{label((153+B[0])/2-11,(110+B[1])/2-14,a,blue)}
   {label(A[0]+61,110,t?"AB² ?":"AB ?",rust)}</>
 }
 case "gHalf":{
  const o=[230,180],ang=3*a,A=pt(o,144,90+ang),B=pt(o,144,90-ang)
  return <>{line([52,180],[408,180],ink,3)}{aux(o,[230,15],jade)}
   {line(A,o,blue,3)}{line(B,o,rust,3)}{angle(o,49,90,90+ang,blue)}{angle(o,56,90-ang,90,rust)}
   {pin(A,"A",-13,-7)}{pin(B,"B",13,-7)}{pin(o,"O",0,19)}{label(230,12,"normal",jade,15)}
   {label(94,43,t?`∠AOB = ${ang*2}°`:ang+"°",blue)}
  </>
 }
 case "gLadder":{
  const O=[148,191],A=[148,191-1.8*s],B=[148+2.4*s,191],M=[148+1.2*s,191-.9*s]
  return <>{shape([A,O,B])}{aux(A,[B[0],A[1]],soft)}{aux(B,[B[0],A[1]],soft)}{angle(O,s*1.5,0,90,jade)}
   {line(A,B,blue,4)}{line(O,M,rust,accent)}{mark(O,11,-1)}{pin(O,"O",-14,0)}{pin(A,"A",-13,-6)}{pin(B,"B",16,0)}{pin(M,"M",16,-10,rust)}
   {label(371,55,t?`OM = ${a}`:`AB = ${2*a}`)}</>
 }
 case "gFeet":{
  const z=t?3:2,d=t?44:48+Math.min(a,9)*2,h=63,O=[202,182],A=[202-d,182-h],B=[202+z*h,182-z*d],F=[202-d,182],G=[B[0],182]
  return <>{line([63,182],[423,182])}{shape([A,F,O])}{shape([O,G,B],jade,mint)}{mark(F,10,-1)}{mark(G,-10,1)}
  {pin(A,"A")}{pin(F,"F",-18,0)}{pin(O,"O",0,17)}{pin(G,"G",0,17)}{pin(B,"B")}
  {label(202-d/2,199,t?"?":a,blue)}{label(G[0]+24,(182+B[1])/2,t?a*3:"?",jade)}{label(181,40,`OB = ${z} OA`)}</>
 }
 case "gScale":{
  const u=66/Math.max(a,3),O=[173,184],B=[173+3*a*u,184],T=[173,184-2*a*u]
  return <>{shape([O,T,B])}{shape([[52,184],[52,184-2*u],[52+3*u,184]],jade,mint)}
  {line(T,O,blue,4)}{label(33,184-u,2)}{label(52+1.5*u,201,3)}
  {label(150,118,t?a*2:"?",blue)}{label(272,201,t?"?":a*3)}{mark(O,10,-1)}</>
 }
 case "gTrace":{
  const R=s*.92,A=[230-R*1.9,110],O=[230+R*1.1,110],N=[230-.4*R,110],P=pt(O,R,t?0:65),M=[(A[0]+P[0])/2,(110+P[1])/2]
  return <>{circle(O,R,blue,sky)}{circle(N,R/2,jade,mint)}{aux(A,O,ink)}{line(A,P)}{line(O,P,blue,3)}{line(N,M,rust,accent)}
  {pin(A,"A",-16,2)}{pin(N,"N",0,17)}{pin(O,"O",0,17)}{pin(M,"M",0,-17,rust)}{pin(P,"P",14,-6)}
  {label(142,194,`OP = ${2*a}`)}{t&&label(302,194,`AO = ${6*a}`)}</>
 }

 case "gFermat":{
  if(t){
   const A=[185,160],B=pt(A,132*a/(a+2),155),C=pt(A,132,30)
   return <>{shape([A,B,C])}{angle(A,36,30,155)}{edge([B,A,C],rust,"none",4)}{pin(A,"A",0,19)}{pin(B,"B")}{pin(C,"C")}
   {label(A[0]-7,104,"125°")}{label((185+B[0])/2-14,(160+B[1])/2+15,a)}{label(259,149,a+2)}</>
  }
  const O=[230,116],v=[90,210,330].map(i=>pt(O,s,i))
  return <>{shape(v,blue,"#f1f6ff")}{v.map((p,i)=><g key={i}>{line(O,p,jade,3)}{pin(p,"ABC"[i],0,i?17:-16)}</g>)}
   {pin(O,"P",0,19,rust)}{angle(O,22,-30,90,rust)}{label(278,91,"120°",rust)}{label(214,78,a,jade)}</>
 }
 case "gHidden":{
  const r=.83*s,O=[167,110],A=[167,110-r],B=[167,110+r],T=[167+3*r,110],P=pt(O,r,t?180:0)
  return <>{circle(O,r,jade,"#f5fcf9")}{shape([A,P,B])}{line(O,T,ink)}{line(P,T,rust,accent)}
  {pin(A,"A")}{pin(B,"B",0,17)}{pin(O,"O",12,15)}{pin(P,"P",t?-16:15,-10)}{pin(T,"T",16,0)}
  {label(325,62,`AB = ${a*2}`)}{label(325,87,`OT = ${3*a}`)}</>
 }
 case "gRatio":{
  const d=31+Math.min(a,9),O=[110+4*d,110],A=[110,110],B=[110+3*d,110],P=pt(O,2*d,70)
  return <>{line([53,110],[417,110],soft)}{circle(O,2*d,jade,"#c8ebdf60")}
   {edge([A,P,B],blue)}{aux(P,O)}{pin(P,"P",16,-4)}{pin(A,"A",0,18)}{pin(B,"B",0,18)}
   {pin(O,"O",0,18,rust)}{pin([110+2*d,110],"")}{pin([110+6*d,110],"")}
   {label(103,52,`AB = ${3*a}`)}{label(103,78,"PA = 2 PB",blue)}</>
 }
 case "gBeam":{
  const A=pt(origin,s,t?180:240),B=pt(origin,s,t?0:300),P=pt(origin,s,90)
  return <>{circle(origin,s,soft)}{shape([A,B,P],blue,sky)}{edge([A,origin,B],jade)}{line(A,B,rust,accent)}
   {pin(P,"P")}{pin(A,"A",-16,0)}{pin(B,"B",16,0)}{pin(origin,"O",14,-7)}
   {label(230,77,t?"90°":"30°",blue)}{label(230,A[1]+17,t?2*a:a,rust)}</>
 }
 case "gCyclic":{
  const v=29+3*a,A=pt(origin,83,180),B=pt(origin,83,v),C=pt(origin,83,0),D=pt(origin,83,-v)
  return <>{circle(origin,83,soft)}{shape([A,B,C,D])}{angle(A,24,-v/2,v/2)}{angle(C,24,90+v/2,270-v/2,jade)}
   {t&&aux(A,[A[0]-.28*(B[0]-A[0]),A[1]+.28*(A[1]-B[1])])}
   {pin(A,"A",-16,-2)}{pin(B,"B",0,-16)}{pin(C,"C",16,0)}{pin(D,"D",0,17)}
   {label(t?269:192,110,(t?180-v:v)+"°",t?jade:rust)}{label(t?91:271,t?134:110,"?")}</>
 }
 case "gChord":case "gCases":{
  const A=[230-.8*s,110-.6*s],B=[230+.8*s,110-.6*s],M=[230,A[1]],c=k==="gCases"
  return <>{circle(origin,s,blue,"#f4f8fe")}{c&&axes(230,110)}
   {c&&line([72,M[1]],[383,M[1]],jade)}{line(A,B,jade,3)}{shape([A,origin,B],blue,sky)}{aux(M,origin)}{mark(M)}
   {pin(A,c?"P":"A",-13,-12)}{pin(B,c?"Q":"B",13,-12)}{pin(origin,"O",0,17)}{pin(M,"M",0,-17)}
   {label(357,81,"h = "+3*a,rust)}{label(93,146,t&&!c?`AB = ${8*a}`:`r = ${5*a}`)}
   {c&&t&&circle(A,8,rust)}</>
 }
 case "gCompass":{
  const d=.6*s,A=[230-d,110],B=[230+d,110],X=[230,110-.8*s],Y=[230,110+.8*s]
  return <>{circle(A,s,blue,"#dbeafc77")}{circle(B,s,jade,"#c8ebdf70")}{line(A,B)}{line(A,X,blue)}{line(B,X,jade)}
   {line([230,18],[230,202],rust)}{mark(origin)}
   {pin(A,"A",-16,4)}{pin(B,"B",16,4)}{pin(X,"X",0,-15,rust)}{pin(Y,"Y",0,15,rust)}
   {label(87,31,`r = ${5*a}`)}{label(372,190,t?`XY = ${8*a}`:`AB = ${6*a}`)}</>
 }
 case "gWeight":{
  const B=[91,123],P=[91+s*2,123],H=pt(P,s,120),A=pt(P,s,-60)
  return <>{shape([B,H,P])}{line(B,pt(B,s*2.18,30),blue)}{line([55,123],[400,123])}
   {line(P,H,rust,accent)}{t&&<>{line(A,P,jade,3)}{pin(A,"A",16,0)}{label(A[0]+17,157,a,jade)}</>}
   {angle(B,37,0,30)}{label(151,107,"30°")}{pin(B,"B",-10,16)}{pin(P,"P",15,1)}{pin(H,"H",0,-16)}
   {label((P[0]+91)/2,145,2*a)}{label(P[0]+21,69,"PH ?",rust)}</>
 }
 case "gProduct":{
  const X=x=>79+x*112,Y=y=>190-y*126/(2*a),p=[X(2),Y(a)]
  return <>{axes(79,190)}{shape([[79,190],[X(2),190],p,[79,p[1]]],jade,mint)}
   {shape([[79,190],p,[X(2),190]],blue,sky)}{edge(points(60,i=>{const u=.76+i*2.1;return [X(u),Y(2*a/u)]}),rust)}
   {t&&<>{aux([X(1),190],[X(1),Y(2*a)])}{pin([X(1),Y(2*a)],"Q",16,-3)}{label(X(1),206,1)}</>}
   {pin([79,190],"O",-14,11)}{pin(p,"P",15,-14)}{label(X(2),206,"2")}{label(327,40,`xy = ${2*a}`,rust,20)}{label(X(2)+17,183,"H")}</>
 }
 case "gVertex":case "gArea":{
  const up=k==="gVertex",y=up?55:173,b=up?1:-1,h=104,w=s*1.47
  const G=u=>[230+w*u,y+b*h*(1-u*u)]
  return <>{axes(230-w,y)}{!up&&shape([G(-1),G(0),G(1)],jade,mint)}
   {edge(points(60,i=>G(i*2.28-1.14)),blue,"none",3)}{aux([230,y],G(0))}{pin(G(0),"P",0,up?18:-18,rust)}
   {pin(G(-1),"0",-9,up?-14:17)}{pin(G(1),up&&t?"?":2*a,10,up?-14:17)}
   {t&&up&&label(230,199,`x = ${a}`)}</>
 }
 case "gIsos":case "gPara":{
  const para=k==="gPara",X=x=>84+x*(para?141:132),Y=y=>178-120*y
  const A=[X(0),Y(0)],B=[X(para?1:2),Y(0)],P=[X(1),Y(1)],C=[X(2),Y(1)]
  return <>{axes(84,178)}{shape(para?[A,B,C,P]:[A,B,P])}{edge(points(48,i=>{const u=1.14*i;return[X(u),Y(u*u)]}),rust,"none",3)}
   {para?<>{aux(A,C,jade)}{aux(B,P,jade)}{pin(C,`C (${2*a}, ${a*a})`,0,-18)}</>:aux([P[0],178],P,jade)}
   {pin(A,"A",-18,10)}{pin(B,`B (${para?a:2*a}, 0)`,0,18)}{pin(P,para?"D":"P",-17,-9,rust)}
   {label(para?356:315,para?143:102,"y = x²",rust)}</>
 }
 case "gRhombus":{
  const w=105,h=54+Math.min(9,a)*3.5,A=[125,110],C=[335,110],B=[230,110-h],D=[230,110+h]
  return <>{shape([A,B,C,D])}{axes(230,110)}{line(A,C,blue)}{aux(B,D,jade)}{mark(origin)}
  {edge(points(44,i=>{const u=(2*i-1)*Math.min(5.3,Math.sqrt(a+1));return [230+w*u/3,B[1]+u*u*h/a]}),rust)}
  {pin(A,"−3",-13,17)}{pin(C,"3",13,17)}{pin(B,"B",0,-16)}{pin(D,"D",0,17)}
  {label(349,32,t?"y = c − x²":`y = ${a} − x²`,rust)}</>
 }
 case "gSlope":case "gSimilar":{
  const X=88,Y=180,w=210,h=116,P=[X+w,Y-h],sim=k==="gSimilar",u=(t?1:2)/a
  return <>{axes(X,Y)}{shape([[X,Y],P,[X+w,Y]])}{mark([X+w,Y],-12)}
  {sim&&<>{shape([[X,Y],[X+w*u,Y-h*u],[X+w*u,Y]],jade,mint)}{label(X+w*u,196,t?1:2,jade)}{label(X+w*u+18,Y-h*u/2,t?a:2*a,jade)}</>}
  {edge(points(46,i=>[X+w*1.15*i,Y-h*(1.15*i)**2]),rust,"none",3)}{line([X,Y],P,blue,3)}
  {pin([X,Y],"O",-15,10)}{pin(P,"P",17,-6)}{label(X+w,196,"x")}{label(X+w+24,Y-h/2,"x²")}
  {label(165,42,sim?"y = x²":`slope = ${a}`,blue,19)}</>
 }
 default:throw Error("No diagram for "+k)
 }
}
