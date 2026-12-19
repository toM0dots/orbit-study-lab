import {experimentKey} from "./sets.js"
import {lessonExperiment,experimentHelp} from "./experiment.js"
export function activityContext(l,seed,done=false){
 const e=lessonExperiment(l,seed)
 return {question:e.prompt,hint:e.hint,explain:e.solution,complete:done,key:experimentKey(e)}
}
export function snapshot(e,v,misses=0){
 const reading=e.read?e.read(v):e.kind==="match"?
 e.left.map((t,i)=>v[i]==null?"":t+" → "+e.right[v[i]]).filter(Boolean).join(", "):
 e.kind==="shade"?v.length+" filled":v.map(i=>e.tiles[i]).join(" · ")
 return {problem:{question:e.prompt,hint:experimentHelp(e,v,misses),explain:e.solution},lastAnswer:reading,incorrect:true,attempted:true}
}
