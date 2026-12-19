import React,{useState} from "react"
import OpeningScene from "../Scene"

// Keep a visual clamped to the worked numbers in the method. Free exploration
// of modified inputs lives in a separate, clearly labelled control.
const ink="#1b3859",blue="#2a65a5",teal="#087968",amber="#b64d14",mist="#dceafd",foam="#bfe9e0",apricot="#ffdfb8",grey="#bbcbde",paper="#f6f9fe"
const n=(k,fn)=>Array.from({length:k},(_,i)=><React.Fragment key={i}>{fn(i)}</React.Fragment>)
const text=(x,y,str,fill=ink,fontSize=19)=><text x={x} y={y} textAnchor="middle" dominantBaseline="central" {...{fill,fontSize}}>{str}</text>
const line=(x1,y1,x2,y2,stroke=ink,strokeWidth=2,strokeDasharray)=><line {...{x1,y1,x2,y2,stroke,strokeWidth,strokeDasharray}}/>
const box=(x,y,width,height,fill,rx=5,stroke="none")=><rect {...{x,y,width,height,fill,rx,stroke}} strokeWidth="2"/>
const dot=(cx,cy,r=5,fill=blue)=><circle {...{cx,cy,r,fill}}/>
const shape=(d,fill,stroke=blue,strokeWidth=2)=><path {...{d,fill,stroke,strokeWidth}}/>
const fade=chosen=>chosen?1:.26
function image(k,i,t){
 const last=i===2,first=!i
 switch(k){
 case "array":return <>
 {n(42,j=><g opacity={fade(last||(j<35)===first)}>{dot(154+j%7*32,36+Math.floor(j/7)*32,11.2,j<35?blue:amber)}</g>)}
 {line(132,180,368,180,teal,2,"4 5")}{text(76,100,"5 × 7",blue)}{text(421,198,"1 × 7",amber)}
 {last&&text(250,235,"35 + 7 = 42",teal,21)}</>
 case "divideWhole":return <>{n(10,j=>{
 const x=46+j%5*83,y=33+Math.floor(j/5)*95
 return <g opacity={j===9&&!first?last?0:1:1}>
 {box(x,y,75,71,j===9&&!first?apricot:mist,11)}
 {n(8,q=>dot(x+14+q%4*15.7,y+22+Math.floor(q/4)*26,5.9,j===9&&!first?amber:blue))}
 {j===9&&!first&&line(x+3,y+69,x+72,y+3,amber,4)}</g>})}
 {text(250,227,["10 × 8","80 − 8","9 × 8 = 72"][i],last?teal:ink,21)}</>
 case "order":return <>
 {n(6,j=><g opacity={fade(i!==1)} transform={`translate(${39+j%3*81} ${51+Math.floor(j/3)*84})`}>
 {box(0,0,70,70,mist,9)}{n(4,q=>dot(20+q%2*29,20+Math.floor(q/2)*29,10))}</g>)}
 <g opacity={fade(i>0)}>{n(18,j=>dot(340+j%3*42,52+Math.floor(j/3)*31,9.5,amber))}</g>
 {text(154,228,"6 × 4",blue)}{text(381,228,"18",amber)}{last&&text(294,123,"+",ink,26)}</>
 case "translate":case "balance":{
 const tickets=k==="translate",fee=tickets?"$6":"5 g",each=tickets?"$10":"5 g",total=tickets?"$36":"20 g",w=tickets?70:100,u=(400-w)/3
 return <>
 {text(250,44,i===1?(tickets?"$30":"15 g"):total,ink,25)}
 {line(50,69,i===1?450-w:450,69,grey)}
 {n(3,j=><>{box(50+u*j,86,u-4,72,last||i===1?foam:mist,6)}{text(48+u*(j+.5),122,first?"?":each,first?blue:teal,24)}</>)}
 <g opacity={i===1?.28:1}>{box(450-w,86,w,72,apricot,6)}{text(450-w/2,122,fee,amber,22)}</g>
 {first&&line(452-w,160,446,83,amber,3)}
 {text(250,202,tickets?["$36 − $6","$30 ÷ 3","3 × $10 + $6"][i]:["3x + 5","3x = 15","x = 5"][i],last?teal:ink,22)}
 </>
 }
 case "inequality":return <>
 {line(48,59,435,59,ink)}{text(241,34,"$43",ink,23)}
 {box(48,89,72,62,apricot)}{text(84,120,"$8",amber)}
 {first?<>{box(120,89,315,62,mist)}{text(277,121,"$35",blue,24)}</>:n(6,j=><>{box(121+j*54,89,52,62,j===5?apricot:mist)}{text(147+j*54,121,"$6",j===5?amber:blue)}</>)}
 {line(435,56,435,179,amber,2.8,"4 5")}
 {last&&<>{text(327,189,"$38",teal,21)}{text(447,207,"$44",amber,21)}{line(390,152,390,184,teal,2)}</>}
 </>
 case "place":return <>
 {n(7,j=>{const x=61+60*j+(j>2?18:0),hot=j===(first?3:4)
 return <>{box(x-26,65,52,77,hot?apricot:j>2?foam:mist)}{text(x,103,"2583916"[j],hot?amber:ink,34)}
 {hot&&<>{line(x,149,x,170,amber,2)}{text(x,188,first?"3 × 0.1":last?"0.09":"9 × 0.01",amber,21)}</>}</>})}
 {dot(220,132,4,ink)}</>
 case "round":return <>
 {line(50,124,450,124,ink,3)}{n(11,j=>line(50+j*40,115,50+j*40,j%5?134:143,grey,2))}
 {text(50,165,"4.37",blue)}{text(450,165,"4.38",last?teal:blue)}{!first&&<>{line(250,47,250,157,amber,2,"5 5")}{text(241,30,"4.375",amber)}</>}
 {last&&<>{line(290,124,450,124,teal,6)}{dot(290,124,9,teal)}{text(299,90,"4.376",teal,22)}</>}</>
 case "parts":return <>
 {n(8,j=>box(54+49*j,74,46,90,j<2?blue:j<5&&!first?last?blue:teal:mist,4))}
 {line(54,61,149,61,blue,2.5)}{text(102,40,"¼",blue,25)}
 {i===1&&<>{line(152,61,294,61,teal,2.5)}{text(221,40,"⅜",teal,25)}</>}
 {text(250,202,["2/8","2/8 + 3/8","5/8"][i],ink,24)}</>
 case "product":return <>
 {n(15,j=>{
 const row=j<10,col=j%5<4
 return box(120+j%5*57,44+Math.floor(j/5)*58,53,53,first?mist:row&&col?teal:last?paper:row?apricot:col?mist:paper,4,grey)})}
 {!first&&<>{text(232,21,"4/5",blue,21)}{text(75,100,"2/3",amber,21)}</>}
 {last&&text(260,235,"8/15",teal,22)}</>
 case "percent":return <>
 {n(100,j=>box(70+j%10*20,23+20*Math.floor(j/10),18,18,j<(first?10:30)?blue:j<35&&!first?amber:mist,3))}
 {text(369,79,first?"10%":"30%",blue,26)}
 {!first&&text(365,118,"+ 5%",amber,26)}
 {text(367,167,["8","24 + 4","28"][i],teal,27)}</>
 case "sets":case "chance":{
 const chance=k==="chance"
 return <>
 {box(35,18,430,204,paper,14,grey)}
 <g opacity={fade(!chance||i!==1)}>
 <circle cx="200" cy="120" r="86" fill={mist} stroke={blue} strokeWidth="2"/>
 <circle cx="300" cy="120" r="86" fill={foam} stroke={teal} strokeWidth="2"/>
 {shape("M250 50.03 A86 86 0 0 1 250 189.97 A86 86 0 0 1 250 50.03Z",!chance&&i===1?apricot:"#c0ddd9",!chance&&i===1?amber:blue,2)}
 {text(165,114,first&&!chance?"18":"12",blue,24)}
 {text(335,114,first&&!chance?"14":"8",teal,24)}
 {(!first||chance)&&text(250,114,"6",i===1?amber:ink,24)}
 {text(165,149,t("Football","足球"),blue,14)}{text(335,149,t("Basketball","篮球"),teal,14)}
 </g>
 {chance&&<>{dot(425,185,21,i===1?apricot:mist)}{text(425,185,"4",amber,21)}</>}
 {text(250,238,chance?["30","4","26 / 30"][i]:["18 + 14","− 6","12 + 6 + 8"][i],ink,19)}</>
 }
 case "notch":case "frame":{
 const u=k==="notch"?"cm":"m"
 return <>
 {shape("M106 30 H274 V102 H394 V222 H106 Z",i===1?paper:mist,blue,2.7)}
 {box(274,30,120,72,first?mist:last?"none":apricot,0,first?blue:"none")}
 {!first&&<>{line(274,30,394,30,amber,2.5,"6 5")}{line(394,30,394,102,amber,2.5,"6 5")}
 {line(274,30,274,102,amber,3.5)}{line(274,102,394,102,amber,3.5)}
 {text(329,55,"5 "+u,amber,17)}{text(430,68,"3 "+u,amber,17)}</>}
 {text(250,239,"12 "+u)}{text(65,126,"8 "+u)}
 {first&&<>{line(274,33,274,100,mist,4)}{line(276,102,392,102,mist,4)}</>}
 {last&&<>{text(248,148,"81 "+u+"²",blue,24)}{text(239,184,"P = 40 "+u,teal,18)}</>}
 </>
 }
 case "tiles":return <>
 {n(36,j=>box(61+j%9*42,38+Math.floor(j/9)*42,42,42,j<9?mist:first?paper:foam,0,grey))}
 {last&&box(61,38,378,168,"none",2,amber)}
 {text(250,19,"9 m",last?amber:ink)}{text(31,122,"4 m",last?amber:ink)}{last&&text(250,231,"26 m",amber)}
 </>
 case "triangle":return <>
 {box(47,55,406,145,last?paper:mist,0,blue)}
 {!first&&<>{shape("M47 55 L453 200 H47 Z",foam,teal,3)}{line(47,55,453,200,teal,3)}</>}
 {text(250,226,"14 cm")}{text(96,120,"5 cm",ink)}
 {last&&text(204,165,"35 cm²",teal,22)}</>
 case "baseRatio":return <>
 {shape("M63 194 L230 34 L437 194Z",mist,blue)}
 {!first&&n(10,j=>line(230,34,63+(j+1)*34,194,grey,1.6))}
 {last&&shape("M63 194 L230 34 L199 194Z",foam,teal)}
 {line(199,194,230,34,teal,3)}{text(132,218,"4",teal)}{text(317,218,"7",blue)}
 {text(368,46,["99","99 ÷ 11","4 × 9"][i],ink,20)}
 {last&&text(162,160,"36",teal,20)}</>
 case "midline":case "gMid":return <>
 {shape("M61 204 L250 36 L439 204Z",i===1?paper:mist,blue)}
 {!first&&<>{shape("M155.5 120 L250 36 L344.5 120Z",last?paper:apricot,amber)}
 {line(155.5,120,344.5,120,amber,3.5)}{text(250,99,k==="gMid"&&!last?"?":k==="gMid"?"4":"9",amber,20)}</>}
 {text(250,228,k==="gMid"?"8":"18",blue,22)}
 {k==="midline"&&<>{line(462,36,462,204,grey,2)}{text(480,120,"8")}{last&&text(250,168,"54",teal,24)}</>}
 </>
 case "expand":return <>
 {box(100,22,166,135,first?paper:mist,0,grey)}{box(266,22,99,135,!first?foam:paper,0,grey)}
 {box(100,157,166,80,!first?foam:paper,0,grey)}{box(266,157,99,80,apricot,0,grey)}
 {text(183,90,"x²",blue,24)}{text(315,90,i?"3x":"3",teal,22)}
 {text(183,196,i?"5x":"5",teal,22)}{text(315,196,"15",amber,22)}
 {text(395,89,"x")}{text(395,196,"5")}{text(185,40,"x")}{text(318,40,"3")}</>
 default:return null
 }
}

const {PI,sin,cos,hypot}=Math
const point=(x,y,s,c=blue,dx=0,dy=-17)=><>{dot(x,y,4.7,c)}{text(x+dx,y+dy,s,c,18)}</>
const nice=n=>String(Math.round(n*100)/100)
const investigations={
 gArms:["Turn","旋转角",0,60,1,[0,30,60],"°"],
 gSpin:["Gate angle","开门角度",0,60,1,[15,45,60],"°"],
 gRiver:["From A’s bank point","沿岸距离",0,32,.5,[6,11,16],"m"],
 gLadder:["Tilt","倾角",15,75,1,[25,41,60],"°"],
 gArea:["Tip position","顶点横坐标",0,8,.25,[1,4,4],""],
 factor:["First side","第一条边",1,9,1,[2,5,4],""]
}
function Investigate({k,i,t,desc}){
 const [en,zh,min,max,step,defaults,unit]=investigations[k]
 const [a,pick]=useState(defaults[i])
 const th=a*PI/180,first=i===0,last=i===2
 let nodes,reading
 if(k==="gArms"||k==="gSpin"){
 const spin=k==="gSpin",ox=spin?142:223,oy=spin?209:150
 const polar=(r,deg)=>[ox+r*cos(deg*PI/180),oy-r*sin(deg*PI/180)]
 const A=polar(spin?206:147,spin?0:-16),B=polar(spin?206:147,(spin?0:-16)+a)
 const C=polar(97,92),D=polar(97,92+a)
 reading=spin?"AB = "+nice(8*sin(th/2)):a===0?"AC = 4":"AC = "+(a===60?"BD":"A′C′")+" = 4"
 nodes=<>
 {line(ox,oy,...A,blue,2.5)}
 {line(ox,oy,...B,amber,2.5)}
 {point(ox,oy,"O",ink,-16,12)}{point(...A,"A",blue,18,0)}
 {a>3&&point(...B,spin||a===60?"B":"A′",amber,18,-4)}
 {spin?<>{line(...A,...B,teal,3)}
 {text(218,185,a+"°",amber)}{text(239,229,"4",blue)}
 {n(61,j=>dot(...polar(206,j),1.4,grey))}
 </>:<>
 {line(ox,oy,...C,blue,2.5)}{line(ox,oy,...D,amber,2.5)}
 {line(...A,...C,blue,3.8)}{point(...C,"C",blue,6,-20)}
 {a>0&&<>{line(...B,...D,amber,4.2)}{a>3&&point(...D,a===60?"D":"C′",amber,-15,-12)}</>}
 {n(31,j=><>{dot(...polar(147,2*j-16),1.4,grey)}{dot(...polar(97,2*j+92),1.4,grey)}</>)}
 {text(262,219,a+"°",amber,20)}
 </>}
 </>
 }else if(k==="gRiver"){
 const xa=110,xb=390,x=xa+8.75*a
 reading="AP + PB = "+nice(hypot(12,a)+hypot(12,32-a))+" m"
 nodes=<>
 {box(28,124,444,13,"#dcefff")}
 {line(28,125,472,125,teal,2.3)}{line(xa,20,xa,125,grey,2,"5 5")}
 {line(xb,20,xb,125,grey,2,"5 5")}
 {line(xa,20,x,125,blue,3.2)}{line(x,125,xb,20,blue,3.2)}
 {point(xa,20,"A",blue,-18,0)}{point(xb,20,"B",blue,18,0)}{point(x,125,"P",teal,14,19)}
 {text(70,72,"12 m",ink)}{text(250,20,"32 m")}
 {!first&&<>{line(xa,125,xa,230,grey,2,"5 5")}{line(xa,230,x,125,amber,3.2)}
 {point(xa,230,"A′",amber,-18,0)}{text(70,176,"12 m",ink)}
 {last&&line(xa,230,xb,20,teal,2.2,"4 6")}</>}
 </>
 }else if(k==="gLadder"){
 const x=146+193*cos(th),y=221-193*sin(th),mx=(146+x)/2,my=(221+y)/2
 reading="OM = "+nice(4)
 nodes=<>
 {line(146,15,146,221,ink,3)}{line(146,221,368,221,ink,3)}
 {line(146,y,x,221,blue,5)}
 {!first&&<>{line(146,y,x,y,grey,2,"5 4")}{line(x,y,x,221,grey,2,"5 4")}
 {line(146,221,x,y,amber,2,"5 5")}</>}
 {last&&shape("M146 124.5 A96.5 96.5 0 0 1 242.5 221","none",grey)}
 {line(146,221,mx,my,teal,3.5)}{point(146,221,"O",ink,-17,8)}
 {point(mx,my,"M",teal,4,-18)}{text(397,50,"AB = 8")}
 {point(146,y,"A",blue,-15,0)}{point(x,221,"B",blue,9,16)}
 </>
 }else if(k==="gArea"){
 const h=a*(8-a),x=62+47*a,y=212-11*h
 reading=t("Area","面积")+" = "+nice(4*h)
 nodes=<>
 {shape(`M62 212 L${x} ${y} L438 212 Z`,mist,blue)}
 {shape("M62 212 Q250 -140 438 212","none",ink,3)}
 {line(x,212,x,y,teal,2.6,"5 4")}
 {point(x,y,"P",amber)}
 {text(250,232,"8")}{text(x>250?123:381,57,"h = "+nice(h),teal)}
 </>
 }else{
 const x=250-11*a,y=118-11*(10-a)
 reading=t("Area","面积")+" = "+a*(10-a)
 nodes=<>{box(x,y,22*a,22*(10-a),a*(10-a)===24?foam:mist,1,blue)}
 {n(a-1,j=>line(x+22*(j+1),y,x+22*(j+1),236-y,grey,1.2))}{n(9-a,j=>line(x,y+22*(j+1),500-x,y+22*(j+1),grey,1.2))}
 {text(x-29,118,10-a,teal,21)}{text(250,256-y,a,blue,20)}
 {text(424,45,"P = 20",ink,18)}</>
 }
 return <>
 <figure className="method-plot"><svg viewBox="0 0 500 250" role="img" aria-label={desc+" "+reading} strokeLinecap="round" strokeLinejoin="round">{nodes}</svg></figure>
 <label className="math-control"><span>{t(en,zh)}</span>
 <input type="range" aria-label={t(en,zh)} min={min} max={max} step={step} value={a} aria-valuetext={a+unit} style={{"--amt":100*(a-min)/(max-min)+"%"}} onChange={e=>pick(+e.target.value)}/>
 <output>{a}{unit}</output></label>
 <p className="test-result" aria-live="polite">{reading}</p>
 </>
}
export default function Steps({l,step,desc}){
 const t=(en,cn)=>l.zh?cn:en
 if(investigations[l.topic])return <Investigate k={l.topic} key={step} i={step} t={t} desc={desc}/>
 const children=image(l.topic,step,t)
 if(!children)return <OpeningScene l={l} focus={step}/>
 return <figure className="method-plot"><svg viewBox="0 0 500 250" role="img" aria-label={desc} strokeLinecap="round" strokeLinejoin="round">{children}</svg></figure>
}
