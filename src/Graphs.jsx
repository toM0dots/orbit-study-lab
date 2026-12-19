/** @jsx localize */
import {localize} from "./zh/i18n.js"
import React,{useEffect,useLayoutEffect,useState,useRef,useMemo,useId} from 'react'
import {X} from 'lucide-react'
import {trajectory,fmt,expression,keywords} from './engine.js'

export function Icon({label,children,cls="",...props}){
 return <button type="button" className={"icon "+cls} title={label} aria-label={label} {...props}>{children}</button>
}
const useBounds=(ref)=>{
 const [size,set]=useState([640,264])
 useLayoutEffect(()=>{
 const el=ref.current
 if(el?.clientWidth&&el.clientHeight)set([el.clientWidth,el.clientHeight])
 const ro=new ResizeObserver(([{contentRect:{width,height}}])=>{if(width&&height)set([width,height])})
 ro.observe(ref.current)
 return ()=>ro.disconnect()
 },[])
 return size
}
function Range({title,min,max,step=1,value,onChange,unit=""}){
 return <label className="adjust"><span>{title}<b>{value}{unit}</b></span>
 <input type="range" min={min} max={max} value={value} aria-label={title} step={step} aria-valuetext={value+unit}
 style={{"--amt":(value-min)/(max-min)*100+"%"}} onChange={e=>onChange(Number(e.target.value))}/></label>
}
export function FunctionPicture({lesson}){
 return <div className="paper-plot"><Plot l={lesson} readOnly/></div>
}
const nice=n=>{let v=10**Math.floor(Math.log10(n));return ([1,2,5,10].find(t=>v*t>=n)||10)*v}
function Flight({cfg,setCfg}){
 const {a,v}=cfg,{range,h,t}=trajectory(a,v)
 const frame=useRef(),[W,H]=useBounds(frame)
 const x0=42,base=H-44,limit=W-24
 const scale=Math.min((limit-x0)/Math.max(42,range),(base-50)/Math.max(12,h))
 const dx=range*scale,dy=h*scale,apex=base-dy,cx=x0+dx/2
 const sx=nice((limit-x0)/scale/(W<400?5:7)),sy=nice((base-30)/scale/5)
 const end=x0+dx
 return <>
 <div className="scene grid" ref={frame}>
 <svg width="100%" height="100%" aria-label={"Trajectory with maximum height "+fmt(h)+" meters and range "+fmt(range)+" meters"} role="img">
 <g className="gridline">
 {Array.from({length:10},(_,i)=>i*sx).map(n=>x0+scale*n<=limit&&<g key={n}><path d={"M"+(x0+scale*n)+",26 V"+base}/><text x={x0+scale*n} y={base+19} textAnchor="middle">{fmt(n)}</text></g>)}
 {Array.from({length:8},(_,i)=>(i+1)*sy).map(n=>base-scale*n>26&&<g key={n}><path d={"M"+x0+","+(base-scale*n)+" H"+limit}/><text x={x0-8} y={base-scale*n+4} textAnchor="end">{fmt(n)}</text></g>)}
 <path d={"M"+x0+",26 V"+base+" H"+limit} stroke="var(--baseline)"/>
 <text x={10} y={16}>Height (m)</text><text x={limit} y={H-2} textAnchor="end">Distance (m)</text>
 </g>
 <path d={"M"+cx+","+apex+" V"+base} stroke="var(--baseline)" strokeDasharray="4 5" fill="none"/>
 <path d={"M"+x0+","+base+" Q"+cx+","+(base-2*dy)+" "+end+","+base} fill="none" stroke="var(--ink)" strokeWidth="2.5"/>
 {[x0,cx,end].map((xx,i)=><circle key={i} cx={xx} cy={i===1?apex:base} r="4.6" fill="var(--ink)" stroke="var(--bg)" strokeWidth="1.8"/>)}
 <text x={cx} y={apex-14} fill="var(--ink)" textAnchor="middle" fontSize="14">{fmt(h)} m</text>
 </svg></div>
 <div className="transport simple">
 <Range title="Launch angle" min={10} max={80} value={a} step={Number.isInteger(a)?1:.1} unit="°" onChange={a=>setCfg({a,v})}/>
 <Range title="Initial speed" min={5} max={35} value={v} step={Number.isInteger(v)?1:.1} unit=" m/s" onChange={v=>setCfg({a,v})}/>
 </div>
 <div className="readouts">{[["Max height",h,"m"],["Range",range,"m"],["Flight time",t,"s"]].map(([k,n,u])=><div key={k}><span>{k}</span><strong>{fmt(n,2)} {u}</strong></div>)}</div>
 </>
}
const plots={
 linear:[[2,-5,5,1,"Velocity"," m/s"],[3,-8,8,1,"Start"," m"],(x,a,b)=>a*x+b,(a,b)=>"x(t) = "+a+"t "+(b<0?"− ":"+ ")+Math.abs(b),[0,10],"t (s)","x (m)"],
 force:[[4,1,10,1,"Mass"," kg"],[12,1,36,1,"Force"," N"],(x,a)=>x/a,(a,b)=>"a = F / m · "+fmt(b/a)+" m/s²",[0,36],"F (N)","a (m/s²)"],
 energy:[[2,1,10,1,"Mass"," kg"],[3,1,10,1,"Speed"," m/s"],(x,a)=>a*x*x/2,(a,b)=>"K = ½mv² · "+fmt(a*b*b/2)+" J",[0,10],"v (m/s)","K (J)"],
 quadratic:[[1,-3,3,.25,"Coefficient a",""],[1,-4,4,.5,"Offset k",""],(x,a,b)=>a*x*x+b,(a,b)=>"y = "+(a===1?"":a)+"x² "+(b<0?"− ":"+ ")+Math.abs(b),[-4,4]],
 tangent:[[1,-2.5,2.5,.1,"Tangent at x",""],[1,.5,2,.5,"Coefficient",""],(x,a,b)=>b*x*x,(a,b)=>"y = "+(b===1?"":b)+"x²  ·  Slope "+fmt(2*b*a),[-3,3]],
 integral:[[2,.5,4,.1,"Upper bound",""],[8,2,50,1,"Rectangles",""],x=>x*x,(a,b)=>"∫ x² dx = "+fmt(a**3/3)+"  ·  Midpoint sum "+fmt((a**3/3)*(1-1/(4*b*b))),[0,4]],
 vectors:[[3,1,10,1,"East"," m"],[4,1,8,1,"North"," m"],(x,a,b)=>b*x/a,(a,b)=>"Magnitude  "+fmt(Math.hypot(a,b))+" m",[0,10],"East (m)","North (m)"],
 growth:[[2,1,6,.5,"Doubling time"," h"],[100,10,250,10,"Initial cells",""],(x,a,b)=>b*2**(x/a),(a,b)=>"After 8 h  ·  "+fmt(b*2**(8/a),0)+" cells",[0,8],"Time (h)","Cells"]
}
function Plot({l,readOnly=false}){
 const spec=useMemo(()=>l.kind==="equation"?[[1,-5,5,.1,"Input x",""],[5,1,10,.5,"View ±",""],expression(l.formula),a=>"y = "+l.formula+"    ·    f("+a+") = "+fmt(expression(l.formula)(a)),[-5,5]]:plots[l.kind],[l])
 const [t1,t2,f,legend,interval,xname="x",yname="y"]=spec
 const duration=l.initial?.hours||8
 const span=l.kind==="growth"?[0,duration]:interval
 const label=l.kind==="growth"?(a,b)=>"After "+duration+" h · "+fmt(b*2**(duration/a),0)+" cells":legend
 const withInput=(spec,initial)=>{
  if(initial==null||!Number.isFinite(initial)||Math.abs(initial)>1e4)return spec
  const [v,lo,hi,step,...rest]=spec
  return [initial,Math.min(lo,initial),Math.max(hi,initial),Number.isInteger(initial/step)?step:.01,...rest]
 }
 const s1=withInput(t1,l.initial?.a),s2=withInput(t2,l.initial?.b)
 const [a,A]=useState(s1[0]),[b,B]=useState(s2[0])
 const ref=useRef(),[W,H]=useBounds(ref),clipId="axes"+useId().replace(/\W/g,"")
 const [left,right]=l.kind==="equation"?[-b,b]:span
 const pts=Array.from({length:401},(_,i)=>{let x=left+(right-left)*i/400;return [x,f(x,a,b)]})
 const ys=pts.map(p=>p[1]).filter(y=>Number.isFinite(y)&&Math.abs(y)<1e9)
 const hi=l.kind==="vectors"?Math.max(b,8):Math.max(...ys,1),lo=l.kind==="vectors"?0:Math.min(...ys,0)
 const stepX=nice((right-left)/(W<360?5:7)),stepY=nice((hi-lo)/5)
 const tickList=(min,max,step)=>Array.from({length:10},(_,i)=>(Math.ceil(min/step)+i)*step).filter(v=>v<=max)
 const tickLabel=(n,step)=>Math.abs(n)>9999||step<.001&&n!==0?n.toExponential(1):fmt(n,3)
 const X=x=>48+(W-78)*(x-left)/(right-left),Y=y=>H-38-(H-102)*(y-lo)/(hi-lo)
 let path="",pen=false,last=0
 for(const [x,y] of pts){if(!Number.isFinite(y)||y>hi||y<lo){pen=false;continue}
 path+=(pen&&Math.abs(Y(y)-last)<H*.55?"L":"M")+X(x)+","+Y(y);pen=true;last=Y(y)}
 const x=({growth:duration,force:b,energy:b,tangent:a,vectors:a,equation:a,integral:a})[l.kind]??(right*.65)
 const value=f(x,a,b)
 const toInput=e=>{if(!["equation","tangent"].includes(l.kind))return
 const rect=ref.current.getBoundingClientRect()
 A(+Math.min(right,s1[2],Math.max(s1[1],left,left+(e.clientX-rect.x-48)/(W-78)*(right-left))).toFixed(1))}
 return <><div className="scene grid" ref={ref} onPointerDown={readOnly?undefined:toInput} onPointerMove={readOnly?undefined:e=>e.buttons&&toInput(e)}>
 <div className="plotLabel">{readOnly&&l.formula?"y = "+l.formula:label(a,b)}</div>
 <svg height="100%" width="100%" role="img" aria-label={l.title+" graph, "+(readOnly&&l.formula?l.formula:label(a,b))}>
 <g className="gridline">
 {tickList(left,right,stepX).map(u=><g key={u}><path d={"M"+X(u)+",55 V"+Y(lo)}/><text x={X(u)} y={H-20} textAnchor="middle">{tickLabel(u,stepX)}</text></g>)}
 {tickList(lo,hi,stepY).map(m=><g key={m}><path d={"M"+X(left)+","+Y(m)+" H"+X(right)}/><text x={42} y={Y(m)+4} textAnchor="end">{tickLabel(m,stepY)}</text></g>)}
 <path d={"M"+X(0)+",54 V"+Y(lo)+" M"+X(left)+","+Y(0)+" H"+X(right)} stroke="#969da9"/>
 <text x="12" y="49">{yname}</text><text x={W-13} y={H-4} textAnchor="end">{xname}</text></g>
 {l.kind==="integral"&&Array.from({length:b},(_,i)=><rect key={i} x={X(a*i/b)} width={X(a/b)-X(0)} y={Y(f(a*(i+.5)/b))} height={Y(0)-Y(f(a*(i+.5)/b))} stroke="#3880e1" fill="#a5ceff" opacity=".7"/>)}
 {l.kind==="vectors"?<><path stroke="var(--ink)" strokeWidth={3} d={"M"+X(0)+","+Y(0)+" L"+X(a)+","+Y(b)}/><path strokeDasharray="5 3" fill="none" stroke="var(--copy)" strokeWidth={2} d={"M"+X(0)+","+Y(0)+" H"+X(a)+" V"+Y(b)}/></>:<path d={path} fill="none" stroke="var(--ink)" strokeWidth="3"/>}
 <defs><clipPath id={clipId}><rect x={X(left)} y={50} width={W-78} height={H-88}/></clipPath></defs>
 {l.kind==="tangent"&&<path clipPath={"url(#"+clipId+")"} stroke="var(--copy)" strokeWidth="2.8" d={"M"+X(left)+","+Y(value+2*a*b*(left-a))+" L"+X(right)+","+Y(value+2*a*b*(right-a))}/>}
 {!(readOnly&&l.formula)&&Number.isFinite(value)&&x>=left&&x<=right&&value>=lo&&value<=hi&&<><path fill="none" d={"M"+X(0)+","+Y(value)+" H"+X(x)+" V"+Y(0)} stroke="var(--ink)" strokeDasharray="5 4"/><circle r="6" fill="var(--ink)" stroke="white" strokeWidth="2" cx={X(x)} cy={Y(value)}/></>}
 {!ys.length&&<text x={W/2} y={H/2} textAnchor="middle" fill="#737b8a">No finite values in this interval</text>}
 </svg>
 </div>{!readOnly&&<div className="transport simple">{[s1,s2].map(([,min,max,step,title,unit],i)=><Range key={title} {...{min,max,step,title,unit}} min={l.kind==="equation"&&!i?-Math.min(b,-s1[1]):min} max={l.kind==="equation"&&!i?Math.min(s1[2],b):max} value={i?b:a} onChange={val=>{if(i){B(val);if(l.kind==="equation"&&Math.abs(a)>val)A(0)}else A(val)}}/>)}</div>}</>
}
function Map({l}){
 const tags=l.kind==="photo"?["Chlorophyll","Light reactions","ATP","Calvin cycle","Sugars"]:(l.tags||keywords(l.text)).slice(0,5)
 const [sel,S]=useState(tags[0])
 const context=l.text.split(/(?<=[.?!])\s+|\n/).filter(s=>s.toLowerCase().includes(sel?.toLowerCase())).sort((a,b)=>b.length-a.length)
 return <div className="ideas"><div className="concepts">{tags.map(t=><button key={t} aria-pressed={t===sel} onClick={()=>S(t)}>{t}</button>)}</div>
 <p>{(context[0]||l.text).slice(0,450)}</p></div>
}
export function Graphic({lesson:l,cfg,setCfg,close}){
 const ref=useRef()
 const known=!!plots[l.kind]||l.kind==="projectile"||l.kind==="equation"
 const title=known?"Interactive graph":"Key terms"
 useEffect(()=>{const d=ref.current;d.showModal();return()=>d.close()},[])
 return <dialog className="graph-sheet" aria-label={title} ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
 <div className="sheet">
 <div className="sheetTop between"><h2>{title}</h2><Icon label="Close graph or terms" onClick={close}><X/></Icon></div>
 {l.kind==="projectile"?<><p className="graph-note">Compare 30° and 60° at the same speed. How does the height change when the range stays the same?</p><Flight {...{cfg,setCfg}}/><div className="between adjustable"><small>Level ground, no air resistance</small><button className="textbtn" onClick={()=>setCfg(l.initial||{a:45,v:20})}>Reset</button></div></>:known?<Plot l={l}/>:<Map l={l}/>}
 </div></dialog>
}
