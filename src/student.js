// Local, bounded learning history. Only codes and question fingerprints enter
// this record. Dialogue, typed responses, idle time and raw audio do not.
export const day=86400000
const maxEvents=48
export function signature(value){
 let x=2166136261
 for(const ch of String(value))x=Math.imul(x^ch.charCodeAt(0),16777619)
 return (x>>>0).toString(36)
}
export const evidence=(part,key,outcome,issue)=>({part,key:signature(key),outcome,...issue?{issue}:{}})
export const itemKey=(item)=>item.problem?.question||item.repair?.broken.join("|")||""
export function interest(text){
 const t=String(text||"").toLowerCase().replace(/[’‘]/g,"'")
 if(/\b(?:don'?t|do not) (?:feel like|wanna|want to)(?: (?:do (?:it|this)|go on|try|start|learn(?:ing)?|stud(?:y|ying)|practi[cs](?:e|ing)|work(?:ing)?|continue|think(?:ing)?|be here|finish|it|this)\b|[.!? ]*$)/.test(t)||/\b(can'?t focus|too tired|so tired|i'?m tired|bored|boring|no motivation|take a break|not in the mood)\b|不想学|好累|没动力|想休息/.test(t))return "rest"
 if(/\b(i don'?t (know|understand|get)|i do not (understand|know)|idk|confus(ed|ing)|i'?m lost|i am lost|stuck|not sure|where (do i|to) start|no idea|why (am i|is (this|it|my answer)) wrong)\b|不明白|不会|看不懂|我不懂/.test(t))return "unsure"
 return null
}
export const parts={idea:"the first question",guide:"the follow-up",model:"the visual problem",transfer:"using the idea in a new case",mixed:"a calculation",stretch:"a challenge",repair:"finding an error",check:"a quick check",recall:"the prediction",recheck:"a new example",ask:"a request for help"}
// Merge only new events in the same write transaction as scores. A stale tab
// must never bring back evidence cleared from another tab.
export function mergeNotes(stored,previous,current){
 if(!current||current===previous)return current===previous?stored:current
 if(current.cleared!==previous?.cleared)return current
 const old=new Set((previous?.events||[]).map(x=>x.id))
 const changes=(current.events||[]).filter(x=>!old.has(x.id))
 const ids=new Set()
 const events=[...stored?.events||[],...changes].filter(e=>e.at>=(stored?.cleared||0)&&!ids.has(e.id)&&ids.add(e.id))
 return {...stored,events:events.sort((a,b)=>a.at-b.at).slice(-maxEvents)}
}
export function appendNote(notes,signal,at=Date.now(),id=crypto.randomUUID()){
 const {part,key,outcome,issue}=signal
 if(!parts[part]||!key||!["miss","pass","hint","shown","unsure","assisted","step-pass","step-miss","dismiss"].includes(outcome))return notes
 const prior=notes?.events||[]
 const last=prior.at(-1)
 if(last&&last.key===key&&last.outcome===outcome&&last.issue===issue&&at-last.at<day*.75)return notes
 const item={id,at,part,key,outcome,...issue?{issue}:{}}
 return {...notes,events:[...prior,item].slice(-maxEvents)}
}
export function trialsFor(notes){
 const items=[],recent=new Map()
 for(const e of notes?.events||[]){
  if(e.outcome==="dismiss"){items.length=0;recent.clear();continue}
  let t=recent.get(e.key)
  if(e.outcome==="step-pass"||e.outcome==="step-miss"){
   // The smaller decision is evidence about the original miss. It is
   // neither another attempt nor an independent success.
   if(t?.miss){t.step=e.outcome==="step-pass";t.at=e.at}
   continue
  }
  if(!t||e.at-t.at>=day*.75){
   t={key:e.key,part:e.part,at:e.at,miss:false,help:false,correct:false,issue:null}
   recent.set(e.key,t);items.push(t)
  }
  // Asking a question after an independent success does not erase that success.
  if(t.correct&&e.outcome==="unsure"){t.guessed=true;t.help=true;t.clean=false;t.at=e.at;continue}
  if(t.correct&&e.outcome!=="miss")continue
  t.at=e.at
  if(e.outcome==="miss"){delete t.step;t.miss=true;t.correct=false;if(e.issue)t.issue=e.issue}
  if(["hint","shown","unsure","assisted"].includes(e.outcome))t.help=true
  if(["pass","assisted"].includes(e.outcome))t.correct=true
  t.clean=t.correct&&!t.help&&!t.miss
 }
 return items.sort((a,b)=>a.at-b.at)
}
export function profile(notes,now=Date.now()){
 const trials=trialsFor(notes)
 const last=trials.at(-1)
 if(!last)return {trials,mode:"new",due:false,attention:false,streak:0,misses:0}
 const window=trials.slice(-10).filter(t=>now-t.at<30*day)
 const independent=window.filter(t=>t.clean)
 // Two different unassisted solutions close a difficulty. Older attempts
 // stay visible in notes, but do not diagnose an unrelated future mistake.
 let boundary=0
 const resolved=new Set()
 for(const [i,t] of window.entries()){
  if(t.clean)resolved.add(t.key)
  else resolved.clear()
  if(resolved.size>=2)boundary=i+1
 }
 const active=window.slice(boundary)
 const misses=new Set(active.filter(t=>t.miss).map(t=>t.key)).size
 const steps=new Set()
 for(const t of [...window].reverse()){
  if(!t.clean)break
  steps.add(t.key)
 }
 const streak=steps.size
 const slips=active.filter(t=>t.miss)
 const recentIssue=slips.slice(-2).reverse().find(t=>t.issue)?.issue
 const solvedIdea=active.some(t=>t.step===true||t.clean&&["idea","guide","check","transfer","recall"].includes(t.part))
 const needsDetail=slips.some(t=>["mixed","stretch","repair","model"].includes(t.part))
 const improved=last.clean&&(slips.length>0||active.some(t=>t.help))&&streak<2
 let mode
 if(last.clean)mode=improved?"checking":"ready"
 else if(last.correct)mode="supported"
 else if(last.miss)mode=misses>=2?"pattern":"retry"
 else mode="clue"
 const attention=["pattern","retry","clue"].includes(mode)
 const interval=attention?0:mode==="supported"||improved?1:streak>=4?14:streak>=2?7:3
 const dueAt=last.at+day*interval
 return {trials,last,mode,misses,independent:independent.length,streak,attention,
   issue:streak>=2?null:recentIssue,separate:last.step===true||last.step!==false&&needsDetail&&solvedIdea,
   dueAt,due:dueAt<=now,priority:(mode==="pattern"?5:attention?4:mode==="supported"?3:improved?2:1)}
}
export function reminderActive(w,now=Date.now()){
 return (w.miraMode||"auto")==="auto"&&!(w.snoozeUntil>now)
}
export function orderedChecks(courses,progress,now=Date.now()){
 const entries=[]
 for(const c of courses)for(const l of c.items){
  if(!l.topic)continue
  const p=progress[l.id],state=profile(p?.mira,now)
  if(state.last)entries.push({l,c,state})
  else if(p?.needsReview&&!p?.mira)entries.push({l,c,state:{...state,mode:"legacy",priority:1,dueAt:0,due:true}})
 }
 return entries.sort((a,b)=>Number(b.state.due)-Number(a.state.due)||b.state.priority-a.state.priority||a.state.dueAt-b.state.dueAt)
}
export function reviewWeight(p,now=Date.now()){
 const s=profile(p?.mira,now)
 return s.due?s.priority+1:s.streak>=2?0:Number(!!p?.needsReview)
}
export function whenDue(state,now=Date.now()){
 if(!state.dueAt)return ""
 if(state.dueAt<=now)return "Ready to revisit"
 const delta=Math.ceil((state.dueAt-now)/day)
 return delta===1?"Revisit tomorrow":"Revisit in "+delta+" days"
}
export function notice(state){
 if(state.last?.guessed)return "You said that was a guess. Want to try a new example?"
 if(state.mode==="legacy")return "This came up in your last practice. Want to try a different example?"
 if(state.last?.step===true)return "You got the smaller step. Want to put the whole idea together?"
 if(state.last?.step===false)return "Let’s start with the one step that felt tricky."
 if(state.mode==="pattern")return state.separate?"You explained the idea. Let’s see which step is getting in the way.":"Two different questions needed another try. Let’s find the tricky part."
 if(state.mode==="retry")return "One step was tricky. Let’s try it with a different example."
 if(state.mode==="clue")return "We can start with one clue. No score."
 if(state.mode==="supported")return "You got there with help. Try a new example on your own."
 if(state.mode==="checking")return "That worked on a new question. Let’s see if it sticks."
 if(state.mode==="ready")return "You did this on your own. Want to try it again from memory?"
 return "One short question can give us a starting point."
}
