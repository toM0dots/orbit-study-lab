/** @jsx localize */
import {localize} from "../zh/i18n.js"
import {jInfo} from "../junior/outline.js"
import JuniorDrawing from "../junior/Drawing"
import {modelInfo} from "../geometry/outline.js"
import ModelDrawing from "../geometry/ModelDrawing"
import React from "react"

export const demo={
 rays:["rays",12,6],angleKinds:["angleKinds",120],turn:["turn",68],isos:["isos",38],
 tiles:["tiles",9,4],shear:["shear",12,3,4],trap:["trap",10,6,5],frame:["frame",12,8,5,3,0],
 house:["house",10,6,4,2,3],arch:["arch",12,8,0],pyth:["pyth",8,6],trigRatio:["trigRatio",8,6],
 angleChase:["angleChase",80],gridArea:["gridArea",6,4,1,3],baseRatio:["baseRatio",4,7,99],
 bands:["bands",1,90],garden:["garden",36,9,3],cornerCuts:["cornerCuts",20,5,8,11,14],
 lens:["lens",10],butterfly:["butterfly",3,9],cevians:["cevians",180]
}
const navy="#193b5b",blue="#2668ac",sea="#0a7567",rust="#ac4b0d",ice="#d9eafe",mint="#bcebdd",honey="#ffdfb0",grid="#bfd1e2"
const repeat=(n,f)=>Array.from({length:n},(_,i)=><g key={i}>{f(i)}</g>)
const txt=(x,y,s,fill=navy,fontSize=17)=><text {...{x,y,fill,fontSize}} textAnchor="middle" dominantBaseline="central">{s}</text>
const line=(x1,y1,x2,y2,stroke=blue,w=2.4,dash)=><line {...{x1,y1,x2,y2,stroke}} strokeWidth={w} strokeDasharray={dash}/>
const dash=(x,y,X,Y,stroke=rust)=>line(x,y,X,Y,stroke,1.8,"5 5")
const dot=(cx,cy,fill=blue,r=4.5)=><circle {...{cx,cy,fill,r}}/>
const path=(d,stroke=blue,fill="none",w=2.3)=><path {...{d,stroke,fill}} strokeWidth={w}/>
const box=(x,y,width,height,fill=ice,stroke=blue,rx=0)=><rect {...{x,y,width,height,fill,stroke,rx}} strokeWidth="2"/>
const poly=(pts,fill=ice,stroke=blue)=>path("M"+pts.join(" L")+" Z",stroke,fill)
const rad=Math.PI/180
const polar=(x,y,t,r)=>[x+r*Math.cos(rad*t),y-r*Math.sin(rad*t)]
const arc=(x,y,from,to,r,color)=>path("M"+polar(x,y,from,r)+" A"+[r,r,0,+(to-from>180),0,...polar(x,y,to,r)],color,"none",3)
const fit=(a,b)=>Math.min(310/a,144/b)
function picture([k,a,b,c,d,e],focus){
 if(jInfo[k])return <JuniorDrawing topic={k} a={a} stretch={!!b} focus={focus}/>
 if(modelInfo[k])return <ModelDrawing topic={k} a={a} stretch={!!b} focus={focus}/>
 switch(k){
 case "rays":{
  const m=110+260*b/a
  return <>{["Line","Ray","Segment"].map((s,i)=><g key={i} transform={`translate(0 ${40+64*i})`}>
   {txt(50,0,s)}{line(i?110:91,0,i===2?370:415,0)}
   {i!==2&&path("M405 -6L415 0L405 6")}{!i&&path("M101 -6L91 0L101 6")}
   {dot(110,0)}{dot(370,0)}{txt(110,-17,"A")}{txt(370,-17,"B")}
   {i===2&&<>{dot(m,0,rust)}{txt(m,19,"M",rust)}{txt(240,36,a+" units")}</>}
  </g>)}</>
 }
 case "halfLine":return <>
  {line(62,110,398,110)}{repeat(3,i=><>{dot(62+168*i,110,i===1?rust:blue)}{txt(62+168*i,86,(b?"PQR":"AMB")[i])}</>)}
  {repeat(2,i=><>{line(141+168*i,103,151+168*i,117,sea)}{!b&&txt(146+168*i,144,a+" cm")}</>)}
  {b&&<>{txt(62,140,b,blue)}{txt(230,140,"?",rust)}{txt(398,140,b+2*a,blue)}</>}
 </>
 case "around":return <>{[0,76,167,167+a].map(t=><g key={t}>{line(230,110,...polar(230,110,t,94))}</g>)}
  {txt(...polar(230,110,38,60),"76°")}{txt(...polar(230,110,121.5,60),"91°")}
  {txt(...polar(230,110,167+a/2,60),a+"°")}{txt(...polar(230,110,(527+a)/2,60),"?",rust,22)}
 </>
 case "angleKinds":{
  const p=polar(174,121,a,78)
  return <>{line(174,121,253,121)}{line(174,121,...p)}{dot(174,121)}
   {txt(160,140,"O")}{txt(269,121,"A")}{txt(...polar(174,121,a,96),"B")}
   {arc(174,121,0,a,36,sea)}{arc(174,121,a,360,55,rust)}
   {txt(364,74,"Short turn",sea)}{txt(364,99,b==="short"?"?":a+"°",sea,22)}{txt(364,137,"Reflex turn",rust)}{txt(364,163,b==="long"?"?":(360-a)+"°",rust,22)}</>
 }
 case "turn":return <>{line(49,110,411,110)}{line(...polar(230,110,a,100),...polar(230,110,a+180,100))}
  {arc(230,110,0,a,38,sea)}{arc(230,110,180,180+a,38,sea)}{arc(230,110,a,180,48,rust)}
  {txt(...polar(230,110,a/2,a<=24?124:82),a+"°",sea)}{txt(83,48,b==="blank"?"?":"180° − "+a+"°",rust,17)}</>
 case "isos":case "angleChase":{
  const z=Math.tan(a/2*rad),h=Math.min(146,155/z),w=z*h,y=109+h/2,top=y-h
  const o=y-w*h/(w+Math.hypot(w,h))
  return <>{poly([[230-w,y],[230,top],[230+w,y]])}{txt(230,top-17,b==="blank"?"?":a+"°",rust)}
   {arc(230,top,270-a/2,270+a/2,Math.min(24,h/2),rust)}
   {k==="isos"?<>{dash(230,top+4,230,y,sea)}{repeat(2,i=>{
    const f=i*2-1,X=230+f*w/2,Y=109,t=8/Math.hypot(h,w)
    return line(X-t*h,Y+f*t*w,X+t*h,Y-f*t*w,sea,3)
   })}{txt(230-w,y+18,b==="blank"?(90-a/2)+"°":"?",sea)}{txt(230+w,y+18,b==="blank"?(90-a/2)+"°":"?",sea)}</>:
   <>{poly([[230-w,y],[230,o],[230+w,y]],mint,sea)}{dot(230,o,rust)}{txt(230-w,y+18,"B")}{txt(230+w,y+18,"C")}{txt(230,o-15,"O")}{b==="blank"&&txt(230,y+19,(90+a/2)+"°",sea)}</>}
  </>
 }
 case "mat":{
  const u=fit(a,b)
  return <>{box(230-u*a/2,110-u*b/2,u*a,u*b)}
   {txt(210-u*a/2,110,b)}{txt(230,110,a*b+" m²")}{txt(230,130+u*b/2,"?")}</>
 }
 case "tiles":case "shear":case "trap":{
  const trap=k==="trap",slope=k==="shear",shift=slope?c:trap?(a-b)/2:0,H=trap?c:b
  const copy=trap&&focus>=0
  const total=copy?a+b+shift:a+(slope?shift:0)
  const u=fit(total,H),x=230-total*u/2,y=110+H*u/2,t=y-H*u,L=x+shift*u,R=L+(trap?b:a)*u
  return <>{poly([[x,y],[x+a*u,y],[R,t],[L,t]])}
   {copy&&<g opacity={focus===0 ? .65 : 1}>{poly([[x+a*u,y],[x+(a+b)*u,y],[R+a*u,t],[R,t]],mint,sea)}
    {txt(x+(a+b/2)*u,y+19,b,sea)}{txt(R+a*u/2,t-17,a,sea)}</g>}
   {k==="tiles"?<>{repeat(a-1,i=>line(x+u*(i+1),y,x+u*(i+1),t,grid,1.2))}{repeat(b-1,i=>line(x,t+u*(i+1),R,t+u*(i+1),grid,1.2))}{txt(x-22,110,b)}</>:
    <>{dash(L,t,L,y)}{path(`M${L} ${y-9}h9v9`,rust)}{txt(L+22,110,H,rust)}
    {slope&&txt((x+L)/2-29,99,(Number.isInteger(Math.hypot(H,c))?"":"≈ ")+(+Math.hypot(H,c).toFixed(1)),blue,16)}
    {trap&&txt((L+R)/2,t-17,b)}</>}
   {txt(x+a*u/2,y+19,a)}</>
 }
 case "unknownHeight":return <>{poly([[61,159],[335,159],[399,57],[125,57]])}
  {dash(125,57,125,159)}{path("M125 149h10v10",rust)}{txt(144,110,"?",rust)}{txt(242,110,"Area "+a*b)}{txt(198,181,a)}</>
 case "unknownBase":{
  const u=fit(Math.max(a,b),c),y=110+u*c/2,t=220-y,L=230-a*u/2,T=230-b*u/2
  const altitude=Math.max(L,T)
  return <>{poly([[L,y],[460-L,y],[460-T,t],[T,t]])}
   {txt(230,t-17,"?",rust)}{dash(altitude,t,altitude,y)}{txt(Math.min(L,T)-24,110,c,rust)}
   {txt(230,110,"Area "+(a+b)*c/2,navy,16)}{txt(230,y+18,a)}</>
 }
 case "frame":{
  const u=fit(a,b),x=230-a*u/2,y=110-b*u/2,right=x+a*u,bot=y+b*u,X=e?230-c*u/2:right-c*u,Y=e===1?110-d*u/2:y
  return <>{box(x,y,a*u,b*u,ice,"none")}{box(X,Y,c*u,d*u,"white","none")}
   {line(x,y,x,bot)}{line(x,bot,right,bot)}{line(right,bot,right,e?y:y+d*u)}{line(x,y,X,y)}
   {e!==0&&line(X+c*u,y,right,y)}
   {e===1?<>{line(X,y,X+c*u,y)}{box(X,Y,c*u,d*u,"white",rust)}</>:
    <>{dash(X,y,X+c*u,y)}{line(X,y,X,Y+d*u,rust)}{line(X,Y+d*u,X+c*u,Y+d*u,rust)}
    {e===2?line(X+c*u,Y+d*u,X+c*u,Y,rust):dash(right,y,right,Y+d*u)}</>}
   {txt(230,bot+18,a)}{txt(x-22,110,b)}{txt(X+c*u/2,e===1?110:Y-16,c,rust)}{d>0&&txt(X+c*u+20,Y+d*u/2,d,rust)}</>
 }
 case "house":{
  const u=fit(a,b+c),x=230-a*u/2,top=110-(b+c)*u/2,y=top+c*u,H=e??2
  return <>{box(x,y,a*u,b*u)}{poly([[x,y],[230,top],[460-x,y]],mint,sea)}
   {dash(230,top,230,y)}
   {line(462-x,top,482-x,top,rust,1.6)}{line(462-x,y,482-x,y,rust,1.6)}{line(472-x,top,472-x,y,rust,1.6)}
   {txt(494-x,top+c*u/2,c,rust)}
   {d>0&&box(230-d*u/2,y+(b-H)*u/2,d*u,H*u,"#fff",rust)}
   {d>0&&txt(Math.min(408,460-x+57),y+b*u/2,d+" × "+H,rust)}
   {txt(x-20,y+b*u/2,b)}{txt(230,y+b*u+17,a)}</>
 }
 case "arch":{
  const u=fit(a+(c?0:b/2),b),r=b*u/2,x=230-(a*u+(c?0:r))/2,Y=110-r,X=x+a*u
  return <>{path(`M${x} ${Y}H${X}A${r} ${r} 0 0 ${c?0:1} ${X} ${110+r}H${x}Z`,blue,ice)}
   {dash(X,Y,X,110+r)}{dot(X,110,rust)}{line(X,110,X+(c?-r:r),110,rust)}
   {txt(X+(c?-r:r)/2,r<34?Y-16:91,b/2,rust)}{txt(x-20,110,b)}{txt(x+a*u/2,110+r+19,a)}</>
 }
 case "pyth":case "trigRatio":{
  const u=fit(a,b),x=230-a*u/2,y=110+b*u/2,X=460-x,T=220-y
  return <>{k==="pyth"&&<>{dash(x,y,x,T,grid)}{dash(x,T,X,T,grid)}</>}
   {poly([[x,y],[X,y],[X,T]])}{path(`M${X-10} ${y}v-10h10`,sea)}
   {line(x,y,X,T,rust,3.3)}{txt(230,y+17,c==="run"||c==="legs"?"?":a)}{txt(X+22,110,c==="rise"||c==="legs"?"?":b)}
   {k==="trigRatio"&&arc(x,y,0,Math.atan2(b,a)/rad,Math.min(30,a*u/2),sea)}
   {txt(203,87,k==="pyth"&&c!=="run"?"?":c==="rise"?"":+Math.hypot(a,b).toFixed(2),rust)}</>
 }
 case "stripAreas":{
  const h=152/a
  return <>{poly([[230,30],[70,182],[390,182]])}
   {repeat(a-1,i=>line(230-160*(i+1)/a,30+h*(i+1),230+160*(i+1)/a,30+h*(i+1),blue,1.3))}
   {poly([[70,182],[70+160/a,182-h],[390-160/a,182-h],[390,182]],mint,sea)}
   {txt(90,38,"Area "+b)}{txt(230,201,"?")}</>
 }
 case "peakY":{
  const u=fit(2*a+2,b+2),y=188,t=y-(b+2)*u,h=y-2*u
  return <>{line(230-u*(a+1),y,230+u*(a+1),y,navy)}{line(230,y,230,t,navy)}
   {poly([[230-a*u,h],[230,t],[230+a*u,h]])}{dash(230,t,230,h)}
   {txt(230,t-16,"(0, ?)",rust)}{txt(Math.max(42,230-a*u-35),h+11,"(−"+a+", 2)")}{txt(Math.min(418,230+a*u+35),h+11,"("+a+", 2)")}
   {txt(348,32,"Area "+a*b)}</>
 }
 case "gridArea":{
  const u=fit(a+2,b+c),x=230-u*(a+2)/2,y=189,h=y-c*u,t=h-b*u,X=x+u*(d??(1+a/2))
  return <>{repeat(a+3,i=>line(x+i*u,y,x+i*u,t,grid,1))}{repeat(b+c+1,i=>line(x,y-i*u,460-x,y-i*u,grid,1))}
   {line(x,y,460-x,y,navy,1.5)}{line(x,y,x,t,navy,1.5)}
   {poly([[x+u,h],[460-x-u,h],[X,t]])}{dash(X,t,X,h)}
   {txt(x+u,y+16,1)}{txt(460-x-u,y+16,a+1)}{txt(x-18,h,c)}{txt(X,t-17,`(${d??1+a/2}, ${b+c})`,rust)}</>
 }
 case "reverseSplit":{
  const X=80+300*a/(2*a+1)
  return <>{poly([[80,165],[210,36],[380,165]])}{poly([[80,165],[210,36],[X,165]],mint,sea)}
   {txt(175,125,a*b,sea)}{txt(269,125,(a+1)*b)}{txt(230,194,"Base = "+(2*a+1))}
   {txt((80+X)/2,182,"?",sea)}</>
 }
 case "baseRatio":{
  const pos=75+310*a/(a+b)
  return <>{poly([[75,167],[207,29],[385,167]])}{poly([[75,167],[207,29],[pos,167]],mint,sea)}
   {dash(207,29,207,167)}{txt(305,38,"Area "+c)}
   {txt(60,169,"B")}{txt(400,169,"C")}{txt(pos,185,"D")}{txt((75+pos)/2,201,a,sea)}{txt((385+pos)/2,201,b,blue)}</>
 }
 case "bands":return <>{repeat(3,i=>{
  const j=3-i
  return poly([[217,26],[217-51*j,26+54*j],[217+51*j,26+54*j]],[ice,mint,honey][j-1])
 })}{repeat(3,i=><>{line(391,26+54*i,391,80+54*i,sea)}{line(385,26+54*i,397,26+54*i,sea)}{txt(419,53+54*i,"⅓",sea)}</>)}
 {line(385,188,397,188,sea)}{line(217-51*a,26+54*a,217+51*a,26+54*a,rust,4)}{txt(83,43,"Area "+b)}</>
 case "largest":{
  const u=fit(a,b),x=230-u*a/2,y=110+b*u/2
  return <>{poly([[x,y],[230,220-y],[460-x,y]])}
   {repeat(3,i=>{const h=(i+1)*.25;return box(x+h*u*a/2,y-b*u*h,u*a*(1-h),b*u*h,"none",[rust,sea,navy][i])})}
   {txt(230,y+19,a)}{txt(x-21,110,b)}</>
 }
 case "garden":{
  const u=fit(a,b),w=u*a/2,y=110+b*u/2,t=y-u*b,h=c*u,x=w*(1-c/b)
  return <>{poly([[230-w,y],[230,t],[230+w,y]])}{box(230-x,y-h,2*x,h,mint,sea)}
   {dash(230,t,230,y)}{txt(230,y+18,a)}{txt(230-w-23,110,b)}{txt(230+x+28,y-h/2,c,sea)}</>
 }
 case "cornerCuts":{
  const pts=[[155+150*b/a,35],[305,35+(c??b)*150/a],[305-(d??b)*150/a,185],[155,185-150*(e??b)/a]]
  return <>{box(155,35,150,150,honey,rust)}{poly(pts,mint,sea)}
   {txt(76,111,"Side "+a)}{txt((155+pts[0][0])/2,17,b)}{txt(325,(35+pts[1][1])/2,c??b)}{txt((305+pts[2][0])/2,202,d??b)}{txt(138,(185+pts[3][1])/2,e??b)}</>
 }
 case "lens":{
  const s=80+a*4,x=230-s/2,y=109-s/2
  return <g transform={`translate(${x} ${y})`}>{box(0,0,s,s,b==="outer"?mint:ice)}
   {path(`M0 0 A${s} ${s} 0 0 1 ${s} ${s} A${s} ${s} 0 0 1 0 0`,sea,b==="outer"?ice:mint)}
   {dot(0,s,rust)}{dot(s,0,rust)}{dash(0,s,s,s)}{txt(s/2,s+18,a)}{b==="outer"?<>{txt(s*.22,s*.78,"?",sea,21)}{txt(s*.78,s*.22,"?",sea,21)}</>:txt(s/2,s/2,"?",sea,23)}</g>
 }
 case "butterfly":{
  const u=144*a/b,y=31+154*a/(a+b),p=[230,y],A=[230-u,31],B=[230+u,31],C=[374,185],D=[86,185]
  return <>{poly([A,B,C,D])}{poly([A,B,p],honey,rust)}{poly([D,C,p],mint,sea)}
   {txt(230,14,a*a,rust)}{txt(230,(y+185)/2,b*b,sea)}{txt(230-(144+u)/3,(216+y)/3,"?")}{txt(230+(144+u)/3,(216+y)/3,"?")}</>
 }
 case "cevians":{
  const A=[176,29],B=[50,176],C=[410,176],D=b?[170,176]:[194,176],E=b?[293,102.5]:[254,78],P=b?[171.5,139.25]:[186,996/9]
  return <>{poly([A,B,P],ice)}{poly([A,C,P],honey,rust)}{poly([B,P,C],mint,sea)}
   {line(...A,...D,navy,1.8)}{line(...B,...E,navy,1.8)}
   {(focus===0||focus===1)&&line(...(focus===0?A:B),...P,navy,5)}
   {[A,B,C,D,E,P].map(([x,y],i)=><g key={i}>{dot(x,y,navy,3)}{txt(x+[0,-15,15,0,12,-13][i],y+[-16,0,0,17,-11,-12][i],"ABCDEP"[i])}</g>)}
   {txt(346,25,"Area "+a)}{b?txt(245,101,"?",rust,21):txt(226,150,"?",sea,21)}{txt(124,196,b?1:2,blue)}{txt(303,196,b?2:3,blue)}{txt(225,37,"1",rust)}{txt(361,121,b?1:2,rust)}</>
 }
 default:return numbers(k)
 }
}

// The same parts recur across the arithmetic and algebra course.
function numbers(k){
 const strip=(x,y,n,f,labels=()=>"",width=298)=>repeat(n,i=><>{box(x+i*width/n,y,width/n,40,f(i),navy)}{txt(x+(i+.5)*width/n,y+20,labels(i))}</>)
 const two=(a,b)=> <>{repeat(2,i=>{const [label,n,color,name]=i?b:a;return <>{txt(60,67+i*83,label)}{strip(108,47+i*83,n,color,name)}</>})}</>
 switch(k){
 case "equivFrac":return two(["⅔",3,i=>i<2?mint:ice],["? / 6",6,i=>i<4?mint:ice])
 case "minusFrac":return two(["¾",4,i=>i<3?ice:"white"],["− ⅙",12,i=>i<7?ice:i<9?honey:"white",i=>[7,8].includes(i)?"×":""])
 case "rateUnit":return two(["$12",4,()=>mint,()=>"? "],["$14",7,()=>ice,()=>"?"])
 case "both":return <>{repeat(2,i=>{
  const n=i?1:3,y=50+i*80
  return <>{txt(45,y+20,i?"B":"A")}{strip(88,y,n,()=>ice,()=>"x",n*75)}
   {box(88+n*75,y,(i?14:4)*15,40,honey,navy)}{txt(88+(n*75+285)/2,y+20,i?14:4)}</>
 })}{line(390,50,390,170,sea)}{txt(411,110,"=",sea,22)}</>
 case "clear":return <>{repeat(2,i=><>{box(68,57+54*i,152,40,ice,navy)}{box(220,57+54*i,57,40,mint,navy)}
  {txt(144,77+54*i,"x / 2")}{txt(248,77+54*i,3)}{txt(310,77+54*i,"=")}{box(340,57+54*i,52,40,honey,rust,4)}{txt(366,77+54*i,11)}</>)}</>
 case "models":case "factor":return <>{box(125,39,210,140)}{txt(230,21,k==="models"?"w + 3":"10 − x")}
  {txt(102,109,k==="models"?"w":"x")}{txt(k==="models"?195:230,110,k==="models"?"P = 30 m":"Area = 24",navy,20)}{k==="models"&&<>{dash(265,39,265,179)}{txt(300,196,"3",rust)}</>}</>
 case "roots":return <>{line(45,127,415,127,navy)}{path("M98 20 Q230 294.5 362 20",blue,"none",3)}{repeat(2,i=><>{dot(168+i*124,127,rust)}{txt(168+i*124,108,"?",rust)}</>)}{txt(230,190,"x² − 7x + 12 = 0")}</>
 case "squareForm":case "vieta":return <>
  {box(150,29,154,154)}{box(251,29,53,154,honey,rust)}{box(150,130,154,53,honey,rust)}{box(251,130,53,53,mint,sea)}
  {txt(201,80,k==="vieta"?"r²":"(x − 3)²")}{txt(277,156,k==="vieta"?"s²":"3²")}
  {txt(201,156,k==="vieta"?"rs":"3")}{txt(277,80,k==="vieta"?"rs":"3")}{txt(227,203,k==="vieta"?"r + s = 7":"x")}</>
 case "translate":return <>{txt(230,46,"$36",navy,22)}{line(61,72,399,72,navy)}
  {repeat(4,i=><>{box(62+86*i,87,78,68,i===3?honey:ice,i===3?rust:blue,9)}{txt(101+86*i,121,i===3?"$6":"?",navy,21)}{txt(101+86*i,177,i===3?"Fee":"Ticket")}</>)}</>
 case "inequality":return <>{txt(230,42,"$43",navy,23)}{box(58,76,344,48,"white",navy)}
  {box(58,76,64,48,honey,rust)}{txt(90,100,"$8")}{repeat(5,i=><>{box(122+i*48,76,48,48,mint,sea)}{txt(146+i*48,100,"$6")}</>)}
  {txt(90,150,"Room",rust)}{txt(242,150,"Meals",sea)}{dash(362,132,362,169)}{txt(382,180,"?")}</>
 case "sequence":return <>{repeat(3,i=><>{txt(82,50+i*58,"Day "+(i+1))}{repeat(5+i*3,j=>box(128+j*26,38+i*58,23,23,j<5?ice:j<8?mint:honey,j<5?blue:j<8?sea:rust,3))}</>)}</>
 case "prime":return <>{repeat(3,i=><>{txt(46+145*i,181,["1 × 12","2 × 6","3 × 4"][i])}{repeat(12,j=>box(40+145*i+(j%(i+1))*22,140-Math.floor(j/(i+1))*(i?21:10),i?19:8,i?19:8,ice,blue,2))}</>)}</>
 case "gcd":return <>{repeat(6,i=><>{box(86+54*i,30,45,154,"white",grid,5)}{repeat(7,j=>dot(108+54*i,46+j*20,j<3?blue:rust,7))}</>)}{txt(51,68,"18",blue)}{txt(51,138,"24",rust)}</>
 case "lcm":return <>{repeat(2,i=><>{line(82,72+i*66,397,72+i*66,grid)}{txt(43,72+i*66,i?"6 s":"4 s")}{repeat(i?3:4,j=>dot(82+j*(i?156:104),72+i*66,i?sea:blue,7))}</>)}
  {dash(394,43,394,170)}{repeat(7,i=>txt(82+52*i,184,i*2))}</>
 case "residue":return <>{dot(230,110,ice,78)}{repeat(7,i=><>{dot(...polar(230,110,90-i*360/7,78),i===3?rust:blue,17)}{txt(...polar(230,110,90-i*360/7,78),i,"white")}</>)}{txt(230,110,"31 steps")}</>
 case "conditional":return <>{box(123,17,212,75,mint,sea,10)}{repeat(20,i=>dot(143+i%4*58,39+Math.floor(i/4)*35,i<3?rust:i<8?sea:grid,11))}
  {txt(61,53,"Chess",sea)}{txt(390,38,"Both",rust)}</>
 case "expected":return <>{dot(230,110,ice,86)}{path("M230 110H316 A86 86 0 0 1 230 196Z",sea,mint)}{path("M230 110H144 A86 86 0 0 0 230 196Z",rust,honey)}
  {line(144,110,316,110)}{line(230,24,230,196)}{repeat(4,i=>txt(...polar(230,110,45+90*i,54),[0,0,6,2][i],navy,23))}</>
 case "backsolve":return <>{txt(230,54,"3x + 4 = 40",navy,25)}{strip(50,93,5,i=>i===2?mint:ice,i=>8+2*i,360)}{line(230,143,230,164,sea)}{txt(230,185,"3 × 12 + 4",sea,19)}</>
 case "estimate":return <>{repeat(3,i=>{const n=[12,Math.sqrt(150),13][i]
  return <>{box(19+i*148,166-9*n,9*n,9*n,i===1?mint:ice,i===1?sea:blue)}{txt(19+i*148+4.5*n,166-4.5*n,[144,150,169][i])}
  {txt(19+i*148+4.5*n,189,["12","?","13"][i])}</>})}</>
 default:throw Error("Missing worked drawing for "+k)
 }
}
export default function Board({data,desc,cls,focus=-1}){
 return <svg className={cls} viewBox="0 0 460 220" role="img" aria-label={desc} strokeLinecap="round" strokeLinejoin="round">{picture(data,focus)}</svg>
}
