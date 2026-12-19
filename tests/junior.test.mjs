import {test} from "node:test"
import assert from "node:assert/strict"
import {existsSync} from "node:fs"
import {build} from "esbuild"
import {createElement} from "react"
import {renderToStaticMarkup} from "react-dom/server"
import {classes,restoreCourses,material} from "../src/classroom.js"
import {units,route} from "../src/journey.js"
import {grade} from "../src/practice.js"
import {issueFor,clues} from "../src/misconceptions.js"
import {reply} from "../src/engine.js"
import {experimentFor,correctExperiment} from "../src/experiment.js"
import {jInfo} from "../src/junior/outline.js"
import {juniorProblem,labs} from "../src/junior/models.js"
import {challenges,nearestChallenge,license} from "../src/junior/community.js"
import {sources} from "../src/junior/sources.js"
import {practiceSet} from "../src/sets.js"
const course=classes.find(x=>x.id==="middle-physics")
const all=course.items
test("Grade 9 follows every supplied page, and source references survive a v9 upgrade",()=>{
 assert.deepEqual(units(course).map(g=>g.items.length),[3,4,3,4,4,2])
 assert.deepEqual([...new Set(all.flatMap(l=>[l.ref,...l.more].map(ref=>material(ref).page)))],Array.from({length:15},(_,i)=>i+1))
 for(const l of all){
  assert.deepEqual([l.ref,...l.more].map(ref=>material(ref).page),jInfo[l.topic].pages)
  for(const ref of [l.ref,...l.more]){
   const b=material(ref)
   assert.equal(b.original,"Photo.pdf")
   assert.equal(b.length,15)
   assert.equal(existsSync("public/"+b.preview),false)
  }
 }
 assert.deepEqual(restoreCourses(classes.slice(0,4)).filter(x=>x.classroom),classes)
 const book=Object.fromEntries(all.map(l=>[l.id,{done:true}]))
 assert.equal(new Set(practiceSet(all[0],course,"review",book,()=>.26).map(x=>x.lesson.unitGroup)).size,6)
 assert.equal(route(course,{[all[0].id]:{community376340:{step:2}}}).completed,0)
})
test("Physics retrieval distinguishes the question from words for its ingredients",()=>{
 for(const l of all){
  const a=reply("讲解一下"+jInfo[l.topic].cn,all[0],course)
  assert.equal(a.id,l.id)
  assert(a.text.includes(labs[l.topic].cn))
 }
 for(const [query,k] of [
  ["电流的磁效应是什么","jCoil"],["为什么电阻越大，电流越小","jOhm"],["并联电路电流","jAmps"],["第7页欧姆定律","jOhm"],["请讲一下伏安法","jOhm"],
  ["Explain how a voltmeter works","jVolts"],["Explain the series resistors","jNetwork"],["为什么滑动变阻器可以改变电流","jWire"],
  ["What happens to the magnet when I reverse the current?","jCoil"],["Why does the power change at half voltage?","jPower"],
  ["感应电流的方向","jInduce"],["什么是电磁波","jWave"],["可再生能源有哪些","jEnergy"]
 ])assert.equal(reply(query,all[0],course).id,"middle-physics-"+k,query)
})
test("Physics practice has independent solutions for all 440 variants, diagnostic errors and slider boundaries",()=>{
 const wavelengths=[0,0,1,2,3,4,5,6,10,12,15,20,25,30,50,60]
 for(let n=2;n<=15;n++){
  const w=wavelengths[n]
  const answers=[
   [3*n-n,2*n+n],[4.2*5*n,20+(42*n)/8.4],[100*10*n/200,40*n/4],
   [2*n-2,3*n-n],[2*n,2*n-3*n/3],[20*n+30,500-20*n],[n+2-2,1.5*2*n],
   [3*n,2*n/2],[n/100*1000,n/.2],[1/(2/(2*n)),n+4*n/2],
   [60*n,1000*150*n/600],[(2*n)**2/4,4*n*(6/12)**2],[n*n*2*3,10*n-4*n],[3+n,(440+220*n)/220],
   [2*n,n+1],[n*2,2*n*3/6],[5*n-n,3*n/.75],[3*n,2*n*3],
   [300/w,900/(300/w)],[10*n-8,12*n*.75/3]
  ]
  for(const [i,l] of all.entries()){
   const k=l.topic
   for(const t of [false,true]){
    const p=juniorProblem(k,n,t)
    assert(Math.abs(Number(p.answer)-answers[i][+t])<1e-9,p.question)
    assert(grade(p,p.answer))
    assert(!grade(p,String(+p.answer+1)))
    assert.notEqual(labs[k].make(n)[+t][2],Number(p.answer))
    if(!t){assert.equal(issueFor(p,p.patterns[0][0]),k);assert(clues[k])}
   }
   if(n>=3&&n<=8){
    const e=experimentFor(k,(n-3)*5)
    assert(e.prompt.includes(e.read(n)),e.prompt)
    assert.equal(e.draw(n)[0],k)
    assert.equal(new Set(Array.from({length:8},(_,i)=>e.read(i+2))).size,8)
    assert(correctExperiment(e,n))
   }
  }
 }
})
test("Bilingual two-step community exercises retain their source and an individual illustration",async()=>{
 assert.equal(challenges.length,12)
 assert.equal(sources.length,12)
 assert.equal(new Set(challenges.map(c=>c.source.id)).size,12)
 assert(all.every(l=>challenges[nearestChallenge(l.topic)]))
 const output=await build({entryPoints:["src/junior/Drawing.jsx"],bundle:true,format:"esm",write:false,external:["react"]})
 const code=output.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve("react")+'"')
 const draw=await import("data:text/javascript;base64,"+Buffer.from(code).toString("base64"))
 const art=new Set()
 for(const c of challenges){
  const {source:s}=c
  assert(labs[c.topic]&&s.author&&s.title&&s.versions.length)
  assert(s.link.startsWith("https://physics.stackexchange.com/questions/"+s.id+"/"))
  assert(s.versions.every(v=>/^https:\/\/creativecommons.org\/licenses\/by-sa\/[34]\.0\/$/.test(license(v))))
  for(const lang of ["en","zh"]){
   const a=c[lang]
   assert.equal(a.length,8);assert(a.every(Boolean))
   assert.notEqual(a[2],a[3]);assert.notEqual(a[4],a[5])
   for(const solved of [true,false]){
    const markup=renderToStaticMarkup(createElement(draw.CommunityFigure,{id:s.id,desc:"Question",solved,zh:lang==="zh"}))
    assert.doesNotMatch(markup,/NaN|undefined|Infinity/)
    assert(markup.includes("<path")||markup.includes("<rect")||markup.includes("<ellipse"))
    if(!solved&&lang==="en")art.add(markup)
   }
  }
 }
 assert.equal(art.size,12)
 for(const el of [draw.HeatScene,draw.InductionScene,draw.MotorScene])assert(renderToStaticMarkup(createElement(el)).includes('aria-pressed'))
})

