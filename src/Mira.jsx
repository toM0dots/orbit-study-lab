/** @jsx localize */
import {localize,Locale} from "./zh/i18n.js"
import Board from "./paths/Boards"
import React,{useEffect,useState,useRef} from "react"
import {Check,ChevronRight,Clock3} from "lucide-react"
import {Sheet} from "./Modals"
import {destination} from "./journey.js"
import {evidence,profile,notice,orderedChecks,reminderActive,whenDue,parts} from "./student.js"
import {probes} from "./probes.js"
import {quickQuestion,checkChoice,observation,nextSupport} from "./diagnose.js"
import {smallerStep} from "./reasoningSteps.js"
import ProbePicture from "./ProbePicture"

const head=<img src="./plates/mira.png" width={42} height={42} className="mira-face" alt="Mira"/>
function Later({coach}){
 return <button type="button" className="later" onClick={()=>coach.later()} title="Pause reminders for today">Later</button>
}
export function ShelfCoach({courses,w,coach}){
 const saved=w.reminderFor&&courses.flatMap(c=>c.items).find(l=>l.topic&&l.id===w.reminderFor)
 const first=saved?{l:saved,state:profile(w.progress[saved.id]?.mira)}:orderedChecks(courses,w.progress,coach.now).find(x=>x.state.due)
 if(!reminderActive(w,coach.now))return <button type="button" className="manual-start textbtn" onClick={()=>coach.open()}>Quick check with Mira</button>
 return <aside className="daily" aria-label="A suggestion from Mira">
 {head}<div>
 <b>{first?(first.l.probe||probes[first.l.topic]).skill:"Not sure where to start?"}</b>
 <p>{saved?"You asked me to save this. Ready for one small step?":first?notice(first.state):"Try one question with me. It won’t affect your score."}</p>
 </div>
 <div className="daily-actions"><button className="soft" onClick={()=>coach.open(first?.l)}>{first?"Quick check":"Help me start"}</button><Later coach={coach}/></div>
 </aside>
}
export function GuideLink({l,coach,progress,rest=false,soft=false}){
 const state=profile(progress?.mira,coach.now)
 const should=coach.remind&&(rest||state.attention||state.due||soft)
 if(!should)return <button type="button" className="coach-link textbtn" onClick={()=>coach.open(l)}>I’m stuck</button>
 return <div className="gentle" role="group" aria-label="Mira’s suggestion">
 <div>{rest?"We can do just one question, or leave it for later.":state.mode==="pattern"?"Let’s find which step is getting in the way.":state.mode==="retry"?"Want to check just the tricky part?":state.due?"Want to revisit this idea?":"One small step, at your pace."}</div>
 <button type="button" className="textbtn" onClick={()=>coach.open(l,rest?"tiny":"check")}>{rest?"Just one step":"Quick check"}</button><Later coach={coach}/>
 </div>
}
export function PracticeHelp({l,coach,context,openChat,progress}){
 const attention=coach.remind&&profile(progress?.mira,coach.now).attention
 return <div className="practice-help">
 <button className="textbtn" type="button" onClick={()=>openChat({...context(),lesson:l})}>Ask Mira</button>
 <button type="button" className="textbtn" onClick={()=>coach.open(l)}>{attention?"Find the tricky step":"I’m stuck"}</button>
 </div>
}
export function LearningNotes({w,coach,courses}){
 const rows=orderedChecks(courses,w.progress,coach.now).filter(r=>r.state.last)
 if(w.miraMode==="off")return null
 return <details className="learning-notes">
 <summary>What Mira noticed{rows.length?" · "+rows.length:""}</summary>
 <p className="sub">{rows.length?"These are clues from your recent answers. You can clear a suggestion at any time.":"Try a lesson or a quick check. A hint never counts as a wrong answer."}</p>
 {rows.map(({l,c,state})=><div key={l.id} className="note-row">
  <small>{c.title} · {whenDue(state,coach.now)}</small>
  <h4>{(l.probe||probes[l.topic]).skill}</h4>
  <p>{observation(l,state)}</p>
  <details><summary>Why this suggestion?</summary>
  <ul>{state.trials.slice(-4).reverse().map((t,i)=><li key={i}>{parts[t.part]} · {t.guessed?"you guessed":t.step===true?"got the smaller step":t.step===false?"review the smaller step":t.clean?"solved independently":t.correct?"solved with support":t.miss?"needed another try":"asked for help"}</li>)}</ul></details>
  <div className="micro-actions"><button className="textbtn" onClick={()=>coach.open(l)}>Quick check</button>
  <button className="later" onClick={()=>coach.dismiss(l)}>Clear suggestion</button></div>
 </div>)}
 </details>
}

function TryOne({l,course,progress,coach,choose,leave,back,small,again,origin,previous,saved}){
 const probe=l.probe||probes[l.topic]
 const [p]=useState(()=>(saved?.p&&!!saved.zh===!!l.zh?saved.p:null)||quickQuestion(l,progress.mira,again,Math.random,previous))
 const [step]=useState(()=>smallerStep(l))
 const [clue,reveal]=useState(!!(saved?.clue||p.resume)),[result,answer]=useState(null),[value,edit]=useState("")
 const [prior]=useState(()=>profile(progress.mira))
 const [guessed,guess]=useState(false)
 const state=profile(progress.mira),source=p.authored?"check":"recheck"
 const prereq=nextSupport(l,state,course)
 const shown=useRef(null),lock=useRef(false)
 const focus=useRef(null)
 const mark=(outcome,issue)=>coach.note(l,evidence(source,p.question,outcome,issue))
 const help=()=>{
  if(!clue){reveal(true);mark("hint")}
 }
 const follow=!!(p.authored&&result&&!result.skip&&!result.right&&result.step===undefined)
 const focusFeedback=()=>requestAnimationFrame(()=>{shown.current?.focus({preventScroll:true});shown.current?.scrollIntoView({block:"nearest"})})
 const decide=choice=>{
  if(!follow)return
  const stepRight=choice==null?null:choice===step.answer
  if(stepRight!==null)mark(stepRight?"step-pass":"step-miss")
  answer({...result,step:stepRight})
  focusFeedback()
 }
 const check=(v,skip=false)=>{
  if(lock.current||!skip&&!String(v).trim())return
  lock.current=true
  const r=skip?{right:false,skip:true}:checkChoice(l,p,v)
  answer({...r,value:v})
  mark(skip?"shown":r.right?clue?"assisted":"pass":"miss",r.issue)
  focusFeedback()
 }
 useEffect(()=>{const sheet=focus.current?.closest(".sheet");if(sheet)sheet.scrollTop=0},[l.id])
 const contrast=prior.separate||prior.last&&["mixed","stretch","repair"].includes(prior.last.part)&&prior.last.miss
 const summary=result?.step===true?"You’ve got that part. "+step.why:result?.step===false?step.why:result?.right?guessed?"Let’s try one more way to check.":clue?"You used the clue.":contrast&&p.authored?"You have the idea. Check the setup on the original problem.":"That works.":result?.skip?"Here’s the idea.":result?.feedback||"Let’s look at this step."
 return <div className="try-one" ref={focus}>
 <div className="coach-title">{head}<div><small>{course.title}</small><b>{probe.skill}</b></div></div>
 {!result&&<p className="check-intro">{saved?.clue||p.resume?"Here’s where we left off.":small?"Let’s do just this one. You can stop after it.":origin?"A building block for "+origin.title+".":prior.mode==="pattern"?"Let’s check the idea on a different example.":prior.last&&prior.last.miss?"Let’s separate the idea from the calculation.":"No score. Take your time."}</p>}
 <h3>{p.question}</h3>
 {p.picture&&<figure className="practice-plate"><Board data={p.picture} desc={p.question}/></figure>}
 {follow?<p className="picked">You chose {result.value}. Let’s check one part.</p>:p.options?<div className="check-options">{p.options.map(opt=>{
  const selected=!!result&&result.value===opt,correct=!!result&&opt===p.answer
  return <button key={opt} className={correct?"fits":selected?"other":""} disabled={!!result} onClick={()=>check(opt)}>{correct&&<Check size={16}/>}{opt}</button>
 })}</div>:<form className="probe-entry" onSubmit={e=>{e.preventDefault();check(value)}}>
 <input aria-label="Your answer" placeholder={p.fraction?"Fraction or whole number":"Your answer"} inputMode={p.numeric&&+p.answer>=0?"decimal":"text"} value={value} disabled={!!result} maxLength={60} onChange={e=>edit(e.target.value)}/>
 {p.unit&&<span>{p.unit}</span>}{!result&&<button type="submit" className="primary" disabled={!value.trim()}>Check</button>}</form>}
 {p.authored&&(!l.zh||l.courseId==="middle-physics"||l.courseId==="geometry-models")&&(clue||result)&&<ProbePicture topic={l.topic}/>}
 {follow?<div className="one-decision" ref={shown} tabIndex="-1">
  <div role="status">{step.question}</div>
  <div className="check-options">{step.options.map(c=><button type="button" key={c} onClick={()=>decide(c)}>{c}</button>)}</div>
  <button className="later" onClick={()=>decide(null)}>Show me how</button>
 </div>:!result?<>{clue&&<p role="status" className="probe-hint">{p.hint}</p>}
 <div className="micro-actions">
 {!clue?<button className="textbtn" onClick={help}>I’m not sure</button>:<button className="textbtn" onClick={()=>check("",true)}>Show me how</button>}
 {coach.remind?<button className="later" onClick={()=>coach.later(l,{p,clue,small,zh:!!l.zh})}><Clock3 size={15}/>Remind me tomorrow</button>:<button className="later" onClick={()=>coach.close()}>Pause here</button>}
 </div>
 </>:<div tabIndex="-1" ref={shown} className="result-check">
 <div role="status"><b>{summary}</b>
 <p>{p.explain}</p></div>
 {result.right&&!clue&&!guessed&&<button type="button" className="later guessed" onClick={()=>{guess(true);mark("unsure")}}>I guessed</button>}
 {prereq&&!origin&&<button className="prior-step" onClick={()=>choose(prereq,{origin:l,previous:p.question,small})}>Check an earlier idea · {(prereq.probe||probes[prereq.topic]).skill}<ChevronRight size={17}/></button>}
 <div className="micro-actions">
 {origin?<button className="primary" onClick={()=>choose(origin,{again:true,previous,small})}>Back to {(origin.probe||probes[origin.topic]).skill.toLowerCase()}</button>:
 <button className="primary" onClick={()=>leave(l)}>{back?"Back to my work":"Open lesson"}</button>}
 {!origin&&<button className="textbtn" onClick={()=>choose(l,{again:true,previous:p.question,small})}>Try a new example</button>}
 </div>
 {small&&<button className="later" onClick={()=>coach.close()}>Done for today</button>}
 </div>}
 </div>
}

export function CheckIn({w,coach,courses,initial,go,home,tiny,saved}){
 const [selection,set]=useState({l:initial,index:0,saved,small:tiny||saved?.small})
 const {l,index}=selection
 const choose=(lesson,flags={})=>set(s=>({...flags,l:lesson,index:s.index+1}))
 const course=l&&courses.find(c=>c.items.some(a=>a.id===l.id))
 const leave=lesson=>!home?coach.close():go(lesson)
 return <Locale.Provider value={l?!!l.zh:home?w.language==="zh":!!courses.find(c=>c.items.some(a=>a.id===w.active))?.zh}><Sheet title={tiny?"One small step":"Quick check"} close={coach.close}>
 {l?<TryOne key={index} {...selection} progress={coach.mode==="off"?{}:w.progress[l.id]||{}} {...{course,coach,choose,leave}} back={!home}/>:
 <div className="start-check">
  <div className="coach-title">{head}<p>Pick a class. I’ll start with one question from your next lesson.</p></div>
  {courses.filter(c=>c.classroom).map(c=>{
   const target=destination(c,w.progress,w.last[c.id])
   return <button onClick={()=>choose(target,{small:true})} key={c.id}><div><b>{c.title}</b><small>{(target.probe||probes[target.topic]).skill}</small></div><ChevronRight size={17}/></button>
  })}
 </div>}
 </Sheet></Locale.Provider>
}
