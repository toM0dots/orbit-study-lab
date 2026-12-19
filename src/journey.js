// The built-in path is a list of stable lesson IDs. Extra uploads remain available
// in the course menu and never become prerequisites for the built-in course.
export const planned=c=>c.items.filter(l=>l.topic)
export function units(c){
 const groups=[]
 for(const l of planned(c)){
  if(groups.at(-1)?.name!==l.unitGroup)groups.push({name:l.unitGroup,items:[]})
  groups.at(-1).items.push(l)
 }
 return groups
}
export function route(course,book={},current){
 const list=planned(course)
 const pending=list.filter(l=>!book[l.id]?.done)
 const first=pending[0]
 const index=list.findIndex(l=>l.id===current?.id)
 const group=units(course).find(u=>u.items.some(l=>l.id===current?.id))
 const completed=list.length-pending.length
 const after=list[index+1]
 // A student who opens a specific unit can study the rest of that sequence.
 // Course entry and the plan's Continue button still use the first unfinished topic.
 const next=pending.find(l=>group&&l.unitGroup===group.name&&list.indexOf(l)>index)
  ||pending.find(l=>l.id!==current?.id)
 return {list,index,completed,first,group,after,next,finished:!first,unitDone:!!group&&group.items.every(l=>book[l.id]?.done)}
}
export function destination(course,book,last){
 if(course.classroom){
  const {list,first}=route(course,book)
  return first||list.find(l=>l.id===last)||list.at(-1)
 }
 return course.items.find(l=>l.id===last)||course.items[course.start||0]||course.items[0]
}
export function initialFlow(p,seed){
 return {guide:0,seed,solved:false,applied:false,...p?.flow}
}
// A single write credits a completed attempt and moves the path forward.
// Voice, text and visual controls share the same state. Replays are optional.
export function transition(previous,seed,action){
 const p=previous||{},flow=initialFlow(p,seed)
 const update=fields=>({...p,flow:{...flow,...fields}})
 if(action.type==="guide")return update({guide:action.index,guideText:action.text||"",...(action.lang?{lang:action.lang}:{}),retry:!!action.retry})
 if(action.type==="hint")return update({hint:true})
 if(action.type==="attempt")return flow.solved?p:update({triedLab:true})
 if(action.type==="solved"&&!flow.solved){
  const ok=!!action.firstTry&&!flow.triedLab
  return {...update({solved:true,guide:2,labFirst:ok}),tried:(p.tried||0)+1,right:(p.right||0)+Number(ok),needsReview:!ok}
 }
 if(action.type==="choose"&&flow.solved&&!flow.applied){
  if(!action.correct)return {...update({missed:true}),needsReview:true}
  return {...update({applied:true}),done:true,tried:(p.tried||0)+1,right:(p.right||0)+Number(!flow.missed),needsReview:!!flow.missed||!flow.labFirst}
 }
 if(action.type==="reset")return {...p,flow:{guide:0,seed:flow.seed+1,solved:false,applied:false}}
 return p
}
export function availableForReview(l,c,book,unitOnly=false){
 return planned(c).filter(x=>(!unitOnly||l.unitGroup===x.unitGroup)&&
  (x.id===l.id||book[x.id]?.done||book[x.id]?.flow?.solved||book[x.id]?.tried>0))
}
