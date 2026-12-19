/** @jsx localize */
import {localize,Locale} from "./zh/i18n.js"
import {ShelfCoach} from "./Mira"
import {route} from "./journey.js"
import React from "react"
import {BookOpen,ChevronRight,Bookmark,ChartNoAxesColumn,LibraryBig,CheckCircle2} from "lucide-react"

export default function Shelf({courses,w,pick,chooseNav,show,coach}){
 const custom=courses.filter(c=>!c.sample)
 return <div className="shelf">
 <h1>My classes</h1>
 <section className="covers" aria-label="My classes">
 {courses.filter(c=>c.classroom).map(c=>{
  const {completed:progress,first:resume,list}=route(c,w.progress)
  return <Locale.Provider key={c.id} value={!!c.zh}><button lang={c.zh?"zh-Hans":"en"} className="cover" key={c.id} onClick={()=>pick(c)}>
   <span className={"painting cover-"+c.cover} aria-hidden="true"/>
   <span className="cover-text">
    <span className="class-name">{c.cover===0&&!c.zh?<><span className="unbroken">AP Physics C:</span> Mechanics</>:c.title}</span>
    <span className="card-detail">{progress===list.length?<><CheckCircle2 size={17}/>Complete</>:progress?progress+" of "+list.length+" complete":list.length+" lessons"+(c.cover===4?(c.zh?" · 80 道同步题":" · 80 Chinese questions"):"")}</span>
    {resume&&<span className="continue">{progress||w.last[c.id]?"Continue":"Start"} · {resume.title}</span>}
   </span>
  </button></Locale.Provider>
 })}
 </section>
 <ShelfCoach {...{w,coach,courses}}/>
 {custom.length>0&&<section className="personal"><h2>Added courses</h2>
 {custom.map(c=><button key={c.id} onClick={()=>pick(c)}><BookOpen/><span translate="no">{c.title}</span><small>{c.items.length} {c.items.length===1?"lesson":"lessons"}</small><ChevronRight/></button>)}
 </section>}
 <nav className="shelf-tools"><button onClick={chooseNav}><LibraryBig/>Course plan</button><button onClick={()=>show("saved")}><Bookmark/>Saved</button><button onClick={()=>show("progress")}><ChartNoAxesColumn/>Progress</button></nav>
 </div>
}
