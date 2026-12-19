/** @jsx localize */
import {localize} from "./zh/i18n.js"
import {data} from "./zh/catalog.js"
import {jInfo} from "./junior/outline.js"
import JuniorResources from "./junior/Resources"
import {modelInfo} from "./geometry/outline.js"
import BookButton from "./geometry/Book"
import React,{useState,useRef,useEffect} from "react"
import {Check,BookOpen,MessageCircle,AudioLines,List,Layers} from "lucide-react"
import {initialFlow,route} from "./journey.js"
import {moves,givens} from "./steps.js"
import {Formula,Listen} from "./Study"
import Evidence from "./Evidence"
import Experiment from "./Experiment"
import {GuideLink} from "./Mira"
import {evidence as signal} from "./student.js"
import {activityContext} from "./helpContext.js"
import Partner from "./Partner"
import OpeningScene from "./Scene"
import Playground from "./play/Playground"
import {labs} from "./play/physics.js"
import Method,{methods} from "./methods/Method"
import "./play/workbench.css"
import {asSpeech} from "./coach.js"

// A single thread on the page. Moving ahead reveals the next part, leaving
// the picture, given quantities and earlier reasoning available above it.
function bring(ref,focus=false){
 requestAnimationFrame(()=>{
  const el=ref.current
  if(!el||!el.getClientRects().length)return
  if(focus)el.focus({preventScroll:true})
  const frame=el.closest(".scroller")
  if(!frame)return
  const a=el.getBoundingClientRect(),b=frame.getBoundingClientRect()
  const anchor=b.top+Math.min(165,b.height*.26)
  if(a.top<b.top+12||a.bottom>b.bottom-20||a.top>b.top+b.height*.7||focus&&a.bottom>b.bottom-172)
   frame.scrollBy({top:a.top-anchor,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})
 })
}

function Beyond({course}){
 const [x,X]=useState(1)
 const kind=course.cover
 const max=[3,99,7][kind]
 const width=x/2,area=width*(4-width),before=100/x,after=100/(x+1)
 const fmt=a=>String(+a.toFixed(2))
 return <div className="beyond">
 <svg viewBox="0 0 480 145" role="img" aria-label={["A spring compressed by a moving cart.","The remaining water and the amount lost on this step.","A garden with a fixed perimeter and the matching point on the area curve. Horizontal axis in meters and vertical axis in square meters."][kind]}>
 {kind===0?<><rect x="36" y="16" width="8" height="111" rx="3" fill="#25466a"/>
 <path d={"M44 79 "+Array.from({length:25},(_,i)=>"L"+(60+(264-x*60)*i/24)+" "+(i%2?57:101)).join(" ")+ " L"+(346-x*60)+" 79"} stroke="#2561a1" strokeWidth="3.5" fill="none"/>
 <g transform={"translate("+(346-x*60)+" 45)"}><rect width="77" height="50" rx="10" fill="#e09742"/><circle cx="16" cy="58" r="9" fill="#203854"/><circle cx="61" cy="58" r="9" fill="#203854"/></g>
 <path d="M47 113 H440" stroke="#496792" strokeWidth="2"/>
 <path d={"M"+(346-x*60)+" 34 V25 H346 V34"} stroke="#bc5a1d" strokeWidth="3" fill="none"/>
 </>:kind===1?<><rect x="38" y="36" width="404" height="55" rx="5" fill="#e1eaf6"/>
 <rect x="38" y="36" width={4.04*after} height="55" fill="#2561a1"/><rect x={38+4.04*after} y="36" width={4.04*(before-after)} height="55" fill="#efa548"/>
 <text x="38" y="119" fill="#244f87" fontSize="17">Left · {fmt(after)} L</text><text x="442" y="119" textAnchor="end" fill="#904019" fontSize="17">Lost · {fmt(before-after)} L</text></>:
 <><rect x={85-16*width} y={65-16*(4-width)} width={32*width} height={32*(4-width)} fill="#b5e5d2" stroke="#126454" strokeWidth="2.8"/>
 <text x="85" y="138" textAnchor="middle" fill="#126454" fontSize="17">{width} m</text>
 <text x="150" y="70" fill="#126454" fontSize="17">{4-width} m</text>
 <g fill="none" strokeLinejoin="round" strokeWidth="2">
 <path d="M251 14 V110 H455" stroke="#193953"/>
 <path d="M251 110 Q351 -74 451 110" stroke="#235995" strokeWidth="3"/>
 <path d={`M251 ${110-23*area} H${251+50*width} V110`} stroke="#ad5316" strokeDasharray="5 5"/>
 <circle cx={251+50*width} cy={110-23*area} r="6" fill="#ad5316" stroke="white"/>
 </g>
 <g fill="#193953" fontSize="16" textAnchor="middle">
 <text x="235" y="24">4</text><text x="239" y="114">0</text>
 <text x="351" y="133">2</text><text x="450" y="133">4</text>
 </g></>}
 </svg>
 <label className="scene-slider"><span>{["Speed","Step","Width"][kind]}</span>
 <input type="range" style={{"--amt":100*(x-1)/(max-1)+"%"}} aria-valuetext={[x+" times the original speed","Step "+x,width+" meters"][kind]} aria-label={["Speed factor","Draining step","Garden width"][kind]} min="1" max={max} step="1" value={x} onChange={e=>X(+e.target.value)}/>
 <output>{[x+"×",x,x/2+" m"][kind]}</output></label>
 <p className="read-back" role="status">{[
  "Energy × "+x*x+"   ·   Compression × "+x,
  "After "+x+(x===1?" step":" steps")+", 1/"+(x+1)+" of the water remains.",
  "Area · "+x/2+" × "+(4-x/2)+" = "+area+" m²"
 ][kind]}</p>
 <details className="story-more"><summary>See the connection</summary><p>{[
 "Doubling the cart’s speed gives it four times the kinetic energy. Since the spring stores energy in proportion to compression squared, it needs twice as much travel.",
 "At step k the tank loses 100 × (1/k − 1/(k + 1)) liters. Add those losses or multiply the surviving fractions. Either way, one liter remains after 99 steps.",
 "With eight meters of fencing, the two side lengths add to four. The roots of the area curve are zero and four. Its peak lies halfway between them. A two-meter square encloses four square meters."
 ][kind]}</p></details>
 </div>
}

function Reason({l,flow,act,evidence}){
 const t=l.turns[2]
 return <div className="think">
 <h2>{t.prompt}</h2>
 <div className="possibilities">{t.choices.map((v,i)=><button key={v}
 className={flow.applied&&i===t.right?"correct-choice":flow.missed&&i!==t.right?"crossed":""}
 disabled={flow.applied||flow.missed&&i!==t.right}
 onClick={()=>act({type:"choose",correct:i===t.right})}>{flow.applied&&i===t.right&&<Check size={17}/>}{v}</button>)}</div>
 <div ref={evidence} tabIndex="-1" aria-live="polite">
 {(flow.missed||flow.applied)&&<Evidence topic={l.topic} description={l.zh?t.prompt+" "+t.explain:undefined}/>}
 {flow.applied?<p>{t.explain}</p>:flow.missed?<p className="coaching">{t.hint}</p>:null}</div>
 </div>
}

export default function Journey(props){
 const {l,course,rate,setRate,progress,all,openPlan,switchMode,openChat,notify,apply,go,hidden,coach}=props
 const {list,index,group,unitDone,finished,after,next}=route(course,all,l)
 const [seed]=useState(()=>Math.floor(Math.random()*100000)+1)
 const flow=initialFlow(progress,seed)
 if(flow.guideText&&(flow.lang||"en")!==(l.zh?"zh":"en"))
  flow.guideText=flow.retry?l.turns[flow.guide]?.hint:l.turns[flow.guide-1]?.explain
 const [focus,highlight]=useState(flow.guide)
 const solution=useRef(null),application=useRef(null),extension=useRef(null),evidence=useRef(null),guide=useRef(null)
 const used=flow.guide>=2
 const lab=labs[l.topic],method=methods[l.topic]
 const [explore,changeView]=useState(()=>!!(lab||method)&&!flow.guide&&!flow.retry&&!flow.solved&&!progress.done)
 const previewContext=useRef({}),example=useRef(null),memory=useRef(null)
 const t=(en,cn)=>l.zh?cn:en
 const switchTo=value=>{
  changeView(value)
  pause(false)
  if(!value)requestAnimationFrame(()=>{example.current?.focus({preventScroll:true})})
 }
 const action=text=><div className="discovery-actions">
  {!hidden&&!props.covered&&<Listen l={{id:l.id+"-discovery",imported:true,speechOverride:asSpeech(text),voiceName:props.voiceName}} {...{rate,setRate,notify}}/>}
  <button className="primary" onClick={()=>{
   switchTo(false)
   bring(flow.solved?extension:used?application:guide,true)
  }}>{used||flow.guide?t("Continue lesson","继续学习"):t("Try with Mira","和 Mira 一起试")}</button>
 </div>
 const activity=useRef({})
 const [paused,pause]=useState(false)
 useEffect(()=>{
  if(explore||hidden||props.covered||!coach.remind||flow.applied)return
  let timer
  const root=guide.current?.closest(".journey")
  function rearm(event){
   if(event?.target?.closest?.(".gentle"))return
   clearTimeout(timer);pause(false)
   if(!document.hidden)timer=setTimeout(()=>{
    if(!document.hidden&&!root?.querySelector(".in-session")&&!document.activeElement?.matches("input,textarea,select"))pause(true)
   },90000)
  }
  rearm()
  document.addEventListener("visibilitychange",rearm)
  root?.addEventListener("pointerdown",rearm)
  root?.addEventListener("keydown",rearm)
  return ()=>{clearTimeout(timer);document.removeEventListener("visibilitychange",rearm);root?.removeEventListener("pointerdown",rearm);root?.removeEventListener("keydown",rearm)}
 },[explore,hidden,props.covered,coach.remind,flow.applied,flow.guide,flow.solved])
 const activeProblem=used?activityContext(l,flow.seed,flow.solved):null
 const activeContext=()=>{
  if(explore)return previewContext.current
  if(flow.solved)return {turn:l.turns[2],previousTurn:l.turns[1],incorrect:flow.missed&&!flow.applied,complete:flow.applied,
   onHelp:type=>{if(!flow.applied)coach.note(l,signal("transfer",l.turns[2].prompt,type))}}
  if(used)return {problem:activeProblem,...activity.current,onHelp:noteModel}
  const turn=l.turns[flow.guide]
  return {turn,previousTurn:l.turns[flow.guide-1],incorrect:flow.retry,onHelp:type=>coach.note(l,signal(flow.guide?"guide":"idea",turn.prompt,type))}
 }
 React.useImperativeHandle(props.chatTarget,()=>activeContext)
 const offer=<GuideLink {...{l,coach,progress}} rest={paused}/>
 const noteModel=outcome=>coach.note(l,signal("model",activeProblem.key,outcome))
 const act=action=>{
  if(action.type==="reset")activity.current={}
  if(action.type==="choose")coach.note(l,signal("transfer",l.turns[2].prompt,action.correct?flow.missed?"assisted":"pass":"miss"))
  if(action.type==="solved")noteModel(action.firstTry&&!action.assisted?"pass":"assisted")
  if(action.type==="attempt")noteModel("miss")
  apply(l.id,seed,action)
  if(action.type==="solved")bring(extension,true)
  if(action.type==="choose")bring(evidence,action.correct)
 }
 const save=({index,text,retry})=>{
  if(used)return
  act({type:"guide",index,text,retry,lang:l.zh?"zh":"en"})
  if(index>=2)bring(solution,true)
 }
 useEffect(()=>{
  if(hidden||!progress.flow||flow.applied)return
  const target=flow.solved?extension.current:used?application.current:flow.guide===1?guide.current:null
  if(target){
   const token=requestAnimationFrame(()=>requestAnimationFrame(()=>{if(target.getClientRects().length)target.scrollIntoView({block:"center",behavior:"instant"})}))
   return ()=>cancelAnimationFrame(token)
  }
 },[l.id])
 const jump=()=>{act({type:"reset"});highlight(0);solution.current?.closest(".scroller")?.scrollTo({top:0})}
 const currentGroup=group?.name||l.unitGroup
 const prior=index>0?list[index-1]:null
 const isFinal=index===list.length-1
 const continuation=next
 const speech=asSpeech([l.story.insight,l.example].join(" "))
 return <div className={"journey"+(explore?(lab?" exploring":" learning-method"):"")}>
 <div className="story-top">
 <div className="story-progress"><button onClick={openPlan} aria-label="Course plan"><List size={17}/><span>{currentGroup}</span></button>
 <span className="story-position">{progress.done&&<Check className="success" size={16}/>}Lesson {index+1} of {list.length}</span></div>
 <h1>{l.title}</h1>
 {jInfo[l.topic]&&<JuniorResources coach={coach} key={l.topic} all={all} recordAt={props.recordAt} lesson={l} course={course} go={go}/>}
 {modelInfo[l.topic]&&<BookButton key={l.topic} {...{l,course,go}}/>}
 {(lab||method)&&<div className="scene-tabs discovery-tabs" role="group" aria-label={t("Lesson view","学习方式")}>
 <button aria-pressed={explore} onClick={()=>switchTo(true)}>{lab?t("Playground","自由实验"):t("Method","解题思路")}</button>
 <button aria-pressed={!explore} onClick={()=>switchTo(false)}>{t("Guided example","例题讲解")}</button>
 </div>}
 </div>
 {explore?(lab?<Playground {...{l,action}} covered={hidden||props.covered} context={previewContext} save={memory}/>:<Method {...{l,action}} context={previewContext} save={memory}/>):<>
 <div tabIndex="-1" ref={example}><p className="lead-question">{l.story.hook}</p></div>
 <OpeningScene l={l} focus={focus}/>
 {l.topic!=="pairs"&&givens[l.topic]&&<p className="measurements">{l.zh?data[l.topic]:givens[l.topic]}</p>}
 <div className="lesson-spine">
 <div ref={guide} tabIndex="-1">
 <Partner key={flow.seed} {...props} openChat={()=>openChat(activeContext())} highlight={highlight} journey={{flow,save,offer:!used?offer:null,explore:()=>bring(application,true)}}/>
 </div>
 {used&&<>
 <section ref={solution} tabIndex="-1" className="worked-story" aria-label="Worked example">
 <p className="visual-insight">{l.story.insight}</p>
 <ol className="solution-lines">{(l.work||moves[l.topic]).slice(0,3).map((step,i)=><li key={step} className={i===2?"final-line":""}>{step}</li>)}</ol>
 <div className="depth-tools">
 <details className="story-more"><summary>See the reasoning</summary>
 <p>{l.idea}</p><Formula tex={l.tex}/><p>{l.example}</p>
 {l.steps&&<details className="story-more"><summary>See the derivation</summary><p>{l.steps[0]}</p><Formula tex={l.steps[1]}/><p>{l.steps[2]}</p><Formula tex={l.steps[3]}/></details>}
 </details>
 {!hidden&&!props.covered&&<Listen l={{id:l.id+"-story",imported:true,speechOverride:speech,voiceName:props.voiceName}} {...{rate,setRate,notify}}/>}
 </div>
 </section>
 <section ref={application} className="live-try" tabIndex="-1" aria-label="Apply the idea">
 <div className="act-title">Try it yourself</div>
 <Experiment l={l} key={l.id+flow.seed} seed={flow.seed} solved={flow.solved} attempted={!!flow.triedLab}
 onHint={()=>noteModel("hint")} onContext={s=>activity.current=s} onAttempt={()=>act({type:"attempt"})} onSolve={result=>act({type:"solved",...result})}/>
 {!flow.solved&&<div className="activity-tools">{offer}<button className="textbtn" onClick={()=>openChat(activeContext())}>Ask about this problem</button></div>}
 </section>
 {flow.solved&&<section ref={extension} tabIndex="-1" aria-label="Explore a new case" className="extension-story">
 <Reason {...{l,flow,act,evidence}}/>
 {!flow.applied&&offer}
 </section>}
 {flow.applied&&<section className="end-story">
 <p className="done-note"><Check size={17}/>{finished?"Course complete":unitDone?currentGroup+" complete":"Lesson complete"}</p>
 <p className="bridge">{l.story.bridge}</p>
 {isFinal&&course.cover<3&&<Beyond course={course}/>}
 <div className="advance-actions">
 {continuation?<button className="primary" onClick={()=>go(continuation)}>{continuation===after?"Continue to ":"Return to "}{continuation.title}</button>:<button className="primary" onClick={()=>switchMode("Practice","review")}>Review the course</button>}
 {unitDone&&!finished&&<button className="textbtn" onClick={()=>switchMode("Practice","unit")}>Review this unit</button>}
 {after&&after!==continuation&&!all[after.id]?.done&&<button className="textbtn" onClick={()=>go(after)}>Next in the outline · {after.title}</button>}
 <button className="textbtn" onClick={jump}>Try again</button>
 </div></section>}
 </>}
 </div></>}
 <div className="lesson-spine">
 <nav className="story-options" aria-label="Lesson tools">
 <button onClick={()=>switchMode("Practice")}><BookOpen/>More practice</button>
 <button onClick={()=>openChat(activeContext())}><MessageCircle/>Ask Mira</button>
 <button onClick={()=>switchMode("Flashcards")}><Layers/>Flashcards</button>
 </nav>
 <div className="reading-nav">
 {prior?<button onClick={()=>go(prior)}>Previous lesson</button>:<span/>}
 <button onClick={openPlan}>Course plan</button>
 {after&&(!flow.applied||after!==continuation)?<button onClick={()=>go(after)}>Next lesson</button>:<span/>}
 </div>
 </div></div>
}
