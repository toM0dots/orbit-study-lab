import {useState,useEffect,useRef} from "react"
import {changesForSave} from "./workspace.js"
import {speechText} from "./lessons.js"
const db=new Promise((resolve,reject)=>{
 const request=indexedDB.open("orbit-space-v1",1)
 request.onupgradeneeded=()=>request.result.createObjectStore("state")
 request.onsuccess=()=>resolve(request.result)
 request.onerror=()=>reject(request.error)
})
export async function getWorkspace(){
 const d=await db
 return new Promise((resolve,reject)=>{
 const r=d.transaction("state").objectStore("state").get("workspace")
 r.onsuccess=()=>resolve(r.result)
 r.onerror=()=>reject(r.error)
 })
}
export async function saveWorkspace(data,before){
 const d=await db
 return new Promise((resolve,reject)=>{
 const tx=d.transaction("state","readwrite")
 const store=tx.objectStore("state")
 const current=store.get("workspace")
 current.onsuccess=()=>{
  try{store.put(changesForSave(current.result,before,data),"workspace")}
  catch(err){tx.abort();reject(err)}
 }
 tx.oncomplete=()=>resolve()
 tx.onabort=tx.onerror=()=>reject(tx.error)
 })
}
export function download(name,data,type="text/plain"){
 let a=document.createElement("a")
 a.href=URL.createObjectURL(new Blob([data],{type}))
 a.download=name
 a.click()
 setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}
let currentNarration=null
export function useListen(l,rate,notify){
 const [state,set]=useState("off"),[line,mark]=useState(0),ref=useRef(null)
 const text=l.speechOverride||speechText(l),splitText=value=>value.split(/(?<=[.!?。！？])\s+/u).flatMap(t=>t.match(/[\s\S]{1,190}(?:\s|$)|[\s\S]{1,190}/g)||[])
 const chunks=splitText(text)
 const stop=()=>{
  if(currentNarration===ref)currentNarration=null
  const last=ref.current
  ref.current=null
  if(last?.el){last.el.onended=null;last.el.pause()}
  if(last?.worker)last.worker.terminate()
  if(last?.url)URL.revokeObjectURL(last.url)
  if(last?.speech)window.speechSynthesis?.cancel()
  set("off");mark(0)
 }
 useEffect(()=>stop,[l.id,l.speechOverride])
 useEffect(()=>{if(ref.current?.el)ref.current.el.playbackRate=rate;if(ref.current?.speech)ref.current.rate=rate},[rate])
 function play(text,override=false){
  const chunks=splitText(text)
  const synth=window.speechSynthesis,voice=ref.current
  if(!override&&voice&&state==="playing"){voice.el?voice.el.pause():synth.pause();set("paused");return}
  if(!override&&voice&&state==="paused"){if(voice.el)voice.el.play().catch(()=>stop());else synth.resume();set("playing");return}
  stop()
  currentNarration?.stop()
  currentNarration=ref
  ref.stop=stop
  const chinese=/[\u3400-\u9fff]/.test(text),lang=chinese?"zh":"en"
  const voices=synth?.getVoices().filter(v=>v.localService&&v.lang?.startsWith(lang))||[]
  const selected=voices.find(v=>v.voiceURI===l.voiceName)||voices.find(v=>/Samantha|Ava|Karen|Allison|Serena|Zira|Jenny|Mei-Jia|Tingting/i.test(v.name))||voices[0]
  function fallback(){
   if(override||l.imported||l.speechOverride){
    if(chinese){stop();notify("Enable a local Chinese voice in your device settings to listen.");return}
    const worker=new Worker(window.orbitPack?.worker("speech")||new URL("./speech.js",document.baseURI))
    const obj={worker}
    ref.current=obj
    set("preparing")
    const fail=()=>{if(ref.current===obj){stop();notify("Audio couldn’t start. Try an installed English voice.")}}
    worker.onerror=fail
    worker.onmessage=({data})=>{
     if(obj!==ref.current)return
     worker.terminate()
     if(data.error){fail();return}
     obj.url=URL.createObjectURL(new Blob([data.sound],{type:"audio/wav"}))
     const el=obj.el=new Audio(obj.url)
     el.playbackRate=rate
     el.onended=stop
     el.ontimeupdate=()=>{if(obj===ref.current&&el.duration)mark(Math.floor(el.currentTime/el.duration*chunks.length))}
     el.play().then(()=>{if(obj===ref.current)set("playing")}).catch(()=>{if(obj===ref.current)set("paused")})
    }
    worker.postMessage({text,bytes:window.orbitPack?.bytes("voice")})
    return
   }
   const el=new Audio("./narration/"+l.kind+".mp3")
   ref.current={el}
   el.onended=stop
   el.ontimeupdate=()=>{if(el===ref.current?.el&&el.duration)mark(Math.floor(el.currentTime/el.duration*chunks.length))}
   el.playbackRate=rate
   el.play().then(()=>set("playing")).catch(()=>{stop();notify("Couldn’t play audio. Check your browser’s sound settings.")})
  }
  if(!selected){fallback();return}
  const obj={speech:true,rate}
  ref.current=obj
  set("playing")
  function playAt(i){
   if(obj!==ref.current)return
   if(i>=chunks.length){stop();return}
   mark(i)
   const u=new SpeechSynthesisUtterance(chunks[i])
   u.voice=selected;u.lang=selected.lang;u.rate=obj.rate * (override ? 0.96 : 1)
   u.onend=()=>playAt(i+1)
   u.onerror=()=>{if(obj===ref.current)fallback()}
   obj.current=u
   synth.speak(u)
  }
  playAt(0)
 }
 return {state,toggle:()=>play(text),say:t=>play(t,true),stop,line,chunks}
}
