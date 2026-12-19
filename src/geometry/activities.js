import {models} from "./models.js"

export function modelActivity(topic,n,{slider,match}){
 const m=models[topic]
 if(!m)return
 const shown=a=>String(({gFold:a,gMid:2*a,gLadder:2*a,gHalf:3*a,gScale:3*a,gTrace:2*a,gCyclic:29+3*a,gWeight:2*a,gVertex:2*a})[topic]??a)
 const output=a=>m.make(a)[0][1]
 const goal=4+n%5
 const [,,,reason,eq]=m.make(goal)[0]
 if(n%4===3){
  const pairs=[goal-2,goal,goal+1].map(a=>[m.label+" "+shown(a),m.output+" "+output(a)])
  return {...match("Match each measurement to its result using the same construction.",pairs,m.hint,m.insight),picture:[topic,goal]}
 }
 return slider(`Find the setting that gives ${m.output} = ${output(goal)}.`,m.label,2,9,goal,shown,
  a=>m.output+" = "+output(a),m.hint,reason+". "+eq+".",{draw:a=>[topic,a]})
}
