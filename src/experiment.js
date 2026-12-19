import {localLab,labHelp} from "./zh/labs.js"
import {juniorActivity} from "./junior/activities.js"
import {modelActivity} from "./geometry/activities.js"
import {extraActivity} from "./paths/activities.js"
// Each model is deterministic. The same parameters drive the visual, grading and coaching.
const range=(n,start=0)=>Array.from({length:n},(_,i)=>i+start)
const rounded=n=>String(+n.toFixed(2)).replace("-","−")
const same=(a,b)=>Array.isArray(a)?a.length===b.length&&a.every((x,i)=>b[i]===x):a===b

export function correctExperiment(e,v){
 if(Array.isArray(e.answer)&&e.kind!=="dials"){
  if(!Array.isArray(v)||v.length!==e.answer.length||new Set(v).size!==v.length)return false
  const size=e.kind==="shade"?e.size:e.kind==="match"?e.left.length:e.tiles.length
  if(v.some(i=>!Number.isInteger(i)||i<0||i>=size))return false
 }
 if(e.kind==="shade"&&!e.overlap){
  if(e.wholeRows)return v.every(i=>range(e.cols,Math.floor(i/e.cols)*e.cols).every(j=>v.includes(j)))
  return true
 }
 if(e.kind==="mark"||e.overlap)return v.length===e.answer.length&&e.answer.every(i=>v.includes(i))
 if(e.kind==="arrange")return v.length===e.size&&e.accept(v.map(i=>e.tiles[i]))
 return same(v,e.answer)
}

export function experimentHelp(e,v,misses=0){
 if(e.zh)return misses&&correctExperiment(e,v)?"已经符合目标，核对一下吧。":labHelp(e,v,misses)
 if(misses&&correctExperiment(e,v))return "That fits the target. Check your result to see why."
 if(misses>=2){
  if(e.kind==="arrange")return "Try this pattern first. "+e.answer.map(i=>e.tiles[i]).join(" · ")
  if(e.kind==="match"){
   const i=v.findIndex((n,i)=>n!==i)
   if(i>=0)return `Pair ${e.left[i]} with ${e.right[i]} first.`
  }
  if(e.kind==="mark")return "Look for "+e.answer.map(i=>e.tiles[i]).join(", ")+"."
  if(e.kind==="shade")return `Fill ${e.answer.length} of the ${e.size} parts. Then check the shaded fraction.`
  if(e.kind==="order")return "Try this sequence. "+e.answer.map(i=>e.tiles[i]).join(" · ")
  if(e.kind==="cancel")return `Keep only ${e.answer.map(i=>e.tiles[i]).join(" and ")}. The other terms cancel in pairs.`
  if(e.kind==="dials")return e.fields.map((f,i)=>f.name+" = "+e.answer[i]).join(" · ")+". "+e.hint
  return `Try moving ${e.label.toLowerCase()} to ${e.format(e.answer)}. Watch what lines up.`
 }
 if(misses>0){
  if(e.kind==="shade"&&e.overlap&&v.length===e.answer.length)return "The count is right. Check which pieces belong to both bands."
  if(e.kind==="shade")return (v.length<e.answer.length?"You need more filled pieces. ":"You have too many filled pieces. ")+e.hint
  if(e.kind==="mark"){
   const off=v.find(i=>!e.answer.includes(i))
   return (off!=null?`Check ${e.tiles[off]} again. `:"At least one more choice fits. ")+e.hint
  }
  if(e.kind==="order"){
   const n=v.findIndex((i,k)=>i!==e.answer[k])
   if(n>=0)return (n?`The first ${n} ${n===1?"step works":"steps work"}. `:"Start somewhere else. ")+e.hint
  }
  if(e.kind==="match"){
   const n=v.findIndex((i,k)=>i!==k)
   if(n>=0)return "Check the partner for "+e.left[n]+". "+e.hint
  }
  if(e.cue)return e.cue(v)
 }
 return e.hint
}

export function cancelPair(e,indices,i,j){
 // A sum cancels only opposite terms. A product cancels only matching
 // factors on opposite sides of the fraction bar.
 if(!indices.includes(i)||!indices.includes(j)||i%2===j%2)return null
 const value=k=>e.tiles[k].replace(/^[+−] /,"")
 if(value(i)!==value(j))return null
 return indices.filter(k=>k!==i&&k!==j)
}

export function lessonExperiment(l,seed=0){
 const e=experimentFor(l.topic,seed)
 return l.zh?localLab(e,l):e
}
export function experimentFor(topic,seed=0){
 const n=Math.abs(Math.trunc(seed))||0
 const a=2+n%4,b=2+(n+1)%3,c=1+n%3
 let state=(n+97)*17
 const mix=items=>{
  const y=items.slice()
  for(let i=y.length-1;i>0;i--){
   state=(Math.imul(state,1664525)+1013904223)>>>0
   const j=state%(i+1)
   ;[y[i],y[j]]=[y[j],y[i]]
  }
  if(same(y,items)&&y.length>1)y.push(y.shift())
  return y
 }
 const slider=(prompt,label,min,max,answer,format,read,hint,solution,extra={})=>({
  kind:"scene",topic,prompt,label,min,max,answer,format,read,hint,solution,
  cue:v=>(v<answer?"Go a little higher. ":"Go a little lower. ")+hint,
  initial:min===answer?max:min,...extra
 })
 const units=u=>v=>rounded(v)+(u?" "+u:"")
 const seconds=units("s"),meters=units("m")
 const area=(prompt,label,unit,rate,base,top,span,answer,target,hint,solution,max=10)=>{
  const total=v=>v*(base+(top-base)*v/(2*span))
  return slider(prompt,label,1,max,answer,units(unit),v=>`Area ≈ ${rounded(total(v))} ${target}`,hint,solution,
   {kind:"area",rate,unit,base,top,span,total})
 }
 const mark=(prompt,tiles,valid,hint,solution,cols=3)=>({
  topic,kind:"mark",prompt,tiles,answer:tiles.flatMap((t,i)=>valid(t,i)?[i]:[]),initial:[],hint,solution,cols
 })
 const order=(prompt,steps,hint,solution)=>{
  const tiles=mix(steps)
  return {topic,kind:"order",prompt,tiles,size:tiles.length,answer:steps.map(t=>tiles.indexOf(t)),initial:[],hint,solution}
 }
 const arrange=(prompt,tiles,example,accept,hint,solution,extra={})=>({
  topic,kind:"arrange",prompt,tiles,answer:example.map(t=>tiles.indexOf(t)),size:example.length,
  accept,initial:[],hint,solution,...extra
 })
 const match=(prompt,pairs,hint,solution)=>{
  const left=pairs.map(x=>x[0]),right=pairs.map(x=>x[1]),answer=range(left.length)
  return {topic,kind:"match",prompt,left,right,permutation:mix(answer),initial:left.map(()=>null),answer,hint,solution}
 }
 const shade=(prompt,rows,cols,count,hint,solution,extra={})=>({
  topic,kind:"shade",prompt,size:rows*cols,rows,cols,answer:range(count),initial:[],hint,solution,...extra
 })
 const dials=(prompt,fields,answer,read,hint,solution,extra={})=>({
  topic,kind:"dials",prompt,fields:fields.map(([name,max,min=0])=>({name,min,max})),answer,read,hint,solution,
  initial:fields.map(([,max,min=0],i)=>answer[i]===min?max:min),...extra
 })
 
 const junior=juniorActivity(topic,n,{slider,match,mark,order,mix})
 if(junior)return junior
 const geometric=modelActivity(topic,n,{slider,match})
 if(geometric)return geometric
 const extra=extraActivity(topic,n,{slider,match,mark,order,shade,mix})
 if(extra)return extra
 switch(topic){
 // Mechanics
 case "slope":
  return slider(`Move along x = (t − ${a})² − 1 until the cart reverses. Where is the tangent level?`,"Time",0,8,a,seconds,
    v=>`Velocity  ${2*(v-a)} m/s`,"Follow the tangent as its slope changes from negative to positive.",`At ${a} s, the tangent is horizontal. The cart stops for an instant, then moves the other way.`,
    {kind:"curve",fn:t=>(t-a)**2-1,deriv:t=>2*(t-a),axis:"x (m)",variable:"t (s)",step:.5})
 case "signed":{
  const out=a*3+3,back=b
  return slider(`You walked ${out} m east. Walk west at 2 m/s until you finish ${out-2*back} m east of the start.`,"Time walking west",0,7,back,seconds,
   v=>`Position  ${out-2*v} m   ·   Distance  ${out+2*v} m`,"Each second adds two to your distance but takes two from your position.",`You walked back ${2*back} m. Your position is ${out-2*back} m and the total path measures ${out+2*back} m.`,{out})
 }
 case "vary":{
  const t=a+1
  return area(`Start at 2 m/s. With a = 2t, shade the time needed to reach ${2+t*t} m/s.`,"Elapsed time","s","a (m/s²)",0,16,8,t,"m/s",
   "The shaded area adds to the initial 2 m/s.",`The triangle adds ½ × ${t} × ${2*t} = ${t*t} m/s. Include the initial speed to reach ${2+t*t} m/s.`,8)
 }
 case "flight":{
  const y=5*b,T=b,x=a+2
  return slider(`Kick a ball upward at ${y} m/s and adjust its horizontal speed so it lands on the flag. Use g = 10 m/s², no drag.`,"Horizontal speed",1,10,x,units("m/s"),
   v=>`Landing  ${v*T} m  ·  Flag  ${x*T} m`,"Gravity sets the flight time. Double the time to the top.",`The ball stays up for 2 × ${y} / 10 = ${T} s. At ${x} m/s it travels ${x*T} m.`,{T,target:x*T})
 }
 case "ramp":{
  const angle=[30,45,60][c-1],acc=10*Math.sin(angle*Math.PI/180)
  return slider(`Set a frictionless ski slope so the downhill acceleration is about ${rounded(acc)} m/s². Use g = 10 m/s².`,"Slope",0,75,angle,v=>v+"°",
   v=>`Downhill  ${rounded(10*Math.sin(v*Math.PI/180))} m/s²`,"The component along the slope is g sin θ.",`At ${angle}° the downhill component is 10 sin ${angle}° ≈ ${rounded(acc)} m/s². The surface balances the perpendicular part.`,{step:5})
 }
 case "grip":{
  const limit=4*a
  return slider(`A ${a} kg crate has static friction coefficient 0.4. Find the largest push it can resist on level ground. Use g = 10 m/s².`,"Push",0,24,limit,units("N"),
   v=>v>limit?"Sliding":"Still  ·  friction "+v+" N","Static friction can match a push up to 0.4 times the weight.",`The limit is 0.4 × ${10*a} = ${limit} N. Even a slightly larger push starts the slide.`,{limit})
 }
 case "pulley":{
  const left=a,z=left*2
  return slider(`Adjust the right mass on an ideal pulley. Make it accelerate downward at 3⅓ m/s². Use g = 10 m/s².`,"Right mass",1,12,z,units("kg"),
   v=>v===left?"Balanced":`Right mass  ${rounded(10*Math.abs(v-left)/(v+left))} m/s² ${v>left?"down":"up"}`,"Compare the difference in masses with the total.",`The difference, ${left} kg, is one third of the total, ${3*left} kg. The acceleration is g/3.`,{left})
 }
 case "drag":{
  const drive=a*b
  return slider(`Set the speed where drag balances a ${drive} N motor. Drag is ${b}v newtons for v in m/s.`,"Speed",0,8,a,units("m/s"),
   v=>`Net force  ${drive-b*v} N`,"When the arrows are equally long, acceleration vanishes.",`At ${a} m/s the drag is ${b} × ${a} = ${drive} N. The two forces cancel, so velocity stays constant.`,{drive,b})
 }
 case "orbit":{
  const r=(c+1)**2,fast=12
  return slider(`At radius R the circular speed is 12 km/s. Move to a circular orbit with speed ${fast/(c+1)} km/s around the same planet.`,"Orbital radius",1,16,r,v=>v+"R",
   v=>`Circular speed  ${rounded(12/Math.sqrt(v))} km/s`,"To divide speed by a factor, multiply radius by its square.",`Radius grows by ${r}, so speed falls by √${r} = ${c+1}. The new speed is ${fast/(c+1)} km/s.`,{initial:r===4?12:2})
 }
 case "work":return area(`A cable pulls with F = ${2*b}x in SI units. Move the endpoint to supply ${b*a*a} J of work.`,"Displacement","m","F (N)",0,16*b,8,a,"J",
   "Work is the triangle under the force curve.",`The area is ½ × ${a} × ${2*a*b} = ${b*a*a} J. Doubling this pull distance would quadruple the work.`,8)
 case "well":{
  const E=a*a*b
  return slider(`A bead has total energy ${E} J and potential U = ${b}x² in SI units. Find the positive turning point.`,"Position",0,7,a,meters,
   v=>b*v*v>E?"Beyond the energy limit":`Kinetic energy  ${E-b*v*v} J`,"At the turning point all energy is potential.",`At ${a} m the potential is ${b} × ${a}² = ${E} J. The bead stops momentarily and the slope pulls it back.`,{kind:"curve",fn:t=>b*t*t,axis:"U (J)",variable:"x (m)",limit:E,step:.5})
 }
 case "watts":return area(`A solar panel supplies P = ${2*b} + 2t watts. How long will it take to store ${a*(2*b+a)} J with no losses?`,"Charging time","s","P (W)",2*b,2*b+16,8,a,"J",
   "Split the area into a rectangle and a triangle.",`In ${a} s, the steady part supplies ${2*a*b} J and the increase adds ${a*a} J. Together they provide ${a*(2*b+a)} J.`,8)
 case "impulse":{
  const j=a*2*b
  return slider(`A crash cushion must deliver ${j} N·s of impulse. Widen its triangular pulse until the peak force is ${2*b} N.`,"Contact time",1,12,2*a,seconds,
   v=>`Peak force  ${rounded(2*j/v)} N`,"To keep the area fixed, a wider pulse needs a lower peak.",`½ × ${2*a} s × ${2*b} N = ${j} N·s. Spreading the impulse out lowers the peak force.`,{j})
 }
 case "crash":{
  const right=b,z=a+1
  return slider(`A 2 kg cart hits a stationary ${right} kg cart and sticks. Set the incoming speed so they leave together at ${2*z} m/s. Ignore external forces.`,"Incoming speed",0,40,(2+right)*z,units("m/s"),
   v=>`After contact  ${rounded(2*v/(2+right))} m/s`,"Initial momentum equals combined mass times the outgoing speed.",`The joined carts carry ${(2+right)*2*z} kg·m/s. The 2 kg cart must bring all of that momentum.`,{right,target:2*z})
 }
 case "center":{
  const L=2*(a+1)
  return slider(`Move the support to balance these two masses on a weightless beam ${L} m long.`,"Support from left",0,L,2*a,meters,
   v=>`Left moment  ${v}  ·  Right moment  ${(L-v)*a} kg·m`,"The heavier mass needs the shorter arm.",`A 1 kg mass ${2*a} m from the support balances ${a} kg at 2 m. This is the center of mass.`,{a,L,initial:Math.floor(L/2)})
 }
 case "angular":return area(`A wheel speeds up from rest with ω = ${2*b}t in SI units. Stop the clock after ${b*a*a} radians.`,"Elapsed time","s","ω (rad/s)",0,16*b,8,a,"rad",
   "The swept angle is the area underneath the angular velocity graph.",`The average angular speed is ${a*b} rad/s over ${a} s. The wheel sweeps ${a*a*b} radians.`,8)
 case "torque":{
  const force=a*2,z=b+1
  return slider(`Move a downward ${force} N push along a horizontal bar until it produces ${force*z} N·m of torque about the left hinge.`,"Distance to hinge",0,8,z,meters,
   v=>`Torque magnitude  ${v*force} N·m`,"The full force is perpendicular, so multiply it by the distance to the hinge.",`${force} N applied ${z} m from the hinge gives ${force*z} N·m. A longer handle requires less force.`,{force})
 }
 case "rod":{
  const I=3*a*12*12/12
  return slider(`Slide the pivot right of center on a 12 m uniform rod of mass ${3*a} kg. Reach a moment of inertia of ${I+3*a*b*b} kg·m².`,"Offset",0,6,b,meters,
   v=>`Inertia  ${I+3*a*v*v} kg·m²`,"Begin with ML²/12. Moving the pivot adds M times the square of its offset.",`The centered value is ${I} kg·m². Add ${3*a} × ${b}² to get ${I+3*a*b*b} kg·m².`,{I,a})
 }
 case "roll":{
  const v=2*a,energy=3*a*a
  return slider(`A 1 kg uniform disk rolls without slipping. Set the speed so its total kinetic energy is ${energy} J.`,"Speed",0,12,v,units("m/s"),
   m=>`Travel  ${m*m/2} J  ·  Spin  ${m*m/4} J`,"Add the two bars. Spinning costs half as much energy as translation here.",`The disk has ${2*a*a} J of translational and ${a*a} J of rotational energy. Both depend on speed squared.`,{energy})
 }
 case "spin":{
  const target=a
  return slider(`Two equal point masses start 6 m from the axis at ${target**2} rad/s. Pull both inward to reach 36 rad/s with no external torque.`,"Radius",1,6,target,meters,
   v=>`Angular speed  ${rounded(36*target**2/v**2)} rad/s`,"Keep radius squared times angular speed constant.",`At ${a} m each mass keeps the same share of angular momentum. The speed ratio is (6/${a})².`,{initial:6,a})
 }
 case "impact":{
  const I=a,speed=b*(I+1)
  return slider(`A platform with inertia ${I} kg·m² spins at ${speed} rad/s. Drop 1 kg vertically onto it so its new speed is ${b} rad/s. Ignore external torque.`,"Landing radius",0,6,I,meters,
   v=>`Final speed  ${rounded(I*speed/(I+v*v))} rad/s`,"The new mass adds r² to the inertia. Conserve angular momentum.",`Landing at ${I} m adds ${I*I} kg·m². Angular momentum stays ${I*speed} kg·m²/s, so the speed falls to ${b} rad/s.`,{I,speed})
 }
 case "spring":{
  const A=a+1,period=4*b
  return slider(`A spring starts at +${A} cm and cycles every ${period} s. Find the first instant it is moving fastest to the left.`,"Time",0,period,b,seconds,
   v=>`Position  ${rounded(A*Math.cos(2*Math.PI*v/period))} cm  ·  Velocity  ${rounded(-2*Math.PI/period*A*Math.sin(2*Math.PI*v/period))} cm/s`,
   "Look for the steepest downward slope as the mass crosses zero.",`A quarter of a cycle takes ${b} s. The spring reaches equilibrium moving left, with all energy kinetic.`,
   {kind:"curve",fn:t=>A*Math.cos(2*Math.PI*t/period),deriv:t=>-2*Math.PI/period*A*Math.sin(2*Math.PI*t/period),axis:"x (cm)",variable:"t (s)"})
 }
 case "pendulum":{
  const q=c+1
  return slider(`A small-angle pendulum takes 1 s per swing cycle. Make the cycle last ${q} s by changing the length alone.`,"Length",1,16,q*q,v=>v+"L",
   v=>`Period  ${rounded(Math.sqrt(v))} s`,"The period grows with the square root of length.",`To multiply the period by ${q}, multiply length by ${q}². Gravity is unchanged.`,{q})
 }
 case "swing":{
  const A=2*a,E=A*A
  return slider(`A spring has amplitude ${A} cm and total energy ${E} mJ. Find a positive displacement where a quarter is stored in the spring.`,"Displacement",0,A,a,units("cm"),
   v=>`Stored  ${v*v} mJ  ·  Motion  ${E-v*v} mJ`,"Spring energy scales with the square of the displacement.",`At half amplitude, the stored fraction is (1/2)². The other three quarters are kinetic.`,{A,E})
 }

 // AMC 8
 case "pairs":{
  const sizes=[2,3,4],k=2+n%4
  return match(`A café serves ${k} sandwiches. Match each drink menu to the number of lunches that pair one sandwich with one drink.`,
   sizes.map(d=>[d+" drinks",d*k+" lunches"]),"Each drink goes with every sandwich.",`Each new drink adds ${k} lunches. Multiply the number of choices at the two stages.`)
 }
 case "routes":{
  const x=a*b,y=c*3
  return order(`There are ${a} roads to B and ${b} onward to D, or ${c} to C and 3 onward. Build a count of all trips, starting through B.`,
   [`Count ${a} × ${b} through B`,`Count ${c} × 3 through C`,"Add both route counts",`Record ${x+y} trips`],
   "Each trip uses one of the two middle towns. Multiply along each route, then add.",`The branches contribute ${x} and ${y} trips. No journey appears in both lists.`)
 }
 case "teams":{
  const names="ABCDEFG".slice(c-1,c+3).split(""),k=names[0],tiles=names.flatMap((x,i)=>names.slice(i+1).map(y=>x+y))
  return mark(`Each tile is an unordered team of two. Pick every team that includes ${k}.`,mix(tiles),s=>s.includes(k),
   `${k} can team up with any one of the other three. Reversing a pair creates the same team.`,
   `There are three teams containing ${k}. Giving one teammate a special title would double that count.`)
 }
 case "banana":{
  const w=["EEL","BOB","MOM","PEP"][n%4],x=w[0],y=w.split("").find(t=>t!==x)
  const tiles=mix([x+x+y,x+y+x,y+x+x,x+y+y,y+y+x,x+x+x])
  return mark(`Collect every distinct rearrangement of the letters in ${w}.`,tiles,t=>t.split(x).length===3&&t.includes(y),
   `Count two copies of ${x} and exactly one ${y}.`,`There are three places for ${y}. Swapping the two copies of ${x} changes nothing.`)
 }
 case "zero":{
  const u=2*c
  return arrange(`Build a three-digit even number greater than ${u*100} that ends in a nonzero digit. Use each tile once.`,mix([0,u+1,u]),[u+1,0,u],v=>v[0]!==0&&v[2]===u&&100*v[0]+10*v[1]+v[2]>u*100,
   "The last digit must be even and nonzero. The first digit cannot be zero either.",
   "Lock the nonzero even digit into the units place. Only one remaining digit can lead, leaving zero in the middle.")
 }
 case "gaps":{
  const p=["A","B","C","X","Y"],r=n%2?"Y":"X",t=n%2?"X":"Y"
  return arrange(`Arrange the five friends. Keep A, B and C in that order. Separate X and Y, and seat ${r} at the far left.`,mix(p),[r,"A",t,"B","C"],
   v=>v[0]===r&&v.indexOf(t)>1&&v.filter(x=>"ABC".includes(x)).join("")==="ABC",
   "Place A, B and C in order. Put the remaining friend in a different gap from the first.",
   "Leaving the first gap occupied gives the other friend three possible gaps. Each corresponds to one valid order.")
 }
 case "block":{
  const pair=["AB","BD","AC","CD"][n%4],tiles="ABCDE".split(""),rest=tiles.filter(x=>!pair.includes(x))
  return arrange(`Shelve all five books. Put ${pair[0]} beside ${pair[1]} and keep ${rest[0]} at the right end.`,mix(tiles),[...pair,rest[1],rest[2],rest[0]],
   v=>Math.abs(v.indexOf(pair[0])-v.indexOf(pair[1]))===1&&v[4]===rest[0],
   "Reserve the right end of the shelf. Treat the two neighboring books as a single block.",
   "The block and the two free books can appear in six orders. Either order inside the block works, giving twelve shelves.")
 }
 case "seating":{
  const x=["B","C","D","E"][n%4],rest="BCDE".split("").filter(k=>k!==x)
  return arrange(`Seat everyone clockwise around the table. Fix A at the top. Keep ${x} away from both seats beside A.`,mix(["A","B","C","D","E"]),["A",rest[0],x,rest[1],rest[2]],
    v=>v[0]==="A"&&[2,3].includes(v.indexOf(x)),
    "The last seat touches the first one on a circle.",`With A fixed, ${x} can use either of two seats. The other three people have six orders, giving twelve seatings.`,{circle:true})
 }
 case "exclude":{
  const x=["A","X","H","1"][n%4],y=["B","Y","T","0"][n%4],tiles=range(8).map(i=>[4,2,1].map(mask=>i&mask?x:y).join(""))
  return mark(`Select the codes you would remove to leave only those containing both ${x} and ${y}.`,mix(tiles),
   w=>!w.includes(x)||!w.includes(y),"A rejected code must contain just one kind of symbol.","Remove the two constant codes. The six remaining codes each use both symbols.",4)
 }
 case "sets":{
  const m=7+a,k=8+b,t=m+k-c
  return slider(`Of ${t} students, ${m} play chess and ${k} swim. Everyone does at least one. Set the overlap to fit the class.`,"In both",0,Math.min(m,k),c,units("students"),
   v=>`Distinct students  ${m+k-v} of ${t}`,"Each student in the overlap appears twice in the sum of group sizes.",`${m} + ${k} counts ${c} extra memberships. Subtracting the overlap leaves ${t} students.`,{m,k})
 }
 case "chance":{
  const t=n%2?"T":"H",other=t==="H"?"T":"H"
  return mark(`Toss a fair coin three times. Select every outcome with at least two ${t==="H"?"heads":"tails"}.`,mix(range(8).map(i=>[4,2,1].map(mask=>i&mask?"H":"T").join(""))),
   w=>w.split(t).length>=3,`Include the outcome with no ${other} at all.`,"Three outcomes have exactly two, and one has all three. Four of eight outcomes give probability ½.",4)
 }
 case "bounds":{
  const m=7+a,k=7+b,t=m+k-c
  return slider(`In a class of ${t}, ${m} like apples and ${k} like bananas. Make the overlap as small as possible without exceeding the class size.`,"In both",0,Math.min(m,k),c,units("students"),
   v=>`${m+k-v} students in the groups · ${v<c?(c-v)+" too many":v-c+" outside"}`,
   "The smallest overlap puts every student into at least one group.",`An overlap of ${c} fits all ${t}. Any smaller overlap would need more students than the class has.`,{m,k,initial:Math.min(m,k)})
 }
 case "three":{
  const x=a+c,y=b+c
  return match(`There are ${c} students in all three clubs. Each pair count includes them. Match each region to the rule for exactly that region.`,
   [[`Art & drama only (${x} shared)`,`${x} − ${c}`],[`Art & music only (${y+5} shared)`,`${y+5} − ${c}`],["All three",`${c}`]],
   "Subtract the center once from each pair if you want only that pair.",
   `${a} students share only art and drama. ${b+5} share only art and music. The center stays separate.`)
 }
 case "multiples":{
  const start=12*(n%5)+1
  return mark("Select the integers divisible by neither 2 nor 3.",range(12,start),i=>i%2!==0&&i%3!==0,
   "Leave out all even numbers. Among the odd ones, skip multiples of three.",
   "Two numbers survive in each block of six. Adding six preserves both remainders.",4)
 }
 case "cycle":{
  const d=[3,7,2,8][n%4],digits=range(4,1).map(i=>String(d**i%10)),exp=4*(a+1)+c
  return arrange(`Build the repeating units digits of powers of ${d}, starting at exponent one.`,mix(digits),digits,
   v=>same(v,digits),"Multiply the previous digit by the base each time. Keep only the last digit.",
   `In ${d}^${exp}, complete blocks leave ${c} more steps. The last digit is ${digits[c-1]}.`)
 }
 case "reverse":{
  const x=1+n%4,y=x+c
  return dials(`Build a two-digit number whose digits total ${x+y}. Reversing it must add ${9*c}.`,[["Tens",9,1],["Ones",9,1]],[x,y],
   ([i,j])=>`Sum  ${i+j}  ·  Change  ${rounded(9*(j-i))}`,
   "Reversal adds nine times the difference of the digits.",`The digits differ by ${c} and sum to ${x+y}. Reversing ${10*x+y} gives ${10*y+x}.`)
 }
 case "clock":{
  const hour=a,mins=2*c+1,diff=t=>Math.abs(30*hour-5.5*t)
  return slider(`Starting at ${hour}:00, find the first time the smaller angle between the hands is ${rounded(diff(mins))}°. Move in whole minutes.`,
   "Minutes past the hour",0,30,mins,m=>`${hour}:${String(m).padStart(2,"0")}`,m=>`Angle  ${rounded(diff(m))}°`,
   "The minute hand gains 5.5 degrees each minute. Watch the hour hand move too.",
   `They start ${30*hour}° apart. After ${mins} minutes the minute hand has gained ${5.5*mins}°.`,{hour})
 }
 case "chase":{
  const lead=3*a
  return slider(`A runner starts ${lead} m ahead at ${b} m/s. You run at ${b+3} m/s in the same direction. Stop at the catch.`,"Time",0,8,a,seconds,
   t=>`Runner  ${lead+b*t} m  ·  You  ${(b+3)*t} m`,"Every second removes three meters from the lead.",`The lead is ${lead} m. With 3 m/s of closing speed the catch takes ${a} s.`,{lead,b})
 }
 case "tank":{
  const cap=(a+b)*5
  return slider(`Two taps add ${a} and ${b+c} L/min. Set the drain so the empty ${cap} L tank fills in exactly five minutes.`,"Drain",0,a+b+c,c,units("L/min"),
   v=>`In 5 min  ${5*(a+b+c-v)} L supplied  ·  Capacity  ${cap} L`,
   "Divide the tank capacity by five. That is the net rate after the drain.",
   `Together the taps add ${a+b+c} L/min. Letting ${c} L/min out leaves ${a+b} L/min for the tank.`,{a,b,c,cap})
 }
 case "notch":{
  const w=9+b,h=7+c,d=a+1,cut=b
  return slider(`Cut a ${cut}-unit-wide notch into the middle of a ${w} by ${h} garden. Make the new perimeter ${2*(w+h+d)} units.`,"Notch depth",0,h-1,d,units("units"),
   v=>`Perimeter  ${2*(w+h+v)}  ·  Area  ${w*h-v*cut}`,"The missing width reappears at the back. Look at the two new sides.",
   `A depth of ${d} adds ${2*d} units of fence. The width affects area but cancels in the perimeter.`,{w,h,cut})
 }
 case "midline":{
  const H=4*b,B=4*a
  return slider(`Slide the parallel cut in this triangle to leave one quarter of its area in the top piece. The height is ${H}.`,
   "Height from tip",1,H,H/2,units("units"),v=>`Top area  ${rounded(B*v*v/(2*H))} of ${B*H/2}`,
   "The same scale factor acts on height and on base.",`Halve both lengths to multiply area by a quarter. The top area is ${B*H/8}.`,{B,H})
 }
 case "sector":{
  const R=a+2
  return slider(`Fit a quarter-circle inside a square of side 8. Adjust its radius to leave an uncovered area of 64 − ${R*R/4}π.`,
   "Radius",1,8,R,units("units"),v=>`Covered  ${v*v/4}π  ·  Square  64`,"The quarter-circle uses one fourth of π times the radius squared.",
   `At radius ${R}, a quarter of the disk has area ${R*R/4}π. Subtract that from 64.`)
 }
 case "cancel":case "chain":{
  const first=c,last=c+3,product=topic==="chain"
  const tiles=range(3,first).flatMap((k,i)=>product?[String(k),String(k+1)]:[(i?"+ ":"")+"1/"+k,"− 1/"+(k+1)])
  return {kind:"cancel",topic,tiles,product,initial:range(tiles.length),answer:[0,tiles.length-1],
   prompt:product?"Cancel matching factors across these multiplied fractions. Tap a numerator, then an equal denominator.":"Cancel opposite terms in the sum. Tap two terms at a time.",
   hint:product?"A denominator can cancel a matching numerator in another factor.":"Look for the same fraction with opposite signs.",
   solution:product?`The middle factors divide to one. Only ${first}/${last} survives. The same pattern works for a hundred factors.`:`Only 1/${first} − 1/${last} survives. Even a long sum depends only on its endpoints.`}
 }

 // Fundamental Math
 case "array":{
  const cols=b+1,rows=a
  return shade(`One tray has ${cols} muffins. Tap ${rows} trays to fill them.`,rows+1,cols,rows*cols,
   "Each tray adds the same number of muffins.",`${rows} rows of ${cols} make ${rows*cols} muffins. One more row adds another ${cols}.`,{wholeRows:true})
 }
 case "divideWhole":{
  const p=3+c,q=b+1
  return slider(`Share ${p*q} beads equally among ${p} bags. Set the number in each bag until you use all the beads.`,"Beads per bag",0,7,q,units("beads"),
   v=>`Packed  ${p*v} of ${p*q}  ·  ${v>q?p*(v-q)+" extra":p*(q-v)+" left"}`,
   "Each step puts one bead into every bag at once.",`${p} groups of ${q} use exactly ${p*q} beads. Multiplication checks the division.`,{p})
 }
 case "order":return order(`Build the calculation for ${a} loose coins and ${b} rolls of ${b+c} coins. Count the rolled coins first.`,
   [`Multiply ${b} × ${b+c}`,`Add ${a} to the product`,`Check the total against ${a+b*(b+c)}`],
   "Count equal groups first. Add the loose coins once.",`${a} + ${b} × ${b+c} = ${a+b*(b+c)}. Putting the sum in parentheses would count the loose coins repeatedly.`)
 case "place":{
  const digits=[a,5+c,9],num="0."+digits.join("")
  return match(`Match each digit in ${num} to its value.`,digits.map((v,i)=>[String(v),(v/10**(i+1)).toFixed(i+1)]),
   "Count places from the decimal point. The first place is tenths.",`${num} is ${a/10} + ${(5+c)/100} + 0.009. Each place is ten times smaller than the one before it.`)
 }
 case "compare":{
  const d=20+10*a
  return mark(`Select every number greater than ${(d/100).toFixed(1)}.`,
   mix([String((d-1)/100),(d/100).toFixed(2),String((d+1)/100),String((d+9)/100),String((d-3)/100),String((d+5)/1000)]),
   t=>Number(t)>d/100,`Write the target as ${d} hundredths. Compare from left to right.`,
   `Only ${(d+1)/100} and ${(d+9)/100} exceed ${d} hundredths. A trailing zero adds no value.`)
 }
 case "round":{
  const lo=(100*a+10*b+4)*10,nth=1+c*2,ans=nth>=5?10:0
  return slider(`Move the marker to the nearest hundredth of ${(lo+nth)/1000}. Round halfway cases up.`,"Marker",0,10,ans,v=>((lo+v)/1000).toFixed(3),
   v=>`Distance  ${Math.abs(v-nth)} thousandths`,"Only the endpoints are hundredths. Compare the given point with the halfway mark.",
   `The number is ${nth} small steps from the left and ${10-nth} from the right. The nearest hundredth is ${((lo+ans)/1000).toFixed(2)}.`,{lo,nth,initial:5})
 }
 case "add":{
  const x=a*100+b*10,y=60+c
  return dials(`Align the tenths and hundredths in ${x/100} + ${y/100}. Set the two digits of the result after the decimal point.`,
   [["Tenths",9],["Hundredths",9]],[Math.floor((x+y)%100/10),(x+y)%10],([i,j])=>`Sum  ${Math.floor((x+y)/100)}.${i}${j}`,
   "Write a zero in the first number’s hundredths place. Add from the right.",
   `${(x/100).toFixed(2)} + ${(y/100).toFixed(2)} gives ${(x+y)/100}. Ten tenths carry into the ones column.`,{x,y})
 }
 case "decprod":{
  const X=3+c,Y=b
  return dials(`Resize the rectangle to be ${X/10} units wide and ${Y/10} high. Each grid step is one tenth.`,[["Width in tenths",10,1],["Height in tenths",10,1]],[X,Y],
   ([x,y])=>`Area  ${x*y} hundredths  =  ${(x*y/100).toFixed(2)}`,"Each small square is 0.1 by 0.1. Count columns for width and rows for height.",
   `${X} columns and ${Y} rows give ${X*Y} little squares. Their area is ${X*Y/100} square units.`)
 }
 case "divideDecimal":{
  const p=b+1,q=a+1
  return slider(`Fill a ${p*q/10} L jug using only full ${p/10} L cups. How many cups fit exactly?`,"Cups",0,8,q,units("cups"),
   v=>`${(p*v/10).toFixed(1)} L poured  ·  ${p*q/10} L needed`,"Measure everything in tenths of a liter.",`Each cup holds ${p} tenths. Grouping ${p*q} tenths by ${p} makes ${q} cups.`,{p,q})
 }
 case "parts":{
  const d=2*(c+2),num=d/2+1
  return shade(`Shade 1/2 + 1/${d} of the same whole.`,2,d/2,num,
   "The top row is one half. Add one more small piece.",`One half is ${d/2}/${d}. Adding one piece gives ${num}/${d}.`)
 }
 case "product":{
  const rows=3+c,cols=b+1
  return shade(`Find 2/${rows} of ${cols-1}/${cols}. Shade the overlap of the first two rows and the first ${cols-1} columns.`,rows,cols,2*(cols-1),
   "Select only cells inside both bands.",`The overlap covers ${2*(cols-1)} of the ${rows*cols} cells. Each factor chooses one dimension.`,
   {overlap:true,answer:range(rows*cols).filter(i=>i<2*cols&&i%cols<cols-1)})
 }
 case "divideFrac":{
  const k=2+c
  return slider(`Measure ¾ cup of flour with a scoop holding 1/${2*k}. Slide in half-scoop steps to reach the end.`,
   "Scoops",0,2*k,1.5*k,v=>v+" scoops",v=>`Covered  ${rounded(2*v)}/${4*k}  ·  Goal  ${3*k}/${4*k}`,
   "One scoop covers two ticks. A half scoop adds just one tick.",`There are ${3*k} little ticks to cover. Each scoop spans two, so the recipe takes ${1.5*k} scoops.`,{k,step:.5})
 }
 case "ratio":{
  const x=c+1,y=x+1
  return match(`Mix ${x} parts juice to ${y} parts water. Match each amount of juice to its water.`,
   [1,2,3].map(m=>[`${m*x} cups juice`,`${m*y} cups water`]),"Scale both amounts by the same factor.","Doubling both ingredients keeps the taste. The same rule works for any batch size.")
 }
 case "ratioTotal":{
  const x=b+2,y=b
  return slider(`Two teams have a ratio of ${x} to ${y}. Make the larger team exactly ${2*a} people bigger.`,"People per part",1,7,a,units("people"),
   v=>`Teams  ${x*v} and ${y*v}  ·  Total  ${(x+y)*v}`,"Two extra boxes have to hold the whole difference.",`Each part holds ${a}. Together the teams have ${x+y} parts, or ${(x+y)*a} people.`,{x,y})
 }
 case "percent":{
  const count=a+2
  return shade(`Shade ${count*5}% of this garden. Every plot has the same area.`,4,5,count,"Twenty plots make 100%, so one plot is 5%.",`${count} equal plots out of 20 cover ${count*5}% of the garden.`)
 }
 case "change":{
  const old=20*a,incr=b*5
  return slider(`A score rose from ${old} points to ${old+a*b}. Change the percent increase until the bars match.`,"Increase",0,50,incr,v=>v+"%",
   v=>`New score  ${rounded(old*(1+v/100))} points`,"The original score is the whole 100%.",`The gain of ${a*b} divided by ${old} equals ${incr}%. Use the starting amount as the denominator.`,{old,incr,step:5})
 }
 case "balance":{
  const total=a*b+c
  return slider(`Balance ${b} equal boxes and ${c} loose weights against ${total} weights. How much does each box weigh?`,"Each box",0,8,a,units("units"),
   v=>`Left  ${b*v+c}  ·  Right  ${total}`,"Remove the loose weights from the total before sharing the rest.",`${total} − ${c} leaves ${a*b} for the boxes. Divide by ${b} to get ${a}.`,{total,b,c})
 }
 case "brackets":{
  const left=2*a+b
  return order(`Solve ${left} − ${b}(x − ${c}) = ${left-b*a} by undoing the operations. Tap in order.`,[`Subtract ${left}`,`Divide by −${b}`,`Add ${c}`],
   "Work from the outside toward x. Keep the minus sign with the multiplier.",
   `After subtracting ${left}, divide −${b*a} by −${b}. Now x − ${c} = ${a}, so x = ${a+c}.`)
 }
 case "angles":{
  const x=40+a*10
  return slider(`Rotate the middle ray so the blue and orange angles form a straight line. The orange angle must be ${180-x}°.`,"Blue angle",10,170,x,v=>v+"°",
   v=>`Blue  ${v}°  ·  Orange  ${180-v}°`,"Both portions share one half turn.",`180° − ${180-x}° = ${x}°. The two angles are supplementary.`,{step:5})
 }
 case "triangleAngles":{
  const left=40+5*a,right=30+5*b
  return slider(`A triangle has base angles ${left}° and ${right}°. Complete the half turn by fitting its top angle in the gap.`,"Top angle",5,130,180-left-right,v=>v+"°",
   v=>`Three corners  ${left+right+v}°`,"Place the two given corners against a straight line. The remaining gap is the top corner.",
   `The known corners total ${left+right}°. The remaining ${180-left-right}° completes the triangle.`,{step:5,left,right})
 }
 case "triangle":{
  const base=2*b
  return slider(`Move the top vertex of a flag with base ${base} cm. Make its area ${a*b} cm².`,"Height",1,8,a,units("cm"),
   v=>`Rectangle  ${base*v} cm²  ·  Flag  ${b*v} cm²`,"Two copies of the same right triangle fill the rectangle.",`With height ${a} cm the rectangle covers ${2*a*b} cm². Its diagonal divides it into equal halves.`,{base})
 }
 case "circle":{
  const r=a+1
  return slider(`Grow the circular garden until its area is ${r*r}π square meters.`,"Radius",1,8,r,meters,
   v=>`Diameter  ${2*v} m  ·  Area  ${v*v}π m²`,"Square the radius, then multiply by π.",`A radius of ${r} m gives ${r*r}π m². Doubling that radius would require four times the land.`)
 }
 case "expand":{
  const j=a+2,k=c
  return match(`A rectangle has sides x + ${j} and x + ${k}. Match each piece with its area.`,
   [["x × x","x²"],[`x × ${k}`,k===1?"x":k+"x"],[`${j} × x`,j+"x"],[`${j} × ${k}`,String(j*k)]],
   "A product with one x is a strip. Two x factors make a square.",`Add the two strips to get ${j+k}x. All four pieces give x² + ${j+k}x + ${j*k}.`)
 }
 case "vertex":{
  return slider(`Find the lowest point of y = (x − ${a})² + ${c}. Move the point along the curve.`,"Input",0,8,a,v=>"x = "+v,
   v=>`Height  ${(v-a)**2+c}`,"A square is smallest when its input is zero.",`At x = ${a} the square is zero. The smallest height is ${c}. Equal steps on either side give matching heights.`,
   {kind:"curve",fn:t=>(t-a)**2+c,axis:"y",variable:"x",step:.5})
 }
 default:throw new Error("No experiment for "+topic)
 }
}
