import {additions} from "./catalog.js"

// Direct manipulation for geometry. The picture, feedback and target use
// the same values. A changed value never changes the original lesson.
export function extraActivity(topic,n,{slider,match,mark,order,shade,mix}){
 if(!additions[topic])return
 const a=2+n%4,b=3+(n+2)%5,c=1+n%3,w=a+7,r=2*a+2
 const s=String
 const dial=(prompt,label,min,max,x,read,hint,solution,draw,unit="")=>
  slider(prompt,label,min,max,x,v=>unit==="degrees"?10*v+"°":v+unit,read,hint,solution,{draw})
 const grouping=(prompt,rows,hint,explain)=>match(prompt,rows.map(([x,y])=>[s(x),s(y)]),hint,explain)
 const choose=(prompt,yes,no,hint,solution)=>mark(prompt,mix([...yes,...no]).map(String),v=>yes.map(String).includes(v),hint,solution,2)
 switch(topic){
 case "rays":return dial(`Put M halfway between A at 0 and B at ${2*b}.`,"Position of M",0,2*b,b,v=>`AM = ${v}   ·   MB = ${2*b-v}`,"Make the two lengths equal.",`Half of ${2*b} is ${b}, so each segment measures ${b}.`,v=>["rays",2*b,v])
 case "angleKinds":{
  const small=50+10*a
  return dial(`Set the short turn so that the reflex turn measures ${360-small}°. Each tick is 10°.`,"Short turn",1,17,small/10,v=>`Short ${10*v}°   ·   Reflex ${360-10*v}°`,"Together both turns make 360°.",`Subtract ${360-small}° from 360° to get ${small}°.`,v=>["angleKinds",10*v],"degrees")
 }
 case "turn":{
  const x=3+a
  return dial(`Make the top angle ${180-10*x}° by rotating the crossing line in 10° steps.`,"Right corner",2,16,x,v=>`Right ${v*10}°   ·   Top ${180-10*v}°`,"Adjacent angles add up to 180°.",`The right corner takes ${10*x}°. The opposite corners match in pairs.`,v=>["turn",10*v],"degrees")
 }
 case "isos":return dial(`Shape the roof so each base angle measures ${90-5*a}°. Each step adds 10° at the peak.`,"Peak",2,13,a,v=>`Peak ${v*10}°   ·   Each base ${90-5*v}°`,"Take two base angles out of 180°.",`The peak is ${10*a}°. Symmetry accounts for both equal angles.`,v=>["isos",10*v],"degrees")
 case "tiles":return dial(`A room is ${w} m long. Choose its width to use exactly ${2*(w+b)} m of edging.`,"Width",1,10,b,v=>`Floor ${v*w} m²   ·   Trim ${2*(w+v)} m`,"Remove the two long walls, then halve what is left.",`Each short wall needs ${b} m. The floor covers ${w*b} m².`,v=>["tiles",w,v]," m")
 case "shear":return dial(`Fit a parallelogram of area ${w*b} on a base of ${w}. The top edge stays 3 units to the right.`,"Vertical height",1,9,b,v=>`Area ${w*v}   ·   Sloping side ≈ ${+Math.hypot(3,v).toFixed(2)}`,"Ignore the sideways shift. Divide the area by the base.",`The required perpendicular height is ${w*b} ÷ ${w} = ${b}.`,v=>["shear",w,v,3])
 case "trap":return dial(`A trapezoid has bottom base ${w} and height 4. Make its area ${2*(w+a)}.`,"Top base",1,w-1,a,v=>`Mean width ${(w+v)/2}   ·   Area ${2*(w+v)}`,"Double the area and divide by 4 to find the sum of the bases.",`The sum must be ${w+a}. Subtract ${w} for a top of ${a}.`,v=>["trap",w,v,4])
 case "frame":return dial(`Cut a notch 2 units wide into the middle of a ${w} by 8 rectangle. Make its perimeter ${2*(w+8+b)}.`,"Depth",0,7,b,v=>`Area ${w*8-2*v}   ·   Perimeter ${2*(w+8+v)}`,"The old horizontal edge is replaced. Each unit of depth adds two vertical edges.",`Two new edges of ${b} increase the perimeter by ${2*b}.`,v=>["frame",w,8,2,v,2])
 case "house":return dial(`A wall is ${r} wide and 5 high. The window takes 4 square units. Set the roof rise to paint ${5*r-4+r*a/2} square units.`,"Roof rise",1,8,a,v=>`Roof ${r*v/2}   ·   Paint ${r*(5+v/2)-4}`,"Subtract the painted part of the wall before finding the triangle’s height.",`A rise of ${a} adds ${r*a/2} square units above the wall.`,v=>["house",r,5,v,2])
 case "arch":return dial(`Set the radius so the semicircular cap and a 12-unit-long sign have ${24+2*b} units of straight edge in total.`,"Radius",1,9,b,v=>`Straight edges ${24+2*v}   ·   Curved edge ${v}π`,"Only one vertical diameter belongs to the outside.",`The straight end measures ${2*b}, so the radius must be ${b}. The curved arc adds ${b}π.`,v=>["arch",12,2*v,0])
 case "pyth":return dial(`A ladder rests ${3*c} m from a wall. Choose the vertical reach that makes the ladder ${5*c} m long.`,"Reach",1,14,4*c,v=>`Length ≈ ${+Math.hypot(v,3*c).toFixed(2)} m`,"Take the square root of the difference of the two known squares.",`${5*c}² − ${3*c}² = ${16*c*c}. The reach is ${4*c} m.`,v=>["pyth",3*c,v]," m")
 case "trigRatio":return dial(`The ramp needs a rise of 1 for every ${c+1} across. Set the rise over a run of ${(c+1)*a}.`,"Rise",1,8,a,v=>`Tangent = ${v}/${(c+1)*a}`,"How many groups of the given run fit?",`Both legs are scaled by ${a}. The rise is ${a}.`,v=>["trigRatio",(c+1)*a,v])
 case "angleChase":return dial(`Set the peak so the internal base bisectors form an angle of ${90+5*b}° at O. Each step is 10°.`,"Peak angle",2,14,b,v=>`Peak ${10*v}°   ·   ∠BOC ${90+5*v}°`,"Double what is left above 90°.",`Twice ${5*b}° gives a peak of ${10*b}°.`,v=>["angleChase",10*v],"degrees")
 case "gridArea":return dial(`The base goes from (1, 2) to (${1+r}, 2). Raise the peak until the area is ${r*b/2}.`,"Peak y",3,11,2+b,v=>`Height ${v-2}   ·   Area ${(v-2)*r/2}`,"Twice the area divided by the base gives the gap above y = 2.",`Height ${b} puts the peak at y = ${b+2}.`,v=>["gridArea",r,v-2,2])
 case "baseRatio":return dial(`Divide a triangular field of area ${w*b} on a base ${w} units long. Give the left plot area ${b*a}.`,"Left base",1,w-1,a,v=>`Left area ${v*b}   ·   Right area ${(w-v)*b}`,"Divide the total area by the base to find the area per unit.",`Each base unit carries ${b} square units. The first ${a} give ${b*a}.`,v=>["baseRatio",v,w-v,w*b])
 case "bands":return dial(`A triangular sail has area ${9*b}. Keep eight ninths below a horizontal seam. Move in thirds of a height, starting from the tip.`,"Thirds from tip",1,3,1,v=>`Above ${b*v*v}   ·   Below ${b*(9-v*v)}`,"The tip must take one ninth, so look for its square root.",`One third of the height gives one ninth of the area. The lower part has area ${8*b}.`,v=>["bands",v,9*b])
 case "garden":return dial(`A tent is ${4*b} wide and 8 high. Set the height of the largest rectangular opening with both upper corners touching the roof.`,"Height",1,7,4,v=>`Width ${b*(8-v)/2}   ·   Area ${v*b*(8-v)/2}`,"Try matching the used and unused height.",`At height 4, the width is ${2*b}. The rectangle covers ${8*b}, half the triangular tent.`,v=>["garden",4*b,8,v])
 case "cornerCuts":return dial(`Mark each side of a square of side ${r} the same distance clockwise from its corner. Make the inner square as small as possible.`,"Distance",0,r-1,r/2,v=>`Four cuts ${2*v*(r-v)}   ·   Inside ${r*r-2*v*(r-v)}`,"Make each corner triangle as large as possible.",`The cut points are midpoints. They leave half the square, or ${r*r/2} square units.`,v=>["cornerCuts",r,v])
 case "lens":return dial(`Two opposite sprinklers each reach the whole side of a square. Make the combined quarter-disk areas, before removing overlap, equal ${2*a*a}π.`,"Side length",2,12,2*a,v=>`Two sectors ${v*v/2}π   ·   Lawn ${v*v}`,"Together the two sectors make half a disk.",`The side is ${2*a}. Subtract the lawn once to get ${2*a*a}π − ${4*a*a}.`,v=>["lens",v])
 case "butterfly":return dial(`In this trapezoid the top triangle has area ${a*a}. Set the base ratio so each side triangle has area ${a*a*c*2}.`,"Base ratio",1,7,c*2,v=>`Side ${a*a*v}   ·   Bottom ${a*a*v*v}`,"Side area scales with the ratio. Bottom area scales with its square.",`The length factor is ${2*c}. The lower area is ${4*a*a*c*c}.`,v=>["butterfly",a,a*v])
 case "cevians":return {...grouping(`AD and BE meet at P. BD to DC is 2 to 3 and AE to EC is 1 to 2. Match each region to its area for a field of area ${9*b}.`,
  [["ABP",2*b],["APC",3*b],["BPC",4*b]],"Use the ratios along each path to get shares 2, 3 and 4.",`Nine shares give ${b} each. The regions take ${2*b}, ${3*b} and ${4*b}.`),picture:["cevians",9*b]}
 case "translate":return order(`Put the solution steps in order. A bill for ${a} lunches plus a $${c} fee is $${a*b+c}.`,
  [`Remove $${c}`,`Divide $${a*b} by ${a}`,`Check ${a} × $${b} + $${c}`],"The fee is charged just once.",`Lunches alone cost $${a*b}. Each one is $${b}.`)
 case "inequality":return choose(`You have $${a*b+c} in total. Entry costs $${c} and each ride is $${a}. Select every affordable ride count shown.`,[b-2,b-1,b],[b+1,b+2,b+3],"Reserve the fee first.",`The remaining $${a*b} buys at most ${b} rides.`)
 case "factor":return grouping(`Match each pair of rectangle sides to its area. Each length is in meters.`,[1,2,3].map(k=>[`${k} by ${w-k}`,`${k*(w-k)} m²`]),"Multiply the two sides.",`The pairs have equal side sums of ${w} but give different areas.`)
 case "vieta":return grouping(`For roots u and v of x² − ${a+1}x + ${a} = 0, match each expression to its value.`,[["u + v",a+1],["uv",a],["u² + v²",a*a+1]],"The sum is the negative of the linear coefficient.",`Roots 1 and ${a} give sum ${a+1}, product ${a} and square sum ${a*a+1}.`)
 case "sequence":return order(`Rebuild the growing sequence with step size ${b}.`,[a,a+b,a+2*b,a+3*b].map(s),"Find the smallest term, then add the same jump.",`Three equal jumps carry ${a} to ${a+3*b}.`)
 case "prime":return choose(`Select every positive divisor of ${2**(a+1)} shown here.`,[1,2,2**a,2**(a+1)],[3,6],"The number contains only factors of two.",`Even 1 fits because 2⁰ = 1. A factor of three cannot fit into ${2**(a+1)}.`)
 case "gcd":return choose(`Select all shared divisors of ${6*a} and ${9*a} shown here.`,[1,a,3*a],[6*a,9*a,3*a+1],"A shared divisor divides the difference too.",`The greatest common divisor is ${3*a}. Its factors also work.`)
 case "lcm":return choose(`Select every time when bells ringing every ${2*b} and ${3*b} minutes sound together, starting together at zero.`,[6*b,12*b],[2*b,3*b,4*b,9*b],"A matching time contains both periods.",`Every multiple of ${6*b} minutes is a shared ring.`)
 case "residue":return grouping(`Match the numbers to their remainders modulo ${w}.`,[1,2,3].map(k=>[k*w+k,k]),"Take out whole groups.",`Remove ${w}, ${2*w} and ${3*w}, respectively.`)
 case "conditional":return shade(`Of ${3*a} campers, ${2*a} play chess and ${a} of those also sing. This grid shows just the chess players. Shade the singers among them.`,2,a,a,"Use the overlap within the selected group.",`${a} of ${2*a} is one half. Campers outside chess are excluded.`)
 case "expected":return grouping(`Each spinner has two equal sectors. Match its payouts to the expected value.`,[1,2,3].map(k=>[`0 or ${2*(k+a)}`,a+k]),"Average the two equally likely outcomes.",`Zero is an outcome. Each mean is half the nonzero prize.`)
 case "backsolve":return grouping(`Test the candidates in ${a}x + ${b}. Match each input to its output.`,[1,2,3].map(k=>[`x = ${k}`,k*a+b]),"Multiply first, then add.",`An increase of one in x raises the result by ${a}.`)
 case "estimate":return choose(`Which numbers have square roots strictly between ${b} and ${b+1}?`,[b*b+1,b*b+3],[b*b-1,b*b,(b+1)**2,(b+1)**2+1],"Square both endpoints and leave them out.",`Look strictly between ${b*b} and ${(b+1)**2}.`)
 case "equivFrac":return shade(`Shade two thirds of the ${3*b} squares.`,3,b,2*b,"Each row is one third of the whole.",`Two rows take ${2*b} of ${3*b} squares.`)
 case "minusFrac":return shade(`Start with three quarters of a tray and take one half of the full tray away. Shade what remains in this tray of ${4*a} squares.`,4,a,a,"Translate one half into quarters.",`Three quarters minus two quarters leaves a quarter, or ${a} squares.`)
 case "rateUnit":return grouping(`A drink costs $${b}. Match each number of drinks to the total price.`,[2,3,4].map(k=>[k+" drinks","$"+k*b]),"Repeat the unit price once per cup.",`Each additional drink adds exactly $${b}.`)
 case "both":return order(`Solve ${a+1}x + ${c} = x + ${a*b+c}. Arrange the steps starting by collecting the x terms.`,
 ["Subtract x",`Subtract ${c}`,`Divide by ${a}`,`Check x = ${b}`],"Remove the same unknown from both sides first.",`After subtracting x and ${c}, the balance reads ${a}x = ${a*b}.`)
 case "clear":return order(`Clear the fraction first, then solve x/${a} + ${b} = ${b+c}.`,
 [`Multiply by ${a}`,`Write x + ${a*b} = ${a*(b+c)}`,`Subtract ${a*b}`,`Check x = ${a*c}`],"The multiplier reaches every term.",`The constant becomes ${a*b}, leaving x = ${a*c}.`)
 case "models":return grouping(`All rectangles have perimeter ${4*w}. Match each width to its length.`,[a,a+1,a+2].map(k=>["Width "+k,"Length "+(2*w-k)]),"Each pair adds to half the perimeter.",`Subtract each width from ${2*w} to find its matching length.`)
 case "roots":return choose(`Select all the roots of (x − ${a})(x − ${a+b}) = 0.`,[a,a+b],["−"+a,"−"+(a+b),0,2*a+b],"Either factor can vanish.",`The two roots are ${a} and ${a+b}.`)
 case "squareForm":return grouping(`Match x² + bx to the constant that completes its square.`,[a,a+1,a+2].map(k=>[`x² + ${2*k}x`,k*k]),"Halve each coefficient and square it.",`For example, half of ${2*a} is ${a}. Its square is ${a*a}.`)
 default:throw Error("Missing investigation for "+topic)
 }
}
