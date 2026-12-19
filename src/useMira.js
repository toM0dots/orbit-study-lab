import {useEffect,useState} from "react"
import {appendNote,profile,reminderActive} from "./student.js"

export function useMira({w,W,M,close,toggleNav,toggleChat,notify}){
 const [tick,setTick]=useState(Date.now)
 useEffect(()=>{
  function update(){if(!document.hidden)setTick(Date.now())}
  const timer=setInterval(update,60_000)
  document.addEventListener("visibilitychange",update)
  return ()=>{clearInterval(timer);document.removeEventListener("visibilitychange",update)}
 },[])
 const now=Math.max(tick,Date.now())
 const note=(l,e)=>{
  if(!l?.topic||w.miraMode==="off")return
  const at=Date.now(),id=crypto.randomUUID()
  W(prev=>{
   if(prev.miraMode==="off")return prev
   const old=prev.progress[l.id]||{},mira=appendNote(old.mira,e,at,id)
   if(mira===old.mira)return prev
   return {...prev,progress:{...prev.progress,[l.id]:{...old,mira}},savedCheck:prev.reminderFor===l.id?null:prev.savedCheck,reminderFor:prev.reminderFor===l.id?null:prev.reminderFor}
  })
 }
 const later=(l,savedCheck=null)=>{
  const next=new Date()
  next.setDate(next.getDate()+1);next.setHours(0,0,0,0)
  W(prev=>({...prev,snoozeUntil:next.getTime(),savedCheck,reminderFor:l?.id||null}))
  close()
  notify(l?"I’ll save this for tomorrow when you open Orbit.":"Mira reminders paused until tomorrow.")
 }
 const open=(l,how)=>{
  toggleChat(false);toggleNav(false)
  M({type:"check",lesson:l,tiny:how==="tiny",saved:l&&w.reminderFor===l.id?w.savedCheck:null})
  if(l&&w.reminderFor===l.id)W(prev=>({...prev,reminderFor:null,savedCheck:null}))
 }
 const setMode=mode=>W(prev=>mode==="auto"?{...prev,miraMode:mode,snoozeUntil:0}:
  {...prev,miraMode:mode,savedCheck:null,reminderFor:null,snoozeUntil:0})
 const dismiss=l=>{
  const cleared=Date.now()
  W(prev=>({...prev,savedCheck:l&&prev.reminderFor!==l.id?prev.savedCheck:null,reminderFor:l&&prev.reminderFor!==l.id?prev.reminderFor:null,progress:Object.fromEntries(
   Object.entries(prev.progress).map(([id,p])=>[id,(!l||id===l.id)&&(p.mira||p.needsReview)?{...p,mira:{events:[],cleared}}:p])
  )}))
  notify(l?"Mira’s suggestion cleared.":"Mira’s notes cleared. Your course progress is unchanged.")
 }
 const forLesson=l=>profile(w.miraMode==="off"?undefined:w.progress[l.id]?.mira,now)
 return {note,later,open,close,dismiss,setMode,forLesson,now,mode:w.miraMode||"auto",remind:reminderActive(w,now),paused:w.snoozeUntil>now}
}
