import {expectedGroup} from "./planKeys.mjs"
import {test} from "node:test"
import assert from "node:assert/strict"
import {classes} from "../src/classroom.js"
import {practiceSet,scoreUpdate} from "../src/sets.js"
import {makeProblem,grade} from "../src/practice.js"
import {reply} from "../src/engine.js"
import {evaluateTurn} from "../src/coach.js"

const all=classes.flatMap(c=>c.items)
const topic=k=>all.find(l=>l.topic===k)
function generator(seed=1217){return ()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32)}

test("Six-question lesson sessions, drills and one transfer prompt per topic",()=>{
 const random=generator()
 for(const course of classes) for(const l of course.items){
  const lesson=practiceSet(l,course,"lesson",{},random)
  const problems=practiceSet(l,course,"drill",{},random)
  assert.equal(lesson.length,6)
  assert.equal(problems.length,10)
  assert.deepEqual(lesson.map(i=>i.mode),["lab","mixed","repair","recall","mixed","stretch"])
  assert.equal(lesson[3].problem.question,l.turns[2].prompt)
  assert(reply(l.turns[2].prompt,l,course).text.includes(l.turns[2].explain))
  for(const set of [lesson,problems]){
   const core=set.filter(x=>x.problem)
   assert.equal(new Set(core.map(x=>x.problem.question)).size,core.length,l.topic)
   for(const {lesson,problem:p} of set){
    assert.equal(l.id,lesson.id)
    if(!p)continue
    assert(grade(p,p.answer),p.question)
    assert(p.hint&&p.explain)
   }
  }
 }
})

test("Stretch exercises vary and multiple-choice values are mathematically distinct",()=>{
 const random=generator()
 for(const l of all){
  const q=new Set()
  for(let n=0;n<180;n++){
   const p=makeProblem(l,n,"stretch",random)
   q.add(p.question)
   assert(!/NaN|undefined|Infinity/.test(JSON.stringify(p)))
   assert(grade(p,p.answer))
   assert(!grade(p," "))
   if(l.id.startsWith("amc-8")){
    assert.equal(p.options.length,5)
    const values=p.options.map(s=>{const [v,d=1]=s.split("/");return +v/d})
    assert(values.every(Number.isFinite))
    assert.equal(new Set(values).size,5,l.topic)
    assert.equal(p.options.filter(o=>grade(p,o)).length,1)
   }
  }
  assert(q.size>=8,l.topic)
 }
})

test("Review targets missed work and credits each source lesson without changing completion",()=>{
 const random=generator()
 for(const course of classes){
  const l=course.items[0],other=course.items.at(-1)
  let book={[other.id]:{done:true,saved:true}}
  book=scoreUpdate(book,other.id,false,false,false)
  book=scoreUpdate(book,other.id,true,false,true)
  const set=practiceSet(l,course,"review",book,random)
  assert.deepEqual(new Set(set.map(q=>q.lesson.id)),new Set([l.id,other.id]))
  assert.equal(set[0].lesson,other)
  book=scoreUpdate(book,other.id,true,true,false)
  assert.equal(book[other.id].needsReview,false)
  assert.deepEqual(book[other.id],{done:true,saved:true,tried:3,right:2,reviews:1,needsReview:false})
  assert.equal(book[l.id],undefined)
  assert(!!practiceSet(l,course,"review",book,random).length)
  for(const part of course.items.slice(1,14))book[part.id]={done:true}
  const wider=practiceSet(l,course,"review",book,random)
  assert.equal(new Set(wider.map(x=>x.lesson.id)).size,10)
  assert(!wider.some(x=>x.lesson===other))
 }
})
test("Independent answers cover all transfer templates and the new core problems",()=>{
 const transfer={...expectedGroup(1),
  slope:2,signed:2,vary:18,flight:20,ramp:10,grip:1,pulley:26.67,drag:2,orbit:16,work:2.24,well:2,watts:3,impulse:-2,crash:8,center:2,angular:48,torque:2,rod:14,roll:4,spin:8,impact:2,spring:8,pendulum:2,swing:16,
  pairs:2,routes:4,teams:30,banana:3,zero:10,gaps:5,block:12,seating:4,exclude:2,sets:4,chance:"2/3",bounds:2,three:8,multiples:10,cycle:8,reverse:21,clock:5.5,chase:2,tank:6,notch:40,midline:18,sector:4,cancel:6,chain:9,
  array:4,divideWhole:3,order:2,place:.02,compare:.22,round:1.15,add:2.51,decprod:24,divideDecimal:2,parts:"1/4",product:6,divideFrac:"9/4",ratio:2,ratioTotal:2,percent:40,change:40,balance:1,brackets:3.5,angles:90,triangleAngles:40,triangle:2,circle:12,expand:0,vertex:3}
 const core={...expectedGroup(0),signed:1,vary:9,grip:4,pulley:3.33,well:-8,watts:6,center:2,angular:4,rod:2,impact:4,pendulum:.4,swing:6,
  routes:7,banana:30,seating:6,exclude:5,bounds:1,three:5,cycle:7,chase:20,tank:4,midline:4,sector:4,chain:8,
  divideWhole:2,order:6,compare:.2,round:1,decprod:.24,divideDecimal:2,divideFrac:1,ratioTotal:6,change:10,brackets:3,triangleAngles:121,circle:4}
 assert.equal(Object.keys(transfer).length,all.length)
 for(const [mode,answers] of [["mixed",core],["stretch",transfer]])for(const [k,v] of Object.entries(answers)){
  const p=makeProblem(topic(k),0,mode,()=>0)
  assert.equal(p.answer,String(v),p.question)
 }
 assert(!grade(makeProblem(topic("round"),0,"mixed",()=>0),"1.001"))
 for(const [k,i,s] of [["divideFrac",1,"seven eighths"],["circle",1,"twenty five pi"],["change",1,"twenty percent"],["triangleAngles",1,"sixty five degrees"],["vary",1,"eleven meters per second"]]){
  assert.equal(evaluateTurn(topic(k).turns[i],s),true,s)
 }
})
