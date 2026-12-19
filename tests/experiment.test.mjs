import {test} from "node:test"
import assert from "node:assert/strict"
import {build} from "esbuild"
import {renderToStaticMarkup} from "react-dom/server"
import {createElement} from "react"
import {classes} from "../src/classroom.js"
import {experimentFor,correctExperiment,experimentHelp,cancelPair} from "../src/experiment.js"
const all=classes.flatMap(c=>c.items)
const finite=s=>assert.doesNotMatch(s,/NaN|undefined|Infinity/)
test("Every lesson has a varied, solvable activity, including targeted hints",()=>{
 const families=new Set()
 for(const l of all){
  const distinct=new Set()
  for(let n=0;n<32;n++){
   const e=experimentFor(l.topic,n)
   const key=l.topic+" "+n
   families.add(e.kind)
   distinct.add(JSON.stringify([e.prompt,e.tiles,e.permutation,e.answer]))
   assert(e.solution.length>15,key)
   assert(e.hint.length>8,key)
   assert.equal(correctExperiment(e,e.initial),false,key)
   assert.equal(correctExperiment(e,e.answer),true,key)
   for(const m of [0,1,2])finite(experimentHelp(e,e.initial,m))
   if(e.fields)e.fields.forEach(({min,max},i)=>assert(e.answer[i]>=min&&e.answer[i]<=max,key))
   if(e.kind==="mark"){assert(e.answer.length>0&&e.answer.length<e.tiles.length,key);assert.equal(new Set(e.tiles).size,e.tiles.length,key)}
   if(e.kind==="match")assert.equal(new Set(e.right).size,e.right.length,key)
   if(e.max!=null){
    const step=e.step||1
    assert(e.answer>=e.min&&e.answer<=e.max,key)
    assert(Number.isInteger((e.answer-e.min)/step),key)
    for(let i=e.min;i<=e.max;i+=step)finite(e.read(i))
   }
  }
  assert(distinct.size>=2,l.topic)
 }
 assert(families.size>=9)
})
test("Alternative orders, independent overlap checks, and valid endpoints",()=>{
 const model=t=>experimentFor(t,0)
 const block=model("block")
 const order=word=>word.split("").map(i=>block.tiles.indexOf(i))
 assert(correctExperiment(block,order("ABDEC")))
 assert(correctExperiment(block,order("EBADC")))
 assert(!correctExperiment(block,order("ADBEC")))
 for(const topic of ["chain","cancel"]){
  const e=model(topic)
  assert.equal(cancelPair(e,e.initial,0,1),null)
  const v=cancelPair(e,e.initial,1,2)
  assert.equal(cancelPair(e,v,1,2),null)
  assert(correctExperiment(e,cancelPair(e,v,4,3)))
 }
 const p=model("product")
 assert(!correctExperiment(p,p.answer.map(i=>i+1)))
 assert(correctExperiment(model("change"),15))
 assert(correctExperiment(model("signed"),3))
 assert(correctExperiment(model("slope"),2))
 assert(correctExperiment(model("impulse"),4))
 assert(correctExperiment(model("drag"),2))
 assert(correctExperiment(model("spring"),3))
 assert(correctExperiment(model("center"),4))
 assert(correctExperiment(model("pendulum"),4))
 assert(correctExperiment(model("zero"),[3,0,2].map(i=>model("zero").tiles.indexOf(i))))
})
test("Rendered activities work fresh and restored without firing completion",async()=>{
 const out=await build({entryPoints:["src/Experiment.jsx"],bundle:true,write:false,platform:"node",mainFields:["module","main"],format:"esm",external:["react"],outdir:"tests",jsx:"transform",loader:{".css":"empty"}})
 const source=out.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve('react')+'"')
 const {default:Experiment}=await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"))
 for(const l of all)for(const solved of [true,false])for(const seed of [0,3,5]){
  const fail=()=>assert.fail("Unexpected event on initial render")
  const html=renderToStaticMarkup(createElement(Experiment,{l,solved,seed,onSolve:fail,onAttempt:fail}))
  finite(html)
  assert.match(html,solved?/xp-correct/:/xp-actions/)
 }
})

import {units} from "../src/journey.js"
test("A worked visual comparison accompanies each course opening and each intermediate unit ending",async()=>{
 const out=await build({entryPoints:["src/Evidence.jsx"],bundle:true,write:false,platform:"node",format:"esm",external:["react"],jsx:"transform"})
 const source=out.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve('react')+'"')
 const {default:Evidence}=await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"))
 const views=new Set()
 for(const c of classes){
  const list=[c.items[0],...units(c).slice(0,-1).map(u=>u.items.at(-1))]
  for(const {topic} of list){
   const html=renderToStaticMarkup(createElement(Evidence,{topic}))
   finite(html)
   assert.match(html,/role="img" aria-label=".{25,}"/,topic)
   views.add(html)
  }
 }
 assert.equal(views.size,33)
})

