import test from "node:test"
import assert from "node:assert/strict"
import {classes} from "../src/classroom.js"
import {buildLesson,reply} from "../src/engine.js"
import {asSpeech,evaluateTurn,respond} from "../src/coach.js"
import {makeProblem} from "../src/practice.js"
import {experimentFor} from "../src/experiment.js"
import {correction} from "../src/steps.js"

const [physics,amc,math]=classes
const slope=physics.items[0],pairs=amc.items.find(l=>l.topic==="pairs")
const byTopic=(c,topic)=>c.items.find(l=>l.topic===topic)
const ask=(c,l,q,ctx={},history=[])=>reply(q,l,c,{},history,ctx)
const partner=(l,course,index,answer,opts={})=>respond({l,course,index,turns:l.turns,answer,history:[],...opts})
function grounded(response,lesson){
 assert.equal(response.id,lesson.id,response.text)
 assert.equal(response.grounded,true,response.text)
 assert.ok(response.text.trim().length)
}

test("Lunches contrast a single menu item and a complete meal in chat and by voice",()=>{
 for(const q of ["Why do we multiply rather than add?", "Why multiply?", "Why can't I just add them?", "Why not 5?", "How did you get 6?", "What is the difference between adding and multiplying?", "I don't understand why we multiply and not add", "Why did we add before?"]){
  const r=ask(amc,pairs,q)
  grounded(r,pairs)
  assert.match(r.text,/3 \+ 2 = 5/)
  assert.match(r.text,/3 × 2 = 6/)
  assert.doesNotMatch(r.text,/cancel|telescop/i)
  const spoken=partner(pairs,amc,1,q)
  assert.equal(spoken.free,false)
  assert.equal(spoken.index,1)
  assert.match(asSpeech(spoken.text),/times/)
 }
})

test("Use the last completed prompt and the actual question awaiting a retry",()=>{
 const previousTurn=pairs.turns[1],turn=pairs.turns[2]
 const past=ask(amc,pairs,"Why?",{previousTurn,turn})
 assert.match(past.text,/lunch/)
 const correction=ask(amc,pairs,"Why is my answer wrong?",{previousTurn,turn,incorrect:true,lastAnswer:"6"})
 assert.match(correction.text,/hats/)
 const history=[{q:turn.prompt+" — 6",text:turn.hint,id:pairs.id}]
 assert.match(ask(amc,pairs,"What went wrong?",{},history).text,/scarves/)
 assert.match(partner(pairs,amc,2,"Why?",{retry:true}).text,/hats/)
 assert.match(partner(pairs,amc,2,"Why?").text,/lunch/)
 assert.match(partner(slope,physics,2,"Why?").text,/2 m\/s²/)
 assert.match(partner(slope,physics,2,"Why?",{retry:true}).text,/−0.75 m/)
})

test("Stationary can mean accelerating, and yes/no fits the revised moving-cart question",()=>{
 assert.equal(evaluateTurn(slope.turns[0],"No."),true)
 assert.equal(evaluateTurn(slope.turns[0],"Yes"),false)
 const q="Why is the acceleration nonzero when the cart stops?"
 const r=ask(physics,slope,q)
 grounded(r,slope)
 assert.match(r.text,/−2, 0 and \+2 m\/s/)
 assert.match(r.text,/2 m\/s²/)
 assert.match(ask(physics,slope,"Why?",{},[{q,...r}]).text,/2 m\/s each second/)
 assert.match(ask(physics,slope,"What is the position at 2 seconds?").text,/−1 m/)
 assert.match(ask(physics,slope,"What is its velocity at t = 3?").text,/2 m\/s/)
 assert.match(ask(physics,slope,"Show me the calculus").text,/derivative/)
})

test("Short operation questions are interpreted within the current topic",()=>{
 for(const [c,topic,detail] of [[amc,"teams",/same team.*[Dd]ivide by 2/],[amc,"banana",/identical letters/],[physics,"pulley",/both masses/],[math,"triangle",/two copies/i],[math,"divideFrac",/reciprocal/],[math,"change",/starting amount/]]){
  const l=byTopic(c,topic),r=ask(c,l,"Why divide?")
  grounded(r,l)
  assert.match(r.text,detail)
 }
})

test("Help never masquerades as a scored answer and uses the current hint in all 164 topics",()=>{
 for(const course of classes)for(const l of course.items){
  for(const t of l.turns){
   for(const q of ["I don’t get it","I’m not sure", "Help me start", "I don't know", "Can I have a hint?", "Please don’t tell me the answer"]){
    assert.equal(evaluateTurn(t,q),"hint",q)
    assert.equal(ask(course,l,q,{turn:t}).text,t.hint,l.topic+" "+q)
   }
   assert.equal(evaluateTurn(t,"Why is my answer wrong?"),null)
  }
  for(const q of ["Why?", "Why is my answer wrong?", "Where did I go wrong?", "What should I notice?", "Could you explain it again?"])grounded(ask(course,l,q),l)
 }
 const hint=partner(pairs,amc,1,"I’m stuck")
 assert.equal(hint.index,1)
 assert.equal(hint.correct,undefined)
 assert.equal(hint.text,pairs.turns[1].hint)
})

test("A new practice item retains its own values and does not silently switch to the lesson example",()=>{
 const problem=makeProblem(pairs,1,"mixed",()=>.88)
 const unanswered=ask(amc,pairs,"I’m not sure where to start",{problem})
 assert.equal(unanswered.text,problem.hint)
 assert.ok(!unanswered.text.includes(problem.answer))
 const attempted=ask(amc,pairs,"Where did I go wrong?",{problem:{lesson:pairs,mode:"mixed",problem},attempted:true,incorrect:true,lastAnswer:problem.patterns[0][0]})
 grounded(attempted,pairs)
 assert.match(attempted.text,/individual choices/)
 assert.ok(attempted.text.includes(problem.explain))
 assert.doesNotMatch(attempted.text,/3 × 2 = 6/)
 const experiment=experimentFor(slope.topic,7)
 const lab={lesson:slope,mode:"lab",seed:7}
 assert.equal(ask(physics,slope,"I don’t get it",{problem:lab}).text,experiment.hint)
 assert.equal(ask(physics,slope,"Show the solution",{problem:lab}).text,experiment.solution)
 const repair=correction(slope)
 const result=ask(physics,slope,"Where did I go wrong?",{problem:{mode:"repair",repair},incorrect:true})
 assert.ok(result.text.includes(repair.lines[repair.bad]))
})

test("Starter and diagnostic buttons follow each generated practice problem",()=>{
 for(const course of classes)for(const l of course.items){
  for(const mode of ["mixed","stretch","recall"]){
   const problem=makeProblem(l,1,mode,()=>.51)
   assert.equal(ask(course,l,"I’m not sure where to start",{problem}).text,problem.hint,l.topic)
   const r=ask(course,l,"Where did I go wrong?",{problem,incorrect:true})
   grounded(r,l)
   assert.ok(r.text.includes(problem.explain),l.topic+" "+r.text)
  }
 }
})

test("Deliberate changes of subject and their follow-ups can leave the current lesson",()=>{
 for(const [c,l,q,target] of [[amc,pairs,"What is a telescoping product?","chain"],[physics,slope,"What is terminal speed?","drag"],[physics,slope,"What about projectile motion?","flight"],[math,math.items[0],"What is area of a triangle?","triangle"]]){
  const next=byTopic(c,target),r=ask(c,l,q)
  grounded(r,next)
  grounded(ask(c,l,"Why?",{},[{q,...r}]),next)
 }
 for(const c of classes)for(const l of c.items)assert.equal(ask(c,c.items[0],"Explain "+l.title+" simply").id,l.id)
 const accidental={id:byTopic(amc,"chain").id,q:"Why do we multiply rather than add?"}
 grounded(ask(amc,pairs,"Why?",{},[accidental]),pairs)
})

test("No stray keyword, future bridge or generic command can supply a false citation",()=>{
 for(const q of ["Explain photosynthesis simply","Why does the sun use fusion?","What is the mass of plutonium?","What happens to the derivative of sin(x)?"]){
  const r=ask(physics,slope,q)
  assert.match(r.text,/couldn’t match/)
  assert.equal(r.grounded,true)
  assert.equal(r.id,undefined)
  assert.equal(r.passage,undefined)
  const spoken=partner(slope,physics,0,q)
  assert.equal(spoken.free,false)
  assert.equal(spoken.id,undefined)
 }
})

test("Uploaded pages preserve exact evidence and cross-file matches for optional on-device answers",()=>{
 const text="A decomposer breaks down dead organic matter and recycles nutrients."
 const items=["Cell biology\nMitochondria produce ATP during cellular respiration. ATP powers transport.","Ecosystems\n"+text].map((text,i)=>buildLesson({text,unit:"Section"},"Notes","page"+i))
 const c={items},l=items[0]
 for(const q of ["What does a decomposer do?","Explain decomposers simply"]){
  const r=ask(c,l,q)
  assert.equal(r.id,items[1].id)
  assert.equal(r.passage,text)
  const p=respond({l,course:c,turns:[],index:0,answer:q})
  assert.equal(p.passage,text)
  assert.equal(p.free,true)
 }
 assert.equal(ask(c,l,"Explain photosynthesis simply").id,undefined)
 assert.match(ask(c,l,"Explain this simply").text,/ATP/)
})

test("Ordinary requests for a method, solution or earlier explanation stay on the live exercise",()=>{
 const solution=["Show me how to solve this","How do I solve this?", "Walk me through it", "Explain the solution"]
 const explanation=["What does this mean?","Can you explain why?", "Can you explain it to me?", "Can you explain the previous question?"]
 const hint=["What is the next step?","I need help with this problem","What formula do I use?"]
 for(const c of classes)for(const l of c.items){
  const problem=makeProblem(l,1,"mixed",()=>.65)
  const active={problem:{lesson:l,mode:"mixed",problem}}
  assert.ok(ask(c,l,"Why do we have to do this?",active).text.includes(l.story.insight),l.topic)
  for(const q of [...solution,...explanation,...hint]){
   const before=ask(c,l,q,active)
   grounded(before,l)
   if(solution.includes(q))assert.equal(before.text,problem.explain,l.topic+" "+q)
   if(hint.includes(q))assert.equal(before.text,problem.hint,l.topic+" "+q)
   const after=ask(c,l,q,{...active,attempted:true,incorrect:true})
   grounded(after,l)
   if(!hint.includes(q))assert.ok(after.text.includes(problem.explain),l.topic+" "+q)
  }
  const earlier=ask(c,l,"Can you explain the previous question?",{turn:l.turns[1],previousTurn:l.turns[0]})
  assert.equal(earlier.text,l.turns[0].explain)
 }
})
