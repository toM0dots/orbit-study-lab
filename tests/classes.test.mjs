import {test} from 'node:test'
import assert from 'node:assert/strict'
import {existsSync} from 'node:fs'
import {classes,material,restoreCourses} from '../src/classroom.js'
import {examples} from '../src/lessons.js'
import {cards,grade,makeProblem} from '../src/practice.js'
import {lessonTurns,evaluateTurn,respond} from '../src/coach.js'

const all=classes.flatMap(c=>c.items)
const topic=k=>all.find(x=>x.topic===k)
test("All 164 lessons have valid reference metadata",()=>{
 assert.deepEqual(classes.map(c=>c.items.length),[24,46,44,30,20])
 assert.equal(new Set(all.map(l=>l.id)).size,164)
 assert.equal(new Set(classes[0].items.map(l=>l.unitGroup)).size,7)
 assert(classes[0].items.every(l=>l.steps?.length===4))
 const files=new Set()
 for(const lesson of all){
  for(const ref of [lesson.ref,...lesson.more]){
   const r=material(ref)
   assert(r.page>0&&r.page<=r.length)
   assert(!existsSync("public/"+r.preview),r.preview)
   assert(!existsSync("public/"+r.link.split('#')[0]),r.link)
   files.add(r.original)
  }
  assert.equal(cards(lesson).length,4)
 }
 assert.equal(files.size,30)
})
test("Guided conversation works both by speech transcript and by tapping",()=>{
 for(const l of all)for(const [index,t] of lessonTurns(l).entries()){
  assert.equal(evaluateTurn(t,t.choices[t.right]),true,l.topic+" "+index)
  assert.equal(evaluateTurn(t,t.choices[1-t.right]),false,l.topic+" "+index)
  const args={l,index,turns:l.turns,course:{items:[l]},history:[]}
  const hint=respond({...args,answer:t.choices[1-t.right]})
  assert(hint.retry)
  assert.equal(hint.text,t.hint)
  const right=respond({...args,answer:t.choices[t.right]})
  assert.equal(right.complete,index===2)
  assert(right.correct)
 }
 for(const [slug,num,value] of [["angles",1,"one hundred and twelve"],["vertex",1,"negative one."],["work",1,"thirty-five joules"],["flight",1,"Eight meters per second"],["place",1,"zero point zero nine"],["chance",1,"twenty"],["parts",1,"five eighths"]]){
  assert.equal(evaluateTurn(topic(slug).turns[num],value),true,value)
 }
})
test("Class practice accepts exact fractions and checks equivalents",()=>{
 for(const [n,d] of [[1,2],[2,3],[5,11],[3,5]]){
  const p={fraction:true,answer:n+"/"+d}
  assert(grade(p,(n*3)+" / "+(d*3)))
  for(const wrong of ["0/0","1/0","3/","",d+"/"+n])assert(!grade(p,wrong))
 }
})
test("Conserves lesson additions and personal courses when upgrading an existing browser",()=>{
 const custom={id:"private",title:"Notes",items:[{id:"p1",text:"Notes",imported:true}]}
 const first=restoreCourses([{...examples[0],items:examples[0].items.concat(custom.items)},custom])
 assert.equal(first.find(c=>c.id===examples[0].id).items.length,examples[0].items.length+1)
 assert.equal(first.at(-1),custom)
 const withExtra=first.map((c,i)=>i?c:{...c,items:c.items.concat({...custom.items[0],id:"more"})})
 const again=restoreCourses(withExtra)
 assert.equal(again[0].items.length,25)
 assert.equal(again[0].items.at(-1).id,"more")
 assert.deepEqual(restoreCourses(again),again)
})
test("All practice templates vary, grade correctly and have distinct options",()=>{
 let seed=612
 const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32)
 for(const l of all){
  const unique=new Set()
  for(let i=0;i<150;i++){
   const p=makeProblem(l,i,i%3===0?"challenge":"mixed",random)
   assert(p.hint&&p.explain&&p.question&&p.answer!==undefined)
   assert(!/NaN|undefined|Infinity/.test(JSON.stringify(p)),l.topic)
   assert(grade(p,p.answer),p.question)
   assert(!grade(p,"incorrect"))
   unique.add(p.question)
   if(l.id.startsWith("amc-8")){
    assert.equal(new Set(p.options).size,5)
    assert(p.options.includes(p.answer))
    for(const x of p.options)assert.equal(grade(p,x),x===p.answer)
   }
  }
  assert(unique.size>=8,l.topic)
 }
})
test("Independent checks of time, force, energy, counting, probability and arithmetic",()=>{
 const p=(k,i=0)=>makeProblem(topic(k),i,"mixed",()=>0)
 const values={slope:2,flight:8,ramp:10,drag:2,orbit:2,work:4,impulse:4,crash:2,torque:4,roll:24,spin:4,spring:2,
 pairs:4,teams:15,gaps:120-2*24,block:48,sets:5,chance:"11/14",multiples:16,reverse:12,clock:2.5,notch:68,cancel:8,
 array:4,place:0.01,add:(220+111)/100,parts:"3/4",product:"1/3",ratio:4,percent:4,balance:2,angles:157,triangle:4,expand:4,vertex:1}
 for(const [k,val] of Object.entries(values))assert.equal(p(k).answer,String(val),p(k).question)
 assert.equal(p("work",1).answer,"16")
 assert.equal(p("torque",1).answer,"8")
 for(const length of [3,4]){
  let count=0
  for(let n=10**(length-1);n<10**length;n+=2)if(!/[5-9]/.test(n)&&new Set(String(n)).size===length)count++
  assert.equal(p("zero",length-3).answer,String(count))
 }
})
