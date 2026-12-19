/** @jsx localize */
import {localize} from "./zh/i18n.js"
import {HeatScene,InductionScene,MotorScene} from "./junior/Drawing"
import React,{useState} from "react"
import {Pictures} from "./Pictures"

const blue="#275ca2",warm="#c76023",green="#097b72",ink="#203854",grid="#d4deeb",orange="#f9b054"
const n=(k,fn)=>Array.from({length:k},(_,i)=><g key={i}>{fn(i)}</g>)
const txt=(x,y,str,c=ink,size=19,anchor="middle")=><text x={x} y={y} textAnchor={anchor} fontSize={size} fill={c} dominantBaseline="central">{str}</text>
const line=(x1,y1,x2,y2,c=grid,w=1.5,dash)=> <line {...{x1,y1,x2,y2}} stroke={c} strokeWidth={w} strokeDasharray={dash}/>
const point=(x,y,r,fill)=><circle cx={x} cy={y} r={r} fill={fill}/>
const f=v=>String(+v.toFixed(2)).replace("-","−")
function Slider({label,value,range,step=.1,set,readout}){
 return <label className="scene-slider"><span>{label}</span>
 <input type="range" style={{"--amt":100*value/range+"%"}} aria-label={label} aria-valuetext={readout} min="0" max={range} step={step} value={value} onChange={e=>set(+e.target.value)}/>
 <output>{readout}</output></label>
}
function Scene({children,desc,control,h=285}){
 return <div className="scene-wrap"><figure className="scene-play">
 <svg role="img" aria-label={desc} viewBox={"0 0 620 "+h} strokeLinecap="round" strokeLinejoin="round">{children}</svg>
 </figure>{control}</div>
}
function Motion({signed,focus}){
 const [t,T]=useState(signed?7:focus?2:1)
 React.useEffect(()=>{if(focus>0)T(signed?7:2)},[focus,signed])
 const pos=signed?(t<4?3*t:12-2*(t-4)):(t-2)**2-1
 const velocity=signed?t<4?3:-2:2*t-4
 const x=v=>64+v*71,y=v=>168-36*v
 const px=x(t),py=y(pos),cartX=signed?81+pos*38:81+114*(pos+1)
 const lo=Math.max(0,t-.8),hi=Math.min(4,t+.8)
 const position=pos===-1?"−1":f(pos)
 return <Scene desc={"At "+t+" seconds the cart is at "+position+" m and its velocity is "+f(velocity)+" m/s."} h={314}
  control={<Slider label="Time" value={t} range={signed?7:4} set={T} readout={f(t)+" s"}/>}>
 {signed?<>{line(64,110,584,110,ink,2)}{line(64,20,64,170,ink,2)}
 <path d="M64 35 H348 V160 H561" stroke={blue} strokeWidth="4" fill="none"/>
 <rect x={64} y={35} width={Math.min(4,t)*71} height={75} fill="#82b6fa" opacity=".54"/>
 <rect x={348} y={110} width={Math.max(t-4,0)*71} height={50} fill={orange} opacity=".66"/>
 {txt(36,35,"+3")}{txt(36,160,"−2")}{txt(50,110,"0")}{txt(337,127,4)}{txt(561,92,7)}
 {txt(198,74,"+ "+f(3*Math.min(t,4))+" m",blue,23)}
 {t>4&&txt(454,135,"− "+f(2*(t-4))+" m",warm,21)}
 {line(px,18,px,176,warm,2,"5 5")}{point(px,velocity>0?35:160,6,warm)}
 {txt(444,41,"Velocity (m/s)",blue,19)}{txt(583,129,"s",ink,18)}
 </>:<>
 {n(5,i=><>{line(x(i),41,x(i),205)}{line(x(0),y(i-1),x(4),y(i-1))}{i>0&&txt(x(i),183,i,ink,16)}{txt(46,y(i-1),i-1,ink,16)}</>)}
 {line(64,34,64,206,ink,2)}{line(64,168,363,168,ink,2)}{txt(374,170,"s",ink,17)}{txt(64,14,"Position (m)",ink,18,"start")}
 <path d="M64 60 Q206 348 348 60" stroke={blue} fill="none" strokeWidth="4"/>
 {line(px,py,px,168,warm,2,"4 5")}
 {line(x(lo),y(pos+velocity*(lo-t)),x(hi),y(pos+velocity*(hi-t)),warm,4)}
 {point(px,py,7,warm)}
 {txt(490,49,"x = t² − 4t + 3",ink,22)}
 {txt(490,95,"Velocity",warm,19)}
 {txt(490,128,f(velocity)+" m/s",warm,29)}
 {txt(490,170,velocity>0?"Moving right":velocity<0?"Moving left":"At rest",ink,19)}
 </>}
 {line(45,265,575,265,ink,2)}
 {n(5,i=><>{line(81+i*114,266,81+i*114,274,ink,2)}{txt(81+i*114,291,(signed?3*i:i-1)+" m",ink,18)}</>)}
 {!signed&&<>{line(175,261,175,220,green,3)}{line(175,220,215,220,green,3)}{line(215,220,215,261,green,3)}{txt(259,231,"Door",green,17)}</>}
 <g transform={"translate("+cartX+" 258)"}>
 <path d="M-31 -21 L31 -21 L25 0 H-25 Z" stroke={ink} strokeWidth={2} fill="#8bb3e8"/>
 <rect x="-15" y="-34" width="30" height="14" rx="3" fill={orange} stroke={warm} strokeWidth="1.6"/>
 {point(-17,1,6,ink)}{point(17,1,6,ink)}
 {Math.abs(velocity)>.01&&<path d={"M0 -11 h"+velocity*13+" l"+(-7*Math.sign(velocity))+" -5 m0 10 l"+7*Math.sign(velocity)+" -5"} fill="none" stroke={ink} strokeWidth="2.7"/>}
 </g>
 </Scene>
}
const food=(x,y,i)=><g transform={"translate("+x+" "+y+")"}>
 <path d="M-26 12 L-21 -3 L22 -1 L27 13 V19 H-26Z" fill="#f3b95b" stroke="#b16921" strokeWidth="1.7"/>
 <path d="M-24 8 Q-16 0 -7 8 T10 8 T25 8" fill="none" stroke={[green,warm,"#8e559e"][i]} strokeWidth="8"/>
 <path d="M-27 1 L-8 -22 L27 1 Z" fill="#ffdf9d" stroke="#b16921" strokeWidth="1.8"/>
 {point(-7,-11,1.8,"#aa6721")}{point(0,-7,1.8,"#aa6721")}
 </g>
const drink=(x,y,j)=><g transform={"translate("+x+" "+y+")"}>
 <path d="M-16 -13 H16 L12 21 H-12 Z" fill={j?"#b1d1f5":"#acf0d8"} stroke={j?blue:green} strokeWidth="2.3"/>
 <path d="M2 4 L9 -18 H19" stroke={ink} fill="none" strokeWidth="2.6"/>
 {line(-18,-13,18,-13,ink,2)}
 </g>
function Lunch({focus}){
 const [manual,toggle]=useState(null)
 const meal=manual===null?focus>0:manual
 return <Scene desc={meal?"Each of three sandwiches can be paired with either drink.":"Three types of sandwich and two drinks are sold individually."}
 control={<div className="scene-tabs" role="group" aria-label="What counts as one choice?">
 <button aria-pressed={!meal} onClick={()=>toggle(false)}>One item</button>
 <button aria-pressed={meal} onClick={()=>toggle(true)}>A full lunch</button>
 </div>} h={250}>
 {meal?<>{n(2,i=>txt(266+171*i,24,i?"Blueberry":"Mint",i?blue:green,18))}
 {n(3,i=><>{txt(171,67+67*i,["Veggie","Tomato","Fig"][i],ink,20,"end")}{n(2,j=><>
 <rect x={195+j*171} y={38+i*67} rx="14" width="142" height="58" fill={i===0?"#e1edfb":"#f3f6fb"}/>
 {food(241+171*j,66+i*67,i)}{drink(296+171*j,66+i*67,j)}</>)}</>)}</>:<>
 {txt(191,48,"Sandwiches",ink,23)}{txt(461,48,"Drinks",ink,23)}
 {line(346,32,346,213)}
 {n(3,i=><>{food(86+i*102,119,i)}{txt(86+i*102,175,["Veggie","Tomato","Fig"][i],ink,20)}</>)}
 {n(2,i=><>{drink(408+i*112,119,i)}{txt(408+i*112,175,i?"Blueberry":"Mint",ink,20)}</>)}
 </>}
 </Scene>
}
function Beads({focus}){
 const [cut,C]=useState(5)
 return <Scene desc={"Six rows of seven beads. The first "+cut+" rows are blue."} h={255}
 control={<Slider label="Split after" range={6} step={1} value={cut} set={C} readout={cut+" "+(cut===1?"row":"rows")}/>}>
 {n(42,i=>{const x=188+i%7*40,y=27+40*Math.floor(i/7)
 return <>{point(x,y,15,i<7*cut?blue:warm)}{point(x-4,y-5,4,"#ffffff70")}</>})}
 {cut>0&&<>{line(142,10,142,40*cut+2,blue,2.5)}{line(142,10,155,10,blue,2.5)}{line(142,40*cut+2,155,40*cut+2,blue,2.5)}{txt(90,6+20*cut,cut+" × 7",blue,23)}</>}
 {cut<6&&<>{line(474,40*cut+12,474,244,warm,2.5)}{line(461,40*cut+12,474,40*cut+12,warm,2.5)}{line(461,244,474,244,warm,2.5)}{txt(529,128+20*cut,(6-cut)+" × 7",warm,23)}</>}
 {cut>0&&cut<6&&line(162,7+40*cut,452,7+40*cut,green,2,"5 5")}
 </Scene>
}
export default function OpeningScene({l,focus}){
 if(l.topic==="jMotor"&&focus<1)return <MotorScene/>
 if(l.topic==="jInduce"&&focus<1)return <InductionScene/>
 if(l.topic==="jHeat"&&focus<1)return <HeatScene/>
 if(l.topic==="slope"||l.topic==="signed")return <Motion focus={focus} signed={l.topic==="signed"}/>
 if(l.topic==="pairs")return <Lunch key={focus} focus={focus}/>
 if(l.topic==="array")return <Beads focus={focus}/>
 return <Pictures l={l} focus={focus}/>
}
