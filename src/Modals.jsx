/** @jsx localize */
import {localize} from "./zh/i18n.js"
import React,{useState,useEffect,useRef} from "react"
import {CloudUpload,Upload,BookOpen,FileText,File,FileUp,ChevronRight,ChevronDown,Layers,X,Check,Settings2,Trash2,ChevronLeft,Download,Cpu,LockKeyhole,Bookmark,BookMarked,Plus,ChartNoAxesColumn,FileDown,ShieldCheck,NotebookPen,FolderOpen,Paperclip,GraduationCap,LoaderCircle,BookOpenCheck,CheckCircle2} from 'lucide-react'
import {readMaterials,supported} from './importer'
import {Icon} from './Graphs'
import {download,useListen} from './device'
import DeveloperNote from "./DeveloperNote"
export function Sheet({title,children,close,lock=false}){
 const ref=useRef()
 useEffect(()=>{const d=ref.current;d.showModal();return()=>d.close()},[])
 return <dialog ref={ref} aria-label={title} onCancel={e=>{e.preventDefault();if(!lock)close()}} onClick={e=>{if(e.target===ref.current&&!lock)close()}}>
 <div className="sheet"><div className="between sheetTop"><h2>{title}</h2><Icon label="Close dialog" disabled={lock} onClick={close}><X/></Icon></div>{children}</div>
 </dialog>
}
function Select({label,value,change,children}){return <label className="selectWrap"><select aria-label={label} value={value} onChange={e=>change(e.target.value)}>{children}</select><ChevronDown size={16}/></label>}
export function Import({close,courses,destination,done,initial}){
 const [stage,show]=useState(""),[files,F]=useState(initial||[]),[text,T]=useState(""),[title,N]=useState(""),[dest,D]=useState(destination),[error,E]=useState(""),[pasting,P]=useState(false),[drag,hover]=useState(false)
 function more(list){F(prev=>Array.from(new Map([...prev,...list].map(f=>[f.name+f.size,f])).values()));E("")}
 const name=title.trim()||files[0]?.name.replace(/\.[^.]+$/,"").replace(/[_-]/g," ").slice(0,55)||text.trim().split(/\n/)[0]?.replace(/^#+\s*/,"").slice(0,45)||"New course"
 async function submit(e){
  e.preventDefault();if(stage)return
  E("");show("Creating lessons…")
  try{const {items,skipped}=await readMaterials(files,text,show)
   done({dest,title:name,items,skipped})
  }catch(err){show("");E(err.name==="PasswordException"?"Unlock the PDF and try again.":err.message?.slice(0,180)||"Can’t read this file. Try exporting it as a PDF.")}
 }
 return <Sheet title={destination==="new"?"Add materials":"Add to course"} close={close} lock={!!stage}>
 <form onSubmit={submit} className="importer">
 <label className={"drop "+(drag?"over":"")} onDragOver={e=>{e.preventDefault();hover(true)}} onDragLeave={()=>hover(false)} onDrop={e=>{e.preventDefault();hover(false);more(e.dataTransfer.files)}}>
 <input type="file" accept={supported} multiple disabled={!!stage} aria-label="Choose course files" onChange={e=>{more(e.target.files);e.target.value=""}}/>
 <FileUp size={30}/><b>Choose files or drop them here</b><span>PDF, PPTX, DOCX, TXT, Markdown or images</span><span>Up to 32 MB each · English scan recognition</span>
 </label>
 {files.map((f,i)=><div key={i} className="fileRow"><FileText/><span>{f.name}</span><Icon label={"Remove "+f.name} onClick={()=>F(files.filter((_,k)=>k!==i))}><X/></Icon></div>)}
 <button type="button" className="textbtn" onClick={()=>P(!pasting)}>{pasting?<ChevronDown/>:<NotebookPen/>}{pasting?"Notes":"Paste notes or homework"}</button>
 {pasting&&<textarea className="paste" aria-label="Notes or homework" placeholder={"Paste class notes, questions or a function like y = x² + 2x. Use # headings to separate topics."} maxLength={100000} value={text} onChange={e=>T(e.target.value)} autoFocus/>}
 <div className="field"><span>Add to</span><Select label="Destination" value={dest} change={D}><option value="new">New course</option>{courses.map(c=><option key={c.id} value={c.id} translate="no">{c.title}</option>)}</Select></div>
 {dest==="new"&&<label className="field"><span>Course name</span><input value={title} placeholder={name} maxLength={68} onChange={e=>N(e.target.value)}/></label>}
 <p className="sub"><LockKeyhole size={14}/> Text, figure previews and progress stay in this browser. Save a copy of your original files.</p>
 {error&&<p role="alert" className="danger">{error}</p>}
 {stage&&<p role="status" className="row"><LoaderCircle className="spin"/>{stage}</p>}
 <button type="submit" className="primary fill" disabled={!!stage||(!files.length&&!text.trim())}>{stage?"Importing…":"Create lessons"}</button>
 </form>
 </Sheet>
}
export function Source({l,close,go,view,revise}){
 const [editing,edit]=useState(false),[draft,write]=useState(l.text)
 if(l.topic)return <Sheet title={l.title} close={close}><p>{l.story.insight}</p><p>{l.example}</p>
 <button className="primary" onClick={()=>go(l)}>Open lesson</button></Sheet>
 if(editing)return <Sheet title="Edit source text" close={close}>
 <textarea className="paste transcript" autoFocus value={draft} onChange={e=>write(e.target.value)} maxLength={50000} aria-label="Extracted text"/>
 <p className="sub">Saving rebuilds this lesson and clears its old questions, conversation and scores. Your original file stays unchanged.</p>
 <div className="between actions"><button className="soft" onClick={()=>edit(false)}>Cancel</button><button className="primary" disabled={draft.trim().length<4||draft===l.text} onClick={()=>revise(l,draft)}>Rebuild lesson</button></div>
 </Sheet>
 return <Sheet title="Lesson source" close={close}>
 <div className="sourcehead"><FileText/><div><b translate="no">{l.source}</b><span>{l.unit} {l.page}{l.ocr?" · Scanned text, check for errors":""}</span></div></div>
 <div translate="no" className="sourceCopy">{l.text}</div>
 <div className="row wrap">
 {!l.imported&&<a className="soft" href={"./samples/"+l.source+"#page="+l.page} target="_blank" rel="noreferrer">View PDF</a>}
 {l.imported&&<button className="soft" onClick={()=>download("Orbit-excerpt.txt",l.text)}>Save excerpt</button>}
 {l.imported?<button className="textbtn" onClick={()=>edit(true)}>Edit text</button>:<button className="textbtn" onClick={view}>All materials</button>}
 <button className="primary" onClick={()=>go(l)}>Open lesson</button></div>
 </Sheet>
}
export function MaterialList({course,close,source,add,del,rename}){
 const [deleting,set]=useState(false),[name,edit]=useState(course.title)
 return <Sheet title="Course materials" close={close}>
 {!course.sample&&<form className="field" onSubmit={e=>{e.preventDefault();rename(name.trim())}}><input maxLength={68} value={name} aria-label="Course name" onChange={e=>edit(e.target.value)}/><button disabled={!name.trim()||name.trim()===course.title} className="textbtn">Rename</button></form>}
 {course.classroom&&<p>Files you add here stay in this browser. Open the course plan to continue the built-in lessons.</p>}
 {Array.from(new Set(course.items.filter(l=>!l.topic).map(l=>l.source))).map(s=>{
 const items=course.items.filter(l=>!l.topic&&l.source===s)
 return <div className="files" key={s}>
 <div className="between"><h3>{s}</h3>{items.every(l=>l.imported)&&<Icon label={"Delete "+s} onClick={()=>set({s,all:course.items.length===items.length})}><Trash2/></Icon>}</div>
 {items.map(l=><button className="listRow" key={l.id} onClick={()=>source(l)}><span className="sub">{l.unit} {l.page}</span><span translate="no">{l.title}</span><ChevronRight/></button>)}</div>})}
 <div className="between actions">
 <button className="primary" onClick={add}><Plus/>Add materials</button>
 {!course.sample&&<button className="textbtn danger" onClick={()=>set({all:true})}>Delete course</button>}
 </div>
 {deleting&&<div className="confirm" role="alert">Delete {deleting.all?"this course":"“"+deleting.s+"”"} and the associated progress and chats from this browser?
 <div className="row"><button className="soft" onClick={()=>set(false)}>Cancel</button><button className="textbtn danger" onClick={()=>del(deleting.all?null:deleting.s)}>Delete</button></div></div>}
 </Sheet>
}
export function Saved({notes,courses,progress,go,close,report}){
 const all=courses.flatMap(c=>c.items).filter(l=>!report||l.topic||l.imported||progress[l.id])
 const marked=all.filter(l=>progress[l.id]?.saved)
 const sum=(items,prop)=>items.reduce((n,l)=>n+Number(progress[l.id]?.[prop]||0),0)
 return <Sheet title={report?"Study progress":"Saved lessons"} close={close}>
 {report?<><div className="readouts tall">
 <div><span>Completed</span><strong>{sum(all,"done")} / {all.length}</strong></div><div><span>Correct</span><strong>{sum(all,"right")} / {sum(all,"tried")}</strong></div>
 <div><span>Cards learned</span><strong>{all.reduce((s,l)=>s+(progress[l.id]?.known?.length||0),0)}</strong></div>
 </div>
 {notes}
 {courses.filter(c=>c.items.some(l=>all.includes(l))).map(c=><div className="files" key={c.id}><h3 translate="no">{c.title}</h3>
 {c.items.filter(l=>all.includes(l)).map(l=>{const p=progress[l.id]||{};return <button key={l.id} className="listRow" onClick={()=>go(l)}>{p.done?<CheckCircle2 className="success"/>:<BookOpen/>}<span translate="no">{l.title}</span><small>{p.tried?(p.right||0)+"/"+p.tried+" correct":p.done?"Completed":"Open"}</small></button>})}
 </div>)}</>:marked.length?marked.map(l=><button key={l.id} className="listRow" onClick={()=>go(l)}><Bookmark className="accent"/><span translate="no">{l.title}</span><ChevronRight/></button>):<div className="empty"><Bookmark/><h3>Keep a lesson nearby</h3><p>Tap the bookmark above a lesson to find it here.</p></div>}
 </Sheet>
}
export function Settings({coach,close,voiceName,setVoice,notify,theme,change,model,modelNote,enable,disable,reset}){
 const [sure,set]=useState(false),[erase,askErase]=useState(false)
 const [voices,list]=useState([])
 const {state,say,stop}=useListen({id:"preview",voiceName,speechOverride:" "},1,notify)
 useEffect(()=>{
  const synth=window.speechSynthesis
  function update(){list(synth?.getVoices().filter(v=>v.localService&&v.lang?.startsWith("en"))||[])}
  update();synth?.addEventListener("voiceschanged",update)
  return()=>synth?.removeEventListener("voiceschanged",update)
 },[])
 return <Sheet title="Settings" close={close}>
 <div className="field"><b>Appearance</b><Select label="Appearance" value={theme} change={change}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></Select></div>
 <section className="pref"><div className="field"><b>Mira’s voice</b><Select label="Mira’s voice" value={voiceName||""} change={key=>{stop();setVoice(key)}}><option value="">Automatic</option>{voices.map(v=><option key={v.voiceURI} value={v.voiceURI}>{v.name} · {v.lang}</option>)}</Select></div>
 <button className="textbtn" type="button" onClick={()=>state!=="off"?stop():say("Hi, I’m Mira. What should we work on today?")}>{state!=="off"?"Stop":"Preview voice"}</button><p className="sub">Mira uses local voices. English microphone input uses an optional Whisper download. Audio stays on this device.</p></section>
 <section className="pref">
 <div className="field"><b>Mira reminders</b><Select label="Mira reminders" value={coach.mode} change={coach.setMode}>
 <option value="auto">In Orbit</option><option value="manual">Only when asked</option><option value="off">Pause learning notes</option></Select></div>
 {coach.paused&&coach.mode==="auto"&&<button className="textbtn" onClick={()=>coach.setMode("auto")}>Resume reminders today</button>}
 <p className="sub">{coach.mode==="off"?"Quick checks still work. No new learning notes or reminders.":"Mira uses recent attempts and requests for help. Reminders appear only inside Orbit. Quick checks never change your score."}</p>
 {erase?<div className="confirm">Forget Mira’s suggestions and recent learning notes? Scores and conversations will stay.<div className="row">
 <button className="soft" onClick={()=>askErase(false)}>Cancel</button><button className="textbtn danger" onClick={()=>{coach.dismiss();askErase(false)}}>Forget notes</button></div></div>:<button className="textbtn" onClick={()=>askErase(true)}>Clear learning notes</button>}
 </section>
 <section className="pref"><h3><Cpu/>On-device tutor</h3>
 <p>Study mode searches your material, explains supported concepts and checks practice answers. It works without downloading a language model.</p>
 <p>Optional models help with open questions. They run on this device. Check their explanations against your material.</p>
 <p className="sub">Downloads use Hugging Face and WebLLM. Your questions and class materials stay on your device.</p>
 {modelNote&&<p role="status" className="sub accent">{modelNote}</p>}
 {model==="off"?<><div className="model-choices">
 <button className="soft" onClick={()=>enable("cpu")}>Qwen 2.5 · 0.5B<span className="sub">CPU · 491 MB</span></button>
 <button className="soft" onClick={()=>enable("gpu")}>Qwen 2.5 · 1.5B<span className="sub">WebGPU · About 1 GB</span></button>
 </div><details className="manual deep-option"><summary>DeepSeek R1 · Distill Qwen 7B</summary>
 <p>Large local model for open questions. Downloads several GB and needs WebGPU with roughly 6 GB of available graphics memory. It can be slow. Quick checks and reminders already work in Study mode.</p>
 <button className="soft" onClick={()=>enable("deepseek")}>Download DeepSeek on this device</button></details>
 <details className="manual"><summary>Use a downloaded model</summary><p>Choose the <a href="https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/blob/main/qwen2.5-0.5b-instruct-q4_k_m.gguf" target="_blank" rel="noreferrer">Qwen 2.5 0.5B Instruct Q4_K_M file</a> on this device. Select it again when you reopen the app.</p><input type="file" accept=".gguf" aria-label="Open Qwen GGUF" onChange={e=>{if(e.target.files[0])enable("cpu",e.target.files[0])}}/></details></>:<button className="soft" onClick={disable}>{model==="ready"?"Return to Study mode":"Cancel download"}</button>}
 </section>
 <section className="pref"><h3><ShieldCheck/>Your data</h3><p>Lessons, learning notes, tutor conversations and scores are saved in this browser. Clearing site data removes them. Removing your workspace keeps any downloaded model in your browser cache.</p>
 {sure?<div className="confirm">Erase all imported text, chats, bookmarks and scores?<div className="row"><button className="soft" onClick={()=>set(false)}>Cancel</button><button className="textbtn danger" onClick={reset}>Erase data</button></div></div>:<button className="textbtn danger" onClick={()=>set(true)}>Reset workspace</button>}</section>
 <section className="pref"><h3><FileDown/>Try a sample file</h3>
 <a href="./samples/Motion.pptx" className="textbtn" download>Motion.pptx · Two slides</a></section>
 <DeveloperNote/>
 </Sheet>
}
