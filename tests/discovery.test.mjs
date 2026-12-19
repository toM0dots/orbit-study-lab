import {test} from "node:test"
import assert from "node:assert/strict"
import {build} from "esbuild"
import {renderToStaticMarkup} from "react-dom/server"
import {createElement as h} from "react"
import {readFileSync} from "node:fs"
import {classes} from "../src/classroom.js"
import {displayCourses} from "../src/zh/catalog.js"
import {reflection} from "../src/diagnose.js"
import {reply} from "../src/engine.js"
import {moves} from "../src/steps.js"
import {labs,initial,sample,choose,reading} from "../src/play/physics.js"
import {challenges,license} from "../src/junior/community.js"
import {publications} from "../src/junior/reading.js"

const src=[
 'export {default as Stage} from "./src/play/Stage.jsx"',
 'export {default as Method,methods} from "./src/methods/Method.jsx"',
 'export {default as Playground} from "./src/play/Playground.jsx"',
 'export {default as Note} from "./src/DeveloperNote.jsx"',
 'export {Locale} from "./src/zh/i18n.js"'
].join("\n")
const lib=async()=>{
 const buildOut=await build({stdin:{contents:src,resolveDir:process.cwd()},bundle:true,platform:"node",external:["react"],write:false,mainFields:["module","main"],format:"esm",jsx:"transform"})
 const code=buildOut.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve("react")+'"')
 return import("data:text/javascript;base64,"+Buffer.from(code).toString("base64"))
}
const components=lib()
const Chinese=displayCourses({courses:classes,language:"zh"})
const all=classes.flatMap(c=>c.items)
const keys=Object.keys
const numeric=(k,...values)=>sample(labs[k],values).values.map(x=>x[1])
const clean=(html,k)=>{
 assert.ok(html.includes("<svg"),k)
 assert.ok(!/NaN|Infinity|undefined|null/.test(html),k+" "+html.match(/.{0,24}(NaN|Infinity|undefined|null).{0,40}/)?.[0])
}

test("Every path has one teaching view in both languages and a complete method or playful model",async()=>{
 const {methods,Method,Playground,Locale}=await components
 assert.equal(keys(methods).length,120)
 assert.equal(keys(labs).length,44)
 assert.deepEqual([...keys(methods),...keys(labs)].sort(),all.map(l=>l.topic).sort())
 for(const courses of [classes,Chinese]){
 for(const l of courses.flatMap(c=>c.items)){
  const k=l.topic,m=methods[k]
  if(m){
   const words=m[l.zh?"zh":"en"]
   assert.equal(words.length,6,k)
   assert.ok(words.every(w=>w?.trim()&&(!l.zh||/\p{Script=Han}/u.test(w))),k)
   assert.equal((l.work||moves[k]).slice(0,3).length,3,k)
  }
  for(let i=0;i<(m?3:1);i++){
   const context={},save={current:m?{step:i}:null}
   const html=renderToStaticMarkup(h(Locale.Provider,{value:!!l.zh},h(m?Method:Playground,{l,context,save,action:()=>null})))
   clean(html,k)
   assert.ok(context.current.problem.hint.length&&context.current.problem.question.length&&context.current.problem.explain.length,k)
   const q=m?(l.zh?"怎么理解这一步？":"Explain this step"):(l.zh?"我该观察什么？":"What should I notice?")
   assert.equal(reflection(l,null,q),undefined,k)
   const replyText=reply(q,l,courses.find(c=>c.items.includes(l)),{},[],context.current).text
   assert.equal(replyText,context.current.observation,k)
   assert.ok(replyText.includes(m?(l.work||moves[k])[i]:reading(sample(labs[k],initial(labs[k])).values,l.zh)),k)
   if(m)assert.ok(context.current.problem.explain.includes((l.work||moves[k])[i]),k)
  }
 }
 }
})

test("All controls, limits, midpoints and playback endpoints draw valid diagrams",async()=>{
 const {Stage}=await components
 for(const [k,lab] of Object.entries(labs)){
  const combinations=lab.controls.reduce((prev,c)=>prev.flatMap(v=>Array.from(new Set([c.min,c.start,c.max])).map(x=>[...v,x])),[[]])
  const poses=new Set()
  for(const values of combinations){
   for(const p of lab.play===true?[0,.42,1]:[.42]){
    const state=sample(lab,values,p)
    assert.ok(state.values.every(([,v])=>typeof v==="string"||Number.isFinite(v)),k)
    for(const zh of [false,true]){
     assert.ok(choose(lab.question,zh)&&choose(state.tip,zh)&&choose(state.rule,zh)&&reading(state.values,zh),k)
     const svg=renderToStaticMarkup(h(Stage,{state,topic:k,lab,zh,change:()=>{}}))
     clean(svg,k)
     assert.doesNotMatch(svg,/(width|height|r|rx|ry)="-\d/)
     if(!zh)poses.add(svg.slice(svg.indexOf('viewBox=')))
    }
   }
  }
  assert.ok(poses.size>=2,k)
 }
})

test("Physical invariants and edge cases match the on-screen comparisons",()=>{
 for(const zh of [false,true]){
  assert.equal(choose("Time|时间",zh),zh?"时间":"Time")
  assert.ok(choose(sample(labs.signed,[2,1]).rule,zh).includes("|v|"))
  assert.ok(choose(sample(labs.jCoil,[1,8]).rule,zh).includes("|I|"))
  assert.ok(choose(sample(labs.jMotor,[2,0]).rule,zh).includes("|I|"))
 }
 assert.deepEqual(numeric("slope",2),[-1,0])
 assert.deepEqual(numeric("signed",7,2),[6,18])
 assert.deepEqual(numeric("vary",3),[9,11])
 assert.equal(numeric("flight",45,10)[0],10)
 assert.ok(Math.abs(numeric("flight",30,10)[0]-numeric("flight",60,10)[0])<1e-8)
 assert.deepEqual(numeric("grip",20),[20,0])
 assert.deepEqual(numeric("grip",25),[15,2])
 assert.deepEqual(numeric("pulley",3,5),[2.5,37.5])
 assert.deepEqual(numeric("orbit",4),[.5,8])
 assert.deepEqual(numeric("work",14,5),[2.5,35])
 assert.deepEqual(numeric("well",1),[2,6])
 assert.deepEqual(numeric("watts",3,2),[8,15])
 assert.deepEqual(numeric("impulse",2,6),numeric("impulse",4,3))
 assert.deepEqual(numeric("crash",5,8),[24,3])
 assert.deepEqual(numeric("center",3,8),[6,2])
 assert.deepEqual(numeric("angular",4,.5),[12,6])
 assert.deepEqual(numeric("rod",1,3),[3,4])
 assert.deepEqual(numeric("roll",4,2),[16,8])
 assert.deepEqual(numeric("spin",.5),[.5,12])
 assert.deepEqual(numeric("impact",1,1),[3,4])
 assert.deepEqual(numeric("pendulum",4,10)[1],2)
 assert.deepEqual(numeric("swing",-2),[3,9])
 assert.deepEqual(numeric("jWater",200,8400),[10,30])
 assert.deepEqual(numeric("jLoop",0,1),[0,0])
 assert.deepEqual(numeric("jLoop",1,1),[0,1])
 assert.deepEqual(numeric("jAmps",6,12),[1.5,1])
 assert.deepEqual(numeric("jVolts",0,6),[3,3])
 assert.deepEqual(numeric("jVolts",1,6),[6,6])
 assert.deepEqual(numeric("jNetwork",1,6),[3,2])
 assert.deepEqual(numeric("jPower",6),[3,25])
 assert.deepEqual(numeric("jJoule",2,5),[8,40])
 assert.deepEqual(numeric("jMagnet",0,0),[1,2])
 assert.deepEqual(numeric("jMotor",2,1),numeric("jMotor",-2,0))
 assert.equal(numeric("jInduce",0,200)[1],0)
 assert.deepEqual(numeric("jWave",100),[3,10])
 assert.deepEqual(numeric("jEnergy",4,4),[32,8])
})

test("Accessible developer note preserves complete challenge and reading attribution",async()=>{
 const {Note,Locale}=await components
 for(const zh of [false,true]){
  const html=renderToStaticMarkup(h(Locale.Provider,{value:zh},h(Note)))
  assert.ok(html.includes(zh?"开发者说明":"Developer’s Note"))
  assert.ok(html.includes("杨杨老师")&&html.includes("好学熊资料库")&&html.includes("./notices.txt"))
  for(const {source} of challenges){
   assert.ok(html.includes(source.link)&&html.includes(source.author.replaceAll("&","&amp;")),source.id)
   for(const version of source.versions)assert.ok(html.includes(license(version)))
  }
  for(const [name,site,url] of publications)assert.ok(html.includes(url)&&html.includes(name)&&html.includes(site))
 }
 for(const path of ["junior/Resources.jsx","geometry/Book.jsx","junior/Bank.jsx"])
  assert.doesNotMatch(readFileSync("src/"+path,"utf8"),/杨杨老师|好学熊资料库|CC BY-SA|Physics Stack Exchange/)
})
