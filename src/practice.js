import {trajectory,fmt,keywords,expression} from "./engine.js"
import {lessons} from "./lessons.js"
import {classProblem} from "./classPractice.js"

const shuffle=(items,rng=Math.random)=>{
 const a=items.slice()
 for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function blanks(l){
 const sentences=l.text.split(/(?:\n+|(?<=[.!?])\s+(?=[A-Z]))/).map(s=>s.trim()).filter(t=>t!==l.title&&t.length>8&&t.length<470)
 const pairs=[]
 for(const t of sentences){
  for(const word of keywords(t,4).slice(0,2)){
   const i=t.toLowerCase().indexOf(word.toLowerCase())
   if(i<0)continue
   const front=t.slice(0,i)+"____"+t.slice(i+word.length)
   if(front.toLowerCase().includes(word.toLowerCase()))continue
   pairs.push({front,back:t.slice(i,i+word.length),line:t})
  }
 }
 return pairs
}
export function cards(l){
 if(l.topic)return [{front:l.zh?"「"+l.title+"」的关键是什么？":"What is the key idea behind "+l.title.toLowerCase()+"?",back:l.summary,formula:l.tex},...l.turns.map(t=>({front:t.prompt,back:t.choices[t.right],note:t.explain,visual:true}))]
 const made=l.imported?blanks(l).map(b=>({front:b.front,back:b.back,note:b.line})):
 l.facts.map(([a,b,f])=>({front:a,back:b,formula:f}))
 if(l.quiz)made.push({front:l.quiz[0],back:l.quiz[1]})
 if(!made.length)made.push({front:"What do you recall about "+l.title+"?",back:l.text.slice(0,400)})
 return made.slice(0,20)
}
function fromSource(l,n,rng){
 const pairs=blanks(l),b=pairs[n%pairs.length]
 if(!b){
  const token=l.text.trim().split(/\s+/).at(-1)
  return {question:"Recall the last term in this passage. "+l.text.trim().slice(0,-token.length)+"____",answer:token,explain:l.text,hint:"Read the source, then try recalling the ending."}
 }
 const other=keywords(l.text,80).filter(w=>w.toLowerCase()!==b.back.toLowerCase())
 const picks=shuffle([...new Set(other.map(w=>w.toLowerCase()))],rng).slice(0,3)
 return {question:"Complete the passage.\n\n"+b.front,answer:b.back.toLowerCase(),options:picks.length>1?shuffle([b.back.toLowerCase(),...picks],rng):null,hint:"The missing word starts with “"+b.back[0]+"” and has "+b.back.length+" letters.",explain:b.line}
}

export function makeProblem(l,n=0,mode="mixed",rng=Math.random){
 if(l.topic)return classProblem(l,n,mode,rng,shuffle)
 const int=(a,b)=>Math.floor(rng()*(b-a+1))+a
 const pick=a=>a[int(0,a.length-1)]
 const quiz=l.quiz||lessons[l.kind]?.quiz
 if(mode==="recall"||(mode==="mixed"&&n%4===0&&l.kind!=="equation"&&(!l.imported||n>0))||l.kind==="photo"||l.kind==="source"){
  if(quiz&&!l.imported&&n===0)return {question:quiz[0],options:shuffle(quiz.slice(1),rng),answer:quiz[1],explain:l.facts[l.kind==="projectile"?1:0][1],hint:l.idea}
  return fromSource(l,n,rng)
 }
 const hard=mode==="challenge",a=int(2,hard?20:9),b=int(2,9)
 const num=(question,val,unit,hint,explain)=>({question:question+" Round to two decimal places if needed.",numeric:true,answer:fmt(val),unit,hint,explain})
 switch(l.kind){
 case "projectile":{
  const d=pick([15,25,30,35,40,45,50,60,75]),v=int(10,hard?50:30),{h,t,vx,vy,range}=trajectory(d,v)
  const start="A ball leaves level ground at "+v+" m/s and "+d+"° above horizontal. Ignore drag and use g = 9.81 m/s². "
  if(hard||n%3===1)return num(start+"How far does it travel horizontally before landing?",range,"m","Multiply the horizontal speed by the time in the air.","The horizontal speed is "+v+" cos("+d+"°) ≈ "+fmt(vx)+" m/s. The flight time is 2 × "+v+" sin("+d+"°) / 9.81 ≈ "+fmt(t)+" s. Multiply the unrounded values to get "+fmt(range)+" m.")
  if(n%3===2)return num(start+"How long is the ball airborne?",t,"s","Find the time until the vertical velocity reaches zero, then double it.","The upward velocity starts at "+fmt(vy)+" m/s. Divide by 9.81 for the ascent time. The descent takes just as long, so the total is "+fmt(t)+" s.")
  return num(start+"What is the maximum height?",h,"m","Only the vertical part of the launch velocity contributes to height.","Use vᵧ = "+v+" sin("+d+"°) ≈ "+fmt(vy)+" m/s. At the peak vᵧ² / (2g) gives a height of "+fmt(h)+" m, using the initial component before rounding.")
 }
 case "vectors":return num("Walk "+a+" m east, then "+b+" m north. What is the magnitude of your displacement?",Math.hypot(a,b),"m","Sketch a right triangle.","The hypotenuse is √("+a+"² + "+b+"²) = "+fmt(Math.hypot(a,b))+" m.")
 case "linear":return num("A cart starts at x = "+b+" m and travels at "+a+" m/s for "+b+" seconds. Find its final position.",b+a*b,"m","Add the displacement to the initial position.","x = "+b+" + "+a+" × "+b+" = "+(b+a*b)+" m.")
 case "energy":return num("A "+a+" kg ball moves at "+b+" m/s. Find its kinetic energy.",a*b*b/2,"J","Square the speed first.","K = ½ × "+a+" × "+b+"² = "+a*b*b/2+" J.")
 case "force":return num("A net force of "+(a*3)+" N acts on a "+b+" kg body. Find its acceleration.",a*3/b,"m/s²","Rearrange Newton’s second law.","a = F / m = "+a*3+" / "+b+" ≈ "+fmt(a*3/b)+" m/s².")
 case "quadratic":return num("Find f("+b+") for f(x) = "+a+"x² + "+b+".",a*b*b+b,"","Apply the exponent before multiplying.","f("+b+") = "+a+" × "+b+"² + "+b+" = "+(a*b*b+b)+".")
 case "tangent":return num("Find the slope of y = "+a+"x² at x = "+b+".",2*a*b,"","Apply the power rule before substituting x.","The derivative is "+2*a+"x. At x = "+b+" the slope is "+2*a*b+".")
 case "integral":return num("Find the integral of "+b+"x² from 0 to "+a+".",b*a**3/3,"","Add one to the exponent and divide by the new exponent.","An antiderivative is "+b+"x³/3. Substituting "+a+" and subtracting the value at zero gives "+fmt(b*a**3/3)+".")
 case "growth":return num("A starting population of "+a*10+" cells doubles every 2 hours. How many cells are there after "+b*2+" hours?",a*10*2**b,"cells","Count the doubling intervals.","There are "+b+" doublings. "+a*10+" × 2^"+b+" = "+a*10*2**b+" cells.")
 case "equation":{
  const f=expression(l.formula),xs=shuffle([-3,-2,-1,0,1,2,3,4,5,6,7,8,9],rng)
  const x=xs.find(t=>Number.isFinite(f(t))&&Math.abs(f(t))<1e7)
  if(x!=null)return num("For y = "+l.formula+", what is y at x = "+x+"?",f(x),"","Replace every x with ("+x+"). Follow the order of operations.","With x = "+x+", y = "+l.formula.replace(/x(?!p)/g,"("+x+")")+" ≈ "+fmt(f(x))+ ".")
 }
 }
 return fromSource(l,n,rng)
}
export function grade(problem,value){
 const s=String(value).trim().replace(/[０-９．／＋－]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/−/g,"-")
 if(!s)return false
 if(problem.fraction){
  const parse=str=>{
   const m=str.match(/^([+-]?\d+)\s*(?:\/\s*(\d+))?$/)
   if(!m||m[2]&&BigInt(m[2])===0n)return null
   return [BigInt(m[1]),BigInt(m[2]||1)]
  }
  const a=parse(s),b=parse(problem.answer)
  return !!(a&&b&&a[0]*b[1]===b[0]*a[1])
 }
 if(!problem.numeric)return s.toLowerCase()===String(problem.answer).replace(/−/g,"-").toLowerCase()
 const units=problem.unit&&s.endsWith(problem.unit)?s.slice(0,-problem.unit.length).trim():s
 return !!units&&Number.isFinite(Number(units))&&Math.abs(Number(units)-Number(problem.answer))<=(problem.exact?1e-9:0.005001)
}

