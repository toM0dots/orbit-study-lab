import {test} from "node:test"
import assert from "node:assert/strict"
import {readFileSync} from "node:fs"
import {classes,restoreCourses} from "../src/classroom.js"
import {pathPlan,unitPlan} from "../src/pathPlan.js"
import {route,units,destination,transition,availableForReview,initialFlow} from "../src/journey.js"
import {correction,moves} from "../src/steps.js"
import {reply} from "../src/engine.js"
import {practiceSet} from "../src/sets.js"

test("Each built-in lesson has a problem, reasoning, unique bridge, and repairable worked solution",()=>{
 const all=classes.flatMap(c=>c.items)
 for(const name of ["hook","insight","bridge"])assert.equal(new Set(all.map(l=>l.story[name])).size,164)
 assert.deepEqual(Object.keys(pathPlan),all.map(l=>l.topic))
 assert.deepEqual(Object.keys(moves).sort(),Object.keys(pathPlan).sort())
 for(const c of classes){
  assert.equal(unitPlan[c.id].length,units(c).length)
  for(const l of c.items){
   const {lines,broken,bad,reason}=correction(l)
   assert.equal(lines.length,3);assert(reason)
   assert.equal(lines.filter((x,i)=>x!==broken[i]).length,1)
   assert.notEqual(lines[bad],broken[bad])
   assert.equal(reply("What is the next lesson?",l,c).text,l.story.bridge)
   assert(reply("Why does this matter?",l,c).text.includes(l.story.insight))
  }
 }
})

test("Attempt history, course progression, replay and first-try credit survive a refresh",()=>{
 const act=(p,type,fields={})=>transition(p,321,{type,...fields})
 let p={saved:true,known:[0,2],history:[{text:"A note"}]}
 p=act(p,"guide",{index:1,text:"One more"})
 assert.equal(p.flow.seed,321)
 assert.equal(p.flow.guide,1)
 p=JSON.parse(JSON.stringify(p))
 p=act(p,"guide",{index:2})
 p=act(p,"attempt")
 p=act(p,"solved",{firstTry:true})
 assert.equal(p.right,0)
 assert.equal(p.tried,1);assert(!p.done)
 assert.deepEqual(act(p,"solved",{firstTry:true}),p)
 p=act(p,"choose",{correct:false})
 assert(p.needsReview);assert(!p.done)
 p=act(p,"choose",{correct:true})
 assert.equal(p.tried,2);assert.equal(p.right,0)
 assert(p.done&&p.saved&&p.needsReview&&p.flow.applied)
 assert.equal(p.history[0].text,"A note")
 assert.deepEqual(act(p,"choose",{correct:true}),p)
 p=act(p,"reset");assert.equal(p.flow.seed,322);assert(p.done)
 p=act(act(p,"solved",{firstTry:true}),"choose",{correct:true})
 assert.equal(p.right,2);assert.equal(p.tried,4);assert(!p.needsReview)
 assert.equal(initialFlow(JSON.parse(JSON.stringify(p)),12).seed,322)
})

test("Following the plan covers every planned topic. Detours, imports and archived progress remain independent",()=>{
 for(const course of classes){
  const extra={id:"new",imported:true}
  const compact={...course,items:[extra]}
  const c=restoreCourses([compact]).find(x=>x.id===course.id)
  const scores={}
  const list=course.items
  for(let i=0;i<list.length;i++){
   const l=list[i]
   assert.equal(route(c,scores,l).completed,i)
   assert.equal(destination(c,scores,extra.id).id,l.id)
   assert.equal(destination(c,scores,list.at(-1).id).id,l.id)
   assert.deepEqual(availableForReview(l,c,scores).map(x=>x.id),list.slice(0,i+1).map(x=>x.id))
   assert(practiceSet(l,c,"unit",scores).every(t=>t.lesson.unitGroup===l.unitGroup&&list.indexOf(t.lesson)<=i))
   scores[l.id]={done:true}
   assert.equal(route(c,scores,l).next?.id,list[i+1]?.id)
  }
  assert(route(c,scores).finished)
  assert.equal(route(c,scores).list.length,list.length)
  delete scores[list[4].id]
  assert.equal(route(c,scores,list.at(-1)).next.id,list[4].id)
 }
})
test("No student worksheet action, all primary teaching interactions work without audio",()=>{
 for(const file of ["App.jsx","Study.jsx","SetPractice.jsx","Journey.jsx","Modals.jsx","Partner.jsx","Shelf.jsx","sets.js"]){
  assert(!/worksheet|teacherpage|full pdf/i.test(readFileSync("src/"+file,"utf8")),file)
 }
})

import {experimentFor} from "../src/experiment.js"
import {experimentKey} from "../src/sets.js"
test("Repeated prompts can supply distinct cancellations, without reusing the learner's model",()=>{
 const course=classes[1]
 for (const lesson of course.items.filter(l=>["cancel","chain"].includes(l.topic))){
  for(let i=0;i<32;i++){
   const flow={seed:i+5}
   const drill=practiceSet(lesson,course,"drill",{[lesson.id]:{flow}},()=>.235521+i*.001)
   const seeds=[flow.seed,...drill.filter(x=>x.mode==="lab").map(x=>x.seed)]
   const questions=seeds.map(s=>experimentFor(lesson.topic,s))
   assert.equal(new Set(questions.map(experimentKey)).size,3)
   assert.equal(new Set(questions.map(q=>q.tiles.join("|"))).size,3)
  }
 }
})

import {changesForSave,compactWorkspace} from "../src/workspace.js"
test("Work in another tab on a different lesson, bookmarks, added materials and intentional reset",()=>{
 const base={courses:classes,progress:{},last:{},theme:"light"}
 const first=compactWorkspace(base)
 assert.equal(first.courses.flatMap(c=>c.items).length,0)
 const a=classes[0].items[0],b=classes[2].items[1]
 const data={...base,last:{math:b.id},progress:{[b.id]:{done:true},[a.id]:{saved:true}}}
 const stored={...compactWorkspace(data),courses:[...first.courses,{id:"upload",items:[{id:"mine"}]}],theme:"dark"}
 const physics={...base,last:{physics:a.id},progress:{[a.id]:{flow:{guide:1}}}}
 const next=compactWorkspace(physics,base,first)
 const merged=changesForSave(stored,first,next)
 assert.deepEqual(merged.progress,{[b.id]:{done:true},[a.id]:{saved:true,flow:{guide:1}}})
 assert.deepEqual(merged.last,{math:b.id,physics:a.id})
 assert.equal(merged.theme,"dark")
 assert.equal(merged.courses.at(-1).id,"upload")
 assert.deepEqual(changesForSave(merged,null,first),first)
 assert.deepEqual(changesForSave(merged,merged,{...merged,progress:{}}).progress,{})
})

