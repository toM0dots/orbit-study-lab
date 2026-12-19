/** @jsx localize */
import {localize} from "./zh/i18n.js"
import React,{useState,useEffect,useRef} from "react"
import {Pause,Play,X,FileText,Check,ChevronDown,ChevronRight,ChevronLeft,CircleCheck,Headphones,BookOpen,ChartSpline,Layers,GraduationCap,MessageCircle} from "lucide-react"
import katex from "katex"
import {Graphic,Icon} from "./Graphs"
import {lessons} from "./lessons"
import {themes,asSpeech} from "./coach"
import Partner from "./Partner"
import {Pictures,CourseImage} from "./Pictures"
import {cards,makeProblem,grade} from "./practice"
import {useListen} from "./device"
export const Formula=({tex})=>tex&&<div className="math" dangerouslySetInnerHTML={{__html:katex.renderToString(tex,{displayMode:true,throwOnError:false,trust:false})}}/>
export function Reference({l,source}){if(l.topic)return <span className="sub">{l.title}</span>;return <button className="ref" onClick={()=>source(l)}><FileText size={15}/><span>{l.source}</span> · {l.unit} {l.page}</button>}
export function Listen({l,rate,setRate,notify}){
 const {state,toggle,stop,chunks,line}=useListen(l.topic?{...l,speechOverride:asSpeech(l.title+". "+l.summary+" "+l.idea+" "+l.example)}:l,rate,notify)
 const live=state!=="off"
 if(state==="preparing")return <button className="listen" onClick={stop}>Preparing audio… <X size={16}/></button>
 if(!live)return <button className="listen" onClick={toggle}><Headphones size={17}/>Listen</button>
 return <div className="listen live">
 <Icon label={state==="playing"?"Pause narration":"Resume narration"} onClick={toggle}>{state==="playing"?<Pause fill="currentColor"/>:<Play fill="currentColor"/>}</Icon>
 <div className="meter" aria-label={"Narration, part "+(line+1)+" of "+chunks.length}><i style={{width:100*(line+1)/chunks.length+"%"}}/></div>
 <button onClick={()=>setRate(({1:1.25,1.25:1.5,1.5:.85,.85:1})[rate]||1)} title="Playback speed">{rate}×</button>
 <Icon label="Stop narration" onClick={stop}><X/></Icon></div>
}
function Notes({l}){
 return <>
 <section className="section">
 <h2>{l.id.startsWith("physics-c-")?"Physical picture":l.id.startsWith("amc-8-")?"Contest strategy":"Key idea"}</h2><p>{l.idea}</p>
 {l.topic?<Formula tex={l.tex}/>:l.facts.map(([name,txt,math],i)=><div className="fact" key={i}>
 <p><strong>{name}. </strong>{txt}</p><Formula tex={math}/>
 </div>)}
 </section>
 {l.example&&<section className="section"><h2>Worked example</h2><p>{l.example}</p></section>}
 {l.turns?.[2]&&<details className="solution"><summary>{l.turns[2].prompt}</summary>
 <p>{l.turns[2].choices[l.turns[2].right]}. {l.turns[2].explain}</p></details>}
 {l.steps&&<details className="solution"><summary>See the calculus</summary>
 <p>{l.steps[0]}</p><Formula tex={l.steps[1]}/>
 <p>{l.steps[2]}</p><Formula tex={l.steps[3]}/>
 </details>}
 </>
}
function SourceReading({l}){
 // Keep the source in order, especially on slides that contain several questions.
 const base=lessons[l.kind]
 let lines=l.text.split(/\n+/).map(s=>s.trim()).filter(Boolean)
 if(lines.length>1&&lines[0].replace(/^#+\s*|^\d+[.)]\s*/,"")===l.title)lines.shift()
 const text=lines.join("\n")
 const worked=!!l.initial
 const guidance=worked&&({
   force:["The same force produces less acceleration when the mass is larger. Divide the net force by the mass.", "a=\\frac{F_{\\mathrm{net}}}{m}"],
   energy:["The speed is squared, so double the speed and the kinetic energy quadruples. Start by squaring the speed, then multiply by half the mass.", "K=\\tfrac12 mv^2"],
   projectile:["Separate the launch velocity into its horizontal and vertical components. The vertical motion tells you how long the flight lasts.", "v_x=v_0\\cos\\theta,\\qquad v_y=v_0\\sin\\theta"],
   growth:["Divide the elapsed time by the doubling time to count the doublings. Each one multiplies the starting population by two.", "N(t)=N_0\\,2^{t/T}"],
   equation:["Put the given input in parentheses wherever you see x. Evaluate the powers first, then multiply and add.",null]
 })[l.kind]
 const idea=guidance?.[0]||(l.formula?l.idea:base?.idea)
 const showIdea=idea&&!text.includes(idea)
 return <>
 <div className="original">{text.split(/\n/).map((line,i)=><p key={i}>{line.replace(/^#{1,3}\s+/,"")}</p>)}</div>
 {l.ocr&&<p className="sub scan-note">Check scanned text against the original.</p>}
 {showIdea&&<section className="section"><h2>{guidance?"Where to start":"Key idea"}</h2><p>{idea}</p><Formula tex={guidance?.[1]}/></section>}
 {l.example&&<details className="solution"><summary><span className="when-closed">{worked?"Show solution":"See a worked example"}</span><span className="when-open">{worked?"Hide solution":"Hide example"}</span></summary><p>{l.example}</p></details>}
 </>
}

function summary(l){
 if(l.topic)return l.summary
 if(!l.imported)return themes[l.kind]?.line
 const rows=l.text.split(/\n+/).map(s=>s.replace(/^#+\s*/,"").trim()).filter(s=>s&&s!==l.title)
 const first=rows.find(s=>s.endsWith("?")&&s.length<135)
 if(rows.join(" ").length<=125)return rows.join(" ")
 return first||(l.summary.length>112?l.summary.slice(0,112).replace(/\s+\S*$/,"")+"…":l.summary)
}
export function Learn(props){
 const {l,course,cfg,setCfg,progress,record,switchMode,rate,setRate,notify,source,openChat}=props
 const [graph,openGraph]=useState(false),[details,more]=useState(false),[focus,highlight]=useState(-1)
 const notesArea=useRef()
 useEffect(()=>{if(details)notesArea.current?.scrollIntoView({block:"start",behavior:"instant"})},[details])
 const terms=l.kind==="source"||l.kind==="photo"
 const title=l.imported?l.title:themes[l.kind]?.title||l.title
 return <>
 <h1>{title}</h1>
 {l.imported&&<p className="lesson-hook imported-lead">{summary(l)}</p>}
 <Pictures {...{l,focus}}/>
 {!l.imported&&<p className="lesson-hook">{summary(l)}</p>}
 <div className="companion-width">
 <Partner {...props} covered={props.covered||graph} highlight={highlight}/>
 <div className="lesson-tools" ref={notesArea}>
 <button onClick={()=>more(!details)} aria-expanded={details}><BookOpen/>Notes</button>
 <button onClick={()=>openGraph(true)}><ChartSpline/>{terms?"Terms":"Graph"}</button>
 <button onClick={()=>switchMode("Flashcards")}><Layers/>Flashcards</button>
 <button className="practice-link" onClick={()=>switchMode("Practice")}><GraduationCap/>Practice</button>
 </div>
 {graph&&<Graphic lesson={l} {...{cfg,setCfg}} close={()=>openGraph(false)}/>}
 {details&&<div className="study-notes">
 <div className="between notes-top">
 <Reference {...{l,source}}/>
 <Listen {...{l,rate,setRate,notify}}/>
 </div>
 {l.imported?<SourceReading l={l}/>:<Notes l={l}/>}
 {l.image&&l.kind!=="source"&&l.unit!=="Slide"&&<CourseImage l={l}/>}
 <div className="between notes-end">
 <button className="complete" aria-pressed={!!progress.done} onClick={()=>record({done:!progress.done})}>{progress.done?<CircleCheck size={17}/>:<Check size={17}/>}{progress.done?"Completed":"Mark complete"}</button>
 <button className="textbtn" onClick={openChat}><MessageCircle/>Ask Mira</button></div>
 </div>}
 </div>
 </>
}
export function Practice({l,source,record,progress,notify}){
 const [mode,choose]=useState("mixed"),[n,count]=useState(0)
 const [problem,set]=useState(()=>makeProblem(l))
 const [value,edit]=useState(""),[show,check]=useState(false),[hint,setHint]=useState(false)
 const correct=grade(problem,value)
 const newOne=(m=mode)=>{
  const next=n+1
  let p=makeProblem(l,next,m)
  for(let i=1;i<7&&p.question===problem.question;i++)p=makeProblem(l,next+i,m)
  set(p);check(false);edit("");setHint(false);count(next);choose(m)
 }
 function submit(e){
  e.preventDefault()
  if(show||!value.trim())return
  check(true)
  record({tried:(progress.tried||0)+1,right:(progress.right||0)+Number(correct)})
 }
 return <><h1>Practice</h1><p className="intro">{l.title}</p>
 <div className="between tinybar"><span>Question {n+1}</span>
 <div className="selectWrap"><select aria-label="Question type" value={mode} onChange={e=>newOne(e.target.value)}><option value="mixed">Mixed practice</option><option value="recall">Recall</option>{!["photo","source"].includes(l.kind)&&<option value="challenge">Calculation</option>}</select><ChevronDown size={15}/></div></div>
 <form className="question" onSubmit={submit}>{problem.illustrated&&<><Pictures l={l} focus={-1}/><p className="sub">{l.summary}</p></>}<h2>{problem.question}</h2>
 {problem.options?<div className="answers">{problem.options.map((opt,i)=><button className={(value===opt?"chosen ":"")+(show?opt===problem.answer?"right":opt===value?"wrong":"":"")} type="button" key={opt} disabled={show} aria-pressed={value===opt} onClick={()=>edit(opt)}><span>{String.fromCharCode(65+i)}</span>{opt}</button>)}</div>:
 <label className="answerBox"><input inputMode={problem.numeric&&Number(problem.answer)>=0?"decimal":"text"} placeholder={problem.fraction?"e.g. 2/3":"Your answer"} aria-label="Your answer" value={value} disabled={show} onChange={e=>edit(e.target.value)}/><span>{problem.unit}</span></label>}
 {hint&&!show&&<div className="example">{problem.hint}</div>}
 {show&&<div className={"explain "+(correct?"right":"wrong")} role="status"><b>{correct?"That’s right.":"Let’s work through it."} The answer is {problem.answer}{problem.unit?" "+problem.unit:""}.</b><p>{problem.explain}</p></div>}
 <div className="between actions">{show?<><Reference {...{l,source}}/><button className="primary" type="button" onClick={()=>newOne()}>Next question</button></>:<>
 <button type="button" className="textbtn" onClick={()=>setHint(!hint)}>{hint?"Hide hint":"Hint"}</button>
 <button type="submit" className="primary" disabled={!value.trim()}>Check answer</button></>}</div>
 </form>
 <div className="between actions secondary">{!show?<button className="textbtn" onClick={()=>newOne()}>Try another question</button>:<span className="sub">{progress.right||0} of {progress.tried||0} correct</span>}</div>
 </>
}
export function Flashcards({l,progress,record,source}){
 const deck=cards(l),[i,go]=useState(0),[flipped,flip]=useState(false)
 const a=deck[i],known=progress.known||[]
 const move=x=>{go((x+deck.length)%deck.length);flip(false)}
 const track=did=>{record({known:[...known.filter(x=>x!==i),...(did?[i]:[])]});move(i+1)}
 return <><h1>Flashcards</h1><p className="intro">{l.title} · {known.length} of {deck.length} learned</p>
 <div className="meter"><i style={{width:100*known.length/deck.length+"%"}}/></div>
 <button className={"flash "+(a.visual?"visual-flash ":"")+(flipped?"flipped":"")} onClick={()=>flip(!flipped)} aria-label={flipped?"Show prompt":"Reveal answer"}>
 <span className="sub">{flipped?"Answer":"Card "+(i+1)+" of "+deck.length}{known.includes(i)?" · Learned":""}</span>
 {!flipped&&a.visual&&<><Pictures l={l} focus={-1}/><span className="sub">{l.summary}</span></>}<strong>{flipped?a.back:a.front}</strong>
 {flipped&&a.formula&&<Formula tex={a.formula}/>}
 {flipped&&a.note&&<span>{a.note}</span>}
 <span className="textbtn">{flipped?"See front":"Reveal answer"}</span>
 </button>
 <div className="between cardbar"><Icon label="Previous card" onClick={()=>move(i-1)}><ChevronLeft/></Icon>
 {flipped?<div className="row"><button className="soft" onClick={()=>track(false)}>Review again</button><button className="primary" onClick={()=>track(true)}>Got it</button></div>:<Reference {...{l,source}}/>}
 <Icon label="Next card" onClick={()=>move(i+1)}><ChevronRight/></Icon></div></>
}
