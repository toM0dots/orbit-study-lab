import {test} from 'node:test'
import assert from 'node:assert/strict'
import {examples} from '../src/lessons.js'
import {buildLesson} from '../src/engine.js'
import {lessonTurns,respond,evaluateTurn,asSpeech,themes} from '../src/coach.js'
import {office} from '../src/importer.js'
import {DOMParser} from '@xmldom/xmldom'
import {zipSync,strToU8} from 'fflate'
globalThis.DOMParser=DOMParser
test("Every illustrated lesson has two short turns and targeted hints",()=>{
 for(const l of examples.flatMap(c=>c.items)){
  const turns=lessonTurns(l)
  assert.equal(turns.length,2)
  assert.ok(themes[l.kind].line.length<80)
  for(const [index,t] of turns.entries()){
   const args={turns,index,l,course:{items:[l]},history:[]}
   const miss=respond({...args,answer:t.choices[1-t.right]})
   assert.equal(miss.index,index)
   assert.equal(miss.retry,true)
   const ok=respond({...args,answer:t.choices[t.right]})
   assert.equal(ok.correct,true)
   assert.equal(ok.index,index+1)
   assert.equal(ok.complete,index===1)
   assert.ok(asSpeech(ok.text).length<186)
  }
 }
})
test("Partner handles a follow-up, requests for help, and natural phrasing",()=>{
 const course=examples[0],l=course.items[2],turns=lessonTurns(l)
 const a={l,course,turns,index:0,cfg:{a:45,v:20},history:[]}
 assert.equal(respond({...a,answer:"I don't know."}).retry,true)
 assert.equal(respond({...a,answer:"No, it keeps moving."}).correct,true)
 assert.equal(respond({...a,answer:"What is the peak height?"}).index,0)
 assert.match(respond({...a,answer:"What is the peak height?"}).text,/10.19 m/)
 assert.equal(respond({...a,index:1,answer:"Towards the ground."}).complete,true)
 assert.equal(respond({...a,answer:"practice"}).action,"practice")
})
test("Speech and keyboard accept correct substitutions without disclosing the answer early",()=>{
 const inputs=[
  ["Quadratic\nGiven y = 2x² + 3x - 1, find y when x = 2.","thirteen","13"],
  ["Net force\nFind the acceleration of a 4 kg cart when F = 12 N.","3 m/s²","3"],
  ["Population growth\n100 cells. Doubling time is 2 h. How many after 6 hours?","Eight hundred.","800"]
 ]
 for(const [text,answer,out] of inputs){
  const l=buildLesson({text,page:1,unit:"Section"},"Practice","abc")
  const turns=lessonTurns(l),args={turns,l,index:0,course:{items:[l]},history:[]}
  assert.ok(turns.length)
  assert.equal(evaluateTurn(turns[0],answer),true)
  assert.equal(evaluateTurn(turns[0],"can you explain?"),null)
  assert.equal(respond({...args,answer:"91"}).retry,true)
  const result=respond({...args,answer})
  assert.ok(result.text.includes(out),result.text)
  assert.equal(result.correct,true)
 }
})
test("PPTX pictures follow slide relationships while linked media is ignored",async()=>{
 const slide='<root xmlns:r="rels"><p><t>A river delta</t></p><pic><blip r:embed="pic1"/><ext cx="640" cy="300"/></pic></root>'
 const mk=mode=>office(zipSync({
  "ppt/slides/slide1.xml":strToU8(slide),
  "ppt/slides/_rels/slide1.xml.rels":strToU8('<Relationships><Relationship Id="pic1" Target="../media/image1.png" TargetMode="'+mode+'"/></Relationships>'),
  "ppt/media/image1.png":new Uint8Array([137,80,78,71])
 }),"pptx")
 const p=mk("Internal")
 assert.equal(p.length,1)
 assert.equal(p[0].text,"A river delta")
 assert.equal(p[0].embedded.size,4)
 assert.equal(mk("External")[0].embedded,undefined)
})
