import React,{useRef} from "react"
import {fmt,choose,reading} from "./physics.js"

const ink="#243e5c",blue="#286bc5",pale="#dceaff",teal="#058775",mint="#ace6d9",orange="#ce5b23",gold="#ffb154",red="#d94d4b",grey="#748ca3",light="#ccdae7",white="#fff"
const {PI,cos,sin,sqrt,abs,min,max}=Math
const n=(count,fn)=>Array.from({length:count},(_,i)=><React.Fragment key={i}>{fn(i)}</React.Fragment>)
const dot=(x,y,r=7,c=blue,edge="none",w=2)=><circle cx={x} cy={y} r={r} fill={c} stroke={edge} strokeWidth={w}/>
const box=(x,y,width,height,c=blue,r=6,edge="none",w=2)=><rect {...{x,y,width,height}} rx={r} fill={c} stroke={edge} strokeWidth={w}/>
const label=(x,y,value,c=ink,size=17,anchor="middle")=><text x={x} y={y} textAnchor={anchor} dominantBaseline="central" fill={c} fontWeight={550} fontSize={size}>{value}</text>
const line=(x1,y1,x2,y2,c=ink,w=2.4,dash)=><line {...{x1,y1,x2,y2}} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinecap="round"/>
const path=(d,c=ink,w=2.5,fill="none",dash)=><path d={d} fill={fill} stroke={c} strokeWidth={w} strokeDasharray={dash} strokeLinejoin="round" strokeLinecap="round"/>
const plot=(f,k=80)=>Array.from({length:k+1},(_,i)=>(i?"L":"M")+f(i/k).join(" ")).join(" ")
function arrow(x,y,dx,dy,c=blue,w=3){
 const size=Math.hypot(dx,dy)
 if(size<1)return null
 const h=min(size,9)
 return <g transform={`translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/PI})`}>{line(0,0,size-h*.6,0,c,w)}{path(`M${size} 0 l-${h} -${h*.56} v${h*1.12} Z`,c,1.4,c)}</g>
}
const ball=(x,y,r=10,c=orange)=><>{dot(x,y,r+2,white)}{dot(x,y,r,c)}{dot(x-r*.3,y-r*.36,r*.32,"#ffffff85")}</>
const cart=(x,y,c=blue,word="",deg=0)=><g transform={`translate(${x} ${y}) rotate(${deg})`}>
 {box(-32,-34,64,25,c)}{box(-25,-30,50,3,"#ffffff62",2)}
 {[-20,20].map(dx=><g key={dx}>{dot(dx,-7,7,ink)}{dot(dx,-7,3,white)}</g>)}
 {word&&label(0,-20,word,white,15)}
</g>
const magnet=(x,y,w,rev=false)=><g transform={`translate(${x} ${y})`}>
 {box(0,0,w,44,rev?blue:red,5)}{box(w/2,0,w/2,44,rev?red:blue,5)}{box(w/2-4,0,9,44,rev?red:blue,0)}
 {label(w/4,22,rev?"S":"N",white,20)}{label(3*w/4,22,rev?"N":"S",white,20)}{box(5,4,w-10,4,"#ffffff55",2)}
</g>
const spring=(from,end,y)=>path(`M${from} ${y} h12`+Array.from({length:24},(_,i)=>` L${from+12+(end-from-24)*(i+.5)/24} ${y+(i%2?11:-11)}`).join("")+` L${end-12} ${y} H${end}`,grey,3)
function lamp(x,y,brightness){
 const u=min(1,Math.max(0,brightness))
 return <g transform={`translate(${x} ${y})`}>
 {u>0&&<g opacity={sqrt(u)}>{dot(0,0,40,"#ffbd3928")}{dot(0,0,32,"#ffc03956")}{n(8,i=><g transform={`rotate(${i*45+22.5})`}>{line(0,27,0,31+u*6,orange,2)}</g>)}</g>}
 {dot(0,0,21,white,ink,2.5)}<g opacity={sqrt(u)}>{dot(0,0,19,"#ffca47")}</g>
 {line(-13,-13,13,13,ink)}{line(-13,13,13,-13,ink)}
 </g>
}
const gauge=(x,y,w,value,total,c=blue)=><>{box(x,y,w,13,"#dfe7f0",6)}{box(x,y,w*min(1,max(0,value/total)),13,c,6)}</>
const ratios=(left,right,y=165)=><>
 {gauge(63,y,394,left,left+right||1,blue)}
 {right>0&&box(457-394*right/(left+right),y,394*right/(left+right),13,teal)}
</>
const handle=(x,y)=><>{dot(x,y,14,"#3176db26")}{dot(x,y,8,blue,white,3)}</>
const track=(y=160)=>line(34,y,486,y,grey,3)
const graphTopics=["slope","signed","vary","work","watts","impulse","drag","jOhm"]
function Plot({k,s,t}){
 const {a,b,x,v}=s, slope=k==="slope",home=k==="signed"
 const [xm,ymin,ym,xl,yl]={
  slope:[4,-1.4,3.4,"t (s)","x (m)"],signed:[7,-5.5,4,"t (s)","v (m/s)"],vary:[5,0,10,"t (s)","a (m/s²)"],
  work:[20,0,8,"x (m)","F (N)"],watts:[5,0,15,"t (s)","P (W)"],impulse:[4,0,12,"t (s)","F (N)"],
  drag:[8,0,12,"t (s)","v (m/s)"],jOhm:[12,0,4,"U (V)","I (A)"]
 }[k]
 const right=slope?306:454,bottom=slope?169:174,X=u=>62+(right-62)*u/xm,Y=u=>bottom-(bottom-34)*(u-ymin)/(ym-ymin),y0=Y(0)
 const halfLeft=min(25,X(a)-53),halfRight=min(25,right-X(a)+9)
 const tangentScale=(v??0)*(bottom-34)/(ym-ymin)*xm/(right-62)
 const last={slope:x,signed:a>4?-b:3,vary:2*a,work:b,watts:b+2*a,impulse:0,drag:v,jOhm:a/b}[k]
 const values={vary:[[0,0],[a,2*a]],work:[[0,0],[a,b]],watts:[[0,b],[a,b+2*a]],impulse:[[0,0],[a/2,b],[a,0]],signed:[[0,3],[min(4,a),3],[min(4,a),0]]}[k]
 const fill=(data,c=blue)=>path("M62 "+y0+data.map(([u,h])=>` L${X(u)} ${Y(h)}`).join("")+` L${X(a)} ${y0}Z`,"none",0,c+"29")
 const full={slope:u=>(u-2)**2-1,jOhm:u=>u/b,drag:u=>12/b*(1-Math.exp(-u*b/3)),vary:u=>2*u,watts:u=>b+2*u}[k]
 return <>
 {n(5,i=>line(X(i*xm/4),31,X(i*xm/4),bottom,light,1,"3 5"))}
 {n(4,i=>line(62,Y(ym*(i+1)/4),right,Y(ym*(i+1)/4),light,1,"3 5"))}
 {values&&fill(values)}
 {k==="watts"&&line(62,Y(b),X(a),Y(b),teal,2,"5 5")}
 {home&&a>4&&fill([[4,0],[4,-b],[a,-b]],orange)}
 {arrow(62,bottom,0,24-bottom,ink,2)}{arrow(62,y0,right-48,0,ink,2)}
 {label(60,13,yl,ink,15)}
 {label(right+22,y0+2,xl,ink,15,"start")}
 {label(47,y0,"0",grey,15)}
 {label(47,Y(Math.floor(ym)),Math.floor(ym),grey,15)}
 {n(slope?4:2,i=>{const value=(i+1)*xm/(slope?4:2)
 return <>{line(X(value),y0-3,X(value),y0+3,ink,1.5)}{label(X(value),bottom+15,value,grey,15)}</>})}
 {full&&path(plot(u=>[X(u*xm),Y(full(u*xm))]),blue,3)}
 {values&&!full&&!home&&path(values.map(([u,h],i)=>(i?"L":"M")+X(u)+" "+Y(h)).join(" "),blue,3)}
 {home&&<>{line(62,Y(3),X(4),Y(3),blue,3)}{line(X(4),Y(-b),right,Y(-b),orange,3)}{line(X(4),Y(3),X(4),Y(-b),grey,1.6,"4 4")}{label(X(4)+14,y0+14,"4",grey,14)}</>}
 {k==="drag"&&line(62,Y(12/b),right,Y(12/b),teal,2,"6 5")}
 {k==="impulse"&&ball(X(a/2),Y(b),6)}
 {slope&&<>
 {line(340,26,340,178,light,1)}
 {label(424,43,fmt(v)+" m/s",orange,18)}
 {line(359,124,489,124,ink,2)}
 {n(5,i=>line(359+i*32.5,124,359+i*32.5,132,grey,2))}
 {label(391.5,147,"0",grey,15)}{label(488,147,"3",grey,15)}
 {cart(391.5+x*32.5,123,blue)}
 {arrow(391.5+x*32.5,76,v*11,0,orange)}
 {line(X(a)-halfLeft,Y(x)+halfLeft*tangentScale,X(a)+halfRight,Y(x)-halfRight*tangentScale,orange,3.6)}
 </>}
 {line(X(a),y0,X(a),Y(last),orange,1.7,"4 4")}{handle(X(a),Y(last))}
 </>
}

function Mechanics({k,s,t}){
 const {a,b,p,g,f,x,R,u,v,T,values}=s
 const one=values[0][1],two=values[1][1],theta=a*PI/180
 if(k==="flight"){
 const q=b*b/10,X=w=>85+17*w,Y=h=>177-17*h
 const px=X(R*p),py=Y(s.y)
 return <>
 {n(5,i=><>{line(X(i*5),22,X(i*5),177,light,1,"4 6")}{label(X(i*5),191,i*5+" m",grey,14)}</>)}
 {line(26,177,487,177,grey,2)}
 {path(plot(w=>[X(q*w),Y(q*w*(1-w))]),grey,2,"none","6 7")}
 {path(plot(w=>[X(R*w),Y(v*v/5*w*(1-w))]),blue,3)}
 {n(9,i=>dot(X(R*i/8),Y(v*v/5*i/8*(1-i/8)),3.6,blue,white,1.2))}
 {line(px,py,px,177,teal,2,"4 5")}
 {arrow(px,py,2.3*u,-2.3*(v-10*T*p),orange,3)}
 {ball(px,py,10,orange)}
 {label(31,23,"t = "+fmt(T*p)+" s",ink,16,"start")}
 </>
 }
 if(k==="ramp"){
 const L=min(380,143/max(.001,sin(theta))),x0=260-L*cos(theta)/2,y0=181-L*sin(theta)
 const d=30+(L-64)*g/10*p*p,cx=x0+d*cos(theta),cy=y0+d*sin(theta)
 return <>{path(`M${x0} 181 V${y0} L${x0+L*cos(theta)} 181Z`,grey,2,pale)}
 {track(181)}{cart(cx,cy,blue,b+" kg",a)}
 {arrow(cx,cy-15,0,39,ink)}{arrow(cx,cy-15,39*sin(theta)*cos(theta),39*sin(theta)**2,orange,4)}
 {label(445,55,a+"°",orange,23)}
 {label(445,83,"g∥",orange,18)}
 </>
 }
 if(k==="grip"){
 const cx=180+two*27*p*p
 return <>{track(166)}{n(22,i=>line(44+i*20,170,35+i*20,179,light,2))}
 {box(cx-44,79,88,85,"#d9a468",6,"#9c6232")}{box(cx-34,89,68,65,"#fce2b9",2)}{label(cx,119,"5 kg")}
 {arrow(cx+47,104,a*3.15,0,blue,5)}{label(cx+82,77,a+" N",blue)}
 {arrow(cx-47,146,-f*4,0,orange,5)}{label(cx-81,118,f+" N",orange)}</>
 }
 if(k==="pulley"){
 const shift=g*5.85*p*p
 return <>
 {line(215,16,305,16,grey,5)}{line(260,16,260,61,ink,4)}
 {dot(260,61,40,pale,ink,3)}{dot(260,61,8,ink)}
 {path(`M220 ${117-shift} V61 a40 40 0 0 1 80 0 V${117+shift}`,ink,3)}
 {[[220,117-shift,a,blue],[300,117+shift,b,teal]].map(([cx,yy,m,c],i)=><g key={i}>
 {box(cx-34,yy,68,36,c)}{label(cx,yy+18,m+" kg",white)}
 {arrow(cx+(i?59:-59),yy+18,0,g*(i?5:-5),orange,4)}</g>)}

 </>
 }
 if(k==="orbit"){
 const r=21*a,phi=p*2*PI
 return <>{dot(260,103,13,gold,orange,1)}
 {[1,a].map((z,i)=>{const h=-phi/(z**1.5),c=i?blue:teal,px=260+21*z*cos(h),py=103+21*z*sin(h)
 return <g key={i}>{dot(260,103,21*z,"none",c,1.6)}{line(260,103,px,py,c,1.3,"4 5")}
 {arrow(px,py,29*sin(h)/sqrt(z),-29*cos(h)/sqrt(z),c)}{ball(px,py,6,c)}</g>})}
 {label(97,103,"r₀",teal,21)}{label(423,103,fmt(r/21)+" r₀",blue,21)}</>
 }
 if(k==="well"){
 const h=z=>117-90*(z/2)**2
 return <>{path(plot(z=>[260+95*(z*4-2),h(z*4-2)+12]),ink,4)}
 {line(260,18,260,146,light,2,"4 5")}{line(70,h(a),450,h(a),teal,1.5,"5 5")}
 {ball(260+95*a,h(a),11,orange)}{ratios(one,two)}</>
 }
 if(k==="crash"){
 // Normalize contact to halfway through the clip. Both speeds share the same scale.
 const moving=p<.5,cx=moving?65+p*344:237+((p-.5)*2)*172*3/(3+a)
 return <>{track(139)}{cart(cx,139,blue,"3 kg")}{cart(moving?301:cx+64,139,teal,a+" kg")}
 {arrow(cx,78,10*(moving?b:two),0,orange,4)}
 {label(cx,53,fmt(moving?b:two)+" m/s",ink)}
 {label(260,171,t(moving?"Approaching|碰撞前":"Moving together|碰撞后"),grey)}</>
 }
 if(k==="center"||k==="rod"){
 const rod=k==="rod",L=rod?360:b*37,start=260-L/2,xc=rod?260+a*180:start+one*37
 return <>{box(start,107,L,12,ink,4)}
 {rod?<>{n(13,i=>dot(start+L*i/12,113,3.3,white))}{line(260,47,260,135,grey,1.5,"4 5")}{label(260,28,b+" kg")}
 {line(260,73,xc,73,orange,3)}{label((260+xc)/2,55,fmt(a)+" m",orange)}</>:<>
 {box(start-25,67,50,40,blue)}{label(start,87,"1 kg",white,14)}
 {box(start+L-26,67-(a-1)*6,52,40+(a-1)*6,teal)}{label(start+L,87-(a-1)*3,a+" kg",white,14)}
 {label(start,139,"0",grey,15)}{label(start+L,139,b+" m",grey,15)}</>}
 {path(`M${xc} 119 l-19 35 h38Z`,orange,2,gold)}
 {handle(xc,114)}{label(xc,177,fmt(rod?a:one)+" m")}
 </>
 }
 if(k==="torque"){
 const end=145+214*b,dx=83*cos(theta),dy=-83*sin(theta)
 return <>{box(124,137,end-106,24,ink,10)}{dot(145,149,16,pale,ink,5)}{dot(145,149,5,ink)}
 {line(145,149,478,149,grey,1.6,"4 6")}{arrow(end,149,0,dy,teal,4)}
 {line(end+dx,149+dy,end,149+dy,grey,2,"3 5")}{arrow(end,149,dx,dy,orange,4)}
 {ball(end,149,7,orange)}{label(end+dx,125+dy,"12 N",orange)}
 {label((145+end)/2,185,b+" m")}
 </>
 }

 if(k==="spring"||k==="swing"){
 const pos=k==="spring"?x:a,cx=275+pos*42
 return <>{line(39,59,39,136,ink,6)}{line(39,134,484,134,grey,2)}
 {line(275,29,275,145,grey,2,"4 6")}{label(275,18,"0",grey,15)}
 {spring(39,cx-26,109)}{box(cx-26,84,52,49,blue)}{handle(cx,107)}
 {k==="swing"?ratios(one,two):<>
 {arrow(cx,62,one*12,0,blue,4)}{arrow(cx,159,two*6,0,teal,4)}
 {label(33,32,"v",blue,21)}{label(33,158,"a",teal,21)}</>}
 </>
 }
 if(k==="pendulum"){
 const duration=4*p
 return <>{[1,a].map((length,i)=>{
 const angle=.235*cos(duration*sqrt(b/length)),cx=141+i*238,h=length*39,dx=h*sin(angle),dy=h*cos(angle)
 return <g key={i}>{line(cx-47,16,cx+47,16,ink,5)}
 {path(plot(z=>[cx+h*sin(.47*(z-.5)),16+h*cos(.47*(z-.5))]),light,2)}
 {line(cx,16,cx,177,grey,1.3,"4 6")}{line(cx,16,cx+dx,16+dy,ink,2.6)}
 {ball(cx+dx,16+dy,9,i?blue:teal)}
 {label(cx,191,length+" m",i?blue:teal,16)}
 </g>})}</>
 }
 if(k==="roll"){
 const cx=74+p*58*a,rad=44,angle=(cx-74)/rad
 return <>{line(25,128,497,128,grey)}
 {dot(cx,84,rad,pale,ink,3)}{n(6,i=><g transform={`rotate(${angle*180/PI+i*60} ${cx} 84)`}>{line(cx,84,cx,43,blue,2)}</g>)}
 {path(plot(z=>[74+44*(z*angle-sin(z*angle)),84+rad*cos(z*angle)]),orange,2.3,"none","4 5")}
 {dot(cx,84,7,ink)}{arrow(cx,84,12*a,0,blue,4)}
 {ball(cx-rad*sin(angle),84+rad*cos(angle),6,orange)}{ratios(one,two)}</>
 }
 const angle=k==="angular"?one:two*p,rad=81*(k==="angular"?b:a),cx=260,cy=101
 return <>
 {dot(cx,cy,81,k==="spin"?"none":pale,light,2)}
 {n(12,i=><g transform={`rotate(${30*i} 260 101)`}>{line(260,12,260,18,grey,2)}</g>)}
 {k==="impact"&&path(plot(z=>[cx+72*cos(-12*z*p),cy+72*sin(-12*z*p)],160),grey,1.6,"none","5 6")}
 <g transform={`rotate(${-angle*180/PI} 260 101)`}>
 {line(cx-(k==="spin"?rad:80),cy,cx+(k==="spin"?rad:80),cy,ink,4)}
 {k==="spin"&&ball(cx-rad,cy,12,teal)}
 {k==="angular"&&ball(cx-30,cy,7,teal)}
 {dot(cx,cy,7,ink,white)}{ball(cx+rad,cy,k==="impact"?9+b*2:10,orange)}
 {k==="angular"&&arrow(cx+rad,cy-12,0,-b*a*8,blue,3)}
 </g>
 {label(94,101,k==="angular"?fmt(b)+" m":fmt(a)+" m",orange,20)}
 {label(427,101,fmt(k==="angular"?1.5*a:two)+" rad/s",blue,18)}
 </>
}

function Circuit({s,k,t}){
 const {a,b,ia,ib,parallel,open}=s
 const battery=k==="jVolts"?b:k==="jPower"?a:6
 const branch=(x,y,i,id,off,ohms)=>{
 const word=k==="jNetwork"?ohms+" Ω":k==="jVolts"?fmt(i*6)+" V":fmt(i)+" A"
 return <g>
 {k==="jNetwork"?<>{box(x-34,y-14,68,28,white,2,ink,2.4)}{label(x,y,id)}</>:lamp(x,y,i*i)}
 {off&&<>{line(x-9,y+9,x+9,y-9,red,4)}</>}
 {label(x+35,y+20,id+"  "+word,i?blue:grey,15,"start")}
 {i>0&&arrow(x-85,y,43,0,teal,min(6,i*2+2))}
 </g>
 }
 const two=ib!=null
 return <>
 {path(k==="jWire"?"M65 112 V42 H457 V123 H"+(131+2.58*a)+" V145 M131 168 H65 V94":"M65 112 V42 H457 V168 H65 V94",ink,2.6)}
 {box(39,84,52,31,"#f6f9fd",1)}
 {line(43,92,87,92,ink,4)}{line(55,106,75,106,ink,4)}
 {label(27,99,battery+" V",ink,14)}
 {label(90,81,"+",orange,17)}
 {parallel&&<>{line(123,42,123,128,ink)}{line(123,128,408,128,ink)}{line(408,128,408,42,ink)}
 {dot(123,42,4,ink)}{dot(408,42,4,ink)}</>}
 {two?<>{branch(parallel?245:178,42,ia,"A",open,6)}
 {branch(parallel?245:348,parallel?128:42,ib,"B",false,b)}
 {open&&<g transform={parallel?"translate(19 0)":"translate(-29 0)"}>{line(130,42,160,42,"#f6f9fd",6)}{dot(130,42,4,ink)}{dot(160,42,4,ink)}{line(130,42,155,23,red,3)}</g>}
 </>:<>
 {lamp(260,42,ia*ia)}
 {ia>0&&arrow(128,42,60,0,teal,3)}
 {k==="jWire"?<>
 {box(129,155,262,26,white,4,ink,2.5)}
 {box(131,157,a*2.58,22,pale,3)}
 {n(26,i=>line(135+i*10,158,135+i*10,177,i<a*.26?blue:grey,1.5))}
 {handle(131+2.58*a,140)}{arrow(131+2.58*a,141,0,17,blue)}
 </>:label(260,126,"12 Ω",grey)}
 </>}
 {k!=="jWire"&&(ia||ib)>0&&arrow(406,168,-43,0,teal,3)}
 </>
}
function Junior({s,k,t}){
 const {a,b,p,open,f,values}=s
 const one=values[0][1],two=values[1][1]
 if(["jAmps","jLoop","jVolts","jNetwork","jWire","jPower"].includes(k))return <Circuit {...{s,k,t}}/>
 if(k==="jHeat"){
 const motion=8*sin(PI*p*4)
 return <>
 <g transform="translate(12 0)">
 {a?<>{path("M118 86C186 60 184 146 125 141",ink,5,"#fff4e7")}
 {path("M35 70H141L131 159Q130 172 115 172H60Q45 172 44 159Z",ink,2.4,"#ffdb9d")}
 <ellipse cx="88" cy="69" rx="53" ry="12" fill="#ffeabc" stroke={ink} strokeWidth="2.4"/>
 <ellipse cx="88" cy="71" rx="43" ry="7" fill={orange}/>
 {n(3,i=>path(`M${63+i*24} 48q8 -8 0 -16t0 -15`,orange,2))}
 {path("M24 167L42 121Q46 110 56 114L94 122Q106 126 96 136L68 135L90 146Q101 154 90 158L65 153L75 161Q83 168 73 171L57 169L42 186Z",ink,2,"#f3b894")}
 {arrow(82,94,-10,21,red,3.8)}
 </>:<>
 <g transform={`translate(${motion} 0)`}>{path("M22 37L49 49L122 64Q131 70 124 76L94 72L152 90Q161 98 151 103L76 95Q53 91 36 73L15 66",ink,2,"#ffdbbc")}</g>
 <g transform={`translate(${-motion} 0)`}>{path("M167 164L142 152L79 140Q60 133 72 125L104 130L36 112Q23 104 35 98L115 105Q138 108 151 127L175 135",ink,2,"#f0b691")}</g>
 {line(48,99,137,105,orange,4)}
 {arrow(67,31,78,13,teal)}{arrow(111,169,-78,-16,teal)}
 {n(3,i=>path(`M${144+i*11} 77l${3+i*3} -13`,orange))}
 </>}
 </g>
 {arrow(205,100,55*b/100,0,orange,4)}
 {box(279,22,196,156,"#fff4ea",18,"#f2c49d")}
 {n(20,i=>{
 const h=4+sqrt(b)*.67,angle=2*PI*p*(2+i%3+sqrt(b)*.27)+i
 const x=306+i%5*35,y=46+Math.floor(i/5)*35
 return <>{line(x,y,x+h*cos(angle),y+h*sin(angle),gold,3)}{dot(x+h*cos(angle),y+h*sin(angle),6,orange)}</>
 })}
 </>
 }
 if(k==="jWater"){
 return <>{[100,a].map((m,i)=>{
 const cx=145+i*230,h=m*.22,temp=20+b/(m*4.2)
 return <g key={i}>
 {box(cx-62,11,124,150,"#ffffffc0",12)}
 {box(cx-59,159-h,118,h,"#83c6f2",6)}
 {path(`M${cx-62} 18 v130 q0 12 12 12 h100 q12 0 12 -12 V18`,ink,3)}
 {n(5,j=>line(cx-61,137-22*j,cx-47,137-22*j,grey,1.8))}
 {box(cx+18,25,14,118,white,7,grey,1.7)}{box(cx+21,136-(temp-15)*2,8,(temp-15)*2,orange,4)}{dot(cx+25,134,9,orange)}
 {label(cx-16,34,fmt(temp)+"°",orange,19)}{label(cx,183,m+" g",ink)}
 </g>})}</>
 }
 if(k==="jEngine"){
 const scale=b*.058
 return <>
 {path("M52 103 H155 C248 103 228 48 332 48 H450",blue,scale*a/100)}
 {path("M52 103 H155 C248 103 228 154 332 154 H450",orange,scale*(100-a)/100)}
 {line(52,103,147,103,ink,scale)}
 {label(96,51,fmt(b)+" J")}{label(388,18,t("Wheels|车轮"),blue)}
 {label(388,190,t("Exhaust|废热"),orange)}
 {dot(460,48,27,pale,blue,4)}{n(6,i=>line(460,48,460+25*cos(PI*i/3),48+25*sin(PI*i/3),blue,2))}
 {n(3,i=>path(`M${442+i*16} 174 q-12 -9 0 -18 t0 -22`,orange,3.5))}
 </>
 }
 if(k==="jStatic"){
 const cx=286-19*b,m=a?"+":"−"
 return <>{path(`M${cx} 152 q-26 13 0 26 t0 24`,grey)}
 <ellipse cx={cx} cy={88} rx={58} ry={68} fill={a?"#faddd2":pale} stroke={a?orange:blue} strokeWidth={2.4}/>
 {n(6,i=>label(cx+35*cos(i*PI/3),88+42*sin(i*PI/3),m,a?orange:blue,21))}
 {arrow(cx+60,91,14+24/(b+.8),0,ink,3)}
 {box(369,9,103,186,"#e6eaf0",4)}
 {n(5,i=><>{label(400-10/b,30+i*35,a?"−":"+",a?blue:orange,21)}{label(437+10/b,30+i*35,m,a?orange:blue,21)}</>)}</>
 }

 if(k==="jMeter"||k==="jJoule"||k==="jHome"){
 const meter=k==="jMeter",heat=k==="jJoule"
 if(heat)return <>
 {n(10,i=><g key={i} opacity={.06+two/350}>{dot(116+32*i,90,38,"#ffa13d52")}</g>)}
 {spring(48,474,90)}
 <g opacity={min(1,sqrt(two/320))}>{path(plot(z=>[60+402*z,90+sin(z*24*PI)*11],240),orange,5)}</g>
 {arrow(60,42,a*43,0,blue,4)}
 {gauge(86,148,348,two,320,orange)}{label(260,180,fmt(two)+" J",orange)}</>
 if(meter)return <>
 {[one,two].map((u,i)=><g key={i} transform={`translate(0 ${44+i*88})`}>
 {i?<>{path("M40 12 L51 -25 H88 L101 12Z",ink,2,pale)}{path("M88 -12 Q124 -21 99 8",ink,3)}{line(34,17,106,17,ink,4)}</>:<>
 {dot(70,0,30,white,ink,2.3)}{n(3,j=><g transform={`rotate(${j*120} 70 0)`}>{path("M70 0 Q42 -24 70 -25 Q84 -22 70 0",teal,1,mint)}</g>)}{dot(70,0,5,ink)}</>}
 {label(70,42,i?"1500 W":"50 W",grey,15)}
 {gauge(152,-6,310,u,.6,i?teal:blue)}
 {label(152,23,fmt(u)+" kWh",i?teal:blue,15,"start")}
 </g>)}
 </>
 return <>
 {line(75,122,445,122,light,17)}
 {gauge(75,115,370,one,4000,open?red:blue)}
 {line(278.5,95,278.5,149,ink,2.5)}
 {label(278.5,166,"10 A")}
 {label(96,57,"220 V",ink)}
 {line(136,57,226,57,ink,3)}{line(294,57,393,57,ink,3)}
 {dot(226,57,5,ink)}{dot(294,57,5,ink)}
 {line(226,57,292,open?23:57,open?red:teal,4)}
 {label(434,57,open?"0 A":fmt(two)+" A",open?red:teal)}
 </>
 }
 if(k==="jMagnet"){
 const gap=15*a
 return <>
 {n(2,i=>{
 const x=100+(i?160+gap/2:-gap/2)
 return <g>{magnet(x,80,160,b)}
 {a>0&&[-1,1].map(j=><g key={j}>{path(`M${x+12} 102 c0 ${90*j} 136 ${90*j} 136 0`,grey,1.7,"none","5 4")}
 {arrow(x+(b?88:72),102+67.5*j,b?-16:16,0,grey,2)}</g>)}</g>
 })}
 {!a&&<>{magnet(100,80,320,b)}{line(260,68,260,136,ink,1.7,"3 5")}</>}
 </>
 }
 if(k==="jMotor"){
 return <>
 {box(57,37,80,130,b?blue:red,7)}
 {box(383,37,80,130,b?red:blue,7)}
 {label(97,102,b?"S":"N",white,26)}{label(423,102,b?"N":"S",white,26)}
 {n(5,i=>arrow(b?369:151,50+26*i,b?-218:218,0,grey,1.8))}
 {arrow(260,102,0,-f*21,orange,5)}
 {dot(260,102,18,white,ink,3)}
 {a>0?dot(260,102,6,ink):a<0?<>{line(252,94,268,110,ink,3)}{line(268,94,252,110,ink,3)}</>:null}
 {label(260,187,t(!a?"Current off|电流为零":a>0?"Current toward you|电流垂直纸面向外":"Current away from you|电流垂直纸面向里"),grey,15)}
 </>
 }
 if(k==="jCoil"||k==="jInduce"){
 const coil=k==="jCoil",count=coil?b:b/50*1.7
 return <>
 {coil?<>{box(110,50,300,52,"#c9d8e8",6,grey)}
 {label(129,77,a>0?"N":a<0?"S":"",a>0?red:blue,21)}
 {label(391,77,a>0?"S":a<0?"N":"",a>0?blue:red,21)}
 {n(3,i=>box(161+i*69,a?119:152,60,24,grey,3,ink,1))}
 {a!==0&&n(5,i=>line(154+i*53,120,154+i*53,110,teal,min(5,one/8)))}
 {track(179)}</>:<>
 {magnet(27,48,104)}{arrow(78,111,a*6,0,orange,3)}
 {path("M198 78 H160 V163 H432 V78 H323",ink,2.3)}
 {lamp(432,117,two*.4)}
 {arrow(307,163,-one*15,0,teal,3)}
 </>}
 {n(Math.round(count),i=><ellipse cx={164+196*(i+.5)/Math.round(count)} cy="76" rx="13" ry="36" fill="none" stroke={orange} strokeWidth="3"/>)}
 {coil&&arrow(260+17*a,20,-a*34,0,blue,3)}
 </>
 }
 if(k==="jWave"){
 const wave=z=>100-56*sin(2*PI*((z*12-3*p)/one))
 return <>
 {line(43,100,476,100,grey)}
 {path(plot(z=>[43+432*z,wave(z)],330),blue,3)}
 {line(43,176,43+one*36,176,teal,2.3)}
 {[43,43+one*36].map(cx=><g key={cx}>{line(cx,170,cx,182,teal)}</g>)}
 {label(43+one*18,191,"λ",teal,17)}
 {ball(43+(3*p+one*.25)*36,44,7,orange)}
 {arrow(43+3*p*36+one*9,23,48,0,orange,2.5)}
 </>
 }
 if(k==="jEnergy"){
 return <>
 {dot(81,54,24,gold,orange,2)}{n(10,i=><g transform={`rotate(${i*36} 81 54)`}>{line(81,23,81,16,orange,3)}</g>)}
 {box(31,108,107,60,blue,4)}
 {n(3,i=>line(58+27*i,108,58+27*i,168,white,1.8))}{line(31,138,138,138,white,1.8)}
 {arrow(150,137,42,0,teal)}
 {box(201,90,113,79,white,6,ink,3)}{box(239,81,35,9,ink,2)}
 {box(207,96,101*a/8,67,teal,4)}{label(258,55,fmt(one)+" Wh",teal)}
 {arrow(323,137,42,0,teal)}
 {line(437,87,477,24,ink,3)}
 {box(375,79,111,91,ink,12)}{dot(410,130,24,grey,white,3)}{dot(410,130,10,ink)}
 {box(389,88,79,9,a?gold:grey,2)}{n(2,i=>dot(462,118+i*25,8,white))}
 {label(422,55,b+" W",ink,16)}
 </>
 }
 return null
}
// Plot handles provide direct manipulation with an equivalent native range below.
export default function Stage({topic:k,state:s,lab,zh,change}){
 const drag=useRef(false),t=v=>choose(v,zh),control=lab.controls[0]
 const mapping=graphTopics.includes(k)?x=>(x-62)/(k==="slope"?244:392):
 k==="well"?x=>(x-70)/380:k==="swing"?x=>(x-107)/336:k==="rod"?x=>(x-80)/360:
 k==="jWire"?x=>(x-131)/258:null
 function move(e){
  if(!mapping||!drag.current)return
  const rect=e.currentTarget.getBoundingClientRect()
  const ratio=min(1,max(0,mapping((e.clientX-rect.left)*520/rect.width)))
  const {min:lo,max:hi,step}=control
  const value=graphTopics.includes(k)?ratio*hi:lo+ratio*(hi-lo)
  change(0,+(lo+Math.round((value-lo)/step)*step).toFixed(5))
 }
 return <svg role="img" aria-label={t(lab.question)+" "+reading(s.values,zh)} viewBox="0 0 520 206" className={mapping?"drag-stage":undefined}
 onPointerDown={e=>{if(!mapping||e.button!==0)return;drag.current=true;e.currentTarget.setPointerCapture(e.pointerId);move(e)}}
 onPointerMove={move} onLostPointerCapture={()=>drag.current=false} onPointerCancel={()=>drag.current=false} onPointerUp={()=>drag.current=false}>
 {graphTopics.includes(k)?<Plot {...{s,k,t}}/>:k.startsWith("j")?<Junior {...{s,k,t}}/>:<Mechanics {...{s,k,t}}/>}
 </svg>
}
