import React,{useState,useEffect} from "react"
import {Play,Pause,RotateCcw} from "lucide-react"
import {choose,fmt,reading,initial,sample,labs} from "./physics.js"
import Stage from "./Stage"

const clamp=(value,c)=>Math.max(c.min,Math.min(c.max,value))
const blank=lab=>({values:initial(lab),phase:.42})
export default function Playground({l,context,covered,action,save}){
 const lab=labs[l.topic],t=s=>choose(s,l.zh)
 const [settings,set]=useState(()=>save.current||blank(lab))
 const {values,phase}=settings
 const [running,play]=useState(false)
 const sweep=lab.play==="sweep",control=lab.controls[0]
 const s=sample(lab,values,phase)
 const tip=t(s.tip),rule=t(s.rule),question=t(lab.question)
 const read=reading(s.values,l.zh)
 const params=lab.controls.map((c,i)=>t(c.label)+" "+(c.options?t(c.options[values[i]]):fmt(values[i])+(c.unit?" "+c.unit:""))).join(" · ")
 const base=reading(sample(lab,initial(lab)).values,l.zh)
 const changed=base!==read
 const observe=[params,changed?(l.zh?"初始读数 ":"At the start · ")+base:"",(changed?(l.zh?"现在 ":"Now · "):"")+read,tip,rule].filter(Boolean).join("\n")
 context.current={discovery:"experiment",observation:observe,problem:{question:question+" "+params,hint:tip,explain:observe}}
 function change(i,value){
  play(false)
  set(prev=>({...prev,values:prev.values.map((x,j)=>i===j?clamp(value,lab.controls[i]):x)}))
 }
 useEffect(()=>{save.current=settings},[settings])
 useEffect(()=>{
  if(covered)play(false)
  function suspend(){if(document.hidden)play(false)}
  document.addEventListener("visibilitychange",suspend)
  return ()=>document.removeEventListener("visibilitychange",suspend)
 },[covered])
 useEffect(()=>{
  if(!running||covered)return
  let token,start,last=-1
  const frame=now=>{
   start??=now
   const p=Math.min(1,phase+(now-start)/5400)
   if(now-last>26||p>=1){
    last=now
    const next=control.min+Math.round((control.max-control.min)*p/control.step)*control.step
    set(prev=>({phase:p,values:sweep?[+next.toFixed(5),...prev.values.slice(1)]:prev.values}))
   }
   if(p<1)token=requestAnimationFrame(frame)
   else play(false)
  }
  token=requestAnimationFrame(frame)
  return ()=>cancelAnimationFrame(token)
 },[running,covered])
 const [paused,mark]=useState(false)
 const toggle=()=>{
  if(running){play(false);mark(true);return}
  if(!paused||phase===1)set(prev=>({...prev,phase:0}))
  play(true);mark(false)
 }
 const reset=()=>{mark(false);play(false);set(blank(lab))}
 const adjust=(i,v)=>{mark(false);change(i,v)}
 return <>
 <p className="lead-question">{question}</p>
 <section className="lab-stage" aria-label={t("Playground|自由实验")}>
 <div className="lab-drawing">
 <Stage topic={l.topic} state={s} lab={lab} zh={l.zh} change={adjust}/>
 <div className="lab-toolbar">
 {lab.play&&<button onClick={toggle} className="lab-play" aria-label={running?t("Pause|暂停"):paused?t("Resume|继续"):t("Play|播放")}>
 {running?<Pause size={17} fill="currentColor"/>:<Play size={17} fill="currentColor"/>}</button>}
 <div className="lab-read" aria-live={running?"off":"polite"}>
 {s.values.map(([label,v,unit],i)=><div key={i}><span>{t(label)}</span><b>{fmt(v)}{unit&&<small> {l.zh&&unit==="A·turn"?"A·匝":unit}</small>}</b></div>)}
 </div>
 <button className="lab-reset" aria-label={t("Reset experiment|重置实验")} title={t("Reset experiment|重置实验")} onClick={reset}><RotateCcw size={18}/></button>
 </div></div>
 <div className="lab-controls">
 {lab.controls.map((c,i)=>{
 const word=t(c.label),val=values[i],show=fmt(val)+(c.unit?" "+(l.zh&&c.unit==="A·turn"?"A·匝":c.unit):"")
 return c.options?<div key={i} role="group" className="lab-knob" aria-label={word}>
 <span>{word}</span>
 <div className="scene-tabs">{c.options.map((option,j)=><button key={j} aria-pressed={val===j} onClick={()=>adjust(i,j)}>{t(option)}</button>)}</div>
 </div>:<label key={i} className="lab-knob"><span>{word}</span>
 <input type="range" style={{"--amt":(100*(val-c.min)/(c.max-c.min))+"%"}} aria-label={word} aria-valuetext={show} step={c.step} min={c.min} max={c.max} value={val} onChange={ev=>adjust(i,+ev.target.value)}/>
 <output>{show}</output></label>
 })}
 </div>
 <div className="lab-takeaway"><p>{tip}</p><p>{rule}</p></div>
 </section>
 {action(tip)}
 </>
}
