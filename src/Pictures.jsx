/** @jsx localize */
import {localize} from "./zh/i18n.js"
import {ClassFigure} from "./ClassFigure"
import React,{useId,useEffect,useState,useRef} from "react"
import {X,Maximize2} from "lucide-react"
import {FunctionPicture,Icon} from "./Graphs"
import {themes} from "./coach"
import {keywords} from "./engine"

function Throw({focus}){
 const seq=useId().replace(/\W/g,""),grad="glow"+seq
 const x=t=>444+1272*t
 const y=t=>210-1208*t+1316*t*t
 const top=1208/2632,xp=x(top),yp=y(top)
 return <div className="throw-frame">
 <img className="throw" src="./plates/flight.png" alt="Two friends playing catch across a meadow."/>
 <svg viewBox="0 -205 2172 929" width="100%" role="img" aria-label="The ball follows a parabola. At the highest point velocity is horizontal while gravity points straight down.">
 <defs>
 <radialGradient id={grad} cx=".28" cy=".22" r=".82"><stop stopColor="#ffbc6d"/><stop offset=".44" stopColor="#ef893e"/><stop offset="1" stopColor="#c85427"/></radialGradient>
 </defs>
 <path d="M444 210 Q1080 -394 1716 318" fill="none" stroke="#40629a" strokeWidth="5.4" strokeLinecap="round" strokeDasharray="13 18"/>
 {[.02,.17,.31,.61,.76,.91].map(t=><circle key={t} r={t===.02?11:14} cx={x(t)} cy={y(t)} fill="#688fc3" stroke="#fff" strokeWidth="3"/>)}
 <g transform={"translate("+xp+" "+yp+")"}>
 <circle fill={"url(#"+grad+")"} r="31" stroke="#d16a32" strokeWidth="2"/>
 <g className={"ink-label horizontal "+(focus===0?"spotlight":"")} fill="#23599c" stroke="#23599c">
 <path d="M50 0H345" fill="none" strokeWidth="6" strokeLinecap="round"/><path d="M367 0L330 -16L334 0L330 16Z" strokeWidth="2"/>
 <text x="206" y="-39" textAnchor="middle" stroke="none">Velocity</text>
 </g>
 <g className={"ink-label vertical "+(focus===1?"spotlight":"")} fill="#bc4d21" stroke="#ca5e2a">
 <path d="M0 49V265" fill="none" strokeWidth="6" strokeLinecap="round"/><path d="M0 283L-16 246L0 251L16 246Z" strokeWidth="2"/>
 <text x="34" y="188" stroke="none">Gravity</text>
 </g>
 </g>
 </svg>
 </div>
}
const scenes=["vectors","linear","force","energy","quadratic","tangent","integral","photo","growth"]
const descriptions=["A hiker walking between hills","A train on a level track","A person pushing a grocery cart","A cyclist riding along a flat path","An arched bridge","A cyclist climbing a hill","Water collecting in a glass bowl","A plant growing in sunlight","A cluster of dividing cells"]
function Sketch({kind}){
 const n=scenes.indexOf(kind)
 return <div className="illustrated-object" role="img" aria-label={descriptions[n]} style={{backgroundPosition:(n%3*50)+"% "+Math.floor(n/3)*50+"%"}}/>
}
const blue="#3164a1",amber="#c65b2b",green="#347564",navy="#203550",muted="#7390a8"
const Txt=({x,y,color=navy,children,anchor="middle",size=21})=><text x={x} y={y} fontSize={size} textAnchor={anchor} fill={color}>{children}</text>
const Seg=({x,y,u,v,color=muted,dash=false,weight=2})=><line x1={x} y1={y} x2={u} y2={v} stroke={color} strokeWidth={weight} strokeDasharray={dash?"5 7":undefined} strokeLinecap="round"/>
const Dot=({x,y,r=6,c=blue})=><circle cx={x} cy={y} r={r} fill={c} stroke="#fff" strokeWidth="2"/>
function SketchMath({l,focus}){
 const k=l.kind
 const x=l.initial?.a,y=l.initial?.b
 let art,label
 if(k==="vectors"){
  label="Three meters east and four north make a five meter displacement."
  art=<><Seg x={134} y={228} u={275} v={228} dash/><Seg x={275} y={228} u={275} v={40} dash/><Seg x={134} y={228} u={275} v={40} color={blue} weight={4}/><path d="M275 212H259V228" stroke={muted} fill="none"/><Dot x={134} y={228}/><Dot x={275} y={40}/><Txt x={204} y={255}>3 m east</Txt><Txt x={290} y={141} anchor="start">4 m north</Txt><Txt x={173} y={118} color={blue} size={25}>5 m</Txt></>
 }else if(k==="linear"){
  label="The train moves two meters every second."
  art=<><Txt x={210} y={55} size={26}>2 m/s</Txt><Seg x={51} y={148} u={371} v={148} color={blue} weight={3}/>{[0,1,2,3].map((n)=><g key={n}><Dot x={51+106*n} y={148} r={8}/><Txt x={51+106*n} y={115} color={blue}>{2*n} m</Txt><Txt x={51+106*n} y={194}>{n} s</Txt></g>)}</>
 }else if(k==="force"){
  label="A fixed force produces half the acceleration at twice the mass."
  art=<>{[0,1].map(i=><g key={i} transform={"translate(0 "+(78+120*i)+")"}><rect x="18" y={-24-9*i} ry={6} width="87" height={48+18*i} fill="#e7eff9" stroke={blue}/><Txt x={61} y={7}>{x?x*(1+i)+" kg":i?"2m":"m"}</Txt><path d="M121 0H383" stroke={muted} strokeDasharray="4 6"/><Seg x={121} y={0} u={121+240/(i+1)} v={0} color={amber} weight={5}/><path transform={"translate("+(121+240/(1+i))+" 0)"} d="M10 0L-10 -9V9Z" fill={amber}/><Txt x={121+120/(i+1)} y={-18} color={amber}>{i?"½a":"a"}</Txt></g>)}<Txt x={211} y={261} size={18}>{y?y+" N in both cases":"Same force"}</Txt></>
 }else if(k==="energy"){
  label="Twice the speed has four times the kinetic energy at fixed mass."
  art=<>{[0,1].map(i=><g key={i} transform={"translate(0 "+(83+113*i)+")"}><Txt x={47} y={7} color={blue}>{y?y*(i+1)+" m/s":i?"2v":"v"}</Txt>{Array.from({length:i?4:1},(_,j)=><rect key={j} x={115+68*j} y={-20} width={62} height={40} rx={6} fill={i?amber:blue}/>)}<Txt x={115} y={-36} size={18} anchor="start">{i?"4 × energy":"Energy"}</Txt></g>)}</>
 }else if(k==="photo"){
  label="Light, water and carbon dioxide help make sugar. Oxygen is released."
  art=<><Txt x={210} y={37} color={amber}>Sunlight</Txt><Seg x={210} y={48} u={210} v={86} color={amber}/><path d="M210 91l-6 -11h12Z" fill={amber}/><Txt x={210} y={122} color={green} size={23}>CO₂ + water</Txt><Seg x={210} y={144} u={210} v={176} color={green}/><path d="M210 185l-6 -12h12Z" fill={green}/><Txt x={210} y={224} size={25}>Sugar + oxygen</Txt></>
 }else if(k==="growth"){
  label="Three successive doublings from one cell to two to four to eight."
  art=<>{[1,2,4,8].map((n,i)=><g key={n}>{Array.from({length:n},(_,j)=><g key={j} transform={"translate("+(55+102*i+(n>2?(j%2)*30-15:0))+" "+(126+(n>2?Math.floor(j/2)-(n/2-1)/2:j-(n-1)/2)*30)+")"}><circle r={13} fill="#b3ded8" stroke={green}/><circle r={5} fill={green} cx={-2} cy={-2}/></g>)}<Txt x={55+102*i} y={229}>{n}</Txt></g>)}</>
 }else{
  const quad=k==="quadratic",tangent=k==="tangent"
  label=quad?"Opposite inputs give the same height on a parabola.":tangent?"A tangent to y equals x squared has slope two at x equals one.":"Accumulated area under the flow rate curve."
  art=<>
  <Seg x={38} y={215} u={385} v={215}/><Seg x={quad?211:48} y={226} u={quad?211:48} v={23}/>
  {quad?<><path d="M55 41Q211 389 367 41" stroke={blue} strokeWidth={4} fill="none"/><Seg x={94} y={117.125} u={328} v={117.125} dash color={amber}/>{[94,328].map((x,i)=><g key={x}><Seg x={x} y={117.125} u={x} v={215} dash/><Dot x={x} y={117.125} c={amber}/><Txt x={x} y={246}>{i?"3":"−3"}</Txt></g>)}<Txt x={211} y={40} color={blue} anchor="start">⠀y = x²</Txt></>:<>
  {!tangent&&<path d="M48 215Q178 215 308 85V215Z" fill="#d8e8f7"/>}
  {!tangent&&Array.from({length:10},(_,i)=><rect key={i} x={48+26*i} y={215-1.3*(i+.5)**2} width={26} height={1.3*(i+.5)**2} fill="#8face64d" stroke={blue}/>)}
  <path d="M48 215Q204 215 360 27.8" strokeWidth={4} fill="none" stroke={blue}/>
  {tangent?<><Seg x={113} y={215} u={370} v={86.5} color={amber} weight={3}/><Seg x={178} y={182.5} u={178} v={215} dash/><Dot x={178} y={182.5} c={amber}/><Txt x={178} y={245}>1</Txt><Txt x={284} y={100} color={amber} anchor="end">Slope = 2</Txt><Txt x={98} y={44} color={blue}>y = x²</Txt></>:<><Txt x={76} y={44}>Flow</Txt><Txt x={339} y={248}>Time</Txt><Txt x={174} y={116} color={blue}>Total water</Txt><Seg x={177} y={126} u={211} v={183} dash color={blue}/></>}</>}
  </>
 }
 return <svg viewBox="0 0 420 270" role="img" aria-label={label}>{art}</svg>
}

export function CourseImage({l}){
 const [url,set]=useState(null),ref=useRef()
 useEffect(()=>{
   if(!l.image)return
   const src=URL.createObjectURL(l.image);set(src)
   return ()=>URL.revokeObjectURL(src)
 },[l.image])
 if(!url)return null
 const desc="From "+l.source+", "+l.unit+" "+l.page
 return <div className="embedded-visual">
 <button className="preview-image" aria-label="Enlarge original figure" onClick={()=>ref.current.showModal()}><img src={url} className="original-art" alt={desc}/><Maximize2 size={17}/></button>
 <dialog className="preview-dialog" ref={ref} aria-label={desc} onClick={e=>{if(e.target===ref.current)ref.current.close()}}>
 <div className="enlarged"><Icon label="Close figure" onClick={()=>ref.current.close()}><X/></Icon><img alt={desc} src={url}/></div>
 </dialog>
 </div>
}
function SourceArt({l}){
 const tags=(l.tags||keywords(l.text)).slice(0,4)
 if(l.image)return <CourseImage l={l}/>
 if(!tags.length)return null
 return <div className="term-strip" role="group" aria-label="Key words from this page">
 {tags.map((t,i)=><span key={t} className={"term term"+i}>{t}</span>)}
 </div>
}
export function Pictures({l,focus}){
 const kind=l.kind
 if(l.topic&&l.topic!=="flight")return <ClassFigure {...{l,focus}}/>
 if(l.image&&l.unit==="Slide")return <figure className="plate"><CourseImage l={l}/></figure>
 if(kind==="projectile"||l.topic==="flight")return <figure className="plate"><Throw focus={focus}/></figure>
 if(kind==="equation")return <figure className="plate curve"><FunctionPicture lesson={l}/></figure>
 if(!themes[kind])return <figure className="plate"><SourceArt l={l}/></figure>
 return <figure className="plate pair">
 <Sketch kind={kind}/><SketchMath l={l} focus={focus}/>
 </figure>
}
