import {test} from "node:test"
import assert from "node:assert/strict"
import {build} from "esbuild"
import {createElement} from "react"
import {renderToStaticMarkup} from "react-dom/server"
import {classes,restoreCourses} from "../src/classroom.js"
import {additions} from "../src/paths/catalog.js"
import {units,route} from "../src/journey.js"
import {makeProblem,cards,grade} from "../src/practice.js"
import {practiceSet} from "../src/sets.js"
import {experimentFor} from "../src/experiment.js"
import {focusLesson} from "../src/retrieval.js"

const [,contest,foundation]=classes
const math=[contest,foundation]
const geometry=c=>units(c).find(g=>g.name==="Geometry").items
const newGeometry=math.flatMap(geometry).filter(l=>additions[l.topic])
const legacy=[
 "pairs routes teams banana zero gaps block seating exclude sets chance bounds three multiples cycle reverse clock chase tank notch midline sector cancel chain",
 "array divideWhole order place compare round add decprod divideDecimal parts product divideFrac ratio ratioTotal percent change balance brackets angles triangleAngles triangle circle expand vertex"
]

test("The seven AMC topics follow the course slide. Both geometry sequences preserve previous lessons.",()=>{
 assert.deepEqual(units(contest).map(g=>g.name),["Algebra","Number theory","Counting","Geometry","Probability","Test strategy","Fun explorations"])
 assert.deepEqual(units(contest).map(g=>g.items.length),[8,6,9,13,6,2,2])
 assert.deepEqual(units(foundation).map(g=>g.items.length),[3,6,5,5,5,16,4])
 assert.equal(newGeometry.length,21)
 assert.equal(Object.keys(additions).length,42)
 for(const l of math.flatMap(c=>c.items).filter(l=>additions[l.topic])){
  assert.notEqual(cards(l)[0].back,l.story.hook)
  assert.equal(cards(l)[0].back,l.story.insight)
 }
})
test("Pre-expansion class records still map to all original IDs and private uploads remain separate",()=>{
 for(const [i,c] of math.entries()){
  const ids=legacy[i].split(" ").map(k=>c.id+"-"+k)
  const notes=Object.fromEntries(ids.map(id=>[id,{done:true,saved:true,history:[{text:"student note"}]}]))
  const file={id:c.id+"-upload",imported:true}
  const old={...c,items:ids.map(id=>({id})).concat(file)}
  const live=restoreCourses([old]).find(x=>x.id===c.id)
  assert.equal(route(live,notes).completed,24)
  assert.equal(live.items.at(-1),file)
  assert(!route(live,notes).list.includes(file))
  for(const id of ids)assert.equal(live.items.filter(l=>l.id===id).length,1)
  const g=geometry(live)
  for(let k=0;k<g.length-1;k++)assert.equal(route(live,{[g[k].id]:{done:true}},g[k]).next,g[k+1])
 }
})
test("Geometry review samples each chapter and course review covers all seven units while prioritizing missed problems",()=>{
 for(const c of math){
  const group=geometry(c),book=Object.fromEntries(c.items.map(l=>[l.id,{done:true}]))
  const sections=(c===contest?["clock angleChase","notch gridArea","baseRatio midline bands garden","cornerCuts sector lens","butterfly cevians"]:["rays angleKinds angles turn triangleAngles isos","tiles triangle shear trap","frame house circle arch","pyth trigRatio"]).map(x=>x.split(" "))
  book[group.at(-1).id].needsReview=true
  for(let seed=0;seed<20;seed++){
   const rng=()=>seed/20
   const review=practiceSet(group[0],c,"review",book,rng)
   assert.equal(review[0].lesson,group.at(-1))
   assert.equal(new Set(review.map(x=>x.lesson.unitGroup)).size,7)
   const unit=practiceSet(group[0],c,"unit",book,rng)
   assert.equal(unit[0].lesson,group.at(-1))
   assert(unit.every(q=>q.lesson.unitGroup==="Geometry"))
   for(const subset of sections)assert(unit.some(q=>subset.includes(q.lesson.topic)))
  }
 }
})
test("New geometry drawings render for practice, challenges and adjustable endpoints with consistent values",async()=>{
 const result=await build({entryPoints:["src/paths/Boards.jsx"],bundle:true,format:"esm",write:false,external:["react"]})
 const code=result.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve('react')+'"')
 const {default:Board,demo}=await import("data:text/javascript;base64,"+Buffer.from(code).toString("base64"))
 const draw=(data,desc,focus=-1)=>{
  assert(Array.isArray(data),desc)
  const svg=renderToStaticMarkup(createElement(Board,{data,desc,focus}))
  assert.match(svg,/role="img"/)
  assert.doesNotMatch(svg,/NaN|Infinity|undefined/)
  return svg
 }
 for(const l of newGeometry){
  for(const i of [0,1,2])draw(demo[l.topic],l.title,i)
  for(const mode of ["mixed","stretch"])for(const val of [0,.22,.5,.9999]){
   const p=makeProblem(l,0,mode,()=>val)
   draw(p.picture,p.question)
   assert(grade(p,p.answer))
  }
  for(const seed of [0,1,3,5,11]){
   const e=experimentFor(l.topic,seed)
   if(e.draw)for(const v of [e.min,e.max,e.answer])draw(e.draw(v),e.read(v))
   else draw(e.picture,e.prompt)
  }
 }
 for(let seed=0;seed<60;seed++){
  const e=experimentFor("frame",seed),[,width,height,opening,depth]=e.draw(e.answer)
  assert.equal(2*(width+height+depth),Number(e.prompt.match(/perimeter (\d+)/)[1]))
  assert.equal(opening,2)
  const g=experimentFor("garden",seed),[,w,h,y]=g.draw(g.answer)
  assert.equal(w*(1-y/h)*y,w*h/4)
 }
})
test("Mira locates geometry by concept from outside the unit",()=>{
 for(const [course,query,key] of [[contest,"Explain angle bisectors","angleChase"],[contest,"Show me overlapping sprinklers","lens"],[contest,"Explain the centroid","cevians"],[foundation,"What are vertical angles?","turn"],[foundation,"Explain the hypotenuse","pyth"],[foundation,"What is a semicircle?","arch"]]){
  assert.equal(focusLesson(query,course.items[0],course).topic,key)
 }
})

test("Student records retain topic IDs and omit the original document names",()=>{
 for(const c of classes)for(const [index,l] of c.items.entries()){
  assert.equal(l.source,l.title)
  assert.equal(l.page,index+1)
  assert.equal(l.unit,"Lesson")
 }
})
