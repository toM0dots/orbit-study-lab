import {readerHint} from "../src/geometry/hints.js"
import {test} from "node:test"
import assert from "node:assert/strict"
import {existsSync} from "node:fs"
import {build} from "esbuild"
import {createElement} from "react"
import {renderToStaticMarkup} from "react-dom/server"
import {classes} from "../src/classroom.js"
import {reply} from "../src/engine.js"
import {grade} from "../src/practice.js"
import {models,companion} from "../src/geometry/models.js"
import {titles} from "../src/geometry/titles.js"
import {segments} from "../src/geometry/index.js"
import {modelInfo,sectionOf,sections} from "../src/geometry/outline.js"
import katex from "katex"

const c=classes.find(c=>c.id==="geometry-models")
test("All original problems, including continuations, have unique positions on the 223 pages",()=>{
 assert.deepEqual(c.items.map(l=>l.topic),sections.map(s=>s.topic))
 assert.deepEqual(Object.keys(segments),Object.keys(titles))
 assert.equal(Object.keys(segments).length,517)
 const gaps=[],split=[]
 let last=1,position=0
 assert(!existsSync("public/models"))
 for(let n=1;n<=520;n++){
  if(!segments[n]){gaps.push(n);continue}
  if(segments[n].length===2)split.push(n)
  assert(titles[n].trim())
  for(const [p,y,b,h] of segments[n]){
   assert(p===last||p===last+1,n+" page sequence")
   assert(y>=0&&b<=h&&b-y>35,n+" viewport")
   if(p===last)assert(y>=position,n+" overlaps previous scan")
   position=b;last=p
  }
 }
 assert.equal(last,223)
 assert.deepEqual(gaps,[243,244,281])
 assert.deepEqual(split,[68,71,73,75,77,80,82,84,86,88,133,135,137,139,305])
})
test("Mira understands section names in Chinese and references by printed number",()=>{
 for(const {topic,cn,start,end} of sections){
  const l=c.items.find(l=>l.topic===topic)
  for(const q of [cn,"Explain problem "+start,"第"+end+"题"]){
   const answer=reply(q,c.items[0],c)
   assert.equal(answer.id,l.id,q)
   assert(answer.text.includes(q===cn?models[topic].clue:readerHint(q.startsWith("第")?end:start)[0]),q)
  }
  katex.renderToString(l.tex,{throwOnError:true})
 }
})
test("Companion tasks are distinct and illustrate the exact graded parameters",async()=>{
 const out=await build({entryPoints:["src/paths/Boards.jsx"],bundle:true,write:false,platform:"node",format:"esm",external:["react"]})
 const source=out.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve('react')+'"')
 const {default:Board}=await import("data:text/javascript;base64,"+Buffer.from(source).toString("base64"))
 const qs=new Set()
 for(let i=1;i<=520;i++){
  const s=sectionOf(i)
  const p=companion(s.topic,i)
  assert(!qs.has(p.question),i+" "+p.question)
  qs.add(p.question)
  assert(grade(p,p.answer)&&!grade(p,"")&&!grade(p,String(+p.answer+1)))
  assert(p.explain.replaceAll("−","-").includes(p.answer))
  const html=renderToStaticMarkup(createElement(Board,{data:p.picture,desc:p.question}))
  assert.doesNotMatch(html,/NaN|Infinity|undefined/)
  assert.match(html,/role="img"/)
 }
 assert.equal(qs.size,520)
 for(const k in modelInfo)for(let a=2;a<=25;a++)for(const [q,v,w] of models[k].make(a))assert.notEqual(v,w,k+" "+q)
})

