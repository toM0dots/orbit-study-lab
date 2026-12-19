import {additions} from "./catalog.js"

const frac=(n,d)=>{
 let a=Math.abs(n),b=d
 while(b)[a,b]=[b,a%b]
 return d===a?String(n/a):n/a+"/"+d/a
}
const P=(q,v,h,why,wrong=[],picture)=>({question:q,value:v,hint:h,explain:why,wrong,picture})
// Geometry questions carry only numerical drawing parameters. The sketch
// shown during practice is regenerated from the very same dimensions.
function generate(k,a,b,c,t){
 const h=2*c+2, r=a+2, w=2*a+6, n=a+b
 switch(k){
 case "rays":return t?
 P(`P, Q and R lie in order. Q is the midpoint of PR and P is at ${b}. R is at ${b+2*a}. Where is Q?`,a+b,"Add half the length to the starting coordinate.",`The gap is ${2*a}. Starting at ${b} and moving ${a} puts Q at ${a+b}.`,[],["halfLine",a,b]):
 P(`A point is ${a} cm from each end of segment AB and lies on it. How long is AB in cm?`,2*a,"Join the two half-segments.",`Each half is ${a}, so AB measures ${2*a} cm.`,[],["halfLine",a])
 case "angleKinds":return t?
 P(`A reflex angle measures ${195+10*a}°. How big is the smaller turn between the same rays in degrees?`,165-10*a,"Make a full 360° turn.",`Subtract ${195+10*a}° from 360° to get ${165-10*a}°.`,[],["angleKinds",165-10*a,"short"]):
 P(`The turn from OA to OB is ${10*a+b}°. How many degrees does the other path around O cover?`,360-10*a-b,"Together both arcs form one full turn.",`360 − ${10*a+b} = ${360-10*a-b}.`,[],["angleKinds",10*a+b,"long"])
 case "turn":return t?
 P(`Four angles around a point are 76°, 91°, ${80+2*a}° and x°. Find x.`,113-2*a,"A full turn is 360°.",`Subtract the three given angles from 360°. The gap is ${113-2*a}°.`,[],["around",80+2*a]):
 P(`Two lines intersect. One angle is ${95+3*a}°. Find an adjacent angle in degrees.`,85-3*a,"Adjacent corners here make a straight line.",`180 − ${95+3*a} = ${85-3*a} degrees.`,[],["turn",95+3*a,"blank"])
 case "isos":return t?
 P(`A symmetric tent has two base angles of ${50+a}° each. Find the peak angle in degrees.`,80-2*a,"Keep both base angles in the total.",`180 − 2 × ${50+a} = ${80-2*a}.`,[],["isos",80-2*a,"blank"]):
 P(`An isosceles triangle has apex angle ${2*a+20}°. Find a base angle in degrees.`,80-a,"Divide the leftover turn equally.",`(180 − ${2*a+20}) ÷ 2 = ${80-a}.`,[],["isos",2*a+20])
 case "tiles":return t?
 P(`A rectangular mat has area ${w*b} m² and width ${b} m. Find the perimeter in meters.`,2*(w+b),"Recover the length before walking the edge.",`Length is ${w*b} ÷ ${b} = ${w}. Both pairs of sides total ${2*(w+b)} m.`,[],["mat",w,b]):
 P(`A floor is ${w} by ${b} meters. How many 1 m² tiles cover it?`,w*b,"Count rows of tiles.",`${w} × ${b} = ${w*b} tiles.`,[],["tiles",w,b])
 case "shear":return t?
 P(`A parallelogram covers ${w*h} m² and its base is ${w} m. Find the perpendicular height in meters.`,h,"Divide area by base.",`${w*h} ÷ ${w} = ${h} m.`,[],["unknownHeight",w,h]):
 P(`A parallelogram has base ${w}, sloping side ${5*c} and height ${4*c}. Find the area.`,4*c*w,"Use the side at a right angle to the base.",`Area = ${w} × ${4*c} = ${4*c*w}.`,[[w*5*c,"slant"]],["shear",w,4*c,3*c])
 case "trap":return t?
 P(`A trapezoid has area ${(a+b)*h}, height ${h} and one base ${2*a}. Find the other parallel base.`,2*b,"Double the area, divide by height, then remove the known base.",`The two bases sum to ${2*n}. Subtract ${2*a} to get ${2*b}.`,[],["unknownBase",2*a,2*b,h]):
 P(`Parallel bases are ${w} and ${a+1}. Their perpendicular distance is ${h}. Find the trapezoid’s area.`,(w+a+1)*h/2,"Multiply the average base by the height.",`(${w} + ${a+1}) × ${h} ÷ 2 = ${(w+a+1)*h/2}.`,[[h*(w+a+1),"twoCopies"]],["trap",w,a+1,h])
 case "frame":return t?
 P(`A ${w} by ${b+4} sign has a centered opening ${a} by ${b}. How much trim is needed for the outer and inner edges together?`,2*(w+a+2*b+4),"Walk around the opening too.",`Outer ${2*(w+b+4)} plus inner ${2*n} gives ${2*(w+a+2*b+4)}.`,[[2*(w+b+4),"opening"]],["frame",w,b+4,a,b,1]):
 P(`Cut a ${a} by ${b} corner from a ${w} by ${b+4} floor. What area remains?`,w*(b+4)-a*b,"Imagine filling in the corner.",`${w*(b+4)} − ${a*b} = ${w*(b+4)-a*b}.`,[],["frame",w,b+4,a,b,0])
 case "house":return t?
 P(`A ${w} by ${b+3} wall and triangular roof of base ${w} and height ${h} have a ${a} by 2 window. Find the painted area.`,w*(b+3+h/2)-2*a,"Add roof area and subtract the window.",`${w*(b+3)} + ${w*h/2} − ${2*a} = ${w*(b+3+h/2)-2*a}.`,[],["house",w,b+3,h,a]):
 P(`A facade is ${w} wide. Its walls rise ${b} and the roof rises another ${h}. Find the combined area of the rectangle and triangular roof.`,w*(b+h/2),"The roof fits half its box.",`${w*b} + ${w*h/2} = ${w*(b+h/2)}.`,[],["house",w,b,h,0])
 case "arch":return t?
 P(`A semicircle is cut inward on a short side of a ${3*r} by ${2*r} card. Find the new perimeter using π = 3.14.`,+(r*11.14).toFixed(2),"Use the three straight edges and the half arc.",`${8*r} + 3.14 × ${r} = ${+(11.14*r).toFixed(2)}.`,[],["arch",3*r,2*r,1]):
 P(`Add a semicircle of diameter ${2*r} to the short end of a ${3*r} by ${2*r} sign. Find its area using π = 3.14.`,+(7.57*r*r).toFixed(2),"Only half a disk is added.",`${6*r*r} + 3.14 × ${r}² ÷ 2 = ${+(7.57*r*r).toFixed(2)}.`,[],["arch",3*r,2*r,0])
 case "pyth":return t?
 P(`A ${5*a} m ladder reaches ${4*a} m up a wall. How far from the wall is its base in meters?`,3*a,"Subtract the known leg’s square.",`√(${5*a}² − ${4*a}²) = ${3*a}.`,[],["pyth",3*a,4*a,"run"]):
 P(`A rectangular screen has width ${4*a} cm and height ${3*a} cm. Find its diagonal in cm.`,5*a,"Add the leg squares and take a square root.",`√(${4*a}² + ${3*a}²) = ${5*a}.`,[[7*a,"legs"]],["pyth",4*a,3*a])
 case "trigRatio":return t?
 P(`A right triangle has an acute angle with cosine 4/5 and hypotenuse ${5*a}. Find the opposite leg.`,3*a,"Use the 3, 4, 5 triangle or the Pythagorean theorem.",`Adjacent = ${4*a}. The missing leg is √(${5*a}² − ${4*a}²) = ${3*a}.`,[],["trigRatio",4*a,3*a,"legs"]):
 P(`The tangent of a ramp’s angle is 3/4. Its run is ${4*a} m. Find the rise in meters.`,3*a,"The run represents four shares.",`${4*a} × 3/4 = ${3*a}.`,[],["trigRatio",4*a,3*a,"rise"])
 case "angleChase":return t?
 P(`The two internal base bisectors of a triangle form an angle of ${110+a}° between the rays to the base vertices. Find the apex angle in degrees.`,40+2*a,"Undo 90° plus half the apex.",`2 × (${110+a} − 90) = ${40+2*a}.`,[],["angleChase",40+2*a,"blank"]):
 P(`The apex is ${40+2*a}°. Internal base bisectors meet at O. Find the angle at O between the rays to the base vertices, in degrees.`,110+a,"The two small base angles share half the remaining total.",`90 + ${40+2*a} ÷ 2 = ${110+a}.`,[[70-a,"bisector"]],["angleChase",40+2*a])
 case "gridArea":return t?
 P(`A triangle’s base runs from (−${a}, 2) to (${a}, 2). The top is on x = 0 and the area is ${a*b}. Find the top y-coordinate.`,2+b,"Double the area, divide by the base and go above y = 2.",`Height = ${2*a*b} ÷ ${2*a} = ${b}, so y = ${2+b}.`,[],["peakY",a,b]):
 P(`A triangle has vertices (1, 2), (${1+2*a}, 2) and (${a+1}, ${b+2}). Find its area.`,a*b,"The baseline is two units above the axis.",`Base ${2*a} and height ${b} give ${a*b}.`,[[a*(b+2),"coord"]],["gridArea",2*a,b,2])
 case "baseRatio":return t?
 P(`A segment from the apex splits a triangle into areas ${a*c} and ${(a+1)*c}. The whole base is ${2*a+1}. Find the shorter part.`,a,"Base lengths follow the same ratio as the areas.",`Divide each area by ${c}. The two bases are ${a} and ${a+1}.`,[],["reverseSplit",a,c]):
 P(`A line from the apex divides a base in the ratio ${a} to ${b}. Total area is ${n*r}. Find the part corresponding to ${a}.`,a*r,"Add the two base shares first.",`${n*r} ÷ ${n} × ${a} = ${a*r}.`,[],["baseRatio",a,b,n*r])
 case "bands":return t?
 P(`Parallel cuts split a triangle into ${r} equal-height strips. Its area is ${r*r*b}. Find the area of the strip along the base.`,(2*r-1)*b,"Subtract the next smaller similar triangle.",`(${r}² − ${r-1}²) × ${b} = ${(2*r-1)*b}.`,[],["stripAreas",r,r*r*b]):
 P(`A triangle of area ${9*a} has three equal-height strips parallel to its base. Find the area of the bottom strip.`,5*a,"Subtract the top four ninths.",`The strips take 1, 3 and 5 shares of ${a}, so the bottom takes ${5*a}.`,[[3*a,"bands"]],["stripAreas",3,9*a])
 case "garden":return t?
 P(`A triangular field has base ${4*a} and height ${2*b}. A rectangle rests on its base with the other corners on the two sloping sides. What is its maximum area?`,2*a*b,"Half the height leaves half the base.",`The maximum is half the triangle’s area, or ${2*a} × ${b} = ${2*a*b}.`,[],["largest",4*a,2*b]):
 P(`In a triangle of width ${3*a} and height ${3*b}, a rectangle rests on the base and touches both sides at height ${b}. What is its area?`,2*a*b,"The smaller top triangle retains two thirds of the original height.",`Width = ${2*a}. Multiply by ${b} to get ${2*a*b}.`,[],["garden",3*a,3*b,b])
 case "cornerCuts":return t?
 P(`One point lies on each side of a square of side ${2*a}. Each point is ${a-1} from the preceding corner going clockwise. Join the four points. Find the area inside.`,2*a*a+2,"The four removed right triangles have the same legs.",`${2*a}² − 2 × ${a-1} × ${a+1} = ${2*a*a+2}.`,[],["cornerCuts",2*a,a-1]):
 P(`A square of side ${2*a} has the midpoints of successive sides joined. Find the area inside this diamond.`,2*a*a,"Take out four matching right triangles.",`${2*a}² − 4 × ${a}² ÷ 2 = ${2*a*a}.`,[],["cornerCuts",2*a,a])
 case "lens":return t?
 P(`In a square of side ${2*a}, draw quarter-disks of radius ${2*a} from opposite corners. The region covered exactly once has area ${8*a*a} − kπ. Find k.`,2*a*a,"Remove the lens from one square.",`Exactly once = twice the square minus both quarter-disks. The π coefficient is 2 × ${a*a} = ${2*a*a}.`,[],["lens",2*a,"outer"]):
 P(`Two quarter-disks of radius ${2*a} fill a square of side ${2*a} from opposite corners. Their overlap is kπ − ${4*a*a}. Find k.`,2*a*a,"First add both sector areas.",`The two quarter-disks contribute 2 × ${a*a}π. Thus k = ${2*a*a}.`,[],["lens",2*a])
 case "butterfly":return t?
 P(`In a trapezoid with crossing diagonals, the two base triangles have areas ${a*a} and ${(a+2)**2}. What is the entire area?`,(2*a+2)**2,"Add both square roots, then square their sum.",`(${a} + ${a+2})² = ${(2*a+2)**2}.`,[],["butterfly",a,a+2]):
 P(`A trapezoid’s diagonals make base triangles of areas ${a*a} and ${(a+2)**2}. Find the area of a side triangle.`,a*(a+2),"The geometric mean gives either side triangle.",`√(${a*a} × ${(a+2)**2}) = ${a*(a+2)}.`,[[a*(a+2)+2,"mean"]],["butterfly",a,a+2])
 case "cevians":return t?
 P(`AD and BE meet at P. D divides BC in the ratio BD to DC of 1 to 2. E is the midpoint of AC. If ABC has area ${4*a}, find the area of APC.`,2*a,"The three area shares ABP, APC, BPC are 1, 2, 1.",`APC takes two of four parts, or ${2*a}.`,[],["cevians",4*a,true]):
 P(`AD and BE cross at P in ABC. BD to DC is 2 to 3 and AE to EC is 1 to 2. The field has area ${9*a}. Find the area of BPC.`,4*a,"Compare triangles sharing AP and then BP.",`ABP, APC and BPC take 2, 3 and 4 shares, so BPC takes 4 × ${a} = ${4*a}.`,[],["cevians",9*a])
 case "equivFrac":return t?
 P(`How many pieces of size 1/${n*b} make ${a}/${n} of a ribbon?`,a*b,"Use equal-size units.",`Each original piece becomes ${b} pieces, so you need ${a*b}.`):
 P(`Fill the missing numerator. ${a}/${n} = ?/${n*c+2*n}.`,a*(c+2),"Find the scale factor in the denominators.",`Scale both parts by ${c+2}. ${a} × ${c+2} = ${a*(c+2)}.`)
 case "minusFrac":return t?
 P(`A spool was partly used. After using 1/${n} more, ${a}/${2*n} remains. What fraction was there before?`,frac(a+2,2*n),"Undo the subtraction with matching pieces.",`Add ${a} and 2 pieces of size 1/${2*n} to get ${frac(a+2,2*n)}.`):
 P(`Subtract ${a+1}/${2*n} − 1/${n}.`,frac(a-1,2*n),"Make both fractions count the same unit.",`Take away two of the ${a+1} pieces. That leaves ${frac(a-1,2*n)}.`)
 case "rateUnit":return t?
 P(`${b} tickets cost $${b*a}. At that price, how many tickets can $${a*(b+2)} buy?`,b+2,"Find the price of one ticket first.",`One costs $${a}. Divide the budget by ${a} to get ${b+2}.`):
 P(`${a} notebooks cost $${a*b}. How much does one cost in dollars?`,b,"Share the whole price equally.",`${a*b} ÷ ${a} = ${b}.`)
 case "both":return t?
 P(`Two fees are $${a*b+c} plus $2 per visit, or $${c} plus $${a+2} per visit. After how many visits are they equal?`,b,"Compare starting fees and the difference per visit.",`The gap $${a*b} shrinks by $${a} per visit, closing in ${b} visits.`):
 P(`Solve ${a+2}x + ${c} = 2x + ${a*b+c}.`,b,"Remove two copies of x and the constant on the left.",`${a}x = ${a*b}, so x = ${b}.`)
 case "clear":return t?
 P(`Solve x/${a} + x/${2*a} = ${3*b}.`,2*a*b,"Multiply every term by the larger denominator.",`3x = ${6*a*b}, so x = ${2*a*b}.`):
 P(`Solve x/${a} + 3 = ${b+3}.`,a*b,"Subtract three before undoing the division.",`x/${a} = ${b}, so x = ${a*b}.`)
 case "models":return t?
 P(`A rectangle has perimeter ${4*a+2*b} and length ${b} more than its width. Find its area.`,a*n,"Use half of the perimeter to find the dimensions.",`Width ${a} and length ${n} give ${a*n} square units.`):
 P(`A rectangle has perimeter ${4*a+2*b}. Its length exceeds its width by ${b}. Find the width.`,a,"One length and one width use half the fence.",`(${2*a+b} − ${b}) ÷ 2 = ${a}.`)
 case "roots":return t?
 P(`Find the positive root of x² − ${b}x − ${a*n} = 0.`,n,"Find two factors of the constant with opposite signs.",`(x + ${a})(x − ${n}) = 0. The positive root is ${n}.`):
 P(`Find the smaller root of x² − ${2*a+b}x + ${a*n} = 0.`,a,"Find two numbers with the required sum and product.",`${a} and ${n} add to ${2*a+b} and multiply to ${a*n}.`)
 case "squareForm":return t?
 P(`What is the minimum value of x² − ${2*a}x + ${a*a+b}?`,b,"Complete the square and inspect the constant left over.",`The expression is (x − ${a})² + ${b}. Its minimum is ${b}.`):
 P(`What constant turns x² + ${2*a}x into a perfect square trinomial?`,a*a,"Halve the coefficient before squaring.",`Half of ${2*a} is ${a}, whose square is ${a*a}.`)
 case "translate":return t?
 P(`${a} lunches and a $${c} delivery fee cost $${a*b+c}. What would ${a+2} lunches with the same fee cost?`,a*b+c+2*b,"Find the cost of one more lunch.",`Each lunch is $${b}. Add $${2*b} to get $${a*b+c+2*b}.`):
 P(`A pack has ${a} equal-price pens plus a $${c} case. Total price is $${a*b+c}. Find the price of a pen.`,b,"Remove the cost of the case first.",`(${a*b+c} − ${c}) ÷ ${a} = ${b}.`)
 case "inequality":return t?
 P(`A van holds ${a+2} crates. How many vans are needed for ${(a+2)*b+1} crates?`,b+1,"A single leftover crate still needs a van.",`${b} full vans leave one crate. Use ${b+1} vans.`):
 P(`Admission costs $${c} plus $${r} per ride. With $${c+r*b+r-1}, how many complete rides can you afford?`,b,"Remove the entry fee, then round down.",`${b} rides fit. Another costs one dollar too much.`)
 case "factor":return t?
 P(`A rectangle has sides summing to ${2*a+b} and area ${a*n}. What is the difference of its sides?`,b,"Check factor pairs against the sum.",`The pair is ${a} and ${n}. The difference is ${b}.`):
 P(`A rectangular field has area ${a*n} and perimeter ${2*(2*a+b)}. Find the longer side.`,n,"Side lengths multiply to the area and add to half the perimeter.",`The factors ${a} and ${n} add to ${2*a+b}. The larger is ${n}.`)
 case "vieta":return t?
 P(`The roots of x² − ${2*a+b}x + ${a*n} = 0 are u and v. Find (u − v)².`,b*b,"Expand the square using the sum and product.",`(${2*a+b})² − 4 × ${a*n} = ${b*b}.`):
 P(`The roots of x² − ${2*a+b}x + ${a*n} = 0 are u and v. Find u² + v².`,a*a+n*n,"Remove both cross terms from the squared sum.",`(${2*a+b})² − 2 × ${a*n} = ${a*a+n*n}.`)
 case "sequence":return t?
 P(`A growing design starts at ${a} tiles and doubles each step. How many tiles are in design ${c+2}?`,a*2**(c+1),"Count how many times it has doubled.",`${a} × 2^${c+1} = ${a*2**(c+1)}.`):
 P(`Starting with ${a} seats in row 1, add ${b} each row. How many seats are in row ${r}?`,a+(r-1)*b,"Count the gaps between rows.",`${a} + ${r-1} × ${b} = ${a+(r-1)*b}.`)
 case "prime":return t?
 P(`How many odd positive divisors does 2^${b} × 3^${a} × 5 have?`,2*(a+1),"An odd divisor cannot contain any factors of two.",`Choose 0 to ${a} threes and zero or one five. There are ${2*(a+1)} ways.`):
 P(`How many positive divisors does 2^${a} × 3^${c} have?`,(a+1)*(c+1),"Allow exponent zero for each prime.",`${a+1} × ${c+1} = ${(a+1)*(c+1)} choices.`)
 case "gcd":return t?
 P(`A floor is ${a*b} by ${a*(b+1)} cm. How many of the largest identical square tiles cover it exactly in rows?`,b*(b+1),"First find the largest possible tile side.",`The greatest common divisor is ${a}. A ${b} by ${b+1} array takes ${b*(b+1)} tiles.`):
 P(`Make the largest possible number of identical packs from ${a*b} pencils and ${a*(b+1)} pens, using all of both. How many packs?`,a,"The answer divides both counts.",`The counts are ${a} times consecutive numbers, so their greatest common divisor is ${a}.`)
 case "lcm":return t?
 P(`Signals repeat every ${2*a} and ${3*a} seconds. Starting together at time 0, when is the third positive coincidence?`,18*a,"Find one shared cycle before counting three.",`One shared cycle is ${6*a} seconds. Three take ${18*a}.`):
 P(`Two bells sound every ${2*a} and ${3*a} minutes. If they ring together now, how many minutes until they next coincide?`,6*a,"Use the first positive common multiple.",`Three short periods or two long ones give ${6*a}.`)
 case "residue":return t?
 P(`A number leaves remainder ${a} when divided by ${r}. Find the remainder of its square on division by ${r}.`,a*a%r,"Replace the number by its remainder before squaring.",`${a}² = ${a*a}, which leaves ${a*a%r} modulo ${r}.`):
 P(`Starting at 0 on a wheel of ${r} stops, where do ${r*b+c} steps end? Stops are numbered 0 through ${r-1}.`,c%r,"Remove complete turns.",`Divide by ${r} and keep the remainder, ${c%r}.`)
 case "conditional":return t?
 P(`A group has ${a+10} readers. Of its 10 writers, ${a-1} are readers. A random writer is chosen. What percent chance do they have of not being a reader?`,(11-a)*10,"Only the ten writers can be chosen.",`${11-a} of 10 writers are outside the overlap, giving ${(11-a)*10}%.`):
 P(`Of 30 students, 20 play tennis and ${a} play both tennis and chess. A random tennis player is chosen. What percent chance do they play chess?`,a*5,"Which 20 students are eligible?",`${a} out of 20 is ${5*a}%.`,[[a*100/30,"sampleSpace"]])
 case "expected":return t?
 P(`A four-sector fair spinner pays 0, 0, ${4*b} or ${4*a}. It costs ${b} points to play. Find the expected net gain.`,a,"Find the mean payout before subtracting the cost.",`Mean ${n} minus cost ${b} gives ${a}.`):
 P(`A fair coin pays ${2*a} points for heads and ${2*b} for tails. Find the expected payout.`,n,"Each outcome has weight one half.",`(${2*a} + ${2*b}) ÷ 2 = ${n}.`)
 case "backsolve":return t?
 P(`A positive integer times its successor gives ${a*(a+1)}. Find the larger number.`,a+1,"Test neighbors near the square root.",`${a} × ${a+1} fits. The larger integer is ${a+1}.`):
 P(`A mystery number is multiplied by ${b} and then increased by ${c}. The result is ${a*b+c}. Which choice works?`,a,"Substitute a middle choice to see which direction to go.",`${a} × ${b} + ${c} = ${a*b+c}.`)
 case "estimate":return t?
 P(`Find the smallest integer strictly greater than √${r*r-c}.`,r,"Look for a perfect square just above the radicand.",`${(r-1)**2} < ${r*r-c} < ${r*r}. The upper side is ${r}.`):
 P(`A square has area ${r*r+c}. What is the greatest whole number below its side length?`,r,"Bracket the area by consecutive squares.",`${r*r} < ${r*r+c} < ${(r+1)**2}. The lower side is ${r}.`)
 default:throw Error("Missing practice for "+k)
 }
}

export function additionalProblem(l,n,mode,rng,shuffle){
 if(!additions[l.topic]||mode==="recall")return
 const a=2+Math.floor(rng()*10),b=3+Math.floor(rng()*11),c=1+Math.floor(rng()*4)
 const {value,wrong,...p}=generate(l.topic,a,b,c,mode==="stretch"||mode==="challenge")
 const answer=String(value)
 const patterns=wrong.filter(([v])=>v!==value)
 if(!l.id.startsWith("amc-8")){
  const fraction=l.topic==="minusFrac"
  return {...p,question:p.question+(fraction?" Give a fraction or whole number.":""),answer,patterns,fraction,numeric:!fraction,exact:true}
 }
 const pool=new Set([value,...patterns.map(x=>x[0]).filter(Number.isInteger)])
 for(let d=1;pool.size<5;d++){
  if(value-d>=0)pool.add(value-d)
  if(pool.size<5)pool.add(value+d)
 }
 const options=shuffle([...pool].map(String),rng)
 return {...p,answer,patterns,options}
}
