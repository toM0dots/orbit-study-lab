import {reply,expression,fmt} from "./engine.js"
import {makeProblem} from "./practice.js"
import {requestsHint,asksForExplanation} from "./retrieval.js"

// Each question is paired with its own evidence and a misconception-specific hint.
const question=(prompt,first,second,right,yes,no,explain,hint)=>({prompt,choices:[first,second],right,yes,no,explain,hint})
export const themes={
 projectile:{
   title:"Projectile motion",line:"Without air resistance, only the vertical velocity changes.",
   turns:[
    question("Does the ball stop at the top?","It stops","It keeps moving",1,/^(?:no|nope)\b|still mov|keep|forward|sideways|horizont|doesn.t stop|does not stop|continues/,/^(?:yes|yeah)\b|stops?|rest|stationary|zero/,"It keeps moving forward. Only its upward speed reaches zero.","Follow the blue arrow. Which part of the motion is still there?"),
    question("Which way does gravity pull at the top?","Down","It stops pulling",0,/down|earth|ground|below|bottom|toward the floor/,/stops?|up|zero|no force|doesn.t|not pulling|none/,"Gravity still pulls down. That’s why the ball starts to fall.","Imagine letting go of the ball at the top. Gravity would still pull it down.")
   ]
 },
 vectors:{
   title:"Vectors & scalars",line:"Distance counts every step. Displacement connects the endpoints.",
   turns:[
    question("You walk 3 m east and 4 m north. How far did you walk?","5 m","7 m",1,/\b(7|seven)\b/,/\b(5|five)\b/,"The two legs add up to seven meters.","Follow both legs of the route. Add three and four."),
    question("How far are you from the start?","5 m","7 m",0,/\b(5|five)\b/,/\b(7|seven)\b/,"The diagonal is five meters. Displacement also has a direction.","Use the straight line. Three squared plus four squared is twenty-five.")
   ]
 },
 linear:{
   title:"Linear motion",line:"At constant velocity, equal times mean equal displacements.",
   turns:[
    question("The train goes 2 m each second. How far in 3 seconds?","5 m","6 m",1,/\b(6|six)\b/,/\b(5|five)\b/,"Three equal steps of two meters make six meters.","Count three steps of two meters each."),
    question("Where does the train end if it starts at 3 m?","9 m","6 m",0,/\b(9|nine)\b/,/\b(6|six)\b/,"Add the six meters traveled to the initial three meters.","The train was already three meters from zero. Add the distance it traveled.")
   ]
 },
 force:{
   title:"Newton’s laws",line:"The same push changes a lighter cart’s speed faster.",
   turns:[
    question("Same push, twice the mass. What happens to acceleration?","It halves","It doubles",0,/half|halv|less|slower|decreas|smaller|0\.5/,/doubl|faster|more|increas|twice|two times/,"With a fixed force, doubling the mass halves acceleration.","Acceleration is force divided by mass. Think about the denominator."),
    question("If the net force is zero, what stays constant?","Position","Velocity",1,/velocity|speed|motion/,/position|distance|place/,"A moving cart can keep rolling at a constant velocity.","On a frictionless floor, a rolling cart keeps moving. Its velocity stays the same.")
   ]
 },
 energy:{
   title:"Work & energy",line:"Double the speed and the kinetic energy quadruples.",
   turns:[
    question("Going twice as fast, how much energy must the brakes remove?","Twice as much","Four times as much",1,/four|4|quadru/,/two|twice|double|2/,"Speed is squared, so two times two gives four.","Square the speed change. What is two times two?"),
    question("What if you double only the mass?","Twice as much","Four times as much",0,/two|twice|double|2/,/four|4|quadru/,"Mass enters once, so twice the mass gives twice the energy.","Only the speed is squared. Mass is a simple multiplier.")
   ]
 },
 quadratic:{
   title:"Quadratic functions",line:"Opposite inputs have the same square.",
   turns:[
    question("For y = x², do 3 and −3 give the same height?","Yes","No",0,/^yes|same|equal|both|nine|9/,/^no|different|opposite/,"Both give nine. That’s the symmetry you see in the graph.","A negative times a negative is positive. Both squares are nine."),
    question("What does adding 2 to x² do to the curve?","Moves it right","Moves it up",1,/up|higher|rais|vertic/,/right|horizont|side/,"Every output increases by two, so the whole curve rises.","Adding two changes the height at every input.")
   ]
 },
 tangent:{
   title:"Derivatives",line:"The derivative is the slope right where you are.",
   turns:[
    question("At x = 1 on y = x², is the rider climbing?","Yes","No",0,/^yes|up|climb|positiv|rising/,/^no|negative|down/,"The tangent rises from left to right, so its slope is positive.","Follow the straight tangent to the right. It rises as the input increases."),
    question("The slope is 2x. What is it at x = 1?","1","2",1,/\b(two|2)\b/,/\b(one|1)\b/,"Twice one is two. That is the local slope.","Substitute one into two times x.")
   ]
 },
 integral:{
   title:"Definite integrals",line:"Area under a flow-rate curve measures accumulated water.",
   turns:[
    question("Water flows at 2 liters per minute for 3 minutes. How much collects?","6 liters","5 liters",0,/\b(6|six)\b/,/\b(5|five)\b/,"The rectangle has width three and height two. Its area is six liters.","Multiply the rate by the time, like the area of a rectangle."),
    question("If the flow varies, which quantity gives the total?","Final rate","Area under the curve",1,/area|integral|sum|accumul/,/rate|last|final|height/,"Add the thin slices of area. Each one represents a little more water.","The final rate describes just one moment. We need to add all the slices.")
   ]
 },
 photo:{
   title:"Photosynthesis",line:"Plants use light to turn carbon dioxide and water into sugars.",
   turns:[
    question("Where does the carbon in a leaf’s sugar come from?","Soil","Carbon dioxide",1,/carbon dioxide|co2|co₂|air|atmosphere/,/soil|ground|root|water/,"The leaf takes carbon dioxide from the air.","Light provides energy. The leaf gets its carbon from a gas in the air."),
    question("Which molecule supplies the oxygen the plant releases?","Water","Carbon dioxide",0,/water|h2o|h₂o/,/carbon dioxide|co2|co₂/,"Light powers the splitting of water. Oxygen escapes as a gas.","Water splits during the light reactions. That releases oxygen.")
   ]
 },
 growth:{
   title:"Population growth",line:"With each doubling, every cell becomes two.",
   turns:[
    question("Start with one cell. How many after three doublings?","6 cells","8 cells",1,/\b(eight|8)\b/,/\b(six|6)\b/,"One, two, four, eight. The population doubles at every step.","Start at one and multiply by two three times."),
    question("How many after one more doubling?","16 cells","10 cells",0,/\b(sixteen|16)\b/,/\b(ten|10)\b/,"Twice eight is sixteen. The amount added grows each time.","Double all eight cells. Each one makes two.")
   ]
 }
}
function calculation(l){
 const {a,b,hours}=l.initial||{}
 if(l.kind==="equation"&&a!=null){
  const y=expression(l.formula)(a)
  if(!Number.isFinite(y))return
  return ["What do you get when x = "+a+"?",y,"Substitute "+a+" for every x. Evaluate powers first."]
 }
 if(a==null||b==null)return
 if(l.kind==="force")return ["What acceleration do you get in m/s²?",b/a,"Divide "+b+" newtons by "+a+" kilograms."]
 if(l.kind==="energy")return ["How many joules of kinetic energy?",a*b*b/2,"Square the speed and multiply by half the mass."]
 if(l.kind==="growth"&&hours)return ["How many cells do you expect after "+hours+" hours?",b*2**(hours/a),"Count how many doubling periods fit in "+hours+" hours."]
}
const cut=(s,n=130)=>s?.length>n?s.slice(0,n-1).replace(/\s+\S*$/,"")+"…":s||""
export function brief(s,n=195){
 const sentences=s.replace(/^\s+|\s+$/g,"").split(/(?<=[.?!])\s+(?=[^\d])/u)
 let out=sentences.shift()||""
 if(sentences.length&&out.length+sentences[0].length<n)out+=" "+sentences[0]
 return cut(out,n)
}
function review(l){
 const p=makeProblem(l,0,"recall",()=>.28)
 if(!p||p.question.length>155||!p.options?.length)return
 const alt=p.options.find(o=>o!==p.answer)
 if(!alt)return
 return {prompt:p.question.replace("Complete the passage.","Fill the gap.").replace(/\s+/g," "),choices:[alt,p.answer],right:1,explain:cut(p.explain),hint:p.hint}
}
export function lessonTurns(l){
 if(l.topic)return l.turns
 const base=themes[l.kind]?.turns
 if(!l.imported)return base||[]
 const task=calculation(l)
 if(task){
  const [prompt,number,hint]=task
  const units={force:" m/s²",energy:" J",growth:" cells"}[l.kind]||""
  const explain=l.kind==="equation"?"At x = "+l.initial.a+", the output is "+fmt(number)+".":("You get "+fmt(number)+units+". "+hint)
  return [{prompt,number:fmt(number),hint,explain},...(base?[base[0]]:[])]
 }
 if(base)return l.kind==="projectile"&&l.image&&l.unit==="Slide"?[{...base[0],hint:"The ball is still heading toward its target. Which part of the motion pauses?"},base[1]]:base
 if(l.formula){
  const f=expression(l.formula),xs=[1,0,2,-1,3,4].filter(x=>Number.isFinite(f(x))).slice(0,2)
  if(xs.length)return xs.map(x=>({prompt:"What is y when x = "+x+"?",number:fmt(f(x)),hint:"Replace each x with "+x+".",explain:"At x = "+x+", the result is "+fmt(f(x))+"."}))
 }
 const r=review(l)
 if(r)return [r]
 return [{prompt:"Which part should we unpack together?",open:true}]
}
export const asSpeech=s=>/[\u4e00-\u9fff]/.test(s)?s:s.replace(/N·s/g,"newton seconds").replace(/π/g," pi ").replace(/(\d+) kg\b/g,"$1 kilograms").replace(/(\d+) N\b/g,"$1 newtons").replace(/(\d+) cm²/g,"$1 square centimeters").replace(/(\d+)\/(\d+)/g,"$1 over $2").replace(/____/g,"blank").replace(/x²/gi,"x squared").replace(/\b(\d+) J\b/g,"$1 joules").replace(/m\/s²/g,"meters per second squared").replace(/m\/s/g,"meters per second").replace(/²/g," squared").replace(/°/g," degrees").replace(/×/g," times ").replace(/÷/g," divided by ").replace(/\+/g," plus ").replace(/−/g," minus ").replace(/ = /g," equals ").replace(/\b(\d+) m\b/g,"$1 meters").replace(/’/g,"'").replace(/…/g,".")
const numbers="zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty".split(" ")
const tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"]
function spokenNumber(text){
 const phrase=text.toLowerCase().replace(/−/g,"-").replace(/^(?:it.s |i think |it is |the answer is |about )/,"").replace(/(?:\s+(?:m\/s|kg|n·s|n|j|seconds|joules|degrees|newtons?|kilograms?|meters per second|newton seconds))$/,"").trim()
 if(/^-?\d+(?:\.\d+)?$/.test(phrase))return Number(phrase)
 const sign=/^(?:negative|minus) /.test(phrase)?-1:1
 const [words,decimal,extra]=phrase.replace(/^(negative|minus) /,"").split(" point ")
 if(extra||!words)return
 let num=0
 for(const word of words.split(/[ -]+/)){
  if(numbers.includes(word))num+=numbers.indexOf(word)
  else if(word==="hundred")num=(num||1)*100
  else if(word==="and")continue
  else if(word&&tens.includes(word))num+=tens.indexOf(word)*10
  else return
 }
 if(decimal){
  const digits=decimal.split(" ").map(w=>numbers.indexOf(w))
  if(digits.some(d=>d<0||d>9))return
  num+=Number("0."+digits.join(""))
 }
 return sign*num
}
const aliases={"seven eighths":"7/8","seven twentieths":"7/20","one ninth":"1/9","two fifths":"2/5","one over three":"1/3","one over nine":"1/9","twenty-five pi":"25π","twenty five pi":"25π","ten pi":"10π","one-third":"1/3","same":"it stays the same","no change":"it stays the same","one half":"1/2","a half":"1/2","one third":"1/3","a third":"1/3","five eighths":"5/8","four eighths":"4/8","pi seconds":"π seconds","two pi seconds":"2π seconds","a quarter":"one quarter","1/4":"one quarter","one fourth":"one quarter","a fourth":"one quarter","one over two":"1/2","five over eight":"5/8","it halves":"it halves","halves":"it halves","doubles":"it doubles","it doubles":"it doubles","the vertical component":"vertical","the horizontal component":"horizontal","at the centre":"at the center","in the middle":"at the center","toward the centre":"toward the center","it\u0027s at rest":"it\u0027s at rest","towards the center":"toward the center","vertical velocity":"vertical","horizontal velocity":"horizontal","it is at rest":"it's at rest","at rest":"it's at rest","it stays the same":"it stays the same"}
function matchClass(turn,s){
 const standard=x=>x.toLowerCase().replace(/(\d)°/g,"$1 degrees").replace(/(\d)%/g,"$1 percent").replace(/[−–]/g,"-").replace(/’/g,"'")
 const norm=x=>{
  const m=standard(x).replace(/^(?:i think |the answer is )/,"").replace(/^it is /,"it's ")
  return aliases[m]||m
 }
 const direct=/^(?:no|nope|yes|yeah|yep)\b/.test(s)
 if(direct&&/cart.*(?:still )?moving\?/i.test(turn.prompt))return /^n/.test(s)
 const parse=x=>spokenNumber(standard(x).replace(/^\$/,"").replace(/\s+(?:percent|dollars?|m|meters?|w|watts?|cm|centimeters?|m\/s²|meters per second squared)$/,""))
 const v=parse(s)
 for(const [i,answer] of turn.choices.entries()){
  if(norm(answer)===norm(s)||v!==undefined&&v===parse(answer))return i===turn.right
 }
 if(/^(yes|no|yep|nope)\b/.test(s)&&turn.choices.includes("Yes")){
  return turn.choices[turn.right]===(/^y/.test(s)?"Yes":"No")
 }
 return null
}
import {checkTurn} from "./zh/tutor.js"
export function evaluateTurn(turn,raw){
 if(turn?.zh)return checkTurn(turn,raw)
 if(!turn||turn.open)return null
 const s=raw.toLowerCase().trim().replace(/[.?!]+$/,"").replace(/’/g,"'").replace(/[−–]/g,"-")
 if(requestsHint(s))return "hint"
 if(asksForExplanation(s))return null
 if(turn.lesson)return matchClass(turn,s)
 if(turn.number!=null){
   let words=s.replace(/\b(?:minus|negative)\s+/g,"-").replace(/\b([a-z]+)\b/g,m=>numbers.includes(m)?String(numbers.indexOf(m)):m)
   words=words.replace(/\b(\d+) hundred\b/g,(_,a)=>String(+a*100)).replace(/(\d+)\s+point\s+(\d+)/g,"$1.$2").replace(/m\/s[²2]/g,"")
   const value=words.match(/(?:^|\s)(-?\d*\.?\d+)\b/)
   if(!value||words.replace(value[0],"").match(/\d(?!\w)/))return null
   return Math.abs(Number(value[1])-Number(turn.number))<.00501
 }
 const idx=turn.choices.findIndex(t=>t.toLowerCase()===s)
 if(idx>=0)return idx===turn.right
 if(/(?:not|doesn.t|isn.t|don.t|can.t|never)\s+(?:move|moving|keep|go|going|horizontal|forward|down|less|halve|the same|equal)/.test(s))return null
 if(turn.yes?.test(s))return true
 if(turn.no?.test(s))return false
 return null
}
export function respond({l,turns,index,answer,history,course,cfg,retry,context={}}){
 const turn=turns[index]
 const result=evaluateTurn(turn,answer)
 if(l.zh){
  if(result==="hint"||result===false&&!retry)return {text:turn.hint,index,retry:true}
  if(turn&&(result!==null||/告诉我答案|直接看答案|放弃/.test(answer)))return {text:(result===true?"对。":"")+turn.explain,index:index+1,follow:turns[index+1]?.prompt,correct:result===true,complete:!turns[index+1]}
  return {...reply(answer,l,course,cfg,history,{turn,previousTurn:turns[index-1],retry,...context}),index,retry,complete:!turn}
 }
 if(/^(?:hi|hello|hey)(?: mira)?[.?!]*$/i.test(answer))return {text:"Hi, let’s work through this together.",index,follow:turn?.prompt}
 if(/^(?:thanks|thank you|got it|i get it|that makes sense)[.?!]*$/i.test(answer))return {text:"Glad that helped.",index,complete:!turn}
 if(/^(?:give me |let.?s )?(?:a |another )?(?:problem|question|practice|quiz)[.!?]*$/i.test(answer))return {text:"Let’s try a new problem.",index,action:"practice"}
 const next=()=>turns[index+1]?.prompt
 if(/^(repeat|say (it|that) again|again|what was the question)/i.test(answer)&&turn)return {text:turn.prompt,index}
 if(result==="hint")return {text:turn.hint,index,retry:true}
 if(turn&&!turn.open&&(result!==null||/show (me )?(the )?answer|give up|tell me the answer/i.test(answer))){
   if(result===false&&!retry)return {text:turn.hint,index,retry:true}
   const text=(result===true?(index?"Exactly. ":"Right. "):"")+brief(turn.explain,165)
   return {text,index:index+1,follow:next(),correct:result===true,complete:!next()}
 }
 const u=reply(answer,l,course,cfg,history,{turn,previousTurn:turns[index-1],retry,...context})
 const fn=answer.toLowerCase()
 if(u.motion){
  const {d,v,h,t,range,vx,vy}=u.motion
  const context="At "+v+" m/s and "+d+"°, "
  const msg=/height|high/.test(fn)?"the ball peaks at "+fmt(h)+" m. Only the initial upward speed sets the height.":
   /time|how long|airborne/.test(fn)?"it stays in the air for "+fmt(t)+" seconds on level ground.":
   /speed|velocity/.test(fn)&&!/range|far/.test(fn)?"the initial velocity is "+fmt(vx)+" m/s forward and "+fmt(vy)+" m/s upward.":
   "it travels "+fmt(range)+" m horizontally in "+fmt(t)+" seconds on level ground."
  return {text:context+msg,index,id:l.id}
 }
 return {text:brief(u.text),index,id:u.id,passage:u.passage,action:u.action,retry,free:!u.grounded&&!u.action}
}
