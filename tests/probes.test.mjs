import {expectedGroup} from "./planKeys.mjs"
import {test} from "node:test"
import assert from "node:assert/strict"
import {probes} from "../src/probes.js"
import {classes} from "../src/classroom.js"

const all=classes.flatMap(c=>c.items.filter(l=>l.topic))
const topics=all.map(l=>l.topic)
const rows=Object.values(probes)

test("Each planned topic has one fresh, concise check with an earlier in-class prerequisite or none",()=>{
 assert.equal(topics.length,164)
 assert.deepEqual(Object.keys(probes).sort(),[...topics].sort())
 assert.equal(new Set(rows.map(p=>p.question)).size,topics.length)
 const prompts=new Set(all.flatMap(l=>l.turns.map(t=>t.prompt)))
 for(const c of classes){
  const earlier=new Set()
  for(const {topic} of c.items.filter(l=>l.topic)){
   const p=probes[topic]
   assert.deepEqual(Object.keys(p).sort(),["choices","hint","misconception","prereq","question","skill","why"],topic)
   assert(p.prereq===null||earlier.has(p.prereq),topic+" has an invalid prerequisite")
   earlier.add(topic)
   assert(!prompts.has(p.question),topic+" repeats an existing check")
   assert(p.question.endsWith("?")&&p.question.length<=130,topic)
   assert(Array.isArray(p.choices))
   assert.equal(p.choices.length,3,topic)
   assert.equal(new Set(p.choices).size,3,topic)
   const {skill,question,misconception,hint,why,choices}=p
   for(const field of [skill,question,misconception,hint,why,...choices]){
    assert(typeof field==="string"&&field===field.trim()&&field.length>0,topic)
    assert(!/undefined|NaN|Infinity|I[’']m not sure/i.test(field),topic)
   }
   assert(why.includes(choices[0]),topic+" should explain the correct answer")
   assert(hint!==why&&hint!==misconception,topic)
  }
 }
})

test("The three opening checks distinguish graph height, counting single items and adding group sizes",()=>{
 for(const [key,correct,misread,cue] of [
  ["slope","−2 m/s","1 m/s",/height/],["pairs","12","7",/single items/],["array","20","9",/adding four and five/i]
 ]){
  assert.deepEqual(probes[key].choices.slice(0,2),[correct,misread])
  assert.match(probes[key].misconception,cue)
  assert.equal(probes[key].prereq,null)
 }
})

test("Every check keeps the independent answer in the first position before shuffling",()=>{
 const factorial=n=>n===0?1:n*factorial(n-1)
 const choose2=n=>n*(n-1)/2
 const count=(n,criterion)=>Array.from({length:n},(_,i)=>i+1).filter(criterion).length
 const answers={...expectedGroup(2),
  slope:(1-7)/3+" m/s",signed:5-2+" m",vary:(0+4)/2*2+" m/s",flight:5*3+" m",
  ramp:Math.round(20*Math.sin(Math.PI/6))+" N",grip:Math.min(4,9)+" N",pulley:10*(6-2)/(6+2)+" m/s²",drag:14-2*4+" N forward",
  orbit:6/Math.sqrt(9)+" km/s",work:(2+6)*5/2+" J",well:10-4+" J",watts:3*6+" J",impulse:8/4+" N·s",
  crash:8/(1+3)+" m/s",center:2*9/(1+2)+" m",angular:4*3+" rad",torque:4*.25+" N·m",rod:2+2*2**2+" kg·m²",
  roll:6+6/2+" J",spin:6/2+" rad/s",impact:(8+0)/2+" rad/s",spring:-2*3**2+" cm/s²",pendulum:2*Math.sqrt(9)+" s",swing:18/3**2+" J",
  pairs:4*3,routes:2*2+3*1,teams:choose2(4),banana:factorial(4)/factorial(2),
  zero:count(99,n=>n>=10&&n%2===0&&/^[0-3]{2}$/.test(String(n))&&n%10!==Math.floor(n/10)),
  gaps:choose2(4),block:factorial(2)*2,seating:factorial(3),exclude:3**3-2**3,sets:7+5-2,
  chance:"3/4",bounds:7+8-10,three:3*(5-2),multiples:count(12,n=>n%2===0||n%3===0),cycle:2**12%10,reverse:10*2-2,
  clock:(180-105)+"°",chase:90/(6-4)+" s",tank:1/(1/3+1/6)+" hours",notch:2*(8+6)+2*2,midline:32/4,
  sector:4**2+" − "+4**2/4+"π",cancel:"3/10",chain:"2/5",
  array:4*5,divideWhole:24/6,order:2+3*5,place:4/100,compare:Math.max(.47,.5)+" meter",round:Number((3.78).toFixed(1)),
  add:(160+23)/100,decprod:6*2/100,divideDecimal:2/.4,parts:"1/2",product:"1/6",divideFrac:(3/4)/(1/8),
  ratio:6/2*5,ratioTotal:8/(3-1),percent:40/4,change:100*(25-20)/20+"%",balance:(18-4)/2+" g",brackets:"−3x + 6",
  angles:180-35+"°",triangleAngles:180-40-80+"°",triangle:8*3/2+" cm²",circle:(6/2)**2+"π cm²",expand:2+7,vertex:4
 }
 assert.deepEqual(Object.keys(answers).sort(),[...topics].sort())
 for(const [k,v] of Object.entries(answers)){
  assert.equal(probes[k].choices[0],String(v).replace(/^-/,"−"),k)
 }
})
