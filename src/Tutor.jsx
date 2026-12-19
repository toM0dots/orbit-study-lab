/** @jsx localize */
import {localize} from "./zh/i18n.js"
import React,{useState,useRef,useEffect} from 'react'
import {Send,ChevronDown,X,SquarePen} from 'lucide-react'
import {Icon} from './Graphs'
import {Reference,Listen} from './Study'
import {reflection,observation} from "./diagnose.js"
import {interest,evidence} from "./student.js"
import {requestsHint,asksForExplanation} from "./retrieval.js"
import {reply} from './engine'
import {generate,stopGeneration} from './model'

export function Tutor({l,course,cfg,close,source,mode,switchMode,progress,record,settings,notify,rate,setRate,coach,context={}}){
 const [draft,edit]=useState(""),[busy,start]=useState(false),[reset,setReset]=useState(false)
 const [partial,preview]=useState("")
 const serial=useRef(0),pending=useRef(false),area=useRef(),end=useRef(),alive=useRef(true)
 const history=progress.history||[]
 const labPrompt=context.discovery==="method"?(l.zh?"怎么理解这一步？":"Explain this step"):(l.zh?"我该观察什么？":"What should I notice?")
 const ref=useRef()
 useEffect(()=>{const dlg=ref.current;dlg.showModal();area.current?.focus({preventScroll:true});return()=>dlg.close()},[])
 useEffect(()=>{alive.current=true;return()=>{alive.current=false;serial.current++;if(pending.current)stopGeneration()}},[])
 useEffect(()=>{if(history.length||busy)end.current?.scrollIntoView({block:"nearest"})},[busy,history.length,partial])
 const send=async text=>{
  const q=text.trim()
  if(!q||busy)return
  edit("");start(q);preview("");pending.current=true;const id=++serial.current
  const intent=l.topic?interest(q):null
  const learner=l.topic?coach.forLesson(l):null
  const checkIn=reflection(l,learner,q)
  let result=checkIn?{id:l.id,text:checkIn,grounded:true}:intent==="rest"?{id:l.id,text:l.zh?"可以先休息。想继续时，我们再一起试一道小题。":"You can stop here. If you feel like it, we could try just one question together.",grounded:true}:reply(q,l,course,cfg,history,context)
  if(!checkIn&&intent!=="rest"&&l.topic&&!context.complete&&!context.discovery){
   const wantsAnswer=/答案|解答|步骤|过程|怎么做/.test(q)||/\b(answer|solution|show (me )?(the )?steps|walk me through)\b/i.test(q)
   if(intent==="unsure"||result.id===l.id&&(/提示|线索|为什么|怎么|错在哪/.test(q)||requestsHint(q)||wantsAnswer||asksForExplanation(q))){
    const kind=wantsAnswer?"shown":"hint"
    if(context.onHelp)context.onHelp(kind)
    else coach.note(l,evidence("ask",context.problem?.problem?.question||context.problem?.question||context.turn?.prompt||l.id,kind))
   }
  }
  if(l.topic&&(checkIn||intent||context.incorrect))result.check=intent==="rest"?"tiny":"check"
  const allowGenerate=mode==="ready"&&!result.grounded&&!result.action&&!(/^(Substitute |With a \d)/.test(result.text))
  if(allowGenerate){
   try{
    const target=course.items.find(x=>x.id===result.id)||l
    result={...result,id:target.id,text:await generate(q,l,target,history,cfg,s=>{if(alive.current&&serial.current===id)preview(s)},{...context,passage:result.passage,clue:learner?.attention?observation(l,learner):null}),ai:true}
   }catch{if(serial.current===id&&alive.current)notify("The model stopped. Showing the closest study answer.")}
  }
  if(!alive.current||serial.current!==id)return
  pending.current=false
  const {passage,...saved}=result
  record({history:[...history,{q,...saved}].slice(-32)});start(false)
 }
 return <dialog ref={ref} className="tutor-box" aria-label="Ask Mira" onCancel={close} onClick={e=>{if(e.target===ref.current)close()}}>
 <div className="tutor">
 <div className="tutor-head">
 <div><h2>Ask Mira</h2><p>{l.title}</p></div>
 <div className="row tight">
 {history.length>0&&<Icon label="Clear conversation" disabled={!!busy} onClick={()=>setReset(true)}><SquarePen/></Icon>}
 <Icon label="Close tutor" onClick={close}><X/></Icon>
 </div></div>
 {reset&&<div className="confirm">Clear this lesson’s conversation?<div className="row"><button className="textbtn" onClick={()=>setReset(false)}>Cancel</button><button className="textbtn danger" onClick={()=>{record({history:[]});setReset(false)}}>Clear</button></div></div>}
 {(!!history.length||busy)&&<div className="thread">
 <div className="answers-list" aria-live="polite">
 {history.map((item,i)=>{const target=course.items.find(x=>x.id===item.id)
 return <div key={i} className="exchange"><p className="user">{item.q}</p>
 <div className="speaker"><b>Mira</b>{item.ai&&<small>Local AI</small>}</div>
 <p translate="no">{item.text}</p>
 {item.check&&i===history.length-1&&l.topic&&<div className="micro-actions">
 <button className="soft" onClick={()=>coach.open(l,item.check)}>{item.check==="tiny"?"One small step":"Quick check"}</button>
 {coach.remind&&<button className="later" onClick={()=>{close();coach.later(l)}}>Remind me tomorrow</button>}</div>}
 {item.action&&<button className="soft" onClick={()=>{switchMode(item.action==="practice"?"Practice":"Flashcards");close()}}>Open {item.action==="practice"?"practice":"flashcards"}</button>}
 <div className="answerDetail">{target&&<Reference l={target} source={source}/>}<Listen l={{id:l.id+"answer"+i,imported:true,speechOverride:item.text}} {...{rate,setRate,notify}}/></div>
 </div>})}
 {busy&&<div className="exchange"><p className="user">{busy}</p><span className="speaker">{partial?"Mira":"Reading your lesson…"}</span><p>{partial}</p></div>}<div ref={end}/>
 </div></div>}
 <div className="writing">
 {context.discovery&&!busy&&history.length>0&&history.at(-1).text!==context.observation&&<div className="help-ideas"><button className="textbtn" onClick={()=>send(labPrompt)}>{labPrompt}</button></div>}
 {l.topic&&!history.length&&!busy&&<div className="help-ideas">
 {context.discovery&&<button className="textbtn" onClick={()=>send(labPrompt)}>{labPrompt}</button>}
 <button className="textbtn" onClick={()=>send(l.zh?(context.incorrect?"我错在哪一步？":"我不知道从哪里开始"):context.incorrect?"Where did I go wrong?":"I’m not sure where to start")}>{context.incorrect?"Where did I go wrong?":"I’m not sure"}</button>
 <button className="textbtn" onClick={()=>send(l.zh?"我不想学了":"I don’t feel like studying")}>Not in the mood</button></div>}
 <form className="composer" onSubmit={e=>{e.preventDefault();send(draft)}}>
 <textarea ref={area} value={draft} disabled={!!busy} placeholder={history.length?"Ask a follow-up question…":"What would you like to understand?"} aria-label="Ask about this lesson" rows={2} maxLength={600} onChange={e=>edit(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey&&!e.nativeEvent.isComposing){e.preventDefault();send(draft)}}}/>
 <div className="between">
 <button className="modeltag" type="button" onClick={settings} title="On-device AI settings">{l.zh?"本地课程问答":mode==="ready"?"Local AI":mode==="loading"?"Loading…":"Study mode"}<ChevronDown size={14}/></button>
 {busy?<Icon label="Stop generating" cls="send" onClick={()=>{serial.current++;pending.current=false;stopGeneration();edit(busy);preview("");start(false)}}><span className="stopShape"/></Icon>:<Icon label="Send message" cls="send" disabled={!draft.trim()||!!busy} onClick={()=>send(draft)}><Send size={18}/></Icon>}</div>
 </form>
 {!l.zh&&mode==="ready"&&<small>Check AI answers against your source.</small>}
 </div>
 </div></dialog>
}
