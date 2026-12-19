import React,{useState,useRef,useEffect} from "react"
import {Check,ChevronDown,ChevronLeft,ChevronRight,ExternalLink,Lightbulb,RotateCcw,X} from "lucide-react"
import {jInfo} from "./outline.js"
import {related,publications} from "./reading.js"
import bank from "./bank.js"
import {evidence} from "../student.js"
import {grade} from "../practice.js"

const key=i=>"cnExercise"+i
const topics=Object.keys(bank)
const total=Object.values(bank).flat().length
const defaults={}

function Question({item,state,save,note,reviewing}){
 const [question,answer,choices,hint,explain]=item
 const input=typeof choices==="string"
 const [choice,set]=useState("")
 const [ordered]=useState(()=>{
  if(input)return []
  const values=[...choices]
  values.splice(Math.floor(Math.random()*3),0,answer)
  return values
 })
 const [miss,wrong]=useState(false),[help,setHelp]=useState(false),[retry,repeat]=useState(reviewing)
 const done=state.done&&!retry
 const [shown,show]=useState(false)
 const check=value=>{
  if(done||!value.trim())return
  const right=grade({answer,numeric:input,exact:true,unit:input?choices:undefined},value)
  set(value)
  wrong(!right)
  note(!right?"miss":state.review||help?"assisted":"pass")
  if(right){
   const review=!!(state.review||help)&&!retry||miss||help
   save({done:true,review})
   repeat(false)
  }else save({...state,review:true})
 }
 const restart=()=>{repeat(true);show(false);setHelp(false);wrong(false);set("")}
 return <div className="cn-q">
 <h2>{question}</h2>
 {done?<p className="j-answer"><Check size={18}/>正确答案　{answer}{input?" "+choices:""}</p>:
 input?<form className="check-model" onSubmit={e=>{e.preventDefault();check(choice)}}>
  <input placeholder="填入数值" aria-label="你的答案" autoComplete="off" inputMode={+answer>=0?"decimal":"text"} value={choice} onChange={e=>{set(e.target.value);wrong(false)}}/>
  <span>{choices}</span><button type="submit" className="primary" disabled={!choice.trim()}>核对</button></form>:
 <div className="j-choices">{ordered.map((v,i)=><button key={v} aria-pressed={miss&&choice===v} onClick={()=>check(v)}>
 <span>{String.fromCharCode(65+i)}</span>{v}</button>)}</div>}
 <div aria-live="polite">
 {done||shown?<p className="j-tip">{explain}</p>:miss||help?<p className="j-tip">{miss?"再想一步。":""}{hint}</p>:null}
 </div>
 <div className="cn-actions">
 {done||shown?<button onClick={restart}><RotateCcw size={15}/>{state.review?"再独立试一次":"再做一次"}</button>:<>
 {!help&&!miss&&<button className="j-help" onClick={()=>{note("hint");setHelp(true);save({...state,review:true})}}><Lightbulb size={16}/>给我提示</button>}
 {(miss||help)&&<button onClick={()=>{note("shown");show(true);save({...state,review:true})}}>看解析</button>}
 </>}
 {state.review&&<small>已加入回顾</small>}
 </div></div>
}
export default function Bank({lesson,course,all,recordAt,coach,close}){
 const dialog=useRef(),paper=useRef()
 const target=t=>course.items.find(l=>l.topic===t)
 const status=(t,i)=>all[target(t).id]?.[key(i)]||defaults
 const first=t=>Math.max(0,bank[t].findIndex((_,i)=>!status(t,i).done))
 const [t,setTopic]=useState(lesson.topic),[i,setIndex]=useState(()=>first(lesson.topic))
 const [round,reset]=useState(0),[reviewing,review]=useState(false)
 const l=target(t),state=status(t,i),index=topics.indexOf(t)
 const questions=topics.flatMap(k=>bank[k].map((_,j)=>[k,j]))
 const done=questions.filter(a=>status(...a).done).length
 const missed=questions.filter(a=>status(...a).review)
 const nextMiss=missed.find(([k,j])=>k!==t||j!==i)||missed[0]
 const select=(k,j=first(k),redo=false)=>{review(redo);setTopic(k);setIndex(j);reset(x=>x+1)}
 const nextTopic=topics[index+1]
 useEffect(()=>{const d=dialog.current;d.showModal();return()=>d.close()},[])
 useEffect(()=>{paper.current.scrollTo(0,0)},[t,i,round])
 return <dialog className="geometry-reader junior-reader cn-bank" lang="zh-Hans" ref={dialog} aria-label="中文同步练习" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
 <div className="book-frame">
 <header className="book-bar"><strong>中文同步练习</strong><span>已答对 {done} / {total}</span>
 <button aria-label="关闭练习" onClick={close}><X size={20}/></button></header>
 <div className="j-picker">
 <div className="cn-topic"><select aria-label="选择练习主题" value={t} onChange={e=>select(e.target.value)}>
 {topics.map((k,j)=><option key={k} value={k}>{j+1} · {jInfo[k].cn}　{bank[k].filter((_,n)=>status(k,n).done).length}/{bank[k].length}</option>)}
 </select><ChevronDown size={16}/></div>
 {missed.length>0&&<button onClick={()=>select(...nextMiss,true)}>回顾 {missed.length} 题</button>}
 </div>
 <div className="book-paper" ref={paper}>
 <section className="j-challenge" lang="zh-Hans">
 <div className="cn-path">{bank[t].map((_,n)=><button key={n} onClick={()=>select(t,n)} aria-label={"第 "+(n+1)+" 题"+(status(t,n).done?" · 已答对":"")} aria-current={n===i?"step":undefined}>{status(t,n).done?<Check size={16}/>:n+1}</button>)}
 <span>{i===bank[t].length-1?"计算":"选择"} · 本课第 {i+1} 题</span></div>
 <Question reviewing={reviewing} key={t+"-"+i+"-"+round} item={bank[t][i]} state={state}
  save={s=>recordAt(l,{[key(i)]:s})} note={outcome=>coach.note(l,evidence(i===3?"mixed":"transfer","cn-"+t+"-"+i,outcome))}/>
 <div className="cn-read"><h3>免费原题<span>在新标签页阅读</span></h3>
 {related[t].map(([pub,number,skill])=>{
  const [name,,url]=publications[pub]
  return <a href={url} key={pub} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer">
   <span>{skill}<small>{name} · 第 {number} 题</small></span><ExternalLink size={16}/></a>
 })}
 <p>站外阅读免费，下载可能需要登录。</p>
 </div></section>
 </div>
 <footer className="book-foot"><button disabled={!i&&!index} onClick={()=>i?select(t,i-1):select(topics[index-1],bank[topics[index-1]].length-1)}><ChevronLeft size={16}/>上一题</button>
 {i+1<bank[t].length?<button onClick={()=>select(t,i+1)}>下一题<ChevronRight size={16}/></button>:
 nextTopic?<button onClick={()=>select(nextTopic)}>下一课<ChevronRight size={16}/></button>:<button onClick={close}>完成<Check size={16}/></button>}
 </footer></div></dialog>
}
