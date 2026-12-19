import {gpuModel,localMessages} from "./localTutor.js"
// Optional, explicit download. All inference runs in a dedicated local CPU or GPU worker.
let reasoning=false,cpu=null,controller=null,current=null,queue=Promise.resolve()
export function stopGeneration(){current?.abort();worker?.postMessage({stop:true})}
let worker, next=0, pending=new Map()
function ask(payload,progress){
 return new Promise((resolve,reject)=>{
  const id=++next
  pending.set(id,{resolve,reject,progress})
  worker.postMessage({id,...payload})
 })
}
export function unload(){
 stopGeneration();reasoning=false;controller?.abort();controller=null;cpu=null;queue=Promise.resolve()
 worker?.terminate();worker=null
 for(const job of pending.values())job.reject(Error("Stopped"))
 pending.clear()
}
export async function openModel(progress,device="cpu",file){
 unload()
 controller=new AbortController()
 const signal=controller.signal
 if(device==="cpu"){
  const {openCPU}=await import("./cpu.js")
  signal.throwIfAborted()
  const run=await openCPU(progress,signal,file)
  signal.throwIfAborted()
  cpu=run
  return "Qwen 2.5 0.5B · CPU"
 }
 if(!navigator.gpu)throw Error("WebGPU is unavailable. Use a WebGPU browser or continue in Study mode.")
 const adapter=await navigator.gpu.requestAdapter()
 signal.throwIfAborted()
 if(!adapter)throw Error("No compatible GPU found. Try the compact CPU model.")
 reasoning=device==="deepseek"
 const model=gpuModel(device,adapter.features.has("shader-f16"))
 worker=new Worker(window.orbitPack?.worker("inference")||new URL("./inference.js",document.baseURI),{type:"module"})
 worker.onmessage=({data})=>{
  let job=pending.get(data.id)
  if(!job)return
  if(data.progress!=null){job.progress?.(data.progress);return}
  pending.delete(data.id)
  if(data.error)job.reject(Error(data.error));else job.resolve(data.result)
 }
 worker.onerror=()=>unload()
 try{await ask({model},progress)}catch(err){if(!signal.aborted)unload();throw err}
 return reasoning?"DeepSeek R1 Distill Qwen 7B · GPU":"Qwen 2.5 1.5B · GPU"
}
export async function generate(question,lesson,reference,history,cfg,progress,context={}){
 const messages=localMessages({question,lesson,reference,history,cfg,context,small:!!cpu,reasoning})
 const task=new AbortController()
 current=task
 const infer=async()=>{
  task.signal.throwIfAborted()
  return cpu?cpu(messages,progress,task.signal):ask({messages},progress)
 }
 const result=queue.then(infer,infer)
 queue=result.catch(()=>{})
 try{return await result}finally{if(current===task)current=null}
}

