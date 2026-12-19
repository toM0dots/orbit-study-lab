/** @jsx localize */
import {localize} from "./zh/i18n.js"
import React,{useState,useRef,useEffect,useMemo} from "react"
import {Mic,Square,AudioLines,Send,Volume2,VolumeX,Pause,Play,MessagesSquare,X,RotateCcw,Keyboard} from "lucide-react"
import {Icon} from "./Graphs"
import {useListen} from "./device"
import {useMicrophone} from "./microphone"
import {asksForExplanation} from "./retrieval.js"
import {reflection,observation} from "./diagnose.js"
import {interest,evidence} from "./student.js"
import {guideIssue} from "./misconceptions.js"
import {asSpeech,lessonTurns,respond,brief,evaluateTurn} from "./coach"
import {generate,stopGeneration} from "./model"

export default function Partner({l,course,cfg,progress,record,rate,setRate,notify,switchMode,model,openChat,covered,highlight,voiceName,journey,coach}){
 const turns=useMemo(()=>journey?l.turns.slice(0,2):lessonTurns(l),[l,!!journey])
 const saved=journey?.flow
 const initial=()=>({text:saved?.guideText||turns[saved?.guide||0]?.prompt||l.story?.insight,
  index:saved?.guide||0,follow:saved?.guideText?turns[saved.guide]?.prompt:null,retry:saved?.retry,complete:saved?.guide===2})
 const [on,open]=useState(false),[sound,voice]=useState(!journey),[busy,think]=useState(false)
 const [turn,change]=useState(initial),[draft,write]=useState("")
 const next=turns[turn.index]
 const panel=useRef(),area=useRef(),epoch=useRef(0),pending=useRef(false)
 const {state,say,stop,toggle}=useListen({id:l.id+"coach",imported:true,speechOverride:" ",voiceName},rate,notify)
 const mic=useMicrophone(text=>{write(text);requestAnimationFrame(()=>area.current?.focus({preventScroll:true}))},stop)
 const activeMic=mic.state!=="idle"
 const speaking=state==="playing"||state==="preparing"
 const speak=value=>say(asSpeech([value.text,value.follow].filter(Boolean).join(" ")))
 const history=progress.history||[]
 const interrupt=()=>{
  epoch.current++
  if(pending.current)stopGeneration()
  pending.current=false;think(false);mic.cancel();stop()
 }
 function start(audible){
  interrupt();open(true);voice(audible)
  const intro=journey?turn:{text:turns[0].prompt,index:0}
  change(intro);write("");highlight(intro.index)
  if(audible)speak(l.kind==="projectile"&&!l.imported?{text:"Look at the orange ball. "+intro.text}:intro)
  else requestAnimationFrame(()=>area.current?.focus({preventScroll:true}))
 }
 const finish=()=>{interrupt();open(false);voice(false);highlight(journey?turn.index:-1);write("")}
 useEffect(()=>{if(covered)interrupt()},[covered])
 useEffect(()=>{if(on&&!covered)panel.current?.scrollIntoView({block:"nearest",behavior:"instant"})},[on,turn,mic.state])
 useEffect(()=>()=>{epoch.current++;if(pending.current)stopGeneration()},[])
 const answer=async raw=>{
  const q=raw.trim()
  if(!q||busy)return
  interrupt();write("")
  const token=epoch.current
  const intent=interest(q)
  const learner=journey?coach.forLesson(l):null
  const checkIn=journey&&reflection(l,learner,q)
  const outcome=checkIn?{text:checkIn,index:turn.index,check:"check",retry:turn.retry}:journey&&intent==="rest"?{text:l.zh?"可以先休息，我们也可以一起试一小步。":"It’s okay to pause. We can also try one small step together.",index:turn.index,check:"tiny"}:respond({l,turns,index:turn.index,answer:q,course,cfg,history,retry:turn.retry})
  if(journey&&intent==="unsure")outcome.check="check"
  if(journey&&next&&!outcome.action&&!checkIn&&intent!=="rest"){
   const result=evaluateTurn(next,q)
   const outcomeType=intent||result==="hint"?"hint":result===true?turn.retry?"assisted":"pass":result===false?"miss":asksForExplanation(q)&&outcome.id===l.id?"hint":null
   if(outcomeType)coach.note(l,evidence(turn.index?"guide":"idea",next.prompt,outcomeType,result===false?guideIssue(l,turn.index):null))
  }
  if(model==="ready"&&outcome.free&&!outcome.check){
   pending.current=true;think(true)
   try{
    const context=course.items.find(x=>x.id===outcome.id)||l
    const generated=await generate("Give a brief spoken answer, at most two sentences. We were discussing “"+(next?.prompt||l.title)+"”. The student says: "+q,l,context,history,cfg,()=>{},{passage:outcome.passage,turn:next,clue:learner?.attention?observation(l,learner):null})
    if(token!==epoch.current)return
    outcome.text=brief(generated,215)
    outcome.ai=true
   }catch{/* A grounded course reply is already available. */}
   if(token!==epoch.current)return
   pending.current=false;think(false)
  }
  if(covered||token!==epoch.current)return
  if(!outcome.check&&!outcome.follow&&outcome.index===turn.index&&next&&!next.open&&!outcome.action&&outcome.text!==next.prompt)outcome.follow=next.prompt
  const msg={q:next&&!outcome.free&&!outcome.action?next.prompt+" — "+q:q,text:outcome.text,id:outcome.id||l.id,ai:outcome.ai,action:outcome.action}
  record({history:[...history,msg].slice(-32)})
  change(outcome)
  if(journey&&outcome.index<=turns.length&&!outcome.action&&!outcome.free&&!outcome.check)journey.save(outcome)
  highlight(outcome.index)
  if(sound)speak(outcome)
 }
 const textMode=()=>{interrupt();openChat()}
 const replay=()=>{if(state==="preparing"){stop();return} if(state==="playing"||state==="paused"){toggle();return}voice(true);speak(turn)}
 const micButton=mic.state==="recording"?<Icon cls="mic recording" label="Stop recording" onClick={mic.finish}><Square fill="currentColor"/></Icon>:
  activeMic?<Icon cls="mic" label="Cancel voice input" onClick={mic.cancel}><X/></Icon>:<Icon cls="mic" label="Speak your answer" onClick={mic.start}><Mic/></Icon>
 if(journey&&!on)return <section ref={panel} className="guide-inline" aria-label="Study partner">
 <div className="guide-speaking"><img className="portrait" alt="Mira" src="./plates/mira.png"/>
 <div className="guide-speech" aria-live="polite">
 {turn.follow&&<p className="guide-reply">{turn.text}</p>}
 <p>{turn.follow||turn.text}</p></div>
 <div className="guide-buttons">
 <Icon label="Talk with Mira" onClick={()=>start(true)}><AudioLines/></Icon>
 <Icon label="Type a response" onClick={()=>start(false)}><Keyboard/></Icon>
 </div></div>
 {next&&<div className="quick guide-options">
 {next.choices.map(c=><button type="button" key={turn.index+":"+c} onClick={()=>answer(c)}>{c}</button>)}
 <button className="reveal" onClick={()=>{interrupt();const msg={index:2,complete:true,text:turns[1].explain};change(msg);highlight(2);journey.save(msg)}}>Show me how</button>
 </div>}
 {journey.offer}
 </section>
 return <section ref={panel} className={"partner"+(on?" in-session":"")} aria-label="Study partner">
 <div className="coach-top">
 <img className="portrait" alt="" src="./plates/mira.png"/>
 <div className="coach-line">
 <div className="coach-name">Mira <span className="divot">·</span> <span>{on?(mic.state==="recording"?"Listening":busy?"Thinking":speaking?"Speaking":turn.complete?"Review":"Your turn"):"Study partner"}</span></div>
 <div className="dialogue" aria-live="polite">{on?<>{turn.text}{turn.follow&&<strong>{turn.follow}</strong>}</>:turns[0].prompt}</div>
 </div>
 {on?<div className="coach-audio">
 <Icon label={sound?"Mute Mira":"Unmute Mira"} disabled={activeMic} onClick={()=>{if(sound)stop();else speak(turn);voice(!sound)}}>{sound?<Volume2/>:<VolumeX/>}</Icon>
 <Icon label="End conversation" onClick={finish}><X/></Icon>
 </div>:<div className="begin">
 <button className="speak-btn" onClick={()=>start(true)}><AudioLines size={20}/>Talk with Mira</button>
 <Icon cls="keyentry" label="Type a response" onClick={()=>start(false)}><Keyboard/></Icon>
 </div>}
 </div>
 {on&&<div className="response">
 {journey&&turn.check&&!busy&&!activeMic&&<div className="quick"><button type="button" onClick={()=>{finish();coach.open(l,turn.check)}}>{turn.check==="tiny"?"One small step":"Quick check"}</button><button type="button" onClick={()=>{finish();if(coach.remind)coach.later(l)}}>{coach.remind?"Remind me tomorrow":"Pause"}</button></div>}
 {!busy&&next?.choices&&!turn.action&&!activeMic&&turn.check!=="tiny"&&<div className="quick">{next.choices.map(c=><button key={c} onClick={()=>answer(c)}>{c}</button>)}</div>}
 {turn.complete&&!activeMic&&!turn.action&&<div className="quick"><button onClick={()=>{if(journey){finish();journey.explore()}else switchMode("Practice","drill")}}>Try a problem</button>{!journey&&<button onClick={()=>start(sound)}>Go again</button>}</div>}
 {turn.action&&<div className="quick"><button onClick={()=>switchMode(turn.action==="practice"?"Practice":"Flashcards")}>Open {turn.action==="practice"?"practice":"flashcards"}</button></div>}
 {mic.note&&<div className="mic-note" role="status">{mic.note}{mic.state==="confirm"&&<button className="textbtn" onClick={mic.load}>Download</button>}</div>}
 <form className="reply-box" onSubmit={e=>{e.preventDefault();if(!activeMic)answer(draft)}}>
 {busy?<><span>Working on your question…</span><button className="textbtn" type="button" onClick={interrupt}>Stop</button></>:<>
 <input ref={area} value={draft} maxLength={500} disabled={activeMic} aria-label="Reply to Mira" onChange={e=>write(e.target.value)} placeholder={mic.state==="recording"?"Listening…":turn.complete?"Ask a follow-up…":"Reply or ask a question…"}/>
 {!l.zh&&micButton}
 <button className="icon submit-reply" disabled={!draft.trim()||activeMic} type="submit" aria-label="Send reply"><Send/></button>
 </>}
 </form>
 <div className="smalltools">
 <Icon label={state==="playing"?"Pause Mira":state==="paused"?"Resume Mira":state==="preparing"?"Stop playback":"Replay Mira"} onClick={replay} disabled={busy||activeMic}>{state==="playing"?<Pause/>:state==="paused"?<Play/>:state==="preparing"?<Square/>:<RotateCcw/>}</Icon>
 <button type="button" aria-label="Playback speed" onClick={()=>setRate(({1:1.2,1.2:1.5,1.5:.85,.85:1})[rate]||1)}>{rate}×</button>
 <button className="history-link" type="button" onClick={textMode}><MessagesSquare size={16}/>Chat history</button>
 </div>
 </div>}
 </section>
}
