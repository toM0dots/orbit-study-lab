import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {DOMParser} from '@xmldom/xmldom'
import {zipSync,strToU8} from "fflate"
import {examples} from '../src/lessons.js'
import {expression,findFormula,trajectory,buildLesson,reply,fitIndex} from '../src/engine.js'
import {cards,makeProblem,grade} from '../src/practice.js'
import {office,pdfPages,readMaterials,sectionPages} from '../src/importer.js'
import {synthesize} from '../src/synthesize.js'
globalThis.DOMParser=DOMParser
const bytes=path=>new Uint8Array(readFileSync(path))
const physics=examples[0],projectile=physics.items[2]
test("Physics, equal ranges and apex time",()=>{
 const a=trajectory(45,20)
 assert.equal(a.range.toFixed(2),"40.77")
 assert.equal(a.h.toFixed(2),"10.19")
 assert.ok(Math.abs(trajectory(30,20).range-trajectory(60,20).range)<1e-9)
 assert.ok(Math.abs((a.t/2)*a.vy/2-a.h)<1e-9)
 assert.match(reply("What is the peak height?",projectile,physics,{a:30,v:20}).text,/5.1 m/)
 assert.match(reply("What happens at the peak?",projectile,physics,{a:60,v:20}).text,/10 m\/s/)
})
test("PowerPoint extraction keeps slide boundaries and equations",()=>{
 const pages=office(bytes("public/samples/Motion.pptx"),"pptx")
 const lessons=pages.map(p=>buildLesson(p,"Test.pptx","sample"))
 assert.equal(lessons.length,2)
 assert.equal(lessons[0].formula,"2x + 3")
 assert.equal(lessons[1].kind,"energy")
 assert.equal(lessons[1].page,2)
 assert.equal(lessons[0].unit,"Slide")
})
test("Word paragraphs, no external entity parsing",()=>{
 const doc=s=>zipSync({"word/document.xml":strToU8(s)})
 const p=office(doc('<w:document xmlns:w="urn:word"><w:body><w:p><w:r><w:t>Gases</w:t></w:r></w:p><w:p><w:r><w:t>Temperature changes pressure.</w:t></w:r></w:p></w:body></w:document>'),"docx")
 assert.equal(p[0].text,"Gases\nTemperature changes pressure.")
 assert.throws(()=>office(doc("<!DOCTYPE abc><x/>"),"docx"))
})
test("PDF text, page numbers and inferred topic",async()=>{
 const pages=await pdfPages(bytes("public/samples/Mechanics.pdf"),()=>{},resolve('node_modules/pdfjs-dist')+'/')
 assert.equal(pages.length,5)
 const topics=pages.map((p,i)=>buildLesson(p,"book.pdf",String(i)))
 assert.deepEqual(topics.map(t=>t.kind),physics.topics)
 assert.equal(topics[2].page,3)
 assert.ok(topics[2].text.includes("and initial speed"))
})
test("Expression grammar handles operation order, rejects nonmath",()=>{
 for(const [s,x,y] of [["2x² + 3x - 1",2,13],["-x^2",-2,-4],["sin(pi*x/2)",1,1],["(x-1)(x+2)",4,18],["sqrt(x)",4,2],["2^x",3,8]]){
  assert.ok(Math.abs(expression(s)(x)-y)<1e-8)
 }
 for(const q of ["alert(x)","globalThis.x","x['value']","x +","cosx()","1; x","x(1","x => x","x=2"])assert.throws(()=>expression(q))
 assert.equal(findFormula("Function f(x) = 3x^2 - 5 for x = 2."),"3x^2 - 5")
})
test("Tutor and numerical variants follow a pasted function",async()=>{
 const {items}=await readMaterials([],"# Problem 8\nPlot this function.\ny = 2x² + 3x - 1\nFind the output at x = 2.",()=>{})
 const a=items[0]
 assert.match(reply("evaluate at x = 2",a,{items}).text,/13/)
 for(let k=0;k<20;k++){
 const p=makeProblem(a,k,"challenge")
 const x=Number(p.question.match(/x = (-?\d+)/)[1])
 assert.equal(Number(p.answer),2*x*x+3*x-1)
 }
})
test("Subject-agnostic recall, source matching and citations",()=>{
 const pages=sectionPages("# Cell biology\nMitochondria produce ATP during cellular respiration. ATP can power cell transport.\n# Ecosystems\nA decomposer breaks down dead organic matter and recycles nutrients.")
 const items=pages.map((p,i)=>buildLesson(p,"Notes",String(i)))
 const res=reply("What does a decomposer do?",items[0],{items})
 assert.equal(res.id,"1");assert.match(res.text,/recycles nutrients/)
 assert.ok(reply("Tell me about plutonium",items[0],{items}).text.includes("couldn’t match"))
 const p=makeProblem(items[0],0)
 assert.ok(grade(p,p.answer))
 assert.ok(cards(items[1]).length>0)
})
test("Generated answer keys and score handling",()=>{
 for (const l of examples.flatMap(c=>c.items)){
  assert.ok(cards(l).length>0)
  for(const mode of ["mixed","recall","challenge"])for(let i=0;i<22;i++){
   const p=makeProblem(l,i,mode)
   assert.ok(p.explain&&p.hint&&p.question)
   assert.ok(grade(p,p.answer),JSON.stringify(p))
   assert.equal(grade(p,""),false)
   if(p.options)assert.equal(p.options.filter(a=>grade(p,a)).length,1)
   if(p.numeric)assert.ok(!grade(p,String(1+Number(p.answer))))
  }
 }
})
test("English fallback compiles and generates non-empty local PCM audio",async()=>{
 const wasm=await WebAssembly.compile(bytes("node_modules/@echogarden/flite-wasi/flite.wasm"))
 const sound=await synthesize(wasm,"This ball is moving under gravity.")
 assert.equal(Buffer.from(sound.slice(0,4)).toString(),"RIFF")
 assert.ok(sound.length>16000)
})

test("Imported homework values drive worked examples",async()=>{
 const note="Bacterial growth\nAn initial population of 100 cells grows exponentially. Its doubling time is 2 hours.\nHow many cells are there after 6 hours?"
 let {items}=await readMaterials([],note,()=>{})
 assert.equal(items[0].initial.hours,6)
 assert.match(items[0].example,/800 cells/)
 const shot=buildLesson({unit:"Page",text:"Projectile motion\nA projectile is launched at 30° and 20 m/s. How far will it go?"},"test","sample")
 assert.deepEqual(shot.initial,{a:30,v:20})
 assert.match(shot.example,/35.31 m/)
})

test("Narration reads the original assignment without giving away its answer",async()=>{
 const {speechText}=await import('../src/lessons.js')
 const samples=[
  ["# Forces\nA 4 kg cart has a net force of 12 N. What is its acceleration?",/3 meters per second squared/],
  ["# Functions\nGiven y = 2x² + 3x - 1, find y when x = 2.",/output is 13/]
 ]
 for(const [text,leak] of samples){
   const item=buildLesson({text,page:1,unit:"Section"},"Notes","demo")
   const audio=speechText(item)
   assert.ok(item.initial&&item.example)
   assert.doesNotMatch(audio,leak)
   assert.doesNotMatch(audio,/#/)
   assert.match(audio,/4 kg|2x squared/)
 }
})
test("Physics help explains the still diagram and supports guided comparisons",()=>{
 const answer=reply("Does the ball stop at the top?",projectile,physics,{a:45,v:20})
 assert.match(answer.text,/vertical velocity reaches zero/)
 assert.match(answer.text,/14.14 m\/s/)
 assert.equal(answer.id,projectile.id)
 const a=trajectory(30,20),b=trajectory(60,20)
 assert.ok(Math.abs(b.h/a.h-3)<1e-8)
 assert.ok(a.t<b.t)
})
