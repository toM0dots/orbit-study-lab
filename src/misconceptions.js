import {juniorLessons} from "./junior/models.js"
import {geometryModels} from "./geometry/models.js"
// A wrong number can coincide with a familiar calculation. Use it to
// suggest a check, never as proof of how the student was thinking.
export const clues={
 ...Object.fromEntries(Object.entries({...geometryModels,...juniorLessons}).map(([k,m])=>[k,m.probe.misconception])),
 slant:"The slanted side travels sideways too. Find the distance straight across the gap.",
 twoCopies:"This is the area of two matching trapezoids. Take one of them.",
 opening:"The outer perimeter is only the first loop. Include the trim around the opening.",
 legs:"That is the trip along two edges. The diagonal is shorter.",
 bisector:"You found the sum of the halves. What angle completes the smaller triangle?",
 coord:"Height starts at the horizontal base, above the x-axis.",
 bands:"The strips are equally tall. Which one is also the widest?",
 mean:"That is the arithmetic mean. Use the length ratio of the similar triangles.",
 sampleSpace:"Only tennis players can be chosen. Use their headcount in the denominator.",
 distance:"Adding both lengths measures the whole trip. For displacement, which way was the return leg?",
 halfTrip:"The difference counts the return trip twice. Why does it enter with opposite signs?",
 height:"That value matches position. Look at how fast the position is changing.",
 rate:"The slope tells you the speed and direction. Look at how that slope changes over time.",
 sign:"Check the direction. A magnitude can be right even when its sign is reversed.",
 baseline:"The area gives the change in speed. The car already had some speed at the start.",
 average:"That would work at a constant rate. Try the average of the starting and ending rates.",
 friction:"The static limit tells you when slipping begins. Check whether the box is already sliding.",
 mass:"Both loads move. Which mass goes in the denominator?",
 middle:"That point is halfway between the loads. Which side has more mass?",
 triangleArea:"That would fill the whole rectangle. The sloping side cuts it in half.",
 square:"Compare the formula for a length with the formula for its square.",
 halfTime:"This is the distance to the top of the flight. The ball still has to come back down.",
 joined:"One cart was initially at rest, but both carts move away together.",
 torque:"Only the part of the force perpendicular to the lever turns it.",
 rotational:"A rolling disk also stores energy in its spin.",
 sun:"A circular orbit farther out has a slower speed. Use the square root of the radius ratio.",
 spring:"That ratio gives angular frequency squared. What is its square root?",
 kinetic:"That is the energy stored in the spring. What is left over for motion?",
 sum:"Adding counts individual choices. What different groups can you make for each first choice?",
 stages:"That counts only two stages. Which choice is still missing?",
 restriction:"That counts every possible pair. Which ones were ruled out?",
 branches:"A route goes through just one of the towns. Count each town’s routes separately.",
 double:"Adding the two lists counts everyone in both lists twice. How many extra names did you count?",
 order:"Swapping the same two helpers keeps the team unchanged. How many times was each team listed?",
 perimeter:"That measures the outer edge. Think of square tiles covering the inside.",
 rows:"That counts rows and columns separately. How many beads are in each whole row?",
 empty:"That counts every seat. How many seats in each row are occupied?",
 precedence:"Which items come in groups? Multiply the groups before adding the loose items.",
 remainder:"Those full tables leave one person standing. Where will that person sit?",
 scale:"That is ten times the target size. Check where the decimal point belongs.",
 reciprocal:"That result matches multiplication. Flip the divisor to see how many groups fit.",
 denominator:"Count pieces of the same size. Does adding pieces change the size of each piece?",
 factor:"A ratio keeps a scale factor fixed. Try scaling both amounts by the same number.",
 amount:"That is the number of dollars gained. Compare it with the starting price to get a percentage.",
 percent:"That percentage still needs to be divided by one hundred.",
 subtract:"That amount includes the extra weight. Remove it on both sides before dividing.",
 angular:"The two given angles together use only part of a straight angle. How much is missing?",
 constant:"That is the constant term. Look for the two products that contain exactly one x.",
 vertex:"That is the input at the turning point. The minimum value is its height."
}
function factors(n){return n<2?1:n*factors(n-1)}
export function wrongPaths(topic,mode,{a,b,c,t,n}){
 if(mode==="stretch"){
  switch(topic){
   case "signed":return [[2*b,"halfTrip"]]
   case "pairs":return [[a*b,"restriction"]]
   case "array":return [[a*(b+2),"empty"]]
   case "divideWhole":return [[a,"remainder"]]
   case "place":return [[a/10,"scale"]]
   case "expand":return [[-a*b,"constant"]]
  }
  return []
 }
 switch(topic){
  case "slope":return [[a*t*t-b*t+c,"height"]]
  case "signed":return [[a*b+3*c,"distance"],[3*c-a*b,"sign"]]
  case "vary":return [[a*b*b,"baseline"],[c+2*a*b*b,"average"]]
  case "flight":return [[a*b,"halfTime"]]
  case "grip":return [[4*c,"friction"]]
  case "pulley":return [[10,"mass"]]
  case "well":return [[2*a*b,"sign"]]
  case "watts":return [[(a+2*c)*b,"average"]]
  case "angular":return [[(a+2*b)*c,"average"]]
  case "center":return [[c*(a+b)/2,"middle"]]
  case "orbit":return [[a/b,"sun"]]
  case "work":return mode!=="challenge"&&n%2===0?[[2*a*b,"triangleArea"]]:[]
  case "crash":return [[a+b,"joined"]]
  case "torque":return mode!=="challenge"&&n%2===0?[[2*a*b/c,"torque"]]:[]
  case "roll":return [[2*a*b*b,"rotational"]]
  case "spring":return [[b*b,"spring"]]
  case "swing":return [[a,"kinetic"]]
  case "pairs":return [[a+b+c,"sum"],[a*b,"stages"],[b*c,"stages"]]
  case "routes":return [[a*b*3*c,"branches"]]
  case "teams":return [[factors(a+4)/factors(a+4-(b%2+2)),"order"]]
  case "sets":return [[a+b+2*c,"double"]]
  case "array":return [[a+b,"rows"]]
  case "order":return [[(a+b)*(c+1),"precedence"]]
  case "decprod":return [[(a+10)*b/10,"scale"]]
  case "divideFrac":return [[a*b/((a+1)*(b+1)),"reciprocal"]]
  case "parts":return [[(1+c)/(a+a*b),"denominator"]]
  case "ratio":return [[b+a*c,"factor"]]
  case "percent":return [[100*a*b,"percent"]]
  case "change":return [[a*b,"amount"]]
  case "balance":return [[(a*b+c)/a,"subtract"]]
  case "circle":return [[a,"square"]]
  case "triangle":return [[2*a*b,"triangleArea"]]
  case "expand":return [[a*b,"constant"]]
  case "vertex":return [[a,"vertex"]]
  default:return []
 }
}
function amount(s){
 const m=String(s).replace(/−/g,"-").trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:\s*\/\s*(\d+))?$/)
 return m?Number(m[1])/Number(m[2]||1):NaN
}
export function issueFor(problem,value){
 if(!problem?.patterns)return
 const v=amount(value),answer=amount(problem.answer)
 const near=(a,b)=>Math.abs(a-b)<=(problem.numeric&&!problem.exact?0.005001:1e-9)
 if(!Number.isFinite(v)||near(v,answer))return
 const candidates=new Set(problem.patterns.filter(([wrong])=>near(v,wrong)&&!near(wrong,answer)).map(x=>x[1]))
 if(candidates.size===1)return [...candidates][0]
}
export const guideIssue=(l,index)=>({
 slope:[null,"rate"],signed:["distance",null],pairs:[null,"sum"]
}[l.topic]?.[index])
