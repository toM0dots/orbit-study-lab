import {mergeNotes} from "./student.js"
// Apply only what changed in this tab, inside the database's write transaction.
// Two open lessons may have started with different snapshots of the workspace.
function edits(stored,before,now){
 const result={...stored}
 for(const key of Object.keys(before||{})){
  if(!Object.hasOwn(now,key))delete result[key]
 }
 for(const key of Object.keys(now)){
  if(before?.[key]!==now[key])result[key]=now[key]
 }
 return result
}
export function changesForSave(stored,before,now){
 if(!before||!stored)return now
 const result=edits(stored,before,now)
 if(now.languages||before.languages)result.languages=edits(stored.languages,before.languages,now.languages||{})
 result.last=edits(stored.last,before.last,now.last)
 result.progress=edits(stored.progress,before.progress,now.progress)
 for(const id of Object.keys(now.progress)){
  const p=now.progress[id]
  if(p!==before.progress[id]&&stored.progress?.[id]){
   result.progress[id]=edits(stored.progress[id],before.progress[id],p)
   if(p.mira!==before.progress[id]?.mira&&p.mira)result.progress[id].mira=mergeNotes(stored.progress[id].mira,before.progress[id]?.mira,p.mira)
  }
 }
 return result
}

export function compactWorkspace(current,old,previous){
 const courses=old?.courses===current.courses&&previous?previous.courses:
  current.courses.map(c=>c.classroom?{...c,items:c.items.filter(l=>l.imported)}:c)
 return {...current,courses}
}
