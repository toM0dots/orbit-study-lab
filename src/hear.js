// Audio stays inside this worker. The only downloads are the runtime and public model files.
import {env,pipeline} from '@huggingface/transformers'
env.allowLocalModels=false
env.useBrowserCache=typeof caches!=="undefined"
const wasm=env.backends.onnx.wasm
wasm.numThreads=1
wasm.proxy=false
let transcriber
async function open(binary,mjs){
 // Blob modules have no folder for resolving relative URLs. An explicit
 // wasm URL lets the portable runtime use the copy embedded in the ZIP.
 const url=binary?URL.createObjectURL(new Blob([binary],{type:"application/wasm"})):null
 if(url)wasm.wasmPaths={mjs,wasm:url}
 else{
  wasm.wasmPaths={mjs:new URL("./ear.mjs",self.location.href).href}
  const response=await fetch(new URL("./ear.wasm",self.location.href))
  if(!response.ok)throw Error("Speech runtime unavailable.")
  wasm.wasmBinary=new Uint8Array(await response.arrayBuffer())
 }
 const files={}
 let last=-1
 try{
  transcriber=await pipeline("automatic-speech-recognition","Xenova/whisper-tiny.en",{
   device:"wasm",dtype:"q8",
   progress_callback:e=>{
    if(e.status!=="progress"||!e.file)return
    files[e.file]=e.loaded||0
    const mb=Math.round(Object.values(files).reduce((a,b)=>a+b,0)/1e6)
    if(mb!==last){last=mb;self.postMessage({status:"loading",mb})}
   }
  })
 }finally{if(url)URL.revokeObjectURL(url)}
 self.postMessage({status:"ready"})
}
self.onmessage=async({data})=>{
 try{
  if(data.kind==="load"){await open(data.binary,data.mjs);return}
  if(!transcriber||!data.samples)throw Error("Not ready")
  const out=await transcriber(data.samples,{max_new_tokens:Math.max(10,Math.min(80,Math.ceil(data.samples.length/16000*6+6))),do_sample:false,return_timestamps:false,condition_on_prev_tokens:false})
  self.postMessage({status:"result",text:out.text.trim()})
 }catch(e){self.postMessage({status:"error",message:String(e?.message||"Couldn’t transcribe.").slice(0,170)})}
}
