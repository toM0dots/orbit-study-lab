import {Wllama} from '@wllama/wllama'
export const MODEL_URL="https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF/resolve/main/qwen2.5-0.5b-instruct-q4_k_m.gguf"
async function getWeights(progress,signal){
 let cache
 try{cache=await caches.open("orbit-qwen-v1");const saved=await cache.match(MODEL_URL);if(saved)return await saved.blob()}catch{}
 progress("Downloading the compact model…")
 const response=await fetch(MODEL_URL,{signal,credentials:"omit",referrerPolicy:"no-referrer"})
 if(!response.ok||!response.body)throw Error("Download failed")
 const reader=response.body.getReader()
 let size=0,last=-1,parts=[]
 for(;;){
  const {done,value}=await reader.read()
  if(done)break
  size+=value.length
  if(size>515000000){await reader.cancel();throw Error("Unexpected model size")}
  parts.push(value)
  const mb=Math.round(size/1e6)
  if(mb!==last)progress("Downloading model · "+mb+" of 491 MB")
  last=mb
 }
 const file=new Blob(parts)
 parts=[]
 if(size<490000000||(await file.slice(0,4).text())!=="GGUF")throw Error("Download incomplete")
 try{await cache?.put(MODEL_URL,new Response(file))}catch{}
 return file
}
export async function openCPU(progress,signal,local){
 const bytes=window.orbitPack?.bytes("cpu")
 const path=bytes?URL.createObjectURL(new Blob([bytes],{type:"application/wasm"})):new URL("./cpu.wasm",document.baseURI).href
 let client
 try{
  const file=local||await getWeights(progress,signal)
  signal.throwIfAborted()
  if(file.size>600000000||await file.slice(0,4).text()!=="GGUF")throw Error("Wrong model")
  progress("Preparing Qwen for this device…")
  const quiet=()=>{}
  client=new Wllama({"single-thread/wllama.wasm":path},{suppressNativeLog:true,logger:{log:quiet,warn:quiet,error:quiet,debug:quiet}})
  const close=()=>client.exit().catch(()=>{})
  signal.addEventListener("abort",close,{once:true})
  await client.loadModel([file],{n_ctx:3072,n_batch:128,n_threads:1})
  signal.throwIfAborted()
  return async (messages,progress,request)=>{
   const prompt=messages.map(m=>"<|im_start|>"+m.role+"\n"+m.content.replace(/<\|/g,"< |")+"<|im_end|>\n").join("")+"<|im_start|>assistant\n"
   const text=await client.createCompletion(prompt,{nPredict:155,onNewToken:(_n,_piece,text)=>progress(text),sampling:{temp:.3,top_p:.9,penalty_repeat:1.12},stopTokens:[151645,151643],useCache:true,abortSignal:request})
   const reply=text.split("<|im_")[0].trim()
   if(!reply)throw Error("No answer")
   return reply
  }
 }catch(e){
  if(client&&!signal.aborted)await client.exit().catch(()=>{})
  throw Error(signal.aborted?"Stopped.":local?"Couldn’t open the model. Use Qwen 2.5 0.5B Instruct Q4_K_M in GGUF format.":"The compact model couldn’t load. Check network access and memory, or open the model file from this device.")
 }finally{if(bytes)URL.revokeObjectURL(path)}
}
