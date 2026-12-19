import {jInfo,juniorTopic} from "./junior/outline.js"
import {labs} from "./junior/models.js"
import {readerHint} from "./geometry/hints.js"
import {modelInfo} from "./geometry/outline.js"
import {models} from "./geometry/models.js"
import {segments} from "./geometry/index.js"
import {titles} from "./geometry/titles.js"
import {lessons} from "./lessons.js"
import {focusLesson,contextualHelp,localIntent,subjectWords,localEvidence,lessonRows,namedTopic,refersToContext,requestsHint} from "./retrieval.js"

const common = new Set(("the a an it as of for in up has its into so these is at am are were be turn under we and or no your you from to if when new they which like lesson chapter file graph lecture where this their during that toward have by through with there then can could some do use over two each these was all without more any than only from but need might such kind answer question describe determine how why does what will are happen happens explain please step me show help simple simply how about now get given page slide example summarize notes find using between work what again about define calculated calculate solution really what does understand point give tell course problem topic our discuss make tell means better give overview another should would very make something also into exactly time? about here for on also used screenshot key following describe list ask one get is if possible add when write really called using it's need think us most find first second third part name compare these term lets value term describe just being may more true false refers thus using whether determine").split(" "))
const tokens=s=>(s.toLowerCase().match(/[a-zÀ-ɏα-ω][a-zÀ-ɏα-ω0-9'-]+|[\u3400-\u9fff]{2,8}/giu)||[]).filter(x=>!common.has(x)&&x.length>1)
const stem=t=>t.replace(/ies$/,"y").replace(/(?:ing|ed|s)$/,"").replace(/(.)\1$/,"$1")
const terms=s=>tokens(s).map(stem)
const unique=list=>Array.from(new Set(list))
const compact=s=>s.replace(/\s+/g," ").trim()
const limit=(t,n=90)=>t.length<=n?t:t.slice(0,n-1).replace(/\s+[^\s]*$/,"")+"…"
const split=t=>t.replace(/[•▪●►]/g,"\n").split(/(?:\n+|(?<=[.!?。？！])\s+(?=[\p{Lu}\d]))/u).map(x=>compact(x.replace(/^[#•*\-\s]+/,""))).filter(Boolean)
const subjectTests=[
 ["projectile",/\b(projectile|ballistic|launch angle|parabolic (?:motion|trajectory)|time of flight|horizontal range)\b/i],
 ["photo",/\b(photosynthesi[sz]|photosynthesis|chlorophyll|calvin cycle)\b/i],
 ["force",/\b(newton.s (?:first|second|third|laws?|2nd)|net force|F\s*=\s*m\s*a\b)/i],
 ["energy",/\b(kinetic energy|work (?:and|&) energy|work.energy theorem)\b/i],
 ["vectors",/\b(vectors? (?:and|&) scalars?|vector components|resultant vector)\b/i],
 ["linear",/\b(uniform (?:motion|velocity)|constant velocity|linear motion|position.time)\b/i],
 ["quadratic",/\b(quadratic|parabolas?)\b/i],
 ["tangent",/\b(derivative|differentiation|tangent line|power rule)\b/i],
 ["integral",/\b(integral|integration|riemann sum|antiderivative)\b/i],
 ["growth",/\b(doubling time|doubles every|exponential growth|population growth)\b/i]
]
export function identify(t){
 const front=t.split("\n")[0]
 const match=subjectTests.find(([,p])=>p.test(front))
 if(match)return match[0]
 const results=subjectTests.map(([k,p])=>[k,(t.match(new RegExp(p,"gi"))||[]).length]).sort((a,b)=>b[1]-a[1])
 return results[0][1]?results[0][0]:"source"
}
export function reflow(text){
 const rows=text.split(/\n+/).map(s=>s.trim()).filter(Boolean)
 const merged=[]
 for(const [i,row] of rows.entries()){
  const prev=merged.at(-1)
  if(!prev||i===1&&prev.length<65||/[.!?:。！？]$/.test(prev)||/^[•\d]+[.)]\s|^[-●#▪•]|^(?:[fgy]\b|\w\().{0,12}=/i.test(row)||/=[^.!?\n]+$/.test(prev)||prev.length<38&&!/[,;-]$/.test(prev)&&!/^[a-z]/.test(row)){
    merged.push(row);continue
  }
  merged[merged.length-1]=prev.replace(/-$/,"")+(prev.endsWith("-")?"":" ")+row
 }
 return merged.join("\n")
}
export function functionIdea(formula){
 const f=expression(formula)
 const candidates=[0,1,2,3,4,-1,-2].filter(x=>Number.isFinite(f(x))&&Math.abs(f(x))<1e6)
 const a=candidates[0],b=candidates[1],c=candidates[2]
 if(candidates.length<2)return "Each defined input gives a point on the curve. Change x and check the resulting height."
 const reason=c===2&&a===0&&b===1?" The first two changes in y are "+fmt(f(1)-f(0))+" and "+fmt(f(2)-f(1))+". "+(Math.abs(f(1)-f(0)-(f(2)-f(1)))<1e-8?"These two steps have the same average slope.":"The slope changes between these intervals."):""
 return "Each point pairs an input with its output. For y = "+formula+", compare ("+a+", "+fmt(f(a))+") and ("+b+", "+fmt(f(b))+")."+reason
}


// Small expression grammar. Input is always treated as data, never JavaScript.
export function expression(body){
 body=body.toLowerCase().replace(/[−–]/g,"-").replace(/[×·]/g,"*").replace(/π/g,"pi").replace(/²/g,"^2").replace(/³/g,"^3").replace(/\s+/g,"")
 const seq=body.match(/(?:\d+(?:\.\d+)?|\.\d+|sin|cos|exp|sqrt|tan|ln|log|pi|[ex()+*^/-])/g)
 if(!seq||seq.length>60||seq.join("")!==body||!seq.includes("x"))throw Error("Unsupported function")
 let i=0
 const fn={sin:Math.sin,cos:Math.cos,tan:Math.tan,sqrt:Math.sqrt,exp:Math.exp,log:Math.log10,ln:Math.log}
 function atom(){
  const a=seq[i++]
  if(a==="x")return x=>x
  if(a==="pi")return ()=>Math.PI
  if(a==="e")return ()=>Math.E
  if(a==="("||fn[a]){
   if(a!=="("&&seq[i++]!=="(")throw Error("Use parentheses")
   let g=sum()
   if(seq[i++]!==")")throw Error("Missing parenthesis")
   return a==="("?g:x=>fn[a](g(x))
  }
  if(!Number.isFinite(Number(a)))throw Error("Invalid expression")
  return ()=>Number(a)
 }
 function power(){
  if(seq[i]==="-"||seq[i]==="+"){let sign=seq[i++]==="-"?-1:1,g=power();return x=>sign*g(x)}
  let g=atom()
  if(seq[i]!=="^")return g
  i++
  let h=power()
  return x=>g(x)**h(x)
 }
 function product(){
  let a=power()
  while(i<seq.length&&!["+", "-",")"].includes(seq[i])){
   const op=seq[i],g=a
   if(op==="*"||op==="/")i++
   const h=power()
   a=op==="/"?x=>g(x)/h(x):x=>g(x)*h(x)
  }
  return a
 }
 function sum(){
  let a=product()
  while(["+","-"].includes(seq[i])){
   const op=seq[i++],g=a,h=product()
   a=op==="+"?x=>g(x)+h(x):x=>g(x)-h(x)
  }
  return a
 }
 let g=sum()
 if(i!==seq.length)throw Error("Invalid expression")
 return g
}
export function findFormula(t){
 const all=t.matchAll(/\b(?:y|[fg]\(\s*x\s*\))\s*=\s*([^\n;?!,:]{1,96})/gi)
 for(const m of all){
  let s=m[1].split(/\s+(?=(?:at|and|for|when|if|is|using|where|with|then|on|to|over|has|find|evaluate)\b)|\.\s+/i)[0].trim().replace(/[.$]$/,"").replace(/\*\*/g,"^")
  try{let f=expression(s);if([-1,0,1,2,4].some(x=>Number.isFinite(f(x))))return s}catch{}
 }
 return null
}
export function keywords(t,n=6){
 const counts=new Map()
 for(const word of tokens(t)){
  if(word.length<3||word.length>28||/^\d/.test(word))continue
  const entry=counts.get(stem(word))||{v:word,score:0}
  entry.score+=1+Math.min(10,word.length)*0.045
  counts.set(stem(word),entry)
 }
 return [...counts.values()].sort((a,b)=>b.score-a.score).slice(0,n).map(x=>x.v)
}
// Fit a sparse TF–IDF index entirely to the learner's document set.
export function fitIndex(rows){
 const df=new Map()
 const count=s=>{
  const m=new Map()
  for(const t of terms(s))m.set(t,(m.get(t)||0)+1)
  return m
 }
 const docs=rows.map(r=>count(r.line))
 for(const d of docs)for(const t of d.keys())df.set(t,(df.get(t)||0)+1)
 function vectorize(m){
  let len=0
  for(const [t,n] of m){const w=(1+Math.log(n))*(1+Math.log((1+rows.length)/(1+(df.get(t)||0))));m.set(t,w);len+=w*w}
  for(const [t,w] of m)m.set(t,w/Math.sqrt(len))
  return m
 }
 docs.forEach(vectorize)
 return function rank(q,focus){
  const v=vectorize(count(q))
  return docs.map((d,i)=>{
   let score=0
   for(const [t,w] of v)score+=w*(d.get(t)||0)
   return {...rows[i],score:score*(rows[i].id===focus?1.22:1)}
  }).sort((a,b)=>b.score-a.score)
 }
}
export function segmentText(t){
 const out=[]
 for(const block of t.trim().split(/\n\s*(?=#{1,3}\s+)|\n\s*---+\s*\n|\f/)){
  let acc=""
  for(const part of block.match(/[\s\S]{1,2000}(?:\s|$)|[\s\S]{1,2000}/g)||[]){
   if(acc.length+part.length>2800){out.push(acc.trim());acc=""}
   acc+=part
  }
  if(acc.trim())out.push(acc.trim())
 }
 return out.filter(Boolean)
}
// Parse only supported unit patterns. Never silently treat other units as SI.
export function workedFromText(kind,text,formula){
 const read=re=>{const raw=text.match(re)?.[1];return raw==null?null:Number(raw)}
 const a=read(/(\d+(?:\.\d+)?)\s*(?:°|degrees?)/i),v=read(/(\d+(?:\.\d+)?)\s*(?:m\/s\b(?![²^])|meters? per second)/i)
 if(kind==="projectile"&&a>=10&&a<=80&&v>=5&&v<=35){
  const result=trajectory(a,v)
  return {initial:{a,v},explanation:"On level ground without drag, split "+v+" m/s into "+fmt(result.vx)+" m/s forward and "+fmt(result.vy)+" m/s upward. With g = 9.81 m/s², the ball is in the air for "+fmt(result.t)+" s. That gives "+fmt(result.range)+" m of range and a peak of "+fmt(result.h)+" m."}
 }
 const m=read(/(\d+(?:\.\d+)?)\s*(?:kg\b|kilograms?\b)/i),force=read(/(\d+(?:\.\d+)?)\s*(?:N\b|newtons?\b)/i)
 if(kind==="force"&&m>0&&force>0)return {initial:{a:m,b:force},explanation:"If "+force+" N is the net force, divide it by the mass of "+m+" kg. The acceleration is "+fmt(force/m)+" m/s²."}
 if(kind==="energy"&&m>0&&v>0)return {initial:{a:m,b:v},explanation:"Square the speed, multiply by the mass, then halve the result. K = ½ × "+m+" × "+v+"² = "+fmt(.5*m*v*v)+" J."}
 const duration=read(/(?:after|over|at|in)\s*(\d+(?:\.\d+)?)\s*h/i)
 const period=read(/(?:doubles? every|doubling time (?:of|is))\s*(\d+(?:\.\d+)?)\s*h/i)
 const cells=read(/(\d+)\s*(?:cells|bacteria)\b/i)
 if(kind==="growth"&&duration>0&&period>0&&cells>0&&duration/period<45){
  return {initial:{a:period,b:cells,hours:duration},explanation:"The "+duration+" hours contain "+fmt(duration/period)+" doubling intervals. Starting with "+cells+" cells gives "+cells+" × 2^("+duration+" / "+period+") ≈ "+fmt(cells*2**(duration/period))+" cells."}
 }
 if(formula){
  const x=read(/(?:\bx\s*(?:=|is)|[fg]\()\s*(-?\d+(?:\.\d+)?)/i)
  if(x!=null&&Number.isFinite(expression(formula)(x)))return {initial:{a:x,b:Math.max(5,Math.ceil(Math.abs(x)))},explanation:"Replace each x with ("+x+"). Evaluate powers before products and sums. The output is "+fmt(expression(formula)(x))+"."}
 }
 return null
}
export function buildLesson(page,source,id){
 const text=(page.unit==="Page"||page.ocr?reflow(page.text):page.text).trim(),lines=split(text)
 if(text.length<4||!lines.length)return null
 const head=lines[0].replace(/^\d+[.)]\s*/,"")
 const isTitle=head.length<66&&lines.length>1&&!/[.?!。！？=]/.test(head)
 const k=identify(text),formula=findFormula(text)
 const kind=formula?"equation":k, tags=keywords(text,7)
 const filename=source.replace(/\.[^.]+$/,"").replace(/[_-]/g," ")
 const title=isTitle?head:(k!=="source"?lessons[k].title:formula?"Graph of y = "+formula:limit(head.split(/\s+(?:is|are|refers to|means)\s+/i)[0],48)||filename)
 const rows=lines.slice(isTitle?1:0)
 const valid=rows.filter(s=>s.length>=31&&s.length<580&&!/^\d+$|^Orbit\s*\/|^https?:/i.test(s))
 const ranked=fitIndex(valid.map(line=>({line})))([title,...tags].join(" "))
 const core=ranked.find(r=>!r.line.endsWith("?")&&r.line!==rows[0])?.line
 const summary=limit(rows[0]||title,230)
 const idea=formula?functionIdea(formula):core||rows.slice(1).find(t=>t.length>20&&!t.endsWith("?"))||(k!=="source"?lessons[k].idea:"Use the terms above to recall the main point, then check it against the source.")
 const exampleInput=formula?[2,1,3,-1].find(x=>Number.isFinite(expression(formula)(x))):null
 const worked=exampleInput!=null?"At x = "+exampleInput+", replace x in "+formula+" with ("+exampleInput+"). Work from the powers to products and sums. The result is "+fmt(expression(formula)(exampleInput))+". Use the input slider to check this point.":null
 const facts=unique(rows.filter(t=>t!==idea&&t!==rows[0]&&t.length>6&&!/^Orbit\s*\//i.test(t))).slice(0,6).map((s,i)=>[limit(s.split(/\s+(?:is|are|means|refers to)\s+|:\s+/i)[0],42),s])
 const derived=workedFromText(kind,text,formula)
 const hot=tags.find(x=>!title.toLowerCase().includes(x))||tags[0]||"the passage"
 return {id,title:limit(title,72),kind,formula,source,page:page.page,unit:page.unit,text,tags,summary,idea,facts,ocr:page.ocr,imported:true,
  initial:derived?.initial,example:derived?.explanation||worked||(k!=="source"&&!formula?lessons[k].example:null),ask:["Explain this simply",formula&&exampleInput!=null?"Evaluate at x = "+exampleInput:derived?"Show a worked example":"Explain “"+hot+"”","Quiz me on this"]}
}

export const trajectory=(degrees,speed)=>{
 const r=degrees*Math.PI/180,vx=speed*Math.cos(r),vy=speed*Math.sin(r),g=9.81,t=2*vy/g
 return {vx,vy,t,range:vx*t,h:vy*vy/(2*g)}
}
export const fmt=(v,n=2)=>Number.isFinite(v)?String(+v.toFixed(n)):"undefined"
const noEvidence=()=>({grounded:true,text:"I couldn’t match that to this course. Which term or example from your materials should we look at?"})
// Require subject evidence before applying broad intents such as "explain
// simply". An isolated common word like "mass" cannot identify the question.
function supported(query,l,context){
 if(localIntent(query)||requestsHint(query))return true
 const words=subjectWords(query,l).replace(/\b(?:last|previous|before|earlier|go|got|went|fix|correct|missing|difference|i.m|more|know|telling|lost|stuck|confused|plain|english|simpler|care|read|visual|clue|interpret|notice|rather|instead|some|another|again|his|my|our|your|them|their|there|then|though|getting|didn.t|weren.t|might|should|wouldn.t|wrong|right|mistake|answer|incorrect|else|off|miss|start|understand|don.t|not|did|try|tried|come|what|need|important|why|still|yet|was|isn.t|doesn.t|can.t|non-zero|zero|one|two|three|four|five|six|seven|eight|nine|ten|multiply|multiplication|multiplying|add|adding|addition|sum|plus|times|divide|dividing|divided|division|minus|subtract|subtracting|double|cancel|squaring|half|square|take|both|actual|saying|say|even|makes|real life|next|bigger|extension|extend|worked|formula|calculus|derive|derivation|prove|point|think|steps|mistakes|thought|why|hello|hey|hi)\b/g," ")
 const wordsLeft=unique(terms(words))
 if(!wordsLeft.length)return true
 const known=new Set(terms(localEvidence(l,context)))
 const count=wordsLeft.filter(t=>known.has(t)).length
 return count/wordsLeft.length>=.66
}
import {chineseReply} from "./zh/tutor.js"
export function reply(q,l,course,config={},prior=[],context={}){
 if(context.discovery&&context.observation){
  const prompt=q.trim().replace(/[?!。！？.]+$/,"")
  if(/^(?:(?:can you |please )?(?:explain|show me) (?:this |the )?(?:experiment|graph|drawing|method|diagram|step|picture|playground|readings|result|change)|what (?:changed|should i notice|should i look (?:at|for)|does this show|do these numbers mean|am i seeing)|why(?: is that| did it change| does this work)?|(?:我(?:应该|该))?观察什么|怎么理解这一步|为什么|这一步为什么|有什么变化|图里发生了什么|读数是什么意思|解释(?:一下)?这(?:个实验|张图|一步))$/i.test(prompt)){
   return {grounded:true,id:l.id,text:context.observation}
  }
 }
 if(l.zh)return chineseReply(q,l,course,context)
 const query=q.trim().toLowerCase()
 const guided=l.turns?.find(t=>t.prompt.toLowerCase()===query)
 const target=guided?l:focusLesson(query,l,course,prior,context)
 if(target!==l){context={};l=target}
 const answer=(text,passage)=>({id:l.id,text,grounded:true,...(passage?{passage}:{})})
 const j=jInfo[l.topic]
 if(j&&!guided){
  const m=labs[l.topic]
  if(/[\u4e00-\u9fff]/.test(query)&&(juniorTopic(query)===l.topic||/这题|讲解|解释|提示|不懂|为什么|没懂|这节课/.test(query)))return answer(j.cn+" · 第 "+j.pages.join("、")+" 页\n"+m.cn,m.cn)
  if(query.replaceAll("’","'").includes(l.title.toLowerCase().replaceAll("’","'"))||juniorTopic(query)===l.topic&&/^(explain|what is|what are|tell me about|page\s*\d|how does|why does|why do|why is|what happens)/.test(query)&&!context.problem&&!requestsHint(query))return answer(m.insight+" "+l.example,l.example)
 }
 const section=modelInfo[l.topic]
 if(section&&!guided){
  const queryNumber=query.match(/(?:第\s*|(?:problem|exercise|question)\s*#?\s*|#)(\d{1,3})(?:\s*题|\b)/i)
  const n=Number(queryNumber?.[1])
  const m=models[l.topic]
  if(n>=section.start&&n<=section.end){
   const loc=segments[n]?"Problem "+n+" · p. "+segments[n][0][0]+" · "+titles[n]:"Number "+n+" is skipped in this edition. Orbit has a separate practice question there."
   return answer(loc+"\n\n"+section.cn+" · "+readerHint(n).join("\n"),readerHint(n)[1])
  }
  if(query.includes(section.cn)||query.includes(section.cn.replace(/[（(].*$/,"").replace(/(?:最值)?模型$/,"")))return answer(m.clue+"\n"+m.insight,m.insight)
  if(query.replace(/[’‘]/g,"'").includes(l.title.toLowerCase().replace(/[’‘]/g,"'")))return answer(l.idea+" "+l.example,l.example)
 }
 if(guided)return answer(guided.choices[guided.right]+". "+guided.explain,guided.explain)
 if(/quiz me|another problem|practice question|test me|similar problem/.test(query))return {...answer("Try a new question on "+l.title+". You can ask for a hint before checking your work."),action:"practice"}
 if(/flashcard/.test(query))return {...answer("Use these cards to recall the main ideas, then turn each one over to check."),action:"cards"}
 if(l.story){
  if(/extend (?:it|this)|next lesson|bigger problem|what.s next|generalize (?:it|this)|^extend[?!.]?$/.test(query))return answer(l.story.bridge,l.story.bridge)
  if(!supported(query,l,context))return noEvidence()
  if(localIntent(query)==="relevance"||/matter|care about|(?:should|would|do) (?:i|we) care|learn this|real life|what.*point|apply|application|important|(?:would|could|can) i use this|what.*this (?:useful|used) for/.test(query))return answer(l.story.hook+" "+l.story.insight,l.story.insight)
  if(/what (?:can|should|do) i (?:look|see|notice)|how (?:(?:do|should|can) i|to) (?:read|interpret)|visual clue/.test(query))return answer(l.story.insight,l.story.insight)
 }
 const help=contextualHelp(query,l,prior,context)
 if(help)return answer(help,l.example&&help.includes(l.example)?l.example:undefined)
 if(l.topic&&namedTopic(query,l))return answer(l.idea+" "+l.example,l.example)
 if(l.steps&&/deriv(e|ation)|show (?:me )?the calculus|why does (?:the|this) formula|prove (?:it|this)/.test(query))return answer(l.steps[0]+"\n\n"+l.steps[2]+" Open the derivation below the example to see the equations.")
 let formula=findFormula(q)||l.formula
 const arg=query.match(/(?:x\s*(?:=|is)|evaluate at|at x|[fg]\()\s*(-?\d+(?:\.\d+)?)/i)
 if(formula&&arg){
  let x=+arg[1]
  return answer("Substitute "+x+" for every x in "+formula+".\n\nf("+x+") = "+fmt(expression(formula)(x),5)+". Check the point on the curve.")
 }
 if(/example|walk me through|step by step|worked problem|solve this|solve it|what is the answer/i.test(q)&&l.example)return answer(l.example)
 if(l.kind==="equation"&&/explain|help|how|understand|solve|simpl|graph|summary/i.test(q))return answer(l.idea+"\n\n"+(l.example||"Try moving the input slider."))
 if(l.kind==="tangent"&&/power rule/.test(query))return answer(lessons.tangent.facts[1][1]+"\n\nFor x², the new coefficient is 2 and the exponent becomes 1. The slope is 2x.")
 if(l.kind==="linear"&&/negative/.test(query))return answer("A negative velocity means the position decreases as time passes. Starting at 5 m and moving at −2 m/s takes you to 3 m in one second. Your speed is still positive.")
 if(l.kind==="vectors"&&/what is a vector/.test(query))return answer("A vector has both size and direction. Displacement is a vector. Walking 3 m east and then 3 m west gives zero displacement, even though the total distance is 6 m.")
 if(l.kind==="photo"&&/oxygen/.test(query))return answer("The oxygen gas comes from splitting water in the light reactions. The plant gets the carbon for sugars from carbon dioxide.")
 if(l.kind==="growth"&&l.initial&&/how many|after|cells/.test(query)){
   const details=workedFromText("growth",query+" "+l.text)
   if(details)return answer(details.explanation)
 }
 if(l.kind==="projectile"){
  const d=+(query.match(/(\d+(?:\.\d+)?)\s*(?:°|deg)/)?.[1]||config.a||45)
  const v=+(query.match(/(\d+(?:\.\d+)?)\s*(?:m\/s|meters per second)/)?.[1]||config.v||20)
  if(d<0||d>90||v<=0)return answer("For a launch above level ground, enter a positive speed and an angle between 0° and 90°.")
  const {vx,vy,h,t,range}=trajectory(d,v)
  if(/farthest|furthest|maximum range|best angle|optimal|complement|why (?:is |does )?45/.test(query)&&!/(?:calculate|find|how far|how high)/.test(query))return answer("A shallow launch gives plenty of forward speed but little time in the air. A steep launch does the reverse.\n\nMultiply horizontal speed by flight time and you get R = v² sin(2θ) / g. The sine reaches 1 at 2θ = 90°, so 45° wins on level ground without drag. Try 30° and 60° at the same speed. What stays the same?")
  if(/peak|top|highest|apex/.test(query)&&!/how high|height/.test(query))return answer("At the peak, only the vertical velocity reaches zero. Gravity is still accelerating the ball downward at 9.81 m/s².\n\nAt "+d+"° and "+v+" m/s the ball is moving sideways at "+fmt(vx)+" m/s. That’s why it keeps going past the top.")
  if(/horizontal velocity|horizontal speed/.test(query))return answer("At "+d+"° and "+v+" m/s, the horizontal component is v cos(θ) ≈ "+fmt(vx)+" m/s. It stays constant because gravity acts only vertically and we are ignoring drag.")
  if(/how high|height|how long|flight|range|how far|calculate|angle|speed|velocity|time|m\/s|°/.test(query))return {...answer("With a "+d+"° launch at "+v+" m/s, split the velocity into "+fmt(vx)+" m/s forward and "+fmt(vy)+" m/s upward.\n\n1. Time to the top = "+fmt(vy)+" ÷ 9.81 ≈ "+fmt(t/2)+" s.\n2. Peak height = vᵧ² ÷ (2g) ≈ "+fmt(h)+" m.\n3. On level ground the trip lasts "+fmt(t)+" s. Multiplying by the forward speed gives a range of "+fmt(range)+" m."),motion:{d,v,vx,vy,h,t,range}}
  if(/path|curv|gravity|parabol|arc|bend|why is that/.test(query))return answer("Picture a ball moving sideways past evenly spaced fence posts. It covers equal horizontal distances each second. But gravity takes 9.81 m/s off its upward velocity every second.\n\nThat gives a term proportional to time squared in its height. Since horizontal position grows linearly with time, height is a quadratic function of position. That curve is a parabola.")
 }
 // "Explain this simply" refers to the open page. "Explain decomposers
 // simply" names a subject, so search the file for it before answering.
 const general=!terms(subjectWords(query,l).replace(/\b(?:recap|main|idea|key|summary|summari[sz]e|simpler|language|english|plain|break it down|overview|quick|brief)\b/g," ")).length
 if(general&&/explain this|simpl|main idea|summary|summari[sz]e|key idea|help me understand|what is this|recap|break it down/.test(query)||/^(hey|hi|hello)\b/.test(query)){
  return answer(l.kind==="projectile"?"Imagine throwing a ball from a moving train. It carries the train’s forward speed while gravity pulls it down. The forward motion and the fall happen at the same time.\n\nTry changing only the speed. Watch how both the height and the range change.":unique([l.idea,l.imported?l.summary:l.facts[0]?.[1]]).filter(Boolean).join("\n\n"),l.imported&&l.text.includes(l.summary)?l.summary:undefined)
 }
 const rows=l.topic?lessonRows(l).map(line=>({line,id:l.id})):(course?.items||[l]).flatMap(a=>(a.topic?lessonRows(a):split(a.text)).filter(x=>x!==a.title&&x.length>8&&x.length<1000).map(line=>({line,id:a.id})))
 let queryText=q
 if((!terms(q).length||refersToContext(q)&&general)&&prior.length)queryText+=" "+(prior.at(-1).q||"")
 const ranked=fitIndex(rows)(queryText,l.id)
 const best=ranked[0]
 if(!best?.score)return noEvidence()
 const related=ranked.find(r=>r.id===best.id&&r.line!==best.line&&r.score>0.08)
 return {id:best.id,passage:best.line,text:[best.line,related?.line].filter(Boolean).join("\n\n")}
}
