/** @jsx localize */
import {localize} from "./zh/i18n.js"
import Board from "./paths/Boards"
import React,{useState,useMemo,useRef} from "react"
import {Check,Minus,Plus,Undo2} from "lucide-react"
import {lessonExperiment,correctExperiment,experimentHelp,cancelPair} from "./experiment.js"
import {snapshot} from "./helpContext.js"
import ExperimentVisual from "./ExperimentVisual"
import "./experiment.css"

function Adjust({e,v,change,solved}){
 const dial=e.kind==="dials",step=e.step||1
 return <>
 <ExperimentVisual {...{e,v,change,solved}}/>
 <output className="xp-reading" aria-live="polite">{e.read(v)}</output>
 {dial?<div className="xp-dials">{e.fields.map(({name,min,max},i)=><div key={name}>
  <span>{name}</span>
  <div className="xp-control">
  <button type="button" disabled={solved||v[i]===min} aria-label={"Decrease "+name} onClick={()=>change(v.map((x,j)=>i===j?x-1:x))}><Minus/></button>
  <b>{v[i]}</b>
  <button type="button" disabled={solved||v[i]===max} aria-label={"Increase "+name} onClick={()=>change(v.map((x,j)=>i===j?x+1:x))}><Plus/></button>
  </div>
 </div>)}</div>:<>
  <div className="xp-legend"><span>{e.label}</span><strong>{e.format(v)}</strong></div>
  <div className="xp-control">
   <button type="button" disabled={solved||v<=e.min} aria-label={"Decrease "+e.label} onClick={()=>change(v-step)}><Minus/></button>
   <input type="range" style={{"--amt":100*(v-e.min)/(e.max-e.min)+"%"}} min={e.min} max={e.max} step={step} value={v} aria-label={e.label} aria-valuetext={e.format(v)} disabled={solved} onChange={ev=>change(+ev.currentTarget.value)}/>
   <button type="button" disabled={solved||v>=e.max} aria-label={"Increase "+e.label} onClick={()=>change(v+step)}><Plus/></button>
  </div>
 </>}
 </>
}

function Mark({e,v,change,solved}){
 const shade=e.kind==="shade"
 const select=i=>{
  if(e.wholeRows){
   const row=Math.floor(i/e.cols)
   const rest=v.filter(k=>Math.floor(k/e.cols)!==row)
   change(v.includes(i)?rest:[...rest,...Array.from({length:e.cols},(_,j)=>row*e.cols+j)])
  }else change(v.includes(i)?v.filter(k=>k!==i):[...v,i])
 }
 if(e.wholeRows)return <>
  <div className="xp-trays">
   {Array.from({length:e.rows},(_,i)=>{
    const filled=v.includes(i*e.cols)
    return <button key={i} type="button" aria-pressed={filled} aria-label={"Tray "+(i+1)+", "+e.cols+" muffins"}
     disabled={solved} onClick={()=>select(i*e.cols)}>
     {Array.from({length:e.cols},(_,j)=><svg viewBox="0 0 40 38" key={j} aria-hidden="true">
      <path d="M6 17 L10 33 Q20 36 30 33 L34 17" stroke="currentColor" strokeWidth="1.5" fill={filled?"#eead56":"none"}/>
      <path d="M7 19 C-3 19 2 8 9 9 Q18 -4 30 8 C40 7 42 20 32 19 Z" stroke="currentColor" strokeWidth="1.5" fill={filled?"#ffdf9e":"none"}/>
      {filled&&<path d="M13 13h2m4-5h2m4 5h2" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>}
     </svg>)}
    </button>
   })}
  </div>
  <output className="xp-reading" aria-live="polite">{v.length/e.cols} × {e.cols} = {v.length} muffins</output>
 </>
 const cells=shade?Array.from({length:e.size}):e.tiles
 return <>
 <div className={"xp-grid"+(shade?" xp-shade":"")} style={{"--xp-cols":e.cols}}>
 {cells.map((t,i)=>{
  const row=Math.floor(i/e.cols),col=i%e.cols,inA=e.overlap&&row<2,inB=e.overlap&&col<e.cols-1
  return <button type="button" aria-label={shade?`Row ${row+1}, column ${col+1}`:String(t)}
   className={[inA?"xp-row":"",inB?"xp-col":""].join(" ")} aria-pressed={v.includes(i)} key={i}
   disabled={solved} onClick={()=>select(i)}>
    {shade?v.includes(i)?<Check size={20}/>:null:t}
  </button>
 })}
 </div>
 <output className="xp-reading" aria-live="polite">{v.length} of {cells.length} {shade?"filled":"selected"}</output>
 </>
}
function Build({e,v,change,solved}){
 const ordered=e.kind==="order"
 return <>
 {ordered?<div className="xp-sequence">
 {Array.from({length:e.size},(_,i)=><div key={i} className={v[i]!=null?"xp-filled":""}>
  <b>{i+1}</b><span>{v[i]!=null?e.tiles[v[i]]:""}</span>
 </div>)}</div>:<div className={"xp-slots"+(e.circle?" xp-circle":"")}>
 {Array.from({length:e.size},(_,i)=><span key={i} className={v[i]!=null?"xp-filled":""}
  style={e.circle?{left:(50+44*Math.sin(2*Math.PI*i/e.size))+"%",top:(50-40*Math.cos(2*Math.PI*i/e.size))+"%"}:{}}>
  {v[i]!=null?e.tiles[v[i]]:"·"}
 </span>)}
 </div>}
 {!solved&&<>
 <div className={ordered?"xp-steps":"xp-pool"}>
 {e.tiles.map((t,i)=><button type="button" key={i} onClick={()=>change([...v,i])} disabled={v.includes(i)||v.length===e.size}>{t}</button>)}
 </div>
 <button type="button" className="xp-undo" disabled={!v.length} onClick={()=>change(v.slice(0,-1))}><Undo2 size={16}/>Undo</button>
 </>}
 </>
}
function Match({e,v,change,solved}){
 const [active,focus]=useState(null)
 function pick(i){
  if(active==null)return
  const values=v.map(x=>x===i?null:x)
  values[active]=i
  change(values)
  focus(null)
 }
 return <>
 <div className="xp-matches">
  {e.left.map((text,i)=><button type="button" key={i} disabled={solved} aria-pressed={active===i}
   onClick={()=>focus(active===i?null:i)}>
   <span>{text}</span><strong>{v[i]==null?"?":e.right[v[i]]}</strong>
  </button>)}
 </div>
 {!solved&&<>
 <p className="xp-note">{active==null?"Tap a row, then choose its partner.":"Choose a partner for the highlighted row."}</p>
 <div className="xp-pool">{e.permutation.map(i=><button type="button" className={v.includes(i)?"xp-used":""} disabled={active==null} key={i} onClick={()=>pick(i)}>{e.right[i]}</button>)}</div>
 </>}
 </>
}
function Cancel({e,v,change,solved,incorrect}){
 const [selected,choose]=useState(null)
 function toggle(i){
  if(selected==null)choose(i)
  else if(selected===i)choose(null)
  else {
   const result=cancelPair(e,v,i,selected)
   if(result)change(result)
   else incorrect()
   choose(null)
  }
 }
 const tile=i=><button type="button" aria-pressed={selected===i} disabled={solved||!v.includes(i)}
  onClick={()=>toggle(i)} className={v.includes(i)?"":"xp-removed"}>{e.tiles[i]}</button>
 return <>
 <div className={"xp-cancel"+(e.product?" xp-product":"")}>
 {[0,2,4].map(i=><React.Fragment key={i}>
  {i>0&&e.product&&<span>×</span>}
  <div>{tile(i)}{tile(i+1)}</div>
 </React.Fragment>)}
 </div>
 {!solved&&<button type="button" onClick={()=>{choose(null);change(e.initial)}} disabled={v.length===e.initial.length&&selected==null} className="xp-undo"><Undo2 size={16}/>Reset</button>}
 </>
}

function Activity({e,onSolve,onAttempt,onHint,onContext,solved=false,attempted=false}){
 const [v,set]=useState(()=>solved?e.answer:e.initial)
 const [misses,setMisses]=useState(attempted?1:0)
 const [message,say]=useState(""),[done,finish]=useState(solved),[touched,edit]=useState(false)
 const sent=useRef(solved),helped=useRef(false)
 const change=value=>{
  if(sent.current)return
  set(value);say("");edit(true)
 }
 const incorrect=()=>{
  onContext?.(snapshot(e,v,misses+1))
  if(!misses&&!attempted)onAttempt?.(e)
  setMisses(misses+1)
  say(experimentHelp(e,v,misses+1))
  edit(false)
 }
 const complete=()=>{
  if(sent.current)return
  if(correctExperiment(e,v)){
   sent.current=true;finish(true);say("")
   onSolve?.({firstTry:!misses&&!attempted,assisted:helped.current})
   return
  }
  incorrect()
 }
 const ready=touched&&(!e.size||e.kind==="shade"||v.length===e.size)&&
  (e.kind!=="match"||!v.includes(null))&&(e.kind!=="cancel"||v.length===2)
 const Widget={mark:Mark,shade:Mark,order:Build,arrange:Build,match:Match,cancel:Cancel}[e.kind]||Adjust
 return <section className="xp" aria-label="Interactive practice">
 <p className="xp-prompt">{e.prompt}</p>
 {e.picture&&<Board data={e.picture} desc={e.prompt} cls="xp-sketch"/>}
 <Widget {...{e,v,change,solved:done,incorrect}}/>
 {done?<div className="xp-correct" role="status"><Check size={20}/><span>{e.solution}</span></div>:<>
  {message&&<p className="xp-feedback" role="status">{message}</p>}
  <div className="xp-actions">
   <button type="button" className="textbtn" onClick={()=>{if(!message){helped.current=true;onHint?.(e)}say(message?"":experimentHelp(e,v,misses))}}>{message?"Hide hint":"Hint"}</button>
   <button type="button" className="primary" disabled={!ready} onClick={complete}>{misses?"Check again":"Check"}</button>
  </div>
 </>}
 </section>
}
export default function Experiment({l,seed=0,...props}){
 const e=useMemo(()=>lessonExperiment(l,seed),[l,seed])
 return <Activity key={l.topic+"-"+seed} e={e} {...props}/>
}
