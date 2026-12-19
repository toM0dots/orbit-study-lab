import {gunzipSync} from "fflate"
import {synthesize} from "./synthesize.js"
self.onmessage=async({data})=>{
 try{
  const raw=data.bytes||await (await fetch("./speech.bin")).arrayBuffer()
  const mod=await WebAssembly.compile(gunzipSync(new Uint8Array(raw)))
  const clean=data.text.normalize("NFKD").replace(/[^\x20-\x7e]/g," ").replace(/\s+/g," ").trim().slice(0,2400)
  if(!clean)throw Error("Empty")
  const sound=await synthesize(mod,clean)
  self.postMessage({sound},[sound.buffer])
 }catch{self.postMessage({error:true})}
}
