/** @jsx localize */
import {localize} from "./zh/i18n.js"
import Bank from "./junior/Bank"
import Board from "./paths/Boards"
import React,{useState,useRef} from "react"
import {ChevronDown,Check} from "lucide-react"
import Experiment from "./Experiment"
import {practiceSet,newItem} from "./sets.js"
import {grade} from "./practice"
import {Pictures} from "./Pictures"
import {data} from "./zh/catalog.js"
import {givens} from "./steps.js"
import {PracticeHelp} from "./Mira"
import {evidence,itemKey} from "./student.js"
import {clues,issueFor} from "./misconceptions.js"
import {activityContext} from "./helpContext.js"
import {route} from "./journey.js"

function Repair({item,onSolved,report}){
 const {lesson,repair}=item
 const [mistakes,miss]=useState([]),[fixed,solve]=useState(false),[hint,showHint]=useState(false)
 const checked=useRef(false)
 function inspect(i){
  if(checked.current)return
  if(i!==repair.bad){report("miss",repair.broken[i]);miss([...mistakes,i]);return}
  checked.current=true;solve(true);onSolved(!mistakes.length)
 }
 return <div className="question">
 <h2 className="subproblem">Which line needs a correction?</h2>
 <p className="repair-context">{lesson.story.hook}</p>
 {givens[lesson.topic]&&<p className="repair-measure">{lesson.zh?data[lesson.topic]:givens[lesson.topic]}</p>}
 <details className="repair-figure story-more"><summary>See the diagram</summary><Pictures l={lesson} focus={-1}/></details>
 <div className="answers error-lines">{repair.broken.map((text,i)=>{
  const changed=fixed&&repair.bad===i
  return <button type="button" key={i} onClick={()=>inspect(i)} disabled={fixed||mistakes.includes(i)}
   className={changed?"right":mistakes.includes(i)?"doubt":""}><span>{changed?<Check size={15}/>:i+1}</span>{changed?repair.lines[i]:text}</button>
 })}</div>
 {fixed?<div role="status" className="explain right"><b>Corrected line {repair.bad+1}</b><p>{repair.reason}</p></div>
 :<>{mistakes.length>0&&<p role="status">That line works. {repair.reason}</p>}
 <button className="textbtn" onClick={()=>{if(!hint)report("hint");showHint(!hint)}}>{hint?"Hide hint":"Hint"}</button>{hint&&<p className="example">{lesson.story.insight}</p>}</>}
 </div>
}
function Solve({p,onSolved,replacement,report}){
 const [value,edit]=useState(""),[tried,attempt]=useState(false),[hint,giveHint]=useState(false)
 const [specific,explain]=useState("")
 const [blocked,exclude]=useState([]),[outcome,done]=useState("")
 const reply=useRef(null),locked=useRef(false)
 const finish=(ok)=>{
  if(locked.current)return
  locked.current=true;done(ok?"solved":"shown");onSolved(!tried&&ok,{shown:!ok})
 }
 function submit(e){
  e.preventDefault()
  if(!value.trim()||outcome)return
  if(grade(p,value)){finish(true);return}
  const issue=issueFor(p,value)
  explain(p.zh?p.hint:clues[issue]||"")
  report("miss",value,issue)
  attempt(true);giveHint(true)
  if(p.options){exclude([...blocked,value]);edit("")}
  requestAnimationFrame(()=>reply.current?.scrollIntoView({block:"nearest"}))
 }
 return <form className="question" onSubmit={submit}>
 <h2 className="subproblem">{p.question}</h2>
 {p.picture&&<figure className="practice-plate"><Board data={p.picture} desc={p.question}/></figure>}
 {p.options?<div className="answers">{p.options.map((opt,i)=>
 <button className={outcome&&opt===p.answer?"right":blocked.includes(opt)?"wrong":value===opt?"chosen":""} type="button" key={opt} disabled={!!outcome||blocked.includes(opt)} aria-pressed={value===opt} onClick={()=>edit(opt)}><span>{String.fromCharCode(65+i)}</span>{opt}</button>)}</div>:
 <label className="answerBox"><input inputMode={p.numeric&&Number(p.answer)>=0?"decimal":"text"} placeholder={p.fraction?"e.g. 2/3":"Your answer"} autoComplete="off" aria-label="Your answer" value={value} disabled={!!outcome} onChange={e=>edit(e.target.value)}/><span>{p.unit}</span></label>}
 {outcome?<div className={"explain "+(outcome==="solved"?"right":"")} role="status"><b>{outcome==="solved"?"That’s right.":"The answer is "+p.answer+(p.unit?" "+p.unit:"")+"."}</b><p>{p.explain}</p></div>:<div ref={reply}>
 {hint&&<div role="status" className="example">{tried&&<strong>Try again. </strong>}{specific||p.hint}</div>}
 <div className="between actions">
 <button type="button" className="textbtn" onClick={()=>{if(!hint)report("hint");giveHint(!hint)}}>{hint?"Hide hint":"Hint"}</button>
 <button type="submit" className="primary" disabled={!value.trim()}>{tried?"Check again":"Check answer"}</button>
 </div>
 <div className="between actions secondary">
 {replacement&&<button type="button" className="textbtn" onClick={replacement}>Different problem</button>}
 {tried&&<button type="button" className="textbtn" onClick={()=>finish(false)}>See solution</button>}</div>
 </div>}
 </form>
}

export default function SetPractice({recordAt,chatTarget,l,course,all,onGrade,notify,go,practiceKind="lesson",switchMode,coach,openChat}){
 const [kind,choose]=useState(practiceKind)
 const [items,setItems]=useState(()=>practiceSet(l,course,kind,all))
 const [results,score]=useState([]),[index,move]=useState(0),[repeat,retry]=useState(false)
 const [session,sessionId]=useState(0),start=useRef(null),feedback=useRef(null)
 const finished=index>=items.length,show=results.length>index
 const review=kind==="review"||kind==="unit"
 const title=kind==="review"?course.title:kind==="unit"?l.unitGroup:l.title
 const current=items[index],p=current?.problem,target=current?.lesson
 const context=useRef({})
 const lab=current?.mode==="lab"?activityContext(target,current.seed):null
 const practiceContext=()=>({onHelp:type=>{if(!show){context.current.asked=true;report(type)}},problem:lab||current,attempted:show, ...context.current,complete:show,incorrect:!show&&!!context.current.incorrect})
 const report=(outcome,value,issue)=>{
  if(outcome==="miss"&&value!=null)context.current={attempted:true,incorrect:true,lastAnswer:value}
  if(outcome==="hint")context.current.asked=true
  coach.note(target,evidence(lab?"model":current.mode,lab?lab.key:itemKey(current),outcome,issue))
 }
 React.useImperativeHandle(chatTarget,()=>()=>target?{...practiceContext(),lesson:target}:{})
 const wrong=items.filter((_,i)=>results[i]===false)
 const reset=()=>{
  context.current={};sessionId(s=>s+1)
  requestAnimationFrame(()=>{start.current?.closest(".scroller")?.scrollTo(0,0);start.current?.focus({preventScroll:true})})
 }
 const [bank,showBank]=useState(false)
 const begin=(mode,missed=false)=>{
  if(mode==="bank"){showBank(true);return}
  setItems(missed?wrong:practiceSet(l,course,mode,all));retry(missed)
  choose(mode);score([]);move(0);reset()
 }
 function resolve(right,{shown,assisted}={}){
  if(show||finished)return
  report(shown?"shown":!right||repeat||assisted||context.current.asked?"assisted":"pass")
  onGrade(target.id,right,review,wrong.some(q=>q.lesson.id===target.id))
  score([...results,right])
  requestAnimationFrame(()=>feedback.current?.scrollIntoView({block:"nearest"}))
 }
 const replace=()=>{
  const {lesson,mode,index:n,label}=current
  const seen=new Set(items.map(x=>x.problem?.question).filter(Boolean)),size=seen.size
  const fresh=newItem(lesson,mode,n+1,label,seen)
  if(seen.size===size){notify("Try the next question for a different problem.");return}
  setItems(items.map((x,i)=>i===index?fresh:x));reset()
 }
 const {first}=route(course,all,l)
 const misses=[...new Set(wrong.map(x=>x.lesson))]
 return <div className="practice-set">
 <h1 ref={start} tabIndex="-1">{finished?"Practice complete":title}</h1>
 {bank&&<Bank {...{lesson:l,course,all,recordAt,coach}} close={()=>showBank(false)}/>}
 <div className="between tinybar">
 <span aria-live="polite">{finished?results.filter(Boolean).length+" of "+items.length+" on the first try":(repeat?"Retry":current.label)+" · "+(index+1)+" of "+items.length}</span>
 <div className="selectWrap"><select aria-label="Practice set" value={kind} onChange={e=>begin(e.target.value)}>
 <option value="lesson">This lesson</option><option value="drill">More practice</option><option value="unit">Unit review</option><option value="review">Class review</option>{course.id==="middle-physics"&&<option value="bank">中文题库 · 80 题</option>}
 </select><ChevronDown size={15}/></div>
 </div>
 {finished?<div className="results">
 {misses.length>0?<><p>{wrong.length===1?"One idea needed another try.":wrong.length+" problems needed another try."}</p>
 {review&&misses.map(x=><button className="textbtn review-source" key={x.id} onClick={()=>go(x)}>{x.title}</button>)}</>:<p>Every problem solved on the first try.</p>}
 <div className="between actions"><button className="textbtn" onClick={()=>begin(kind)}>New set</button>
 {wrong.length?<button className="primary" onClick={()=>begin(kind,true)}>Retry missed</button>
 :first&&first.id!==l.id?<button className="primary continue-btn" onClick={()=>go(first)}>Continue to {first.title}</button>
 :<button className="primary" onClick={()=>switchMode("Learn")}>Return to lesson</button>}</div>
 </div>:<>
 {review&&<p className="review-caption">{target.title}</p>}
 <div key={session}>
 {current.mode==="lab"?<div className="challenge-card"><Experiment l={target} seed={current.seed} onContext={s=>context.current=s} onHint={()=>report("hint")} onAttempt={()=>report("miss")} onSolve={r=>resolve(r.firstTry,r)}/></div>:
 current.mode==="repair"?<Repair item={current} report={report} onSolved={resolve}/>:
 <Solve p={p} report={report} onSolved={resolve} replacement={current.mode!=="recall"&&!repeat?replace:null}/>}
 </div>
 <PracticeHelp l={target} coach={coach} progress={all[target.id]} context={practiceContext} openChat={openChat}/>
 {show&&<div className="between actions" ref={feedback}><span className="sub">{results.filter(Boolean).length} on the first try</span>
 <button className="primary" type="button" onClick={()=>{move(index+1);reset()}}>{index+1===items.length?"See results":"Next question"}</button></div>}
 </>}
 </div>
}
