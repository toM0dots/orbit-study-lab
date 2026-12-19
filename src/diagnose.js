import {chineseNote} from "./zh/tutor.js"
import {makeProblem,grade} from "./practice.js"
import {steps} from "./reasoningSteps.js"
import {probes} from "./probes.js"
import {clues,issueFor} from "./misconceptions.js"
import {signature,profile,parts} from "./student.js"

export function quickQuestion(l,notes,fresh=false,rng=Math.random,previous=""){
 const p=l.probe||probes[l.topic],trials=profile(notes).trials
 const seen=new Map(trials.map((t,i)=>[t.key,i]))
 if(previous)seen.set(signature(previous),trials.length+1)
 const last=trials.at(-1)
 const resume=last?.part==="check"&&last.key===signature(p.question)&&last.help&&!last.correct&&!last.miss
 if(!fresh&&(resume||!seen.has(signature(p.question)))){
  const options=[...p.choices]
  for(let i=options.length-1;i>0;i--){
   const j=Math.floor(rng()*(i+1))
   ;[options[i],options[j]]=[options[j],options[i]]
  }
  return {question:p.question,answer:p.choices[0],options,hint:p.hint,explain:p.why,authored:true,resume:!!resume}
 }
 // Even a small, exhausted problem bank can revisit its oldest example.
 // Sweep the parameter range if random samples keep hitting the same prompt.
 let best,oldest=Infinity
 for(let i=0;i<40;i++){
  const item=makeProblem(l,i,"mixed",i<16?rng:()=>((i-16)+.5)/24)
  const rank=seen.get(signature(item.question))
  if(rank===undefined)return item
  if(rank<oldest){oldest=rank;best=item}
 }
 return best
}
export function checkChoice(l,p,value){
 const right=grade(p,value)
 const misconception=p.authored&&String(value)===(l.probe||probes[l.topic]).choices[1]
 const issue=right?undefined:misconception?"probe":issueFor(p,value)
 const feedback=l.zh?(issue==="probe"?l.probe.misconception:p.hint):issue==="probe"?probes[l.topic].misconception:clues[issue]
 return {right,issue,feedback}
}
export function observation(l,state){
 if(!state.last)return ""
 if(l.zh)return chineseNote(l,state)
 if(state.last.guessed)return "You said you guessed. A new example can check the idea."
 if(state.last.step===true)return "You got this part right on a second look. "+steps[l.topic][3]+" Try putting the steps together."
 if(state.last.step===false)return "Start here on the next try. "+steps[l.topic][3]
 if(state.mode==="checking")return "You solved a new example on your own. Let’s see if it sticks."
 if(state.issue==="probe")return probes[l.topic].misconception
 if(clues[state.issue])return clues[state.issue]
 if(state.separate&&state.attention)return "The idea made sense on its own. Let’s try setting up the calculation."
 if(state.mode==="supported")return "You used help and then solved the problem."
 if(state.mode==="clue")return "You asked for a clue. We can try a smaller example."
 if(state.mode==="ready"||state.mode==="checking")return "You answered "+(parts[state.last.part]||"a question")+" without help."
 if(state.misses>1)return "Two different questions on this idea needed another try."
 return "Let’s check the idea behind "+(parts[state.last.part]||"this step")+"."
}
// Student-initiated reflection uses the local evidence, never a model-generated label.
export function reflection(l,state,text){
 if(!l?.topic||!probes[l.topic])return
 // A question about the visible experiment is not a request for self-diagnosis.
 if(l.zh&&/^(?:我(?:应该|该))?观察什么[？?！!。]*$/.test(text.trim()))return
 if(l.zh)return /我(到底|应该)?(哪里|哪儿|该|不明白|不懂|不会)|不知(道)?从哪|我的问题|帮我诊断|我卡在|怎么复习|where to start/i.test(text)?chineseNote(l,state):undefined
 const q=text.trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[.,!?]/g,"").replace(/\s+/g," ")
 if(!/^(?:mira |please |can you (?:tell me )?)*(?:what (?:am i (?:missing|struggling with|confused about|doing wrong)|(?:(?:should|do) i|i should|i) (?:need to )?(?:practice|review|work on)|(?:don't|dont|do i not) (?:i )?(?:get|know|understand))|where am i (?:lost|stuck|struggling)|diagnose me|(?:i )?(?:don't|dont|do not) (?:even )?know (?:what (?:to ask|i(?:'m| am) (?:missing|confused about|stuck on)|i (?:don't|dont|do not) (?:know|understand|get))|where to begin)|i(?:'m| am) (?:totally |completely )?lost|i have no idea(?: what to ask)?|i (?:don't|dont|do not) understand (?:anything|any of this))(?: here| in this lesson| yet)?$/.test(q))return
 if(!state?.last)return "You don’t have to know what to ask. We can try one short question about "+probes[l.topic].skill.toLowerCase()+" and see which part to work on."
 if(state.mode==="ready")return "You solved the last example on your own. Let’s change the numbers and see which part still feels uncertain."
 return observation(l,state)
}

export function nextSupport(l,state,course){
 const prereq=probes[l.topic]?.prereq
 return state.attention&&state.misses>=2&&!state.separate&&prereq?course.items.find(x=>x.topic===prereq):null
}
