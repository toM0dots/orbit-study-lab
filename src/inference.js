import {CreateMLCEngine} from "@mlc-ai/web-llm"
import {finalText} from "./localTutor.js"
let engine,reasoning=false
self.onmessage=async ({data:{id,model,messages,stop}})=>{
 try{
  if(stop){engine?.interruptGenerate();return}
  if(model){
   reasoning=model.startsWith("DeepSeek-")
   engine=await CreateMLCEngine(model,{initProgressCallback:report=>self.postMessage({id,progress:report.text})})
   self.postMessage({id,result:model})
  }else{
   const res=await engine.chat.completions.create({messages,temperature:reasoning ? .6 : .28,max_tokens:reasoning?1536:260,stream:true})
   let result="",finish
   for await(const part of res){
    result+=part.choices[0]?.delta?.content||""
    finish=part.choices[0]?.finish_reason||finish
    if(!reasoning)self.postMessage({id,progress:result})
   }
   result=finalText(result,reasoning,finish)
   if(!result)throw Error("No answer")
   self.postMessage({id,result})
  }
 }catch{
  self.postMessage({id,error:model?"The model couldn’t load. Check your connection, free space and WebGPU support. You can keep using Study mode.":"Generation stopped. Try shortening the question."})
 }
}

