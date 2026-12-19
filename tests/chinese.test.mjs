import {test} from "node:test"
import assert from "node:assert/strict"
import {classes} from "../src/classroom.js"
import {cards,makeProblem,grade} from "../src/practice.js"
import {correction} from "../src/steps.js"
import {practiceSet} from "../src/sets.js"
import {checkChoice,quickQuestion} from "../src/diagnose.js"
import {smallerStep} from "../src/reasoningSteps.js"
import {activityContext} from "../src/helpContext.js"
import {experimentFor,lessonExperiment,correctExperiment,experimentHelp} from "../src/experiment.js"
import {route,units,transition} from "../src/journey.js"
import {changesForSave,compactWorkspace} from "../src/workspace.js"
import {evaluateTurn,respond} from "../src/coach.js"
import {reply} from "../src/engine.js"
import {displayCourses,packs,guiding} from "../src/zh/catalog.js"
import {companion} from "../src/geometry/models.js"
import {sectionOf} from "../src/geometry/outline.js"
import {exercise} from "../src/zh/practice.js"
import bank from "../src/junior/bank.js"
import {publications,related} from "../src/junior/reading.js"
import katex from "katex"

const courses=displayCourses({courses:classes,language:"zh"})
const math=s=>{assert.ok(s?.length);assert.doesNotMatch(s,/undefined|NaN|[a-z]{5,}/)}
const cn=s=>assert.match(s,/[\u4e00-\u9fff]/)
test("Five complete packs, one shared route and original imports",()=>{
 assert.equal(courses.length,5)
 assert.equal(courses.flatMap(c=>c.items).length,164)
 for(const [i,c] of courses.entries()){
  assert.equal(Object.keys(packs[c.id]).length,c.items.length)
  assert.equal(units(c).length,guiding[i].length)
  assert.deepEqual(c.items.map(l=>l.id),classes[i].items.map(l=>l.id))
  const log={[c.items[0].id]:{done:true}}
  assert.equal(route(c,log).first.id,route(classes[i],log).first.id)
  for(const l of c.items){
   for(const text of [l.title,l.unitGroup,l.story.hook,l.story.insight,l.story.bridge,l.work[5],l.probe.question,l.small[0]])cn(text)
   assert.equal(l.turns.length,3)
   assert.equal(cards(l).length,4)
   assert.equal(correction(l).broken.filter((s,i)=>s!==l.work[i]).length,1,l.topic)
   for(const t of l.turns){
    cn(t.prompt);math(t.hint);math(t.explain)
    assert.equal(evaluateTurn(t,t.choices[t.right]),true,l.topic)
    assert.equal(evaluateTurn(t,t.choices[1-t.right]),false,l.topic)
   }
   assert.ok(katex.renderToString(l.tex,{throwOnError:true,strict:false}),l.topic)
   if(i===0){cn(l.steps[0]);cn(l.steps[2])}
   const probe=quickQuestion(l)
   assert.equal(new Set(probe.options).size,3)
   assert.equal(checkChoice(l,probe,probe.answer).right,true,l.topic)
   assert.equal(checkChoice(l,probe,l.probe.choices[1]).issue,"probe",l.topic)
   const step=smallerStep(l)
   assert.ok(step.options.includes(step.answer))
  }
 }
 const added={imported:true,title:"Original",text:"Private notes"}
 const raw={...classes[1],items:[...classes[1].items,added]}
 assert.equal(displayCourses({courses:[raw],language:"zh"})[0].items.at(-1),added)
 assert.equal(displayCourses({courses:classes,language:"zh",languages:{fundamental:"en"}})[2],classes[2])
 assert.equal(displayCourses({courses:classes,languages:{"middle-physics":"zh"}})[4],courses[4])
})
test("Chinese simulations reuse all original parameter states, grading, visuals and help",()=>{
 for(const c of courses)for(const l of c.items)for(let i=0;i<60;i++){
  const e=lessonExperiment(l,i),source=experimentFor(l.topic,i)
  assert.deepEqual(e.answer,source.answer,l.topic)
  assert.equal(correctExperiment(e,e.answer),true,l.topic)
  assert.equal(correctExperiment(e,e.initial),false,l.topic)
  assert.doesNotMatch(e.prompt+e.solution,/undefined|NaN|Infinity|#/i,l.topic)
  cn(e.prompt);cn(e.hint);cn(e.solution);cn(experimentHelp(e,e.initial,1))
  if(i<3)assert.equal(activityContext(l,i).question,e.prompt)
  if(e.draw)assert.deepEqual(e.draw(e.answer),source.draw(source.answer))
 }
})
test("Chinese drills have valid answers, unique options and matched book drawings",()=>{
 for(const c of courses)for(const l of c.items){
  for(const mode of ["mixed","stretch","recall"])for(let i=0;i<10;i++){
   const p=makeProblem(l,i,mode,()=>(i+.5)/10)
   cn(p.question);math(p.explain);cn(p.hint)
   assert.equal(grade(p,p.answer),true,l.topic)
   if(p.options){
    assert.equal(new Set(p.options).size,mode==="recall"?2:5,l.topic)
    assert.equal(p.options.filter(x=>grade(p,x)).length,1,l.topic)
   }
   if(p.wrong!==undefined)assert.equal(grade(p,p.wrong),false,l.topic)
  }
  assert.equal(practiceSet(l,c).length,6)
 }
 for(let n=1;n<=520;n++){
  const {topic,start}=sectionOf(n)
  const p=exercise(courses[3].items.find(l=>l.topic===topic),3+Math.floor((n-start)/2),(n-start)%2===1)
  assert.equal(p.answer,companion(topic,n).answer)
  assert.deepEqual(p.picture,companion(topic,n).picture)
 }
})
test("Chinese practice bank has four unique prompts per physics lesson and question references",()=>{
 const seen=new Set()
 for(const {topic} of courses[4].items){
  const questions=bank[topic]
  assert.equal(questions.length,4)
  assert.ok(related[topic].length)
  for(const [idx,nums,title] of related[topic]){
   assert.ok(new URL(publications[idx][2]).protocol==="https:")
   assert.match(nums,/^[\d、]+$/);cn(title)
  }
  for(const [q,answer,options,hint,explain] of questions){
   cn(q);cn(hint);cn(explain)
   assert.ok(!seen.has(q));seen.add(q)
   if(typeof options==="string")assert.ok(Number.isFinite(Number(answer)))
   else assert.equal(new Set([answer,...options]).size,3)
  }
 }
 assert.equal(seen.size,80)
 assert.equal(grade({answer:"80",numeric:true},"８０"),true)
})
test("Course language, progress and concurrent practice survive compact storage",()=>{
 const old={courses:classes,progress:{},last:{}}
 const flow=transition({},4,{type:"guide",index:1,text:"对。",lang:"zh"})
 const next={...old,languages:{fundamental:"zh"},progress:{a:flow}}
 const saved=changesForSave({...old,languages:{"amc-8":"en"},progress:{a:{cnExercise1:{done:true}}}},old,next)
 assert.equal(saved.languages["amc-8"],"en")
 assert.equal(saved.progress.a.flow.lang,"zh")
 assert.equal(saved.progress.a.cnExercise1.done,true)
 assert.doesNotThrow(()=>structuredClone(compactWorkspace(saved)))
})
test("Local partner follows current Chinese question and can point to another topic",()=>{
 const course=courses[4],l=course.items[0]
 assert.equal(respond({l,turns:l.turns,index:0,answer:l.turns[0].choices[l.turns[0].right],course}).index,1)
 const problem=makeProblem(l,3,"mixed")
 assert.equal(reply("给个提示",l,course,{},[],{problem}).text,problem.hint)
 assert.equal(reply("讲讲欧姆定律",l,course).id,course.items.find(x=>x.topic==="jOhm").id)
})
