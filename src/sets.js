import {chapters} from "./paths/outline.js"
import {reviewWeight} from "./student.js"
import {makeProblem} from "./practice.js"
import {availableForReview} from "./journey.js"
import {lessonExperiment} from "./experiment.js"
import {correction} from "./steps.js"

function reviewOrder(lesson,course,progress,unit,rng){
 const pool=availableForReview(lesson,course,progress,unit)
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(rng()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]
 }
 pool.sort((a,b)=>{
  const x=progress[a.id]||{},y=progress[b.id]||{}
  return reviewWeight(y)-reviewWeight(x)||(x.reviews||0)-(y.reviews||0)
 })
 // Once a unit is represented, reserve a place for the other strands a learner
 // has studied. Within each strand take the most urgent topic first.
 if(!chapters[course.id]||pool.length<=(unit?6:10))return pool
 const assigned=new Map(),names=new Set()
 let section
 for(const l of course.items.filter(x=>x.topic)){
  names.add(l.unitGroup)
  section=chapters[course.id][l.topic]||section
  assigned.set(l,unit?section:l.unitGroup)
 }
 if(!unit&&new Set(pool.map(l=>assigned.get(l))).size<names.size)return pool
 const chosen=new Set(),first=[],rest=[]
 for(const l of pool){
  const key=assigned.get(l)
  if(chosen.has(key))rest.push(l)
  else{chosen.add(key);first.push(l)}
 }
 return first.concat(rest)
}
export function newItem(lesson,mode,index,label,seen,rng=Math.random){
 let problem
 for(let attempt=0;attempt<120;attempt++){
  problem=makeProblem(lesson,index+attempt,mode,rng)
  if(!seen.has(problem.question)||mode==="recall")break
 }
 seen.add(problem.question)
 return {lesson,mode,index,label,problem}
}
// Some models keep the same instruction while their values change.
// Shuffling the very same choices does not count as a new question.
export function experimentKey(e){
 const ordered=e.kind==="cancel"
 const tiles=ordered?e.tiles:e.tiles?.slice().sort()
 return JSON.stringify([e.topic,e.prompt,tiles,e.left,e.right,e.solution])
}
const labels={mixed:"Solve",stretch:"Challenge",recall:"Predict",lab:"Explore",repair:"Find the error"}
export function practiceSet(lesson,course,kind="lesson",progress={},rng=Math.random){
 const seen=new Set(),base=Math.floor(rng()*1e6)
 function item(l,mode,i){
  const label=labels[mode]
  if(mode==="lab"){
   let seed=base+i
   // Step away from the parameters of a just-solved lesson model where possible.
   const old=progress[l.id]?.flow?.seed
   const previous=old==null?null:experimentKey(lessonExperiment(l,old))
   for(let j=0;j<12;j++){
    const q=experimentKey(lessonExperiment(l,seed+j))
    if(!seen.has(q)&&q!==previous){seed+=j;break}
   }
   const e=lessonExperiment(l,seed)
   seen.add(experimentKey(e))
   return {lesson:l,mode,index:i,seed,label}
  }
  if(mode==="repair")return {lesson:l,mode,index:i,label,repair:correction(l)}
  return newItem(l,mode,mode==="recall"?2:i,label,seen,rng)
 }
 if(kind==="review"||kind==="unit"){
  const pool=reviewOrder(lesson,course,progress,kind==="unit",rng)
  const cycle=["lab","mixed","repair","stretch","recall"]
  const length=Math.min(kind==="unit"?6:10,pool.length*5)
  return Array.from({length},(_,i)=>{
   const offset=i%pool.length,lap=Math.floor(i/pool.length)
   return item(pool[offset],cycle[(offset+lap)%cycle.length],i)
  })
 }
 const modes=kind==="drill"?
  ["lab","mixed","stretch","repair","mixed","recall","lab","stretch","mixed","stretch"]:
  ["lab","mixed","repair","recall","mixed","stretch"]
 return modes.map((mode,i)=>item(lesson,mode,i))
}
export function scoreUpdate(progress,id,right,review,missedEarlier){
 const before=progress[id]||{}
 return {...progress,[id]:{...before,tried:(before.tried||0)+1,right:(before.right||0)+Number(right),
  reviews:(before.reviews||0)+Number(review),needsReview:!right||!!missedEarlier}}
}
