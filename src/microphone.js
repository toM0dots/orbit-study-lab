import {useEffect,useRef,useState} from 'react'

// One model per tab. Audio buffers are discarded as soon as they have been decoded.
let worker=null,ready=false
function release(){
 worker?.terminate()
 worker=null
 ready=false
}
export function useMicrophone(write,stopPlayback,capture=options=>navigator.mediaDevices.getUserMedia(options)){
 const [state,set]=useState("idle"),[note,label]=useState("")
 const current=useRef(null)
 const cancel=()=>{
  const c=current.current
  current.current=null
  clearTimeout(c?.timer)
  if(c?.recorder?.state==="recording"){
   c.recorder.onstop=null
   c.recorder.stop()
  }
  c?.stream?.getTracks().forEach(t=>t.stop())
  if(c?.waiting&&c?.owner===worker)release()
  if(c?.owner===worker&&worker){worker.onmessage=null;worker.onerror=null}
  set("idle");label("")
 }
 useEffect(()=>{
  const close=()=>{if(document.hidden)cancel()}
  document.addEventListener("visibilitychange",close)
  return ()=>{document.removeEventListener("visibilitychange",close);cancel()}
 },[])
 const failed=msg=>{cancel();label(msg)}
 const load=()=>{
  cancel();stopPlayback()
  const c={waiting:true}
  current.current=c
  set("loading");label("Preparing voice input…")
  try{
   const kit=window.orbitPack
   release()
   worker=c.owner=new Worker(kit?.worker("hear")||new URL("./hear.js",document.baseURI),{type:"module"})
   const fail=()=>{if(current.current===c)failed("Voice input is unavailable. Try typing or tap an answer.")}
   worker.onerror=fail
   worker.onmessage=({data})=>{
    if(current.current!==c)return
    if(data.status==="error")return fail()
    if(data.status==="ready"){ready=true;c.waiting=false;clearTimeout(c.timer);set("idle");label("Ready. Tap the microphone to speak.");return}
    if(data.mb)label("Loading voice input · "+data.mb+" MB")
   }
   c.timer=setTimeout(fail,120000)
   const binary=kit?.bytes("ear")
   worker.postMessage({kind:"load",binary,mjs:kit?.worker("earJs")},binary?[binary.buffer]:[])
  }catch{failed("Voice input is unavailable here. Type a reply instead.")}
 }
 const finish=()=>{
  const c=current.current
  if(c?.recorder?.state==="recording"){
   clearTimeout(c.timer);c.recorder.stop()
   c.stream.getTracks().forEach(t=>t.stop())
   set("working");label("Transcribing on this device…")
  }
 }
 const start=async()=>{
  stopPlayback()
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder||!window.OfflineAudioContext){
   label("This browser has no microphone support. Use the keyboard.");return
  }
  if(!ready){set("confirm");label("English voice input downloads about 55 MB on first use. Audio stays on this device.");return}
  cancel()
  set("request");label("Waiting for microphone access…")
  const c={owner:worker}
  current.current=c
  const fail=msg=>{if(current.current===c)failed(msg)}
  try{
   const stream=await capture({audio:{channelCount:1,echoCancellation:true,noiseSuppression:true},video:false})
   if(c!==current.current){stream.getTracks().forEach(t=>t.stop());return}
   c.stream=stream
   const parts=[],rec=c.recorder=new MediaRecorder(stream)
   rec.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
   rec.onerror=()=>fail("Recording interrupted. Try again.")
   rec.onstop=async()=>{
    if(current.current!==c)return
    stream.getTracks().forEach(t=>t.stop())
    try{
     // Resample once, downmix to mono and normalize the level before inference.
     const ctx=new OfflineAudioContext(1,16000,16000)
     const decoded=await ctx.decodeAudioData(await new Blob(parts,{type:rec.mimeType}).arrayBuffer())
     const samples=decoded.getChannelData(0).slice(0)
     if(current.current!==c)return
     let peak=0,total=0
     for(const x of samples){peak=Math.max(peak,Math.abs(x));total+=x*x}
     if(peak<.008||samples.length<4500||Math.sqrt(total/samples.length)<.0015)return fail("I didn’t catch that. Try again or type your answer.")
     const factor=Math.min(16,.86/peak)
     for(let i=0;i<samples.length;i++)samples[i]*=factor
     c.waiting=true
     c.timer=setTimeout(()=>fail("Transcription took too long. Try a shorter answer."),60000)
     worker.onerror=()=>fail("I couldn’t transcribe that recording.")
     worker.onmessage=({data})=>{
      if(current.current!==c)return
      c.waiting=false
      const text=data.text?.trim().replace(/^\[.*?\]$/,"")
      if(data.status!=="result"||!text||/\b(\w+(?: \w+){0,3})[,.!? ]+(?:\1[,.!? ]+){3}/i.test(text+" "))return fail("I couldn’t hear that. Try again or type your answer.")
      cancel();write(text);label("Check your words, then send.")
     }
     worker.postMessage({kind:"recognize",samples},[samples.buffer])
    }catch{fail("I couldn’t read this recording. Try typing instead.")}
   }
   rec.start();set("recording");label("Listening… Tap stop when you’re done.")
   c.timer=setTimeout(finish,20000)
  }catch{fail("Microphone unavailable. You can type or select an answer.")}
 }
 return {state,note,start,finish,cancel,load}
}
