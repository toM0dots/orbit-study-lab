/** @jsx localize */
import {localize} from "./zh/i18n.js"
import {Locale} from "./zh/i18n"
import {displayCourses,guiding} from "./zh/catalog.js"
import {Languages} from "lucide-react"
import "./zh/course.css"
import {jInfo} from "./junior/outline.js"
import {modelInfo} from "./geometry/outline.js"
import {chapters} from "./paths/outline.js"
import {CheckIn,LearningNotes} from "./Mira"
import {useMira} from "./useMira"
import {compactWorkspace} from "./workspace.js"
import Journey from "./Journey"
import {route,units,destination,transition} from "./journey.js"
import {unitPlan} from "./pathPlan.js"
import SetPractice from "./SetPractice"
import {scoreUpdate} from "./sets.js"
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from "react-dom/client"
import {Bookmark,Check,ChevronDown,ChartNoAxesColumn,FileStack,FolderOpen,ChevronLeft,ChevronRight,Plus,Settings,X} from "lucide-react"
import {buildLesson} from "./engine"
import {classes,restoreCourses} from "./classroom"
import Shelf from "./Shelf"
import {AccountRoot,AccountDialog,AccountButton,showBilling} from "./Account"
import {openModel,unload} from "./model"
import {Learn,Practice,Flashcards} from './Study'
import {Icon} from './Graphs'
import {Import,Source,MaterialList,Saved,Settings as Prefs} from './Modals'
import {Tutor} from './Tutor'
import "./style.css"
import "./visual.css"
import "./classes.css"
import "./journey.css"
import "./mentor.css"
import "./geometry/geometry.css"
import "./junior/course.css"
const defaults=()=>({courses:restoreCourses(),active:classes[0].items[0].id,progress:{},theme:"system",rate:1,last:{},cfg:{a:45,v:20}})

function CourseList({languageButton,courses,course,l,w,go,pick,close,show,mode,switchMode,toClasses}){
 const [choice,setChoice]=useState(course.id)
 const selected=courses.find(c=>c.id===choice)||course
 const {first,completed,list}=route(selected,w.progress)
 const last=selected.items.find(x=>x.id===w.last[selected.id])
 const groups=selected.classroom?units(selected):[]
 function row(a){
 const i=selected.items.indexOf(a)
 return <button key={a.id} className={"nav-item topic "+(mode!=="Home"&&a.id===l.id?"selected":"")} aria-current={mode!=="Home"&&a===l?"page":undefined} onClick={()=>go(a)}>
 <span className="number">{w.progress[a.id]?.done?<Check size={16} aria-label="Complete"/>:i+1}</span>
 <span className="name" translate="no">{a.title}{!a.zh&&jInfo[a.topic]&&<small className="model-cn" lang="zh-Hans">{jInfo[a.topic].cn}</small>}{!a.zh&&modelInfo[a.topic]&&<small className="model-cn" lang="zh-Hans">{modelInfo[a.topic].cn}</small>}</span>{w.progress[a.id]?.needsReview&&<small className="pending">Review</small>}
 </button>
 }
 const ref=useRef()
 useEffect(()=>{const d=ref.current;d.showModal();return()=>d.close()},[])
 return <dialog className="library" aria-label="Course plan" ref={ref} onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
 <div className="nav">
 <div className="brand"><button className="textbtn" onClick={toClasses}>My classes</button><Icon label="Close courses" onClick={close}><X/></Icon></div>
 <Locale.Provider value={selected.classroom?!!selected.zh:w.language==="zh"}><div className="nav-scroll" key={selected.id}><h2 className="plan-heading">Course plan</h2>
 <label className="selectWrap"><select value={selected.id} aria-label="Choose course" onChange={e=>setChoice(e.target.value)}>{courses.map(c=><option key={c.id} value={c.id} translate="no">{c.title}</option>)}</select><ChevronDown size={17}/></label>
 {selected.classroom&&languageButton(selected,true)}
 {selected.classroom&&<div className="path-status">
 <div className="between"><span>{completed} of {list.length} complete</span><div className="meter"><i style={{width:100*completed/list.length+"%"}}/></div></div>
 {first&&<button className="plan-resume" onClick={()=>go(first)}>{completed||w.last[selected.id]?"Continue":"Start"} · {first.title}</button>}
 {last&&last!==first&&<button className="plan-last" onClick={()=>go(last)}>Last opened · {last.title}</button>}
 </div>}
 <section aria-label={groups.length?"Units":"Lessons"}>
 {groups.map((g,index)=>{
  const done=g.items.filter(a=>w.progress[a.id]?.done).length
  const active=mode!=="Home"&&selected.id===course.id&&g.items.some(a=>a.id===l.id)
  return <details className="unit-block" key={g.name} open={active}>
   <summary><span>{g.name}</span><small>{done} / {g.items.length}</small><ChevronDown size={16}/></summary>
   <p>{selected.zh?guiding[selected.cover][index]:unitPlan[selected.id]?.[index]}</p>
   {g.items.map(a=><React.Fragment key={a.id}>
    {chapters[selected.id]?.[a.topic]&&<h3>{a.chapter||chapters[selected.id][a.topic]}</h3>}
    {row(a)}
   </React.Fragment>)}
  </details>
 })}
 {selected.classroom&&selected.items.some(a=>a.imported)&&<h3 className="unit-name">Added materials</h3>}
 {selected.items.filter(a=>!selected.classroom||!a.topic).map(row)}
 </section>
 {selected===course&&mode!=="Home"?<section className="course-tools">
 {["Learn","Practice","Flashcards"].map(m=><button key={m} className="nav-item" aria-pressed={mode===m} onClick={()=>{if(m!==mode)switchMode(m);close()}}>{m==="Learn"?"Read lesson":m}</button>)}
 </section>:<button className="textbtn" onClick={()=>pick(selected)}>Open course</button>}
 </div></Locale.Provider>
 <div className="under">
 <button className="nav-item" onClick={()=>{close();show("files",selected)}}><FolderOpen/>Materials</button>
 <button className="nav-item" onClick={()=>{close();show("saved")}}><Bookmark/>Saved</button>
 <button className="nav-item" onClick={()=>{close();show("progress")}}><ChartNoAxesColumn/>Progress</button>
 <button className="nav-item" onClick={()=>{close();show("settings")}}><Settings/>Settings</button></div>
 </div>
 </dialog>
}
function App({initial,persistent,space,swap,initialNotice}){
 const [w,W]=useState(()=>initial?{...defaults(),...initial,courses:restoreCourses(initial.courses)}:defaults()),[mode,setMode]=useState("Home")
 const [modal,M]=useState(()=>space.openAccount||showBilling()?{type:"account"}:null),[notification,N]=useState(persistent?"":"Private session. Progress can’t be saved in this browser.")
 const [nav,toggleNav]=useState(false),[chat,toggleChat]=useState(false),[drop,D]=useState(false)
 const [model,updateModel]=useState("off"),[modelNote,mNote]=useState("")

 const prior=useRef({w,compact:compactWorkspace(w)}),resetting=useRef(false)
 const lessonChat=useRef(),exerciseChat=useRef()
 const timeout=useRef(),main=useRef(),position=useRef(0),token=useRef(0)
 const courses=React.useMemo(()=>displayCourses(w),[w.courses,w.language,w.languages]),course=courses.find(c=>c.items.some(i=>i.id===w.active))||courses[0]
 const l=course.items.find(a=>a.id===w.active)||course.items[0],idx=course.items.indexOf(l)
 const progress=w.progress[l.id]||{}
 const patch=o=>W(prev=>({...prev,...o}))
 const notify=s=>{clearTimeout(timeout.current);N(s);timeout.current=setTimeout(()=>N(""),4200)}
 const recordAt=(target,value)=>W(prev=>({...prev,progress:{...prev.progress,[target.id]:{...prev.progress[target.id],...value}}}))
 const record=value=>recordAt(l,value)
 const apply=(id,seed,action)=>W(prev=>({...prev,progress:{...prev.progress,[id]:transition(prev.progress[id],seed,action)}}))
 const onGrade=(id,right,review,missedEarlier)=>W(prev=>({...prev,progress:scoreUpdate(prev.progress,id,right,review,missedEarlier)}))
 const [practiceKind,openDrill]=useState("lesson")
 const close=()=>M(null)
 const source=lesson=>M({type:"source",lesson})
 const add=(dest="new",files=[])=>M({type:"add",dest,files})

 const filesCourse=modal?.course||course
 const show=(type,course)=>M({type,course})
 const home=mode==="Home"
 const isZh=home||!course.classroom?w.language==="zh":!!course.zh
 useEffect(()=>{document.documentElement.lang=isZh?"zh-Hans":"en"},[isZh])
 const languageButton=(selected,plan=false)=>{
  const current=selected?!!selected.zh:w.language==="zh",next=current?"en":"zh"
  const caption=selected?(current?"本课程语言":"Course language"):(current?"切换所有课程语言":"Switch all courses to")
  const value=current?"English":"中文"
  return <button className="lang-pick" aria-label={caption+(selected?" · ":" ")+value} title={caption+(selected?" · ":" ")+value}
    onClick={()=>{if(selected)patch({languages:{...w.languages,[selected.id]:next}})
      else patch({language:next,languages:{}})}}>
    <Languages size={17}/>{plan&&<span>{caption} · </span>}<span lang={next==="zh"?"zh-Hans":"en"}>{value}</span>
  </button>
 }
 const toClasses=()=>{close();toggleNav(false);toggleChat(false);position.current=0;switchMode("Home")}
 const switchMode=(m,practiceMode)=>{
   if(m==="Practice")openDrill(practiceMode||"lesson")
   if(mode==="Learn"&&m!=="Learn"&&m!=="Home")position.current=main.current?.scrollTop||0
   setMode(m)
   requestAnimationFrame(()=>{
    if(!main.current)return
    main.current.scrollTo(0,m==="Learn"?position.current:0)
    main.current.focus({preventScroll:true})
   })
 }
 const startLesson=()=>{
   position.current=0
   switchMode("Learn");close();toggleNav(false);toggleChat(false)
 }
 const go=lesson=>{
  const parent=courses.find(c=>c.items.some(i=>i.id===lesson.id))
  if(!parent)return
  patch({active:lesson.id,last:{...w.last,[parent.id]:lesson.id}})
  startLesson()
 }
 const pick=c=>go(destination(c,w.progress,w.last[c.id]))
 const chooseNav=()=>{toggleChat(false);toggleNav(true)}
 const chooseChat=(context={})=>{toggleNav(false);toggleChat(context?.nativeEvent?{}:context)}
 const coach=useMira({w,W,M,close,toggleNav,toggleChat,notify})
 const chatLesson=chat?.lesson||l
 const chatCourse=chat?.lesson?courses.find(c=>c.items.some(x=>x.id===chatLesson.id))||course:course
 useEffect(()=>{
  const action=e=>{
   if(home||modal||nav||document.querySelector('.graph-sheet[open]'))return
   if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="j"){e.preventDefault()
    if(chat)toggleChat(false)
    else chooseChat((mode==="Practice"?exerciseChat:mode==="Learn"?lessonChat:null)?.current?.()||{})
   }
  }
  window.addEventListener("keydown",action)
  return()=>window.removeEventListener("keydown",action)
 })
 useEffect(()=>{
  document.documentElement.dataset.theme=w.theme
  if(!persistent)return
  // Commit immediately, including the last action before the tab is hidden.
  // Course text and visuals are restored from the built-in catalog on load.
  const previous=prior.current
  if(previous.w===w)return
  const compact=compactWorkspace(w,previous.w,previous.compact)
  const before=resetting.current?null:previous.compact
  resetting.current=false
  prior.current={w,compact}
  space.save(compact,before).catch(()=>{
   if(prior.current.w===w)prior.current=previous
   notify("Storage is full or unavailable. Changes may not be saved.")
  })
 },[w])
 function done({dest,title,items,skipped}){
  let next=[...w.courses],id=dest==="new"?crypto.randomUUID():dest
  if(dest==="new")next.push({id,title,items,icon:"course"})
  else next=next.map(c=>c.id===dest?{...c,items:[...c.items,...items]}:c)
  patch({courses:next,active:items[0].id,last:{...w.last,[id]:items[0].id}})
  startLesson()
  if(skipped)notify("Skipped "+skipped+" unreadable "+(skipped===1?"page.":"pages."))
 }
 function revise(lesson,text){
  const item=buildLesson({text,unit:lesson.unit,page:lesson.page},lesson.source,lesson.id)
  if(!item)return
  if(lesson.image)item.image=lesson.image
  const updated=w.courses.map(c=>({...c,items:c.items.map(i=>i.id===lesson.id?item:i)}))
  const progress={...w.progress,[lesson.id]:{saved:w.progress[lesson.id]?.saved}}
  patch({courses:updated,progress,active:lesson.id})
  startLesson();notify("Source and lesson updated.")
 }
 function remove(name){
  const course=filesCourse
  if(!name&&course.sample)return
  const removed=course.items.filter(i=>!i.topic&&(!name||i.source===name)).map(l=>l.id)
  const next=w.courses.map(c=>c.id===course.id?{...c,items:c.items.filter(l=>!removed.includes(l.id))}:c).filter(c=>c.items.length)
  const progress=Object.fromEntries(Object.entries(w.progress).filter(([id])=>!removed.includes(id)).map(([id,p])=>[id,{...p,history:p.history?.filter(h=>!removed.includes(h.id))}]))
  patch({progress,courses:next,active:removed.includes(l.id)?(next.find(c=>c.id===course.id)?.items[0]?.id||classes[0].items[0].id):l.id})
  startLesson();notify("Removed from this browser.")
 }
 async function enable(device,file){
  const t=++token.current
  updateModel("loading");mNote(device==="cpu"?"Starting compact model…":"Checking graphics support…")
  try{const loaded=await openModel(x=>{if(t===token.current)mNote(x)},device,file);if(t===token.current){mNote(loaded+" is ready in this tab.");updateModel("ready");notify("Local AI is ready.")}}
  catch(e){if(t===token.current){updateModel("off");mNote(e.message+" Study mode is still available.");notify("Local AI couldn’t start. See Settings for details.")}}
 }
 function disable(){++token.current;unload();updateModel("off");mNote("")}

 const tabProps={l,progress,record,source,notify,switchMode,cfg:progress.launch||(l.kind==="projectile"&&l.initial)||{a:45,v:20}}
 const onFile=e=>e.dataTransfer.types.includes("Files")&&!document.querySelector("dialog[open]")
 return <Locale.Provider value={isZh}><div className="shell" onDragOver={e=>{if(onFile(e)){e.preventDefault();D(true)}}} onDragLeave={e=>{if(!e.relatedTarget)D(false)}} onDrop={e=>{if(onFile(e)){e.preventDefault();D(false);add("new",[...e.dataTransfer.files])}}}>
 {drop&&<div className="dropzone"><FileStack size={42}/>Drop course materials</div>}

 {nav&&<CourseList languageButton={languageButton} {...{courses,course,l,w,go,pick,show,mode,switchMode,toClasses}} close={()=>toggleNav(false)}/>}
 <main>
 <header className="topbar">
 <div className="brandgroup">
 <button className="wordmark" aria-label="My classes" title="My classes" onClick={toClasses}><img width="35" height="35" src="./orbit.svg" alt=""/>Orbit</button>
 {!home&&<button className="subject" onClick={chooseNav} aria-label={course.title} title="Choose lesson"><span translate="no">{course.cover===0&&!course.zh?<>AP Physics C<span className="wide-title">: Mechanics</span></>:course.title}</span><ChevronDown size={15}/></button>}
 </div>
 <div className="header-tools">
 {!home&&l.topic&&mode==="Learn"&&<button className="header-practice" onClick={()=>switchMode("Practice")}>Practice</button>}
 {(home||course.classroom)&&languageButton(home?null:course)}
 <button className="import-trigger" aria-label="Add materials" onClick={()=>add(home?"new":course.id)}><Plus size={18}/><span>Add materials</span></button>
 {home?<Icon label="Settings" onClick={()=>show("settings")}><Settings/></Icon>:<Icon label={progress.saved?"Remove bookmark":"Bookmark lesson"} cls={progress.saved?"accent":""} onClick={()=>record({saved:!progress.saved})}><Bookmark fill={progress.saved?"currentColor":"none"}/></Icon>}
 {home&&<AccountButton space={space} zh={isZh} open={()=>show("account")}/>}
 </div>
 </header>
 <div ref={main} tabIndex={-1} className="scroller">
 {home?<Shelf {...{courses,w,pick,chooseNav,show,coach}}/>:<React.Fragment key={l.id+"-"+isZh+"-"+l.text.length}>
 {l.topic?<article hidden={mode!=="Learn"} className="lesson journey-page">
 <Journey recordAt={recordAt} chatTarget={lessonChat} {...tabProps} {...{go,course,model,apply,coach}} all={w.progress} voiceName={w.voiceName} openPlan={chooseNav} openChat={chooseChat} hidden={mode!=="Learn"} covered={!!(modal||nav||chat||mode!=="Learn")} rate={w.rate} setRate={rate=>patch({rate})}/>
 </article>:mode==="Learn"&&<article className="lesson illustrated">
 <div className="folio">
 {course.items.length>1&&<Icon label="Previous lesson" disabled={!idx} onClick={()=>go(course.items[idx-1])}><ChevronLeft/></Icon>}
 <button className="place" onClick={chooseNav}>Lesson {idx+1} of {course.items.length}</button>
 {course.items.length>1&&<Icon label="Next lesson" disabled={idx===course.items.length-1} onClick={()=>go(course.items[idx+1])}><ChevronRight/></Icon>}
 </div>
 <Learn {...tabProps} setCfg={launch=>record({launch})} course={course} model={model} voiceName={w.voiceName} openChat={chooseChat} covered={!!(modal||nav||chat)} rate={w.rate} setRate={rate=>patch({rate})}/>
 </article>}
 {mode!=="Learn"&&<article key={mode} className="lesson review">
 <button className="textbtn back-link" onClick={()=>switchMode("Learn")}>Back to lesson</button>
 {mode==="Practice"?(l.topic?<SetPractice recordAt={recordAt} chatTarget={exerciseChat} {...tabProps} {...{course,go,onGrade,practiceKind,coach}} openChat={chooseChat} all={w.miraMode==="off"?Object.fromEntries(Object.entries(w.progress).map(([id,{mira,...p}])=>[id,p])):w.progress}/>:<Practice {...tabProps}/>):<Flashcards {...tabProps}/>}
 </article>}
 </React.Fragment>}
 </div>
 </main>
 {modal?.type==="account"&&<AccountDialog {...{space,initialNotice,close}} zh={isZh} swap={profile=>swap(!profile.initial&&profile.name?{...profile,initial:{...defaults(),language:w.language}}:profile)}/>}
 {modal?.type==="check"&&<CheckIn {...{w,courses,coach,go,home}} initial={modal.lesson} tiny={modal.tiny} saved={modal.saved}/>}
 {chat&&<Tutor key={chatLesson.id} {...tabProps} l={chatLesson} progress={w.progress[chatLesson.id]||{}} record={v=>recordAt(chatLesson,v)} coach={coach} context={chat} rate={w.rate} setRate={rate=>patch({rate})} course={chatCourse} close={()=>toggleChat(false)} mode={model} settings={()=>show("settings")}/>}

 {modal?.type==="add"&&<Import courses={courses} initial={modal.files} destination={modal.dest} done={done} close={close}/>}
 {modal?.type==="source"&&<Source revise={revise} l={modal.lesson} go={go} close={close} view={()=>show("files")}/>}
 {modal?.type==="files"&&<MaterialList course={filesCourse} close={close} source={source} add={()=>add(filesCourse.id)} del={remove} rename={title=>{patch({courses:w.courses.map(c=>c.id===filesCourse.id?{...c,title}:c)});M({type:"files",course:{...filesCourse,title}});notify("Course renamed.")}}/>}
 {(modal?.type==="saved"||modal?.type==="progress")&&<Saved notes={<LearningNotes {...{courses,w,coach}}/>} courses={courses} progress={w.progress} go={go} report={modal.type==="progress"} close={close}/>}
 {modal?.type==="settings"&&<Prefs coach={coach} close={close} voiceName={w.voiceName} setVoice={voiceName=>patch({voiceName})} notify={notify} theme={w.theme} change={theme=>patch({theme})} model={model} modelNote={modelNote} enable={enable} disable={disable} reset={()=>{disable();resetting.current=true;W(defaults());toClasses();notify("Workspace reset.")}}/>}
 {notification&&<div role="status" className="toast" onClick={()=>N("")}>{notification}</div>}
 </div></Locale.Provider>
}
const root=createRoot(document.getElementById("root"))
root.render(<AccountRoot App={App}/>)
