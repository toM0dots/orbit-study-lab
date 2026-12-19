/** @jsx localize */
import {localize} from "../zh/i18n.js"
import Bank from "./Bank"
import {CommunityFigure} from "./Drawing"
import {evidence} from "../student.js"
import React,{useEffect,useRef,useState} from "react"
import {BookOpen,Check,ChevronLeft,ChevronRight,Lightbulb,Languages,ZoomIn,ZoomOut,X,MessagesSquare} from "lucide-react"
import {jInfo,pageNames} from "./outline.js"
import {labs} from "./models.js"
import {challenges,nearestChallenge} from "./community.js"

const zh="zh-Hans"
const full=()=>false
const key=c=>"community"+c.source.id
const target=(course,topic)=>course.items.find(l=>l.topic===topic)
const stateOf=(all,course,c)=>all[target(course,c.topic).id]?.[key(c)]||{}
function Challenge({c,lang,state,save,flip,openLesson,note}){
 const isZh=lang==="zh", words=(en,cn)=>isZh?cn:en
 const [title,problem,yes,no,why,trap,clue,reason]=c[lang]
 const [hint,show]=useState(false)
 const [retry,again]=useState(false)
 const [wrong,miss]=useState(false)
 const [redo,setRedo]=useState(0)
 const step=retry?redo:state.step||0
 const correctIndex=Number(String(c.source.id)[step+1])%2
 const answers=step?[why,trap]:[yes,no]
 const onPick=answer=>{
  const needsHelp=hint||wrong||state.review
  note(step,answer!==answers[0]?"miss":needsHelp||retry?"assisted":"pass")
  if(answer!==answers[0]){
   miss(true)
   save({...state,review:true})
   return
  }
  miss(false);show(false)
  if(retry){
   setRedo(step+1)
   if(step===1){save({step:2,review:false});again(false)}
  }else save({step:step+1,review:step===1?false:state.review})
 }
 return <section className="j-challenge" lang={isZh?zh:"en"}>
  <div className="j-topline"><span>{words("Community challenge","社区练习")}</span>
   <button onClick={flip}><Languages size={17}/>{words("中文","English")}</button>
  </div>
  <h2>{title}</h2><p className="j-task">{problem}</p>
  <CommunityFigure id={c.source.id} desc={problem} solved={step===2} zh={isZh}/>
  {step>0&&<p className="j-answer"><Check size={17}/>{yes}</p>}
  {step<2?<div key={step}>
   <h3>{step?words("Why does that happen?","为什么？"):words("Your prediction","你的预测")}</h3>
   <div className="j-choices">{[answers[correctIndex],answers[1-correctIndex]].map(ans=>
    <button key={ans} onClick={()=>onPick(ans)} aria-pressed={wrong&&ans===answers[1]}>{ans}</button>)}</div>
   <div aria-live="polite">{wrong||hint?<p className="j-tip">{wrong&&<strong>{words("Try again. ","再想想。")}</strong>}{clue}</p>:<button className="j-help" onClick={()=>{note(step,"hint");show(true);save({...state,review:true})}}><Lightbulb size={17}/>{words("Hint","提示")}</button>}</div>
  </div>:<>
   <p className="j-answer"><Check size={17}/>{why}</p>
   <p role="status" className="j-tip">{reason}</p>
   <button onClick={()=>{setRedo(0);again(true)}}>{words("Try again","再练一次")}</button>
  </>}
  <div className="j-lesson"><button onClick={openLesson}><BookOpen size={16}/>{words(labs[c.topic].title,jInfo[c.topic].cn)}<ChevronRight size={15}/></button></div>
 </section>
}
function Reader({view,setView,close,lesson,course,go,all,recordAt,coach}){
 const dialog=useRef(),paper=useRef()
 const [page,setPage]=useState(jInfo[lesson.topic].pages[0])
 const [index,setIndex]=useState(()=>nearestChallenge(lesson.topic))
 const [lang,setLang]=useState(lesson.zh?"zh":"en")
 const [zoom,setZoom]=useState(1)
 const [failed,error]=useState(false)
 const source=view==="notes"
 const num=source?page-1:index
 const size=source?pageNames.length:challenges.length
 const choose=i=>source?setPage(i+1):setIndex(i)
 const item=challenges[index], l=target(course,item.topic)
 const state=stateOf(all,course,item)
 const completed=challenges.filter(c=>stateOf(all,course,c).step===2).length
 const jump=which=>{close();if(which.id!==lesson.id)go(which)}
 useEffect(()=>{const d=dialog.current;d.showModal();return()=>d.close()},[])
 useEffect(()=>{paper.current?.scrollTo(0,0);setZoom(1);error(false)},[num,view])
 return <dialog ref={dialog} aria-label="Physics study guide" className="geometry-reader junior-reader" onCancel={close} onClick={e=>{if(e.target===dialog.current)close()}}>
  <div className="book-frame">
   <header className="book-bar">
   {full()?<div className="book-tabs">
    <button aria-pressed={source} onClick={()=>setView("notes")}>Notes</button>
    <button aria-pressed={!source} onClick={()=>setView("challenges")}>Challenges</button>
   </div>:<strong>Challenges</strong>}
   <button onClick={close} aria-label="Close physics guide"><X size={21}/></button>
   </header>
   <div className="j-picker">
    <select aria-label={source?"Page":"Challenge"} value={num} onChange={e=>choose(Number(e.target.value))}>
    {source?pageNames.map((name,i)=><option key={i} value={i}>{i+1} · {name}</option>):
     challenges.map((c,i)=><option key={key(c)} value={i}>{stateOf(all,course,c).step===2?"✓ ":""}{i+1} · {c[lang][0]}</option>)}
    </select>
    {source?<div><button aria-label="Zoom out" disabled={zoom===1} onClick={()=>setZoom(zoom-.5)}><ZoomOut size={18}/></button><button aria-label="Zoom in" disabled={zoom>=3} onClick={()=>setZoom(zoom+.5)}><ZoomIn size={18}/></button></div>:
     <span>{completed} of {size} solved</span>}
   </div>
   <div ref={paper} className="book-paper">
   {source?<div className="j-notes" key={page}>
    <div className="j-related">{course.items.filter(row=>jInfo[row.topic]?.pages.includes(page)).map(row=>
      <button key={row.id} onClick={()=>jump(row)} lang={zh}>{jInfo[row.topic].cn}<ChevronRight size={15}/></button>)}</div>
    {page===15&&<p className="j-limit">The uploaded review ends here. Printed page 16 was missing.</p>}
    {failed?<p role="alert">This page could not load. <button onClick={()=>error(false)}>Try again</button></p>:
     <div className="book-scroll"><div style={{width:(zoom*100)+"%"}} className="scan">
      <img src={"./junior/"+page+".jpg"} draggable={false} onError={()=>error(true)} alt={`Grade 9 review · page ${page} · ${pageNames[page-1]}`}/>
     </div></div>}
   </div>:<Challenge key={key(item)} c={item} {...{lang,state}} flip={()=>setLang(lang==="en"?"zh":"en")}
    note={(stage,outcome)=>coach.note(l,evidence(stage?"transfer":"idea",key(item),outcome))}
    save={s=>recordAt(l,{[key(item)]:s})} openLesson={()=>jump(l)}/>}
   </div>
   <footer className="book-foot">
    <button disabled={num===0} onClick={()=>choose(num-1)}><ChevronLeft size={16}/>Previous</button>
    <span>{num+1} / {size}</span>
    {num+1<size?<button onClick={()=>choose(num+1)}>Next<ChevronRight size={16}/></button>:<button onClick={close}>Done<Check size={17}/></button>}
   </footer>
  </div>
 </dialog>
}
export default function JuniorResources(props){
 const [view,setView]=useState(null)
 const s=jInfo[props.lesson.topic]
 return <div className="book-link junior-links">
  {full()?<button onClick={()=>setView("notes")}><BookOpen size={16}/>{props.lesson.zh?"笔记 · 第 "+s.pages[0]+" 页":<><span lang={zh}>{s.cn}</span>p. {s.pages[0]}</>}</button>:<small lang={zh}>{s.cn}</small>}
  <button onClick={()=>setView("challenges")}><MessagesSquare size={16}/>Challenges</button>
  <button lang={zh} onClick={()=>setView("bank")}><Lightbulb size={16}/>中文题库</button>
  {view==="bank"?<Bank {...props} close={()=>setView(null)}/>:view&&<Reader {...props} {...{view,setView}} close={()=>setView(null)}/>}
 </div>
}
