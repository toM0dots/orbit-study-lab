/** @jsx localize */
import {localize} from "../zh/i18n.js"
import {exercise} from "../zh/practice.js"
import {readerHint} from "./hints.js"
import React,{useState,useEffect,useRef} from "react"
import {BookOpen,ChevronLeft,ChevronRight,Check,Flag,Search,ZoomIn,ZoomOut,X,Lightbulb,FileText,ChevronDown} from "lucide-react"
import {grade} from "../practice.js"
import {models,companion,geometryModels} from "./models.js"
import {modelInfo,sectionOf,sections,bookTitle} from "./outline.js"
import {titles} from "./titles.js"
import {segments} from "./index.js"
import Board from "../paths/Boards"

const key="orbit-models-1/"
const load=(k,fallback={})=>{try{return JSON.parse(localStorage.getItem(key+k))??fallback}catch{return fallback}}
const all=Array.from({length:520},(_,i)=>i+1)
const sourceCount=Object.keys(segments).length
const lang="zh-Hans"
const pageName=p=>p<=21?"Front matter "+p:"Page "+(p-21)
function Page({p,box}){
 const [failed,retry]=useState(false),[loaded,show]=useState(false)
 const [page,top,bottom,h]=box||[]
 if(failed)return <p role="alert">{pageName(p)} couldn’t load. <button onClick={()=>retry(false)}>Try again</button></p>
 // Scans remain intact. A viewport isolates the selected question. Full page restores the margins.
 const props=box?{aspectRatio:`1330/${bottom-top}`}:undefined
 return <div className="scan" style={props} aria-busy={!loaded}>
 {!loaded&&<small role="status">Loading {pageName(p).toLowerCase()}…</small>}
 <img onLoad={()=>show(true)} onError={()=>retry(true)} src={"./models/"+p+".webp"} draggable={false}
  alt={box?`Original question on printed page ${page}`:pageName(p)+" · "+bookTitle}
  style={box?{width:(1587/1330*100)+"%",marginLeft:"-10.25%",transform:`translateY(-${100*top/h}%)`}:undefined}/>
 </div>
}
function Exercise({s,n,solved,onPass,lesson}){
 const [value,type]=useState(""),[hint,setHint]=useState(false),[result,feedback]=useState("")
 const j=n-s.start
 const p=lesson?.zh?exercise(lesson,3+Math.floor(j/2),j%2===1):companion(s.topic,n)
 const done=result==="correct"
 function check(e){
  e.preventDefault()
  if(!value.trim()||done)return
  if(grade(p,value)){feedback("correct");onPass()}
  else feedback("again")
 }
 return <form onSubmit={check} className="paired">
  <h3>{p.question}</h3>
  <Board data={p.picture} desc={p.question} cls="question-figure"/>
  {done?<div className="checked-model" role="status"><Check size={19}/><p>{p.explain}</p></div>:<>
   <div className="check-model"><input type="text" aria-label="Your answer" placeholder="Your answer" autoComplete="off" value={value} onChange={e=>{type(e.target.value);feedback("")}}/>
   <button type="submit" className="primary" disabled={!value.trim()}>Check</button>
   <button type="button" onClick={()=>setHint(!hint)}>{hint?"Hide hint":"Hint"}</button></div>
   {result==="again"&&<p role="status">Try again. {lesson?.probe?.misconception||geometryModels[s.topic].probe.misconception}</p>}
   {hint&&<p>{p.hint}</p>}
   {solved&&!result&&<small>Previously solved · Try again anytime</small>}
  </>}
 </form>
}

function FindProblem({records,n,select,zh}){
 const [q,query]=useState(""),[filter,choose]=useState("all")
 const text=q.trim().toLowerCase().replace(/^#/,"")
 const matches=all.filter(i=>{
  if(filter==="review"&&!records[i]?.review)return false
  if(filter==="pending"&&(!segments[i]||records[i]?.solved))return false
  if(!text)return true
  if(/^\d{1,3}$/.test(text))return i===Number(text)
  const s=sectionOf(i)
  return [s.cn,models[s.topic].title,titles[i]||"Orbit bonus"].join(" ").toLowerCase().includes(text)
 })
 const groups=sections.map(s=>[s,matches.filter(i=>i>=s.start&&i<=s.end)]).filter(([,rows])=>rows.length)
 return <div className="book-index">
 <p lang={lang} className="book-name">{bookTitle}</p>
 <div className="book-finder"><Search size={18}/><input aria-label="Find a problem" placeholder="Number, topic or keyword" autoFocus value={q} onChange={e=>query(e.target.value)}
 onKeyDown={e=>{if(e.key==="Enter"&&matches.length)select(matches[0])}}/>
 <select value={filter} onChange={e=>choose(e.target.value)} aria-label="Filter problems"><option value="all">All</option><option value="review">Flagged</option><option value="pending">Unsolved</option></select></div>
 {!matches.length&&<p>{filter==="review"?"Flag a problem to find it here.":"No problems match that search."}</p>}
 {groups.map(([s,rows])=><section key={s.topic}>
 <h3>{s.index} · {!zh&&models[s.topic].title} <span lang={lang}>{s.cn}</span></h3>
 <div className="book-grid">{rows.map(i=>{
  const checked=segments[i]?records[i]?.solved:records[i]?.passed
  return <button key={i} className={checked?"is-solved":""} aria-current={i===n?"true":undefined}
   aria-label={`Problem ${i} ${titles[i]||"Orbit bonus"}${checked?", solved":""}${records[i]?.review?", flagged":""}`}
   onClick={()=>select(i)}>{i}{!segments[i]&&"*"}{records[i]?.review?<Flag size={11}/>:checked?<Check size={12}/>:null}</button>
 })}</div>
 </section>)}
 <p>* Orbit bonus for numbers skipped in the student edition.</p>
 </div>
}

function Reader({l,course,close,go,updated}){
 const start=modelInfo[l.topic]
 const [n,pick]=useState(()=>{const last=load("last/"+l.topic,start.start);return sectionOf(last)===start?last:start.start})
 const [records,setRecords]=useState(()=>load("progress"))
 const [view,switchView]=useState("problem"),[p,setPage]=useState(1),[zoom,scale]=useState(1)
 const [hint,reveal]=useState(false),[error,warn]=useState(false)
 const dialog=useRef(),paper=useRef()
 const s=sectionOf(n),model=models[s.topic],parts=segments[n],record=records[n]||{}
 const inBook=view==="page",search=view==="index",practice=view==="practice"||(!parts&&!search&&!inBook)
 const from=parts?.[0][0],count=Object.values(records).filter(r=>r.solved).length
 const save=(k,v)=>{try{localStorage.setItem(key+k,JSON.stringify(v))}catch{warn(true)}}
 function mark(changes){
  const updatedRecord={...record,...changes}
  const allRecords={...records,[n]:updatedRecord}
  setRecords(allRecords);save("progress",allRecords)
  updated(allRecords)
 }
 function link(i,mode="problem"){
  if(!sectionOf(i))return
  pick(i);save("last/"+sectionOf(i).topic,i)
  switchView(mode);reveal(false)
 }
 function full(page){
  if(page<1||page>244)return
  setPage(page);switchView("page")
 }
 useEffect(()=>{const d=dialog.current;d.showModal();return()=>d.close()},[])
 useEffect(()=>{paper.current?.scrollTo(0,0)},[n,view,p])
 const forward=i=>inBook?full(p+i):link(n+i,view==="practice"?"practice":"problem")
 const lesson=course.items.find(x=>x.topic===s.topic)
 const next=()=>{close();if(lesson&&s.topic!==l.topic)go(lesson)}
 const first=inBook?p===1:n===1,last=inBook?p===244:n===520
 return <dialog aria-label="Geometry problem book" ref={dialog} className="geometry-reader" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
 <div className="book-frame">
 <header className="book-bar">
 <button aria-label={search?"Back to problem":"Find problems"} title="Find problems" className="book-search" onClick={()=>switchView(search?"problem":"index")}>
 {search?<ChevronLeft size={18}/>:<Search size={17}/>}{search?"Back":"Find"}</button>
 {!search?<div className="book-count">
 <button aria-label={inBook?"Previous page":"Previous problem"} disabled={first} onClick={()=>forward(-1)}><ChevronLeft size={20}/></button>
 {inBook?<select aria-label="Choose a page" value={p} onChange={e=>full(+e.target.value)}>{Array.from({length:244},(_,i)=><option key={i} value={i+1}>{pageName(i+1)}</option>)}</select>:
 <button onClick={()=>switchView("index")} aria-label={`Problem ${n}, choose a problem`}>Problem {n}<ChevronDown size={15}/></button>}
 <button aria-label={inBook?"Next page":"Next problem"} disabled={last} onClick={()=>forward(1)}><ChevronRight size={20}/></button></div>:<strong>Problem index</strong>}
 <button aria-label="Close problem book" onClick={close}><X size={20}/></button>
 </header>
 <div className="book-paper" ref={paper}>
 {search?<FindProblem zh={l.zh} {...{records,n}} select={i=>link(i)}/>:<>
 {!inBook?<div className="book-caption">
 <div className="book-source"><span lang={lang}>{s.cn}</span> <span>·</span> {parts?`p. ${from}${parts.length>1?"–"+parts[1][0]:""}`:"Orbit bonus"}</div>
 {parts?<div className="book-tabs"><button aria-pressed={!practice} onClick={()=>switchView("problem")}>Original</button>
 <button aria-pressed={practice} onClick={()=>switchView("practice")}>Guided practice</button></div>:<p>The book skips {n}. Try this Orbit problem instead.</p>}</div>:
 <div className="book-caption"><span lang={lang}>{bookTitle}</span><button onClick={()=>link(n)}>Back to #{n}</button></div>}
 {practice?<Exercise lesson={lesson} key={n} {...{n,s}} solved={record.passed} onPass={()=>mark({passed:true})}/>:<>
 <div className="book-scroll" key={n+"-"+p+"-"+view}>
 <div className="book-print" style={{width:100*zoom+"%"}}>
 {inBook?<Page p={p}/>:parts.map(box=><Page key={box[0]} p={box[0]+21} box={box}/>)}
 </div></div>
 <div className="book-utilities">
 {!inBook&&<button aria-expanded={hint} onClick={()=>reveal(!hint)}><Lightbulb size={17}/>Model hint</button>}
 {!inBook&&<button onClick={()=>full(from+21)}><FileText size={16}/>Full page</button>}
 <button aria-label="Zoom out" disabled={zoom<=1} onClick={()=>scale(zoom-.5)}><ZoomOut size={19}/></button>
 <button aria-label="Zoom in" disabled={zoom>=3} onClick={()=>scale(zoom+.5)}><ZoomIn size={19}/></button></div>
 {!inBook&&hint&&<div className="book-hint" role="status"><p lang={lang}>{readerHint(n)[0]}</p>{!l.zh&&<p>{readerHint(n)[1]}</p>}</div>}
 {!inBook&&<details className="book-notes"><summary>My working{record.note?" · Saved":""}</summary>
 <textarea value={record.note||""} placeholder="What have you tried? What still feels unclear?" rows={4} maxLength={4500} onChange={e=>mark({note:e.target.value})} aria-label="Notes on this problem"/></details>}
 </>}
 <div className="book-credit"><button onClick={next}>Study · {lesson?.title||model.title}</button>
 <button onClick={()=>full(2)}>{l.zh?"图书目录":"Book contents"}</button></div>
 </>}
 </div>
 {error&&<p role="alert">Storage unavailable. Changes will last until this reader closes.</p>}
 <footer className="book-foot">
 <span aria-live="polite">{count} / {sourceCount} solved</span>
 {!search&&!inBook&&<><button aria-label="Flag for review" title="Flag for review" aria-pressed={!!record.review} onClick={()=>mark({review:!record.review})}><Flag size={18} fill={record.review?"currentColor":"none"}/></button>
 {!practice&&<button aria-pressed={!!record.solved} onClick={()=>mark({solved:!record.solved})}><Check size={17}/>{record.solved?"Solved":"Mark solved"}</button>}
 {last?<button className="primary" onClick={()=>switchView("index")}>Index</button>:<button className="primary" onClick={()=>forward(1)}>Next <ChevronRight size={16}/></button>}</>}
 {(search||inBook)&&<button className="primary" onClick={()=>link(n)}>Return to #{n}</button>}
 </footer>
 </div>
 </dialog>
}
export default function BookButton(){return null}
