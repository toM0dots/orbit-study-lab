import {chineseProblem} from "./zh/practice.js"
import {labs,juniorProblem} from "./junior/models.js"
import {models,modelProblem} from "./geometry/models.js"
import {additionalProblem} from "./paths/practice.js"
import {wrongPaths} from "./misconceptions.js"
// Parameterized exercises. Each solution uses the same parameters as its prompt.
const clean=x=>String(+x.toFixed(2))
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
const fraction=(n,d)=>{const g=gcd(n,d);return d/g===1?String(n/g):n/g+"/"+d/g}
const fact=n=>n<2?1:n*fact(n-1)
function factorialChoices(n,k){return fact(n)/fact(n-k)/fact(k)}
function multiple(p,shuffle,rng,distractors=[]){
 const a=new Set([p.answer,...distractors.map(String)])
 const v=Number(p.answer)
 if(!Number.isFinite(v)&&a.size<5)throw Error("Provide five fractional choices")
 for(let d=1;a.size<5;d++){
  if(v-d>0)a.add(String(v-d))
  if(a.size<5)a.add(String(v+d))
 }
 const options=shuffle([...a].slice(0,5),rng)
 return {...p,options,numeric:false}
}
export function classProblem(l,n,mode,rng,shuffle){
 if(l.zh)return chineseProblem(l,n,mode,rng,shuffle)
 if(labs[l.topic]&&mode!=="recall"){
  const values=[3,6,8,9,10,11,12,13,14,15]
  return juniorProblem(l.topic,values[Math.floor(rng()*values.length)],mode==="challenge"||mode==="stretch")
 }
 if(models[l.topic]&&mode!=="recall"){
  // Reserve the guided example, transfer prompt and quick check for their own sessions.
  const values=[3,6,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]
  return modelProblem(l.topic,values[Math.floor(rng()*values.length)],mode==="challenge"||mode==="stretch")
 }
 const extra=additionalProblem(l,n,mode,rng,shuffle)
 if(extra)return extra
 const params={n}
 const problem=buildClassProblem(l,n,mode,rng,shuffle,params)
 if(mode==="recall")return problem
 const patterns=wrongPaths(l.topic,mode,params)
 return patterns.length?{...problem,patterns}:problem
}
function buildClassProblem(l,n,mode,rng,shuffle,params){
 if(mode==="recall"){
  const t=l.turns[n%l.turns.length]
  // Include the picture in recall mode, as some prompts refer to it.
  return {question:t.prompt,answer:t.choices[t.right],options:shuffle(t.choices,rng),hint:t.hint,explain:t.explain,illustrated:n%l.turns.length<2}
 }
 const int=(a,b)=>a+Math.floor(rng()*(1+b-a))
 const a=int(2,mode==="challenge"?15:9),b=int(2,8),c=int(1,6)
 Object.assign(params,{a,b,c})
 const numeric=(question,answer,unit,hint,explain)=>({question:question+(Math.abs(+clean(answer)-answer)>1e-8?" Round to two decimal places.":""),answer:clean(answer),unit,numeric:true,exact:Math.abs(+clean(answer)-answer)<1e-8,hint,explain})
 const contest=(question,v,hint,explain,wrong=[])=>multiple({question,answer:String(v),hint,explain},shuffle,rng,wrong)
 const simple=(q,v,h,e)=>numeric(q,v,"",h,e)
 const parts=(q,num,den,h,e)=>({question:q+" Give a fraction or whole number.",answer:fraction(num,den),fraction:true,hint:h,explain:e+" This gives "+fraction(num,den)+"."})
 if(mode==="stretch")return transfer(l.topic,{a,b,c,numeric,simple,parts,contest,int})
 switch(l.topic){
 case "signed":return numeric(`A rover travels east at ${a} m/s for ${b} s, then west at ${c} m/s for 3 s. Find its displacement with east positive.`,a*b-3*c,"m","Subtract the area of the westbound leg.",`The signed distances are +${a*b} m and −${3*c} m. Add them to get ${a*b-3*c} m.`)
 case "vary":return numeric(`A car starts at ${c} m/s. Its acceleration in SI units is a(t) = ${2*a}t. Find its speed at ${b} s.`,c+a*b*b,"m/s","The integral of t is t²/2.",`Integrate from 0 to ${b} and add the initial speed. v(t) = ${c} + ${a}t².`)
 case "grip":{const f=a*b,limit=4*c
  return numeric(`A ${c} kg box initially at rest on level ground has μs = 0.4 and μk = 0.3. A horizontal force of ${f} N is applied. Use g = 10 m/s². Find the friction magnitude as it stays still or starts sliding. Assume no slip exactly at the limit.`,f<=limit?f:3*c,"N","Compare the push to the largest static friction before choosing a coefficient.",`Static friction can reach ${limit} N. `+(f<=limit?`The box stays put, so friction balances ${f} N.`:`The box slips, so use 0.3 × ${10*c} = ${3*c} N.`))}
 case "pulley":return numeric(`An ideal Atwood machine connects masses of ${a} kg and ${a+b} kg. With g = 10 m/s², find the acceleration magnitude.`,10*b/(2*a+b),"m/s²","Divide the difference in weights by the combined mass.",`The driving force is ${10*b} N and the two masses total ${2*a+b} kg. Divide to get ${clean(10*b/(2*a+b))} m/s².`)
 case "well":return numeric(`A mass has U(x) = ${a}x² in SI units. What is the signed force at x = ${b} m?`,-2*a*b,"N","Take the negative slope of U.",`The derivative is ${2*a}x. Negate it and insert ${b} to get −${2*a*b} N.`)
 case "watts":return numeric(`Motor power rises linearly from ${a} W to ${a+2*c} W over ${b} s. Find the energy delivered.`,b*(a+c),"J","Use the average height of the power graph.",`Average power is ${a+c} W. In ${b} seconds the motor delivers ${b*(a+c)} J.`)
 case "center":return numeric(`Two masses, ${a} kg and ${b} kg, sit at x = 0 and x = ${c*(a+b)} m respectively. Find the x-coordinate of their center of mass.`,b*c,"m","Weight each position by the corresponding mass.",`Only the second contributes to the numerator. Divide ${b*c*(a+b)} kg·m by ${a+b} kg.`)
 case "angular":return numeric(`A rotor speeds up uniformly from ${a} to ${a+2*b} rad/s in ${c} s. What angle does it sweep?`,(a+b)*c,"rad","Average the initial and final angular velocities.",`The mean rate is ${a+b} rad/s. Multiply by ${c} s to get ${(a+b)*c} rad.`)
 case "rod":return numeric(`A uniform thin rod has mass ${3*a} kg and length ${2*c} m. Find its moment of inertia for a perpendicular axis through its center.`,a*c*c,"kg·m²","Integrate r² dm over the rod, or use ML²/12.",`The centered axis gives ${3*a} × ${(2*c)**2} / 12 = ${a*c*c} kg·m².`)
 case "impact":return numeric(`A horizontal turntable has I = ${a} kg·m² and spins at ${(a+c)*b} rad/s. A ${c} kg point mass drops vertically onto it and sticks 1 m from the axis. With no external axial torque, find the final angular speed.`,a*b,"rad/s","Add mr² to the rotational inertia.",`The initial angular momentum is ${a*(a+c)*b} kg·m²/s. Divide by the final inertia, ${a+c} kg·m².`)
 case "pendulum":return numeric(`A small-angle pendulum has length ${clean(a*b/100)} m. Use g = 9.8 m/s². Find its period.`,2*Math.PI*Math.sqrt(a*b/980),"s","Use the length in meters under the square root.",`The period is 2π times √(${clean(a*b/100)} / 9.8), or about ${clean(2*Math.PI*Math.sqrt(a*b/980))} s.`)
 case "swing":return numeric(`A frictionless spring oscillator stores ${a*b*b} J in total. Its instantaneous displacement is 1/${b} of the amplitude. How much kinetic energy does it have?`,a*(b*b-1),"J","The fraction stored in the spring is the square of the displacement fraction.",`The spring has ${a*b*b}/${b*b} = ${a} J. Subtract this from the total.`)
 case "routes":return contest(`Travel from A to D via B or C. There are ${a} roads from A to B and ${b} from B to D. There are ${c} from A to C and 3 from C to D. How many routes use exactly one middle town?`,a*b+c*3,"Multiply along a branch, then add.",`The branches give ${a*b} and ${c*3} routes. Their sum is ${a*b+c*3}.`,[a*b*3*c,a+b+c+3,(a+c)*(b+3)])
 case "banana":{const m=int(2,5),k=int(2,5),total=m+k+1,v=fact(total)/fact(m)/fact(k)
  return contest(`How many distinct rows can you make with ${m} identical A tiles, ${k} identical B tiles and one C tile, using all tiles?`,v,"Temporarily give every tile a different label.",`Divide ${total}! by ${m}! and ${k}! to remove rearrangements of identical letters. This leaves ${v} rows.`,[v*fact(k),v*fact(m),v/total,fact(total)])}
 case "seating":{const size=int(4,11)
  return contest(`Seat ${size} friends around a circular table. Rotations count as the same order and reflections count separately. How many orders are possible?`,fact(size-1),"Keep one person in a fixed seat.",`The other ${size-1} people occupy positions clockwise from that friend. There are ${size-1}! ways.`,[fact(size),fact(size-1)/2,fact(size-2)])}
 case "exclude":{const d=int(2,5),letters=b+1
  return contest(`A code has ${d} slots. Each slot may use any of ${letters} letters, including A, with repetition. How many codes use A at least once?`,letters**d-b**d,"Subtract all codes that avoid A.",`There are ${letters**d} total codes. Without A, ${b} choices per slot give ${b**d}. Subtract.`,[letters**d,b**d,d*letters**(d-1)])}
 case "bounds":return contest(`A class has ${a+b+c} students. Of these, ${a+c} play chess and ${b+c} sing. What is the smallest number who could do both?`,c,"Use every student before creating overlaps.",`There are ${a+b+2*c} memberships for ${a+b+c} people. At least ${c} must overlap, and placing everyone in a group achieves it.`,[0,Math.min(a,b)+c,a+b])
 case "three":return contest(`Three clubs have pairwise overlaps of ${a+c}, ${b+c} and ${2*c}, each including the same ${c} students in all three. How many students are in exactly two clubs?`,a+b+c,"Remove the center from each pair count.",`The pair-only regions hold ${a}, ${b} and ${c} students. Add them.`,[a+b+4*c,a+b+3*c,a+b+2*c])
 case "cycle":{const n=int(13,97),base=[2,3,7,8][a%4],digits=Array.from({length:4},(_,i)=>base**(i+1)%10)
  return contest(`What is the units digit of ${base} raised to the power ${n}?`,digits[(n-1)%4],"List the last digits of the first four powers.",`The repeating block is ${digits.join(", ")}. Position ${(n-1)%4+1} in that block gives the answer.`,[...digits,0])}
 case "chase":return contest(`One runner starts ${a*b*10} meters ahead. Both run in the same direction at constant speeds. The leader runs ${c} m/s and the chaser runs ${c+b} m/s. How many seconds until they meet?`,10*a,"Use their difference in speeds.",`The gap shrinks by ${b} meters each second. Divide ${10*a*b} by ${b}.`,[a*b*10,10*b,10*(a+b)])
 case "tank":return contest(`Two taps fill a tank in ${3*a} and ${6*a} minutes separately. Starting empty with both open, how many minutes does it take to fill?`,2*a,"Use the slower filling time to define equal portions.",`Out of ${6*a} portions, the taps add two and one each minute. Divide ${6*a} by three.`,[9*a,3*a,6*a,a])
 case "midline":return contest(`In a triangle of base ${4*a} and height ${2*b}, a segment joins the midpoints of the two sloping sides. What is the area of the top triangle?`,a*b,"Both dimensions above the cut are half the original.",`Use base ${2*a} and height ${b}. Half their product gives ${a*b}.`,[a*b*2,4*a*b,a*b*3])
 case "sector":return contest(`A quarter-circle of radius ${2*a} is drawn inside a square of side ${2*a}. The area outside the quarter-circle but inside the square is ${4*a*a} − kπ. Find k.`,a*a,"Take a quarter of the full circle area.",`Divide the squared radius, ${4*a*a}, by four. The coefficient of π is ${a*a}.`,[4*a*a,2*a*a,2*a])
 case "chain":{const m=int(8,80)
  return contest(`Simplify the product (1 − 1/2)(1 − 1/3) ⋯ (1 − 1/${m}). What is its denominator in lowest terms?`,m,"Write each factor as a fraction.",`Every denominator cancels the next numerator. Only 1/${m} remains.`,[1,m-1,m+1,m*(m-1)])}
 case "divideWhole":return simple(`Pack ${a*b} pens into boxes of ${b}. How many full boxes are there?`,a,"Which number times the box size gives the total?",`${a} groups of ${b} use exactly ${a*b} pens.`)
 case "order":return simple(`Evaluate ${a} + ${b} × ${c+1}.`,a+b*(c+1),"Multiply first.",`The product is ${b*(c+1)}. Add ${a} to get ${a+b*(c+1)}.`)
 case "compare":{const h=10*a-b,flip=rng()<.5
  return simple("Which decimal is greater, "+(flip?clean(a/10)+" or "+clean(h/100):clean(h/100)+" or "+clean(a/10))+"? Type the greater number.",a/10,"Write both as hundredths.",`Compare ${h} hundredths to ${a*10} hundredths. The larger is ${clean(a/10)}.`)}
 case "round":{const x=int(1001,9999)
  return simple(`Round ${(x/1000).toFixed(3)} to the nearest hundredth. Round halfway values up.`,Math.floor((x+5)/10)/100,"Check the thousandths digit.",`The last digit is ${x%10}. ${x%10>=5?"Move to the next hundredth.":"Keep the hundredths digit."}`)}
 case "decprod":return simple(`Multiply ${clean((a+10)/10)} by ${clean(b/10)}.`,(a+10)*b/100,"Each factor has one decimal place.",`The whole-number product is ${(a+10)*b}. Divide it by one hundred.`)
 case "divideDecimal":return simple(`Divide ${clean(a*b/10)} by ${clean(b/10)}.`,a,"Scale both numbers by ten.",`This becomes ${a*b} ÷ ${b}, which equals ${a}.`)
 case "divideFrac":return parts(`Divide ${a}/${a+1} by ${b}/${b+1}.`,a*(b+1),b*(a+1),"Multiply by the reciprocal of the divisor.",`Multiply ${a}/${a+1} by ${b+1}/${b}.`)
 case "ratioTotal":return simple(`Red and blue beads are in the ratio ${a+b} to ${b}. There are ${a*c} more red beads. How many beads are there in total?`,(a+2*b)*c,"Use the difference in parts to find one part.",`${a} parts contain ${a*c} beads. Each part is ${c}, and there are ${a+2*b} parts in all.`)
 case "change":return numeric(`A price rises from $${20*a} to $${20*a+a*b}. What is the percent increase?`,5*b,"%","Compare the amount added with the original price.",`The increase is $${a*b}. Divide it by ${20*a} and multiply by one hundred.`)
 case "brackets":return simple(`Solve ${a*b+c} − ${a}(x − ${c}) = ${c}.`,b+c,"Undo the outer addition, then divide by the negative coefficient.",`The bracket equals ${a*b} ÷ ${a} = ${b}. Now add ${c} to get x = ${b+c}.`)
 case "triangleAngles":{const x=int(30,85),y=int(29,80)
  return numeric(`Two angles in a triangle measure ${x}° and ${y}°. Find the third angle.`,180-x-y,"°","The three corners make a half turn.",`The first two use ${x+y}°. Subtract from 180°.`)}
 case "circle":return simple(`A disk of radius ${a} cm has area kπ cm². Find k.`,a*a,"Square the radius.",`The area is π times ${a}². This gives k = ${a*a}.`)


 case "slope":{
  const t=int(1,5),v=2*a*t-b
  params.t=t
  return numeric(`A cart has position x(t) = ${a}t² − ${b}t + ${c} in meters. Find its velocity at t = ${t} s.`,v,"m/s","Differentiate position before inserting the time.",`The derivative is ${2*a}t − ${b}. At ${t} seconds that gives ${v} m/s.`)
 }
 case "flight":{
  const vx=2*a,vy=5*b
  return numeric(`A ball leaves level ground at ${vx} m/s across and ${vy} m/s upward. Ignore drag and use g = 10 m/s². Find its horizontal range.`,vx*b,"m","Solve for the nonzero time when height returns to zero.",`Height is ${vy}t − 5t². The flight lasts ${b} s. The range is ${vx} × ${b} = ${vx*b} m.`)
 }
 case "ramp":return numeric(`A ${a} kg block starts from rest on a smooth 30° incline. With g = 10 m/s², find its speed after ${b} seconds.`,5*b,"m/s","Resolve gravity along the slope, then integrate.","Acceleration is 10 sin 30° = 5 m/s². Multiply by "+b+" s to get "+5*b+" m/s.")
 case "drag":return numeric(`A ${c} kg cart starts from rest. Its net force in newtons is ${a*b} − ${b}v for speed v in m/s. Find the terminal speed.`,a,"m/s","The derivative of velocity tends to zero.",`Set ${a*b} − ${b}v = 0. Divide by ${b} to find ${a} m/s.`)
 case "orbit":return numeric(`A satellite has a circular speed of ${a*b} km/s. A second satellite circles the same planet at ${b*b} times the orbital radius. What is its speed?`,a,"km/s","Circular speed is inversely proportional to the square root of radius.",`The speed ratio is 1/√${b*b}. Divide ${a*b} by ${b}.`)
 case "work":{
  if(n%2||mode==="challenge")return numeric(`A force F(x) = ${3*a}x² N acts in the direction of motion from x = 0 to ${b} m. Find the work.`,a*b**3,"J","Integrate force with respect to position.",`An antiderivative is ${a}x³. Its change is ${a} × ${b}³ = ${a*b**3} J.`)
  return numeric(`A force parallel to the displacement grows linearly from zero to ${2*a} N over ${b} m. Find its work.`,a*b,"J","Find the area below the force graph.",`Half the base times the height is ½ × ${b} × ${2*a} = ${a*b} J.`)
 }
 case "impulse":return numeric(`The only horizontal force on a ${c} kg cart rises linearly from zero to ${2*a*c} N, then falls linearly to zero. The pulse lasts ${b} s. Find the change in horizontal velocity.`,a*b,"m/s","Divide the area of the force–time triangle by mass.",`Impulse is ½ × ${b} × ${2*a*c} = ${a*b*c} N·s. Divide by ${c} kg.`)
 case "crash":return numeric(`A ${a} kg cart at ${a+b} m/s hits a ${b} kg cart at rest. They stick together. Neglect external impulse. Find their final speed.`,a,"m/s","Divide the total initial momentum by the combined mass.",`The initial momentum is ${a*(a+b)} kg·m/s. The total mass is ${a+b} kg, giving ${a} m/s.`)
 case "torque":{
  if(mode==="challenge"||n%2)return numeric(`A uniform rod of mass ${3*a} kg and length ${b} m rotates about one end, perpendicular to its length. Find its moment of inertia.`,a*b*b,"kg·m²","Use dm = (M/L) dx and integrate x² dm.",`The integral from zero to L gives ML²/3 = ${3*a} × ${b}² ÷ 3 = ${a*b*b} kg·m².`)
  return numeric(`A ${2*a} N force makes a 30° angle with a ${b} m lever. The moment of inertia about the pivot is ${c} kg·m². Find the magnitude of angular acceleration.`,a*b/c,"rad/s²","Start with the perpendicular component of the force.",`Torque is ${b} × ${2*a} × ½ = ${a*b} N·m. Divide by ${c} to get ${clean(a*b/c)} rad/s².`)
 }
 case "roll":return numeric(`A solid disk of mass ${a} kg rolls without slipping at ${2*b} m/s. Its moment of inertia is MR²/2. Find its total kinetic energy.`,3*a*b*b,"J","Add the energy of the moving center and the rotation.",`K = ¾ Mv². The two contributions are ${2*a*b*b} J and ${a*b*b} J.`)
 case "spin":return numeric(`A rotor spinning at ${a} rad/s decreases its moment of inertia from ${b*c} to ${c} kg·m². No external torque acts. Find its new angular speed.`,a*b,"rad/s","Conserve angular momentum.",`Initial angular momentum is ${a*b*c} kg·m²/s. Divide by ${c} kg·m² to get ${a*b} rad/s.`)
 case "spring":return numeric(`A ${a} kg mass oscillates on a spring with constant ${a*b*b} N/m. Find its angular frequency.`,b,"rad/s","The equation of motion is x″ = −(k/m)x.",`The angular frequency is √(k/m) = √${b*b} = ${b} rad/s.`)
 case "pairs":return contest(`A café offers ${a} sandwiches, ${b} drinks and ${c} desserts. How many lunches contain one of each?`,a*b*c,"Start with one sandwich. How many drink and dessert pairs go with it?",`Multiply the three stages. ${a} × ${b} × ${c} = ${a*b*c}.`,[a+b+c,a*b,b*c,a*b+c])
 case "teams":{
  const people=a+4,k=b%2+2
  return contest(`A club of ${people} students picks ${k} equal helpers. How many teams can it make?`,factorialChoices(people,k),"How many orders describe the very same team?",`Count ordered choices, then divide by ${k}! to undo the internal ordering. This gives ${factorialChoices(people,k)} teams.`,[people*k,factorialChoices(people,k)*fact(k),people**k])
 }
 case "zero":{
  const d=int(4,9),e=Math.floor(d/2),length=n%2?4:3
  const last=length===4?d-2:1,total=(d*(d-1)+e*(d-1)**2)*last
  return contest(`Using only the digits 0 through ${d}, how many ${length}-digit positive even integers have no repeated digits?`,total,"Separate the case ending in zero, then consider the other even endings.",`Ending in zero gives ${d*(d-1)*last} numbers. Each of the ${e} nonzero even endings gives ${(d-1)**2*last}. Add these counts.`,[d*d*last*(e+1),d*(d-1)*last*(e+1),e*(d-1)**2*last])
 }
 case "gaps":{
  const m=int(3,7),k=int(2,Math.min(m,4)),v=fact(m)*factorialChoices(m+1,k)*fact(k)
  return contest(`Line up ${m} distinct blue books and ${k} distinct red books. How many orders keep all red books apart?`,v,"Arrange the blue books first. Include both outside gaps.",`Arrange blue books in ${fact(m)} ways. Pick ${k} of ${m+1} gaps in ${factorialChoices(m+1,k)} ways and order the red books in ${fact(k)} ways.`,[v/fact(k),fact(m+k),v*2,v/fact(m)])
 }
 case "block":{
  const m=int(5,9),k=int(2,4),v=fact(m-k+1)*fact(k)
  return contest(`Of ${m} distinct books, ${k} particular books must be together. How many shelf orders work?`,v,"Treat the required group as one object.",`There are ${m-k+1} objects with ${fact(m-k+1)} orders. Inside the block are ${fact(k)} orders. Multiply them.`,[fact(m-k+1),fact(m),fact(m-k)*fact(k)])
 }
 case "sets":return contest(`There are ${a+c} swimmers and ${b+c} runners. Exactly ${c} students do both. How many students do at least one?`,a+b+c,"How often were the shared students counted?",`Count the overlap once. ${a+c} + ${b+c} − ${c} = ${a+b+c}.`,[a+b,a+b+2*c,c])
 case "chance":{
  const red=a+2,blue=b+2,total=red+blue,num=total*(total-1)-blue*(blue-1),d=total*(total-1)
  const ans=fraction(num,d),wrong=[fraction(d-num,d),fraction(red,total),fraction(2*red*blue,d),fraction(red*(red-1),d),fraction(total**2-blue**2,total**2),"1","0","1/2"]
  return contest(`A bag holds ${red} red and ${blue} blue marbles. Pick two uniformly without replacement. What is the probability of at least one red?`,ans,"Subtract the probability of two blue marbles from one.",`Both blue has probability (${blue}/${total})(${blue-1}/${total-1}). Subtract from one to get ${ans}.`,wrong)
 }
 case "multiples":return contest(`From 1 through ${30*a}, how many integers are divisible by none of 2, 3 or 5?`,8*a,"Count one block of thirty.",`Eight numbers per block escape the three divisors. Multiply 8 by ${a}.`,[22*a,10*a,7*a,9*a])
 case "reverse":{
  const x=int(1,6),y=int(x+1,9)
  return contest(`A two-digit integer has digit sum ${x+y}. Reversing the digits increases it by ${9*(y-x)}. Find the original number.`,10*x+y,"Divide the increase by nine to get the digit difference.",`The digits add to ${x+y} and differ by ${y-x}. The smaller digit, ${x}, comes first.`,[10*y+x,10*x+y+9,10*x+y-9])
 }
 case "clock":{
  const hour=int(1,10),min=5*int(1,5),diff=Math.abs(30*hour-5.5*min),angle=Math.min(diff,360-diff)
  return contest(`At ${hour}:${String(min).padStart(2,"0")}, what is the smaller angle between the clock hands in degrees?`,angle,"The hour hand travels another half degree per minute.",`From twelve, the minute hand is at ${min*6}° and the hour hand is at ${30*hour+.5*min}°. Take the shorter separation.`,[Math.min(Math.abs(30*hour-6*min),360-Math.abs(30*hour-6*min)),180-angle,angle/2])
 }
 case "notch":{
  const w=a+7,h=b+6
  return contest(`A ${w} by ${h} rectangle loses a ${a} by ${b} corner. What is the remaining area in square units?`,w*h-a*b,"Rebuild the large rectangle mentally.",`Subtract the missing ${a*b} square units from ${w*h}.`,[w*h,a*b,2*(w+h),w*h-a-b])
 }
 case "cancel":{
  const m=int(8,50)
  return contest(`Add 1/(1×2) + 1/(2×3) + … + 1/(${m}×${m+1}). What is the numerator in lowest terms?`,m,"Rewrite each term as the difference of consecutive unit fractions.",`Everything between 1 and −1/${m+1} cancels. The result is ${m}/${m+1}.`,[m-1,m+1,m+2,1])
 }
 case "array":return simple(`There are ${a} rows with ${b} beads in each row. How many beads are there?`,a*b,"Count equal groups.",`${a} × ${b} gives ${a*b} beads.`)
 case "place":{
  const z=int(1,9)
  return simple(`What value does the hundredths digit contribute to ${a}.${b}${z}${c}?`,z/100,"Count two places to the right of the decimal point.",`The digit ${z} is worth ${z} hundredths, or 0.0${z}.`)
 }
 case "add":{
  const x=a*10+b,y=c*100+int(11,99)
  return simple(`Add ${(x/10).toFixed(1)} and ${(y/100).toFixed(2)}.`,(10*x+y)/100,"Line up the decimal points.",`Add ${10*x} hundredths to ${y} hundredths. The sum is ${(10*x+y)/100}.`)
 }
 case "parts":return parts(`Add 1/${a} and ${c}/${a*b}.`,b+c,a*b,"Use the larger denominator.",`Rename 1/${a} as ${b}/${a*b}. Add the numerators, ${b} + ${c}.`)
 case "product":return parts(`Find ${a}/${a+1} of ${b}/${b+2}.`,a*b,(a+1)*(b+2),"Multiply across, then simplify.",`The product is ${a*b}/${(a+1)*(b+2)} before reducing.`)
 case "ratio":return simple(`The ratio of apples to pears is ${a} to ${b}. With ${a*(c+1)} apples, how many pears are there?`,b*(c+1),"Find the scale factor for apples.",`Both parts scale by ${c+1}. Multiply ${b} by ${c+1}.`)
 case "percent":return simple(`Find ${5*a}% of ${20*b}.`,a*b,"Five percent is one twentieth.",`Five percent of ${20*b} is ${b}. Take ${a} copies to get ${a*b}.`)
 case "balance":return simple(`Solve ${a}x + ${c} = ${a*b+c}.`,b,"Subtract the constant first.",`Subtract ${c} to get ${a}x = ${a*b}. Divide by ${a}.`)
 case "angles":{const deg=int(23,145);return numeric(`Two neighboring angles form a straight line. One is ${deg}°. Find the other.`,180-deg,"°","Together they make a half turn.",`Subtract ${deg} from 180.`)}
 case "triangle":return numeric(`A triangle has base ${2*a} cm and perpendicular height ${b} cm. What is its area?`,a*b,"cm²","Take half the area of the matching rectangle.",`Half of ${2*a} × ${b} is ${a*b}.`)
 case "expand":return simple(`What is the coefficient of x in (x + ${a})(x + ${b})?`,a+b,"Collect the two terms with one x.",`The linear terms are ${a}x and ${b}x. They add to ${a+b}x.`)
 case "vertex":return simple(`Find the minimum value of f(x) = x² − ${2*a}x + ${a*a+c}.`,c,"Complete the square.",`Rewrite as (x − ${a})² + ${c}. The square is zero at ${a}, leaving ${c}.`)
 default:throw Error("Missing exercise for "+l.topic)
 }
}

// A different unknown, representation or condition for each lesson.
function transfer(topic,{a,b,c,numeric,simple,parts,contest,int}){
 switch(topic){
 case "slope":return numeric(`A particle moves with x(t) = t³ − ${3*a*a}t + ${b} in SI units. At what positive time does it reverse?`,a,"s","Find the positive zero of velocity, then check the sign change.",`Velocity is 3(t² − ${a*a}). It changes from negative to positive at t = ${a} s.`)
 case "signed":return numeric(`A cyclist travels ${a+2*b} km in all and ends ${a} km east of the start. The route is straight east, then west. How far west did the cyclist go?`,b,"km","Subtract displacement from total distance.",`The westward leg adds to distance and subtracts from displacement. Twice that leg is ${2*b} km.`)
 case "vary":return numeric(`A swimmer starts at ${c} m/s. Acceleration is a(t) = ${6*a}t in SI units. Find the displacement during the first ${b} seconds.`,c*b+a*b**3,"m","Integrate twice, retaining the initial speed.",`Velocity is ${c} + ${3*a}t². Integrating again gives ${c}t + ${a}t³, which reaches ${c*b+a*b**3} m.`)
 case "flight":return numeric(`A ball leaves a cliff horizontally at ${a} m/s and travels ${a*b} m before landing. Neglect drag. With g = 10 m/s², how high is the cliff?`,5*b*b,"m","Use the horizontal motion to recover the flight time.",`The flight lasts ${b} s. The vertical drop is 5 × ${b}² = ${5*b*b} m.`)
 case "ramp":return numeric(`A sled starts up a smooth 30° incline at ${5*a} m/s. With g = 10 m/s², how far along the slope does it travel before turning?`,2.5*a*a,"m","The uphill speed decreases linearly to zero.",`The slope removes 5 m/s each second. Multiply the average speed, ${2.5*a} m/s, by ${a} s.`)
 case "grip":return numeric(`A ${a} kg sliding block moves at ${b} m/s on level ground. With μk = 0.2 and g = 10 m/s², how far does it slide after the push ends?`,b*b/4,"m","Use the work done by kinetic friction.",`Initial energy ½mv² equals 0.2mg times the distance. Mass cancels, giving ${b}²/4 meters.`)
 case "pulley":return numeric(`An ideal Atwood machine carries masses of ${a} kg and ${a+b} kg. Find the rope tension with g = 10 m/s².`,20*a*(a+b)/(2*a+b),"N","For the rising mass, tension exceeds weight by ma.",`Acceleration is ${10*b}/${2*a+b} m/s². Multiply 10 plus this value by ${a} kg to find the tension.`)
 case "drag":return numeric(`A ${a} kg cart coasts from ${b*c} m/s with only F = −${b}v in SI units. How far does it travel as t approaches infinity?`,a*c,"m","Use dv/dt = v dv/dx to eliminate time before taking the limit.",`While moving, dv/dx = −${b}/${a}. The speed falls by ${b*c} m/s over ${a*c} m, reached asymptotically.`)
 case "orbit":return numeric(`A moon orbits once in ${a} days. Another orbits the same planet in a circle of ${b*b} times the radius. Neglect the moons’ masses. Find its period.`,a*b**3,"days","Divide circumference by circular speed.",`The path length grows by ${b*b} and the speed falls by a factor of ${b}. Multiply the first period by ${b**3}.`)
 case "work":return numeric(`A ${2*a} kg cart moves at ${c} m/s at x = 0. The net force along its path is F(x) = ${2*a}x in SI units. Find the speed at x = ${b} m.`,Math.sqrt(c*c+b*b),"m/s","Integrate F dx and set the result equal to the kinetic energy gained.",`The work is ${a} × ${b}² J. Divide by ${a} to get the change in v². Add the initial squared speed ${c*c} and take the square root of ${c*c+b*b}.`)
 case "well":return numeric(`A particle of mass ${2*a} kg moves in U = ${a*b*b}x² joules with x in meters. Find its angular frequency near equilibrium.`,b,"rad/s","Identify the effective spring constant by differentiating U.",`The restoring force is −${2*a*b*b}x, so ω² is ${2*a*b*b} divided by ${2*a}. Take the positive square root.`)
 case "watts":return numeric(`A motor supplies constant net power of ${a} W to a ${2*a} kg cart moving initially at ${b} m/s. Find the speed after ${2*b*c+c*c} s.`,b+c,"m/s","Add the motor’s work to the starting kinetic energy.",`Divide Pt = ½m(v² − ${b*b}) by ${a}. The new squared speed is ${(b+c)**2}, giving ${b+c} m/s.`)
 case "impulse":return numeric(`A ${a} kg cart moves at +${b} m/s. The net force is F(t) = −${2*a*c}t N for t in seconds. What is the signed velocity after 2 s?`,b-4*c,"m/s","Integrate the negative force from zero to two.",`The impulse is −${4*a*c} N·s. Dividing by mass gives a velocity change of −${4*c} m/s. Add the initial velocity.`)
 case "crash":return numeric(`A ${a} kg cart traveling at ${a+b} m/s hits a stationary ${b} kg cart. They stick without external impulse. How much kinetic energy is lost?`,a*b*(a+b)/2,"J","Find the common speed from momentum before comparing energies.",`The final speed is ${a} m/s. Subtract the final ${(a+b)*a*a/2} J from the initial ${a*(a+b)**2/2} J.`)
 case "center":return numeric(`A ${a} kg child moves ${a+b} m right relative to a ${b} kg raft initially at rest on still water. Neglect external horizontal forces. How far left does the raft move?`,a,"m","The child’s movement relative to shore is less than the walk along the raft.",`Let the raft move left by d. The center stays still, so ${a}(${a+b} − d) = ${b}d. Solve for d.`)
 case "angular":return numeric(`A wheel turns through θ(t) = ${a}t³ + ${c}t radians. What is the tangential acceleration of a point ${b} m from its axis at t = 2 s?`,12*a*b,"m/s²","Differentiate the angle twice. Then multiply by the radius.",`Angular acceleration is ${6*a}t. At two seconds multiply ${12*a} rad/s² by ${b} m.`)
 case "torque":return numeric(`A ${a} N load hangs ${b*c} m left of a pivot on a massless bar. A downward force acts ${b} m to the right. What force balances the bar?`,a*c,"N","Set clockwise and counterclockwise torques equal.",`The left torque is ${a*b*c} N·m. Divide by the right arm of ${b} m.`)
 case "rod":return numeric(`A uniform rod of length ${2*a} m and mass ${3*b} kg rotates about a perpendicular axis ${c} m from its center. Find its inertia.`,b*a*a+3*b*c*c,"kg·m²","Use the centered value and shift the parallel axis.",`The center gives ${b*a*a} kg·m². Add the shift term Md² = ${3*b*c*c} kg·m².`)
 case "roll":return numeric(`A uniform disk rolls from rest down a rough ramp without slipping. The vertical drop is ${clean(3*a*b/10)} m. With g = 10 m/s², find the final speed.`,Math.sqrt(4*a*b),"m/s","Both translation and rotation draw on the potential energy.",`Set mgh = ¾mv². Then v² = ${4*a*b} in SI units. Take the square root.`)
 case "spin":return numeric(`A skater reduces rotational inertia from ${2*b} to ${b} kg·m², initially spinning at ${a} rad/s with no external torque. Find the increase in rotational kinetic energy.`,a*a*b,"J","Conserve angular momentum to find the final angular speed.",`The speed doubles to ${2*a} rad/s. Energy grows from ${a*a*b} to ${2*a*a*b} J. Subtract to find the change.`)
 case "impact":return numeric(`Two coaxial rotors have equal inertia of ${c} kg·m² each. One spins at +${2*a+b} rad/s and the other at −${b} rad/s. They lock with no external torque. Find the signed final angular velocity.`,a,"rad/s","Include both signed angular momenta.",`Equal inertias make the final angular velocity the average. The signed sum is ${2*a}, so the average is ${a}.`)
 case "spring":return numeric(`A mass follows x(t) = ${a} cos(${b}t) cm. Find its maximum acceleration magnitude.`,a*b*b,"cm/s²","Differentiate position twice.",`The acceleration is −${a*b*b} cos(${b}t) cm/s². The cosine has maximum magnitude one.`)
 case "pendulum":return simple(`Move a small-angle pendulum from Earth to a planet where gravity is 1/${a*a} as strong. The length is unchanged. What is the new period divided by the old one?`,a,"The period scales with the inverse square root of gravity.",`The ratio is √${a*a}, which equals ${a}.`)
 case "swing":return numeric(`A spring oscillator has amplitude ${5*a} cm and angular frequency ${b} rad/s. What is its speed at x = ${3*a} cm?`,4*a*b,"cm/s","Use v² = ω²(A² − x²).","The square root of A² − x² is "+4*a+" cm. Multiply by the angular frequency.")

 case "pairs":return contest(`A café has ${a} sandwiches and ${b} drinks. One sandwich cannot be paired with ${c%b+1} of the drinks. How many allowed lunches contain one of each?`,a*b-(c%b+1),"Count every pair, then remove forbidden pairs.",`From ${a*b} pairs remove the ${c%b+1} forbidden combinations.`,[a*b,(a-1)*b,a+b])
 case "routes":return contest(`There are ${a} paths from home to a bridge and ${b+1} from there to school. One path on the school side closes. How many round trips can cross the bridge both ways without reusing any of the approach paths?`,a*b*(a-1)*(b-1),"Count choices on the way home after the outward trip.",`The outward trip has ${a} × ${b} options. Coming home leaves ${b-1} × ${a-1}. Multiply.`,[(a*b)**2,a*b,a*b-1])
 case "teams":return contest(`A club of ${a+3} students names one captain and two equal helpers. How many selections are possible?`,(a+3)*factorialChoices(a+2,2),"Choose the captain first.",`There are ${a+3} captains and ${factorialChoices(a+2,2)} unordered pairs of remaining helpers.`,[factorialChoices(a+3,3),(a+3)*(a+2)*(a+1)])
 case "banana":{const m=int(2,6),k=int(2,5),v=factorialChoices(m+k-1,k)
  return contest(`Make a row of ${m} identical red and ${k} identical blue tiles. How many rows start with red?`,v,"Use up one red tile before choosing positions.",`Choose the ${k} blue positions among the remaining ${m+k-1} spaces. That gives ${v} rows.`,[factorialChoices(m+k,k),factorialChoices(m+k-1,m),fact(m+k-1)])}
 case "zero":{const d=int(2,9),v=d*(d+1)**2-d**3
  return contest(`Use digits 0 through ${d} with repeats allowed. How many three-digit positive numbers contain a zero?`,v,"Exclude numbers that have no zeros.",`The first digit has ${d} choices. There are ${d*(d+1)**2} numbers in all, of which ${d**3} avoid zero. Subtract.`,[d**3,2*d*d,d*(d+1)**2])}
 case "gaps":{const m=a+4,k=2+b%3
  return contest(`A row has ${m} identical white tiles and ${k} identical black tiles. Black tiles cannot touch each other or sit at either end. How many rows are possible?`,factorialChoices(m-1,k),"Only internal gaps between white tiles are allowed.",`Choose ${k} of the ${m-1} internal gaps. The black tiles are identical, so their order contributes no extra factor.`,[factorialChoices(m+1,k),factorialChoices(m,k)])}
 case "block":{const m=int(4,11)
  return contest(`Line up ${m} different books. How many arrangements separate A and B by at least one other book?`,fact(m)-2*fact(m-1),"Remove the orders where they touch.",`From ${m}! subtract 2 × ${m-1}! for a block in either internal order.`,[fact(m),2*fact(m-1),fact(m-1)])}
 case "seating":{const m=int(4,11)
  return contest(`Seat ${m} friends in a circle. Ari and Bo must sit next to each other. Rotations agree, reflections differ. How many orders work?`,2*fact(m-2),"Anchor Ari. Look at the seats available to Bo.",`Choose either neighbor for Bo. The remaining ${m-2} seats have ${m-2}! orders.`,[fact(m-1),fact(m-2),2*fact(m-1)])}
 case "exclude":{const k=int(2,6),m=int(2,5)
  return contest(`Make a code of length ${m} from ${k} symbols including A, with repeats. How many codes contain exactly one A?`,m*(k-1)**(m-1),"Pick a unique position for A.",`Choose one of ${m} positions. Each remaining slot has ${k-1} choices. Multiply ${m} by ${k-1} to the power ${m-1}.`,[k**m-(k-1)**m,(k-1)**(m-1),m*k**(m-1)])}
 case "sets":return contest(`Of ${a+b+2*c} students, ${a+c} play chess, ${b+c} play tennis and ${c} do neither. How many play exactly one?`,a+b,"First use the class total to recover the overlap.",`The union contains ${a+b+c}. The team sizes sum to ${a+b+2*c}, so remove ${c} shared players from the union.`,[a+b+c,c,a+b+2*c])
 case "chance":{const d=(a+b)*(a+b-1),v=fraction(2*a*b,d)
  return contest(`A bag holds ${a} black and ${b} white stones. Draw two randomly without replacement. What is the probability of different colors?`,v,"Count black then white, and white then black.",`The two orders each have ${a*b} successful ordered draws out of ${d}. Together they give ${v}.`,[fraction(a*b,d),fraction(d-2*a*b,d),fraction(a,a+b),fraction(b,a+b),fraction(2*a*b,(a+b)**2),"1/2","1","0"])}
 case "bounds":return contest(`At a school of ${a+b+c} students, ${a+c} learn Spanish and ${b+c} learn French. What is the largest possible number who study neither?`,Math.min(a,b),"Make the union as small as possible.",`Place the smaller group inside the larger. Only ${Math.max(a,b)+c} students need to study a language. Subtract from the school total.`,[c,Math.min(a,b)+c,0])
 case "three":{const u=a+b+4*c
  return contest(`A survey gives three group sizes ${a+3*c}, ${b+3*c}, ${3*c}. Each pair shares ${2*c} people including ${c} who belong to all three. How many people are in the union?`,u,"Add group sizes, remove all pair overlaps and restore the center.",`The singles sum to ${a+b+9*c}. Subtract ${6*c} and add ${c}.`,[u-c,u+2*c,u+5*c])}
 case "multiples":return contest(`From 1 to ${12*a}, how many numbers are divisible by exactly one of 3 and 4?`,5*a,"Remove shared multiples twice from the sum of the two counts.",`Count ${4*a} multiples of three and ${3*a} of four. The ${a} multiples of twelve must contribute zero, so subtract ${2*a}.`,[6*a,7*a,4*a,a])
 case "cycle":{const x=int(10,89),y=int(10,89),v=([1,3,9,7][x%4]+[1,7,9,3][y%4])%10
  return contest(`Find the last digit of 3^${x} + 7^${y}.`,v,"Reduce each exponent separately using a four-step cycle.",`The last digits are ${[1,3,9,7][x%4]} and ${[1,7,9,3][y%4]}. Keep only the units digit of their sum.`,[0,2,4,6,8])}
 case "reverse":{const x=int(1,7),y=int(x+1,9)
  return contest(`A two-digit number with two nonzero digits and its reverse add to ${11*(x+y)}. Their positive difference is ${9*(y-x)}. Find the larger number.`,10*y+x,"Add the two equations to cancel the smaller number.",`The sum plus the difference is twice the larger number. Divide ${2*(10*y+x)} by two.`,[10*x+y,11*(x+y),9*(y-x)])}
 case "clock":{const h=int(1,8),mins=int(1,19)
  return contest(`At ${h}:00 the minute hand begins to catch the hour hand. Over the next ${mins} minutes, how many degrees does the minute hand gain relative to the hour hand, counting past any crossing?`,mins*5.5,"Subtract the angular speeds of the hands.",`The minute hand gains 6 − 0.5 = 5.5 degrees every minute. Multiply by ${mins}.`,[6*mins,mins*6.5,mins/2])}
 case "chase":return contest(`Two hikers start ${(a+b)*c} km apart and walk toward each other at ${a} and ${b} km/h. How many kilometers does the first hiker cover before they meet?`,a*c,"For opposite directions, the two speeds both close the gap.",`Together they cover ${a+b} km per hour. In ${c} hours the first hiker walks ${a*c} km.`,[b*c,c,(a+b)*c])
 case "tank":return contest(`One tap fills a tank in ${2*a} minutes. A leak empties it in ${6*a} minutes. Both rates are constant. How many minutes from empty to full with the leak open?`,3*a,"Subtract the leak rate from the tap rate.",`Measure in ${6*a} equal portions. Three arrive per minute and one escapes. At two portions per minute it takes ${3*a} minutes.`,[4*a,2*a,8*a])
 case "notch":return contest(`A rectangular notch of width ${c} and depth ${a} is cut into the middle of a long side of a ${a+b+10} by ${a+2} rectangle. Find the new perimeter.`,6*a+2*b+24,"The width of the missing edge reappears at the back of the notch.",`The original perimeter is ${4*a+2*b+24}. Add two sides of length ${a}.`,[4*a+2*b+24,4*a+2*b+24+2*c])
 case "midline":return contest(`A line parallel to a triangle’s base cuts off a smaller triangle with one third the original height. The lower trapezoid has area ${8*a}. Find the original area.`,9*a,"The top piece has one ninth of the area.",`Eight ninths of the area equals ${8*a}. Each ninth is ${a}, so the whole is ${9*a}.`,[8*a,12*a,24*a])
 case "sector":return contest(`Four quarter-circles of radius ${a} are drawn inward at the corners of a square of side ${2*a}. If the uncovered area is k(4 − π), what is k?`,a*a,"Combine the four quarter-disks.",`The square covers ${4*a*a}. The four sectors make one disk of area ${a*a}π. Factor out ${a*a}.`,[2*a,4*a*a,2*a*a])
 case "cancel":{const m=int(3,11),r=m+b
  return contest(`Sum 1/[k(k+1)] from k = ${m} through ${r}. What is the denominator in lowest terms?`,m*(r+1)/gcd(r+1-m,m*(r+1)),"The first term starts with 1/"+m+".","After cancellation only 1/"+m+" − 1/"+(r+1)+" remains. Reduce the fraction to "+fraction(r+1-m,m*(r+1))+".",[r+1,r,m,r-m+1])}
 case "chain":{const m=int(2,9),r=m+int(4,20)
  return contest(`Multiply k/(k+1) for all integers k from ${m} through ${r}. What is the reduced numerator plus denominator?`,(m+r+1)/gcd(m,r+1),"Cancel internal factors, then reduce what remains.",`The product becomes ${m}/${r+1}, or ${fraction(m,r+1)} in lowest terms. Add its numerator and denominator.`,[m+r,m+r+1,r+1,r-m])}

 case "array":return simple(`A display has ${a} rows of ${b+2} seats. The last two seats of every row are empty. How many seats are taken?`,a*b,"Count occupied seats in one row.",`Each row has ${b} occupied seats. Multiply by ${a} rows.`)
 case "divideWhole":return simple(`There are ${a*b+1} people. A table seats ${b}. What is the fewest tables that can seat everyone?`,a+1,"What happens to a leftover person?",`${a} full tables seat ${a*b} people. One person needs another table.`)
 case "order":return simple(`By how much does (${a} + ${b}) × ${c+1} exceed ${a} + ${b} × ${c+1}?`,a*c,"Only the first term changes.",`The parentheses create ${c} extra copies of ${a}. Their total is ${a*c}.`)
 case "place":return simple(`A digit contributes ${clean(a/10)} to a number. What would it contribute one place farther right?`,a/100,"Moving one place right divides its value by ten.","Divide by ten to get "+a+" hundredths.")
 case "compare":return simple(`Write the decimal halfway between ${(a/10).toFixed(2)} and ${((10*a+2*b)/100).toFixed(2)}.`,(10*a+b)/100,"Find half the gap in hundredths.",`The gap is ${2*b} hundredths. Add ${b} hundredths to the first number.`)
 case "round":{const k=int(12,98)
  return simple(`What is the smallest number with exactly two decimal places that rounds to ${(k/10).toFixed(1)} to the nearest tenth? Round halfway values up.`,(10*k-5)/100,"Find the lower halfway mark.",`Subtract 0.05 from ${(k/10).toFixed(1)}. The halfway mark still rounds up to the target.`)}
 case "add":return simple(`A book and pen cost $${(a+b+c/100).toFixed(2)} together. The pen costs $${(b-.5).toFixed(2)}. How much does the book cost in dollars?`,a+.5+c/100,"Subtract in cents, aligning decimal points.",`Take ${b*100-50} cents away from ${(a+b)*100+c} cents and divide by one hundred.`)
 case "decprod":return numeric(`Ribbon costs $${(a/10).toFixed(2)} per meter. What is the cost in cents of ${clean((10+b)/10)} meters?`,a*(10+b),"cents","Convert the price per meter to cents.",`Multiply ${10*a} cents by ${clean((10+b)/10)} meters to get ${a*(10+b)} cents.`)
 case "divideDecimal":return simple(`You cut ${clean((a*b+1)/10)} m of wire into pieces ${clean(b/10)} m long. How many complete pieces can you cut?`,a,"Count in tenths of a meter. Keep only full groups.",`${a*b+1} tenths make ${a} full pieces of ${b} tenths. One tenth is left.`)
 case "parts":return parts(`A trail has three sections. The first takes 1/${a} of the trail and the second takes 1/${a*b}. What fraction remains?`,a*b-b-1,a*b,"Subtract both sections from one whole.",`Out of ${a*b} equal parts you have walked ${b} plus one. Subtract ${b+1} from ${a*b}.`)
 case "product":return simple(`A class uses ${a}/${a+1} of its paper. That is ${a*b} sheets. How many sheets were there at the start?`,(a+1)*b,"Count the sheets in one equal part.",`Divide ${a*b} by ${a} to get ${b} sheets in each part. All ${a+1} parts give ${(a+1)*b} sheets.`)
 case "divideFrac":return parts(`A baker has ${a} cups of oats, uses 1/2 cup, then measures the rest in scoops of ${b}/${b+1} cup. How many scoops are left, including part of a scoop?`,(2*a-1)*(b+1),2*b,"Subtract first, then divide by one scoop.",`There are ${2*a-1}/2 cups left. Multiply by the reciprocal ${b+1}/${b}.`)
 case "ratio":return simple(`A drink has ${a} parts apple juice to ${b} parts water. How many cups of water are in ${(a+b)*c} cups of the drink?`,b*c,"The whole drink includes both kinds of parts.",`Divide the total into ${a+b} parts of ${c} cups. Take the ${b} water parts.`)
 case "ratioTotal":return simple(`Two teams have a size ratio of ${a+b} to ${b}. The larger has ${a*2*c} extra players. How many players must switch from the larger to the smaller to make them equal?`,a*c,"Each switch reduces the gap by two.",`One team loses one while the other gains one. Halve the gap of ${a*2*c}.`)
 case "percent":return simple(`A survey finds that ${5*a}% of a group equals ${a*b} people. How many people are in the whole group?`,20*b,"Find how many people represent five percent.",`Divide ${a*b} by ${a} to get ${b} people per five percent. Multiply by twenty.`)
 case "change":return simple(`A price falls by ${5*b}% to $${(20-b)*a}. What was the original price in dollars?`,20*a,"The new price represents the percentage left after the discount.",`The price retains ${20-b} twentieths of its starting value. One twentieth is $${a}, so twenty give $${20*a}.`)
 case "balance":return simple(`Solve ${a+b}x + ${c} = ${a}x + ${b*c+c}.`,c,"Remove the same number of x terms from each side.",`After subtracting ${a}x and ${c} on both sides, ${b}x = ${b*c}. Divide by ${b}.`)
 case "brackets":return simple(`Solve ${a+1}(x − ${c}) = x + ${a*b}.`,b+c+c/a,"Distribute, then collect all x terms on one side.",`Expand the left side. Subtract x and add ${(a+1)*c} on both sides. Then ${a}x = ${a*b+(a+1)*c}.`)
 case "angles":{const m=int(1,9),d=int(1,8)
  return numeric(`Two adjacent angles form a line. Their measures have ratio ${m} to ${d}. Find the first angle.`,180*m/(m+d),"°","Share half a turn in the given ratio.",`One part is 180° divided by ${m+d}. Multiply by ${m} to find the first angle.`)}
 case "triangleAngles":{const v=int(20,84)
  return numeric(`An isosceles triangle has equal base angles of ${v}°. What is the exterior angle next to the top angle?`,2*v,"°","First find the interior top angle. Its neighbor completes a straight line.",`The interior top angle is ${180-2*v}°. Its exterior neighbor measures ${2*v}°.`)}
 case "triangle":return numeric(`A triangle has area ${a*b} cm² and base ${2*a} cm. What is its perpendicular height?`,b,"cm","Double the area to get the matching rectangle.",`Divide the doubled area, ${2*a*b}, by the base of ${2*a} cm.`)
 case "circle":return simple(`A circular path lies between circles with the same center and radii ${a+b} m and ${a} m. Its area is kπ m². What is k?`,(a+b)**2-a*a,"Subtract the inner disk from the outer disk.",`Subtract the squared radii. ${(a+b)**2} − ${a*a} = ${(a+b)**2-a*a}.`)
 case "expand":return simple(`In (x + ${a})(x − ${b}), what is the coefficient of x after combining terms?`,a-b,"Keep the minus sign on the second strip.",`Combine +${a}x and −${b}x. The coefficient is ${a-b}.`)
 case "vertex":return simple(`A parabola y = −(x − ${a})² + ${b} crosses a horizontal line at x = ${a-c} and at one other input. What is the other input?`,a+c,"Reflect the known input across the axis of symmetry.",`The first point is ${c} steps left of ${a}. Move ${c} steps right from ${a} to get ${a+c}.`)
 default:throw Error("Missing transfer problem for "+topic)
 }
}
