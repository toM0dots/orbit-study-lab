import {test} from "node:test"
import assert from "node:assert/strict"
import {classes} from "../src/classroom.js"
import {probes} from "../src/probes.js"
import {makeProblem,grade} from "../src/practice.js"
import {issueFor,clues} from "../src/misconceptions.js"
import {evidence,appendNote,profile,mergeNotes,reminderActive,interest,orderedChecks,reviewWeight,day} from "../src/student.js"
import {quickQuestion,checkChoice,nextSupport} from "../src/diagnose.js"
import {localMessages,gpuModel,finalText} from "../src/localTutor.js"
import {experimentFor} from "../src/experiment.js"
import {snapshot} from "../src/helpContext.js"
import {readFileSync} from "node:fs"
const all=classes.flatMap(c=>c.items)
const l=k=>all.find(x=>x.topic===k)
const start=Date.UTC(2026,10,20)
let serial=0
function mark(notes,outcome,key="example",part="check",issue,dt=0){
 return appendNote(notes,evidence(part,key,outcome,issue),start+dt,"x"+(++serial))
}
const view=notes=>profile(notes,start)
test("A repeated miss on one item is one observation. Help and guesses are ungraded.",()=>{
 let n=mark(null,"hint")
 assert.equal(view(n).misses,0)
 n=mark(n,"pass")
 assert.equal(view(n).mode,"supported")
 assert.equal(view(n).independent,0)
 const first=mark(null,"pass")
 assert.equal(view(first).mode,"ready")
 assert.equal(view(mark(first,"unsure")).mode,"supported")
 n=mark(null,"miss")
 n=mark(n,"miss")
 assert.equal(view(n).mode,"retry")
 assert.equal(view(n).misses,1)
 n=mark(n,"miss","fresh")
 assert.equal(view(n).mode,"pattern")
 assert.equal(view(n).misses,2)
 assert.equal(nextSupport(l("signed"),view(n),classes[0]).topic,"slope")
 n=mark(n,"pass","fresh")
 assert.equal(view(n).mode,"supported")
 assert(!view(n).due)
 n=mark(n,"pass","test2")
 assert.equal(view(n).mode,"checking")
 n=mark(n,"pass","test3")
 assert.equal(view(n).mode,"ready")
 assert.equal(view(n).issue,null)
 assert.equal(view(n).streak,2)
})
test("Correct on the idea, struggling with calculation changes the suggested intervention",()=>{
 const cases=mark(mark(mark(null,"pass","concept","idea"),"miss","q1","mixed"),"miss","q2","stretch")
 assert(view(cases).separate)
 assert.equal(nextSupport(l("signed"),view(cases),classes[0]),null)
 assert(reviewWeight({mira:cases},start)>reviewWeight({needsReview:true},start))
})
test("Independent checks cover all skills and use fresh problems after the diagnostic",()=>{
 for(const lesson of all){
  const item=quickQuestion(lesson,{},false)
  const probe=probes[lesson.topic]
  assert(item.authored)
  assert(checkChoice(lesson,item,probe.choices[0]).right)
  assert.equal(checkChoice(lesson,item,probe.choices[1]).feedback,probe.misconception)
  assert.equal(checkChoice(lesson,item,probe.choices[2]).feedback,undefined)
  const notes=mark(null,"miss",item.question)
  const followup=quickQuestion(lesson,notes,false)
  assert(!followup.authored)
  assert.notEqual(followup.question,item.question)
  assert(checkChoice(lesson,followup,followup.answer).right)
 }
})
test("Recognize specific distractors, exclude ambiguous matches and all mathematically correct answers",()=>{
 const p=makeProblem(l("signed"),0,"mixed",()=>.3)
 const [a,b,c]=p.question.match(/\d+/g).map(Number)
 assert.equal(issueFor(p,a*b+3*c),"distance")
 assert.equal(issueFor(makeProblem(l("pairs"),1,"mixed",()=>.4),12),undefined)
 const a1=makeProblem(l("pairs"),1,"mixed",()=>.55)
 assert.equal(issueFor(a1,a1.question.match(/\d+/g).reduce((a,v)=>a+Number(v),0)),"sum")
 assert.equal(issueFor({answer:5,patterns:[[4,"sign"],[4,"factor"]]},4),undefined)
 let s=117, rng=()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/2**32)
 for(const item of all)for(let i=0;i<50;i++){
  const problem=makeProblem(item,i,i%2?"mixed":"stretch",rng)
  for(const [v,k] of problem.patterns||[]){
   assert(Number.isFinite(v),item.title)
   assert(clues[k],k)
   if(grade(problem,v))assert.equal(issueFor(problem,v),undefined)
  }
  assert(grade(problem,problem.answer))
  assert.equal(issueFor(problem,problem.answer),undefined)
  const m=experimentFor(item.topic,i)
  assert(snapshot(m,m.initial).problem.hint,item.topic)
 }
})
test("Reminders obey snooze, restrict themselves to observed lessons and space successful checks",()=>{
 const notes=mark(null,"pass")
 assert(!view(notes).due)
 assert(profile(notes,start+day*3).due)
 assert(!reminderActive({miraMode:"manual"},start))
 assert(!reminderActive({miraMode:"off"},start))
 assert(!reminderActive({snoozeUntil:start+1},start))
 assert(reminderActive({snoozeUntil:start},start))
 assert.equal(orderedChecks(classes,{},start).length,0)
 const ledger={[l("grip").id]:{mira:notes},[l("array").id]:{mira:mark(null,"miss")}}
 assert.deepEqual(orderedChecks(classes,ledger,start).map(s=>s.l.topic),["array","grip"])
 for(const text of ["I don’t feel like learning","too tired","i'm bored","不想学"])assert.equal(interest(text),"rest")
 for(const text of ["I’m lost","where do I start","idk"])assert.equal(interest(text),"unsure")
 assert.equal(interest("Why do we multiply?"),null)
})
test("Bounded notes merge independent tabs without restoring forgotten history or raw responses",()=>{
 const a=mark(null,"hint","sensitive question","guide")
 const b=mark(null,"miss","q1","model")
 const merged=mergeNotes(a,null,b)
 assert.equal(merged.events.length,2)
 assert(!JSON.stringify(merged).includes("sensitive"))
 const erased={cleared:start+13,events:[]}
 assert.equal(mergeNotes(erased,a,mark(a,"miss","q2")).events.length,0)
 let next=merged
 for(let i=0;i<200;i++)next=mark(next,"pass",String(i))
 assert.equal(next.events.length,48)
})
test("Local tutor prefers the exact relevant passage, preserves the current exercise, excludes unrelated history",()=>{
 const topic=l("slope")
 const ctx={passage:"Evidence after a long source",lastAnswer:"23",attempted:true,problem:{question:"Position at 2 s",hint:"Look up"}}
 for(const small of [true,false])for(const reasoning of [true,false]){
  const messages=localMessages({lesson:topic,reference:topic,context:ctx,question:"explain",history:[{id:"wrong",q:"stale",text:"stale"}],small,reasoning})
  const text=JSON.stringify(messages)
  assert.match(text,/Evidence after a long source/)
  assert.match(text,/Position at 2 s/)
  assert.doesNotMatch(text,/stale/)
  assert.equal(messages[0].role,reasoning?"user":"system")
 }
})
test("DeepSeek emits only a finished answer, never private drafts. Both GPU targets exist in WebLLM",()=>{
 assert.equal(finalText("<think>private</think>Final",true),"Final")
 assert.equal(finalText("partial",true),"")
 assert.equal(finalText("<think>unfinished",true),"")
 assert.equal(finalText("<answer>Student answer</answer>",true),"Student answer")
 assert.equal(finalText("private</think>incomplete",true,"length"),"")
 assert.equal(finalText("Plain",false),"Plain")
 const bundle=readFileSync("node_modules/@mlc-ai/web-llm/lib/index.js","utf8")
 for(const half of [true,false])for(const name of ["gpu","deepseek"]){
  const id=gpuModel(name,half)
  assert(bundle.split("\n").some(line=>line.trim().startsWith('model_id: "'+id+'"')),id)
 }
})


test("A closed difficulty cannot reappear from an unrelated hint",()=>{
 let n=mark(null,"miss","old","guide","rate")
 n=mark(n,"pass","first")
 n=mark(n,"pass","second")
 n=mark(n,"hint","new")
 assert.equal(view(n).issue,undefined)
 assert.equal(view(n).misses,0)
 assert.equal(view(mark(n,"miss","new")).mode,"retry")
 assert.equal(view(mark(mark(null,"pass"),"unsure")).last.guessed,true)
})

test("A fresh example avoids the question just shown, even without a saved history or with a full small bank",()=>{
 for(const course of classes)for(const l of course.items){
  const fixed=()=>.5
  const first=quickQuestion(l,{},true,fixed)
  const next=quickQuestion(l,{},true,fixed,first.question)
  assert.notEqual(next.question,first.question,l.topic)
  let notes={}
  for(let i=0;i<24;i++){
   const p=makeProblem(l,i,"mixed",()=>(i+.5)/24)
   notes=appendNote(notes,evidence("recheck",p.question,"pass"),Date.now()+i,"event"+i)
  }
  assert.notEqual(quickQuestion(l,notes,true,fixed,first.question).question,first.question,l.topic)
 }
})

import {steps,smallerStep} from "../src/reasoningSteps.js"
import {observation} from "../src/diagnose.js"
test("All 164 smaller decisions isolate one part of an ungraded check without inventing another failure",()=>{
 assert.equal(Object.keys(steps).length,164)
 for(const lesson of all){
  const p=quickQuestion(lesson,null)
  const smaller=smallerStep(lesson,()=>.05)
  const swapped=smallerStep(lesson,()=>.85)
  assert.notEqual(smaller.question,p.question)
  assert(smaller.why&&smaller.answer)
  assert.equal(new Set(smaller.options).size,2)
  assert.equal(smaller.options[0],swapped.options[1])
  const wrong=mark(null,"miss",p.question,"check","probe")
  for(const correct of [true,false]){
   const state=view(mark(wrong,correct?"step-pass":"step-miss",p.question,"check"))
   assert.equal(state.misses,1)
   assert.equal(state.trials.length,1)
   assert.equal(state.independent,0)
   assert.equal(state.separate,correct)
   assert(observation(lesson,state).includes(smaller.why))
  }
 }
})
test("A partly attempted check retains the clue after reopening",()=>{
 for(const lesson of all){
  const p=quickQuestion(lesson,null)
  const help=mark(null,"hint",p.question)
  const resume=quickQuestion(lesson,help)
  assert.equal(resume.question,p.question)
  assert.equal(resume.resume,true)
  assert.equal(view(mark(help,"assisted",p.question)).mode,"supported")
  assert.notEqual(quickQuestion(lesson,mark(help,"assisted",p.question)).question,p.question)
 }
})

import {reflection} from "../src/diagnose.js"
test("A student can ask for diagnosis without knowing the topic or losing credit",()=>{
 const topic=l("pairs"),state=view(null)
 for(const q of ["I don’t know what I don’t know", "What am I struggling with?", "I don't know what to ask","Can you tell me what I should practice?","I'm lost"]){
  assert.match(reflection(topic,state,q),/counting pairs/,q)
 }
 assert.equal(reflection(topic,state,"Why do we multiply?"),undefined)
 assert.equal(interest("I don't want to add these. Should I multiply?"),null)
 assert.equal(interest("I don't want to study"),"rest")
 const wrong=mark(null,"miss","ex","check","probe")
 assert.match(reflection(topic,view(wrong),"What am I struggling with?"),/single items/)
 const corrected=mark(wrong,"step-pass","ex")
 assert.match(reflection(topic,view(corrected),"What am I missing?"),/drink/)
 const msg=base=>JSON.stringify(localMessages({lesson:topic,reference:base,question:"help",context:{clue:"private teaching example"}}))
 assert.match(msg(topic),/private teaching example/)
 assert.doesNotMatch(msg(l("signed")),/private teaching example/)
})

