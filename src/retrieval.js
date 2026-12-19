import {jInfo,juniorTopic} from "./junior/outline.js"
import {sections,sectionOf,modelInfo} from "./geometry/outline.js"
import {moves} from "./steps.js"
import {experimentFor} from "./experiment.js"
import {issueFor,clues} from "./misconceptions.js"

// A named subject is strong evidence for switching lessons. An operation, a
// number, or a pronoun by itself isn't. Keep these distinct from paragraph search.
const names={
 ...Object.fromEntries(Object.values(jInfo).map(s=>[s.topic,s.alias])),
 translate:/\b(?:booking fee|word equation|translate a story)\b/,
 inequality:/\b(?:inequalit(?:y|ies)|upper bound|budget limit)\b/,
 factor:/\b(?:factor a quadratic|factoring|factor pairs?)\b/,
 vieta:/\b(?:vieta\w*|sum of (?:the )?roots|product of (?:the )?roots)\b/,
 sequence:/\b(?:(?:arithmetic|geometric) sequence|nth term|common difference)\b/,
 prime:/\b(?:prime (?:factors?|factorization)|number of divisors)\b/,
 gcd:/\b(?:greatest common (?:factor|divisor)|gcd|gcf|highest common factor)\b/,
 lcm:/\b(?:least common multiple|lowest common multiple|lcm)\b/,
 residue:/\b(?:remainders?|modulo|modular arithmetic)\b/,
 angleChase:/\b(?:angle bisectors?|incenter|incentre|bisect an angle)\b/,
 gridArea:/\b(?:coordinate geometry|area from coordinates|grid points?)\b/,
 baseRatio:/\b(?:area ratios?|same altitude|shared height|common altitude)\b/,
 bands:/\b(?:parallel strips?|equal.height strips?)\b/,
 garden:/\b(?:inscribed rectangle|garden inside|rectangular garden)\b/,
 cornerCuts:/\b(?:corner cuts|tilted (?:square|mosaic))\b/,
 lens:/\b(?:overlapping (?:circles|quarter.disks|sprinklers)|sprinklers|lens)\b/,
 butterfly:/\b(?:butterfly|trapezoid diagonals|diagonals of a trapezoid)\b/,
 cevians:/\b(?:cevians?|centroid)\b/,
 conditional:/\b(?:conditional probability|restricted sample space)\b/,
 expected:/\b(?:expected (?:gain|payoff|value)|expectation)\b/,
 backsolve:/\b(?:backsolv\w*|working backwards?|substitute choices)\b/,
 estimate:/\b(?:estimat\w*|neighboring squares|bounds for square roots)\b/,
 equivFrac:/\b(?:equivalent fractions?|simplifying fractions?)\b/,
 minusFrac:/\b(?:subtract(?:ing)? fractions?|fraction subtraction)\b/,
 rateUnit:/\b(?:unit rates?|unit prices?|per serving)\b/,
 both:/\b(?:unknowns? on both sides|variables? on both sides)\b/,
 clear:/\b(?:clearing denominators|clear the denominators?|fractional equations?)\b/,
 models:/\b(?:rectangle perimeter|fence equation|perimeter of a rectangle)\b/,
 rays:/\b(?:rays?|line segments?|endpoints?|midpoint)\b/,
 angleKinds:/\b(?:reflex|acute|obtuse|vertex of an angle|naming angles?)\b/,
 turn:/\b(?:vertical angles?|opposite angles?|complementary angles?|intersecting lines?)\b/,
 isos:/\b(?:isosceles|base angles?)\b/,tiles:/\b(?:perimeter|rectangular area|floor tiles)\b/,
 shear:/\b(?:parallelogram|perpendicular height|slanted side)\b/,trap:/\b(?:trapezoids?|trapezium)\b/,
 frame:/\b(?:l.shaped|frames?|missing corners?)\b/,house:/\b(?:house front|roof area|composite shapes?)\b/,
 arch:/\b(?:semicircles?|semicircular arc|shared edges?)\b/,pyth:/\b(?:pythagor\w*|hypotenuse|diagonal length)\b/,
 trigRatio:/\b(?:sine|cosine|tangent|trigonometry|trig ratios?)\b/,
 roots:/\b(?:quadratic roots?|factoring|zero.product)\b/,squareForm:/\b(?:completing (?:a |the )?square|complete the square)\b/,
 slope:/\b(?:position[ -]time|position (?:graph|curve)|cart revers|instantaneous velocity|derivative of position)/,
 signed:/\b(?:displacement|signed area|distance traveled)\b/,
 vary:/\b(?:varying acceleration|time.dependent acceleration|acceleration (?:grows|graph))\b/,
 flight:/\b(?:projectiles?(?: motion)?|trajectory|launch angle|flight time|horizontal launch)\b/,
 ramp:/\b(?:inclines?|inclined plane|ramps?)\b/,grip:/\b(?:friction|static limit|sliding crate)\b/,
 pulley:/\b(?:pulleys?|atwood|rope tension)\b/,drag:/\b(?:terminal (?:velocity|speed)|linear drag|air resistance)\b/,
 orbit:/\b(?:orbit(?:s|al|ing)?|satellites?)\b/,work:/\b(?:work.energy|force.position|work done|work under)\b/,
 well:/\b(?:potential well|potential energy (?:graph|curve))\b/,watts:/\b(?:watts?|average power|motor power|power over time)\b/,
 impulse:/\b(?:impulse|change in momentum|force.time)\b/,crash:/\b(?:linear momentum|inelastic collision|carts? (?:stick|collid\w*))\b/,
 center:/\b(?:cent(?:er|re) of mass|balance point)\b/,angular:/\b(?:angular velocity|angular acceleration|angular displacement|arc length)\b/,
 torque:/\b(?:torque|levers?|moment arm)\b/,rod:/\b(?:moment of inertia|parallel.axis|uniform rod)\b/,
 roll:/\b(?:rolling|rolls? without slipping)\b/,spin:/\b(?:angular momentum|skater)\b/,impact:/\bturntables?\b/,
 spring:/\b(?:harmonic motion|spring constant|spring period|spring oscillation)\b/,
 pendulum:/\bpendul(?:um|ums|a)\b/,swing:/\b(?:spring energy|energy in (?:a )?spring)\b/,
 pairs:/\b(?:lunch(?:es)?|sandwich(?:es)?|drinks?|meal deal|multiplication principle|product rule for counting)\b/,
 routes:/\b(?:roads?|routes?|journeys?|route counting)\b/,teams:/\b(?:unordered pairs?|helpers?|captain|combinations?|permutations?|committees?)\b/,
 banana:/\b(?:banana|repeated letters?|identical letters?|repeated permutations?)\b/,
 zero:/\b(?:leading zero|even numbers?|three.digit)\b/,gaps:/\b(?:gap method|nonadjacent|separate gaps?)\b/,
 block:/\b(?:block method|bundl\w*|adjacent books?|books? together)\b/,
 seating:/\b(?:circular (?:order|arrangement|permutation|seating)\w*|round table|seating)\b/,
 exclude:/\b(?:codes?|complement method)\b/,sets:/\b(?:inclusion.exclusion|venn diagrams?|set union|intersections?|overlap)\b/,
 chance:/\b(?:probabilit\w*|coin toss|marbles?|at least one)\b/,bounds:/\b(?:minimum overlap|maximum overlap|smallest overlap|largest overlap)\b/,
 three:/\b(?:three (?:sets|clubs)|triple intersection)\b/,multiples:/\b(?:multiples of|divisibility|divisible by)\b/,
 cycle:/\b(?:last digit|units digit (?:of|cycle)|digit cycles?|cyclic powers)\b/,reverse:/\b(?:reversed? digits?|digit reversal|reversing digits?)\b/,
 clock:/\b(?:clocks?|hour hand|minute hand)\b/,chase:/\b(?:head start|chase|cyclists?|catch up|relative speed)\b/,
 tank:/\b(?:drain|pipes?|taps?|tank)\b/,notch:/\b(?:perimeter|notch|missing corner)\b/,
 midline:/\b(?:similar triangles?|midline|midpoints?|triangle scaling)\b/,sector:/\b(?:quarter.circle|quarter.disk|sectors?)\b/,
 cancel:/\b(?:telescoping (?:series|sum)|partial fractions?)\b/,chain:/\b(?:telescoping product|product that collapses|product cancellation)\b/,
 array:/\b(?:equal groups|bead array|arrays?)\b/,divideWhole:/\b(?:equal sharing|whole.number division|bags? of eight)\b/,
 order:/\b(?:order of operations|pemdas|bodmas)\b/,place:/\b(?:place value|hundredths digit)\b/,
 compare:/\b(?:compar(?:e|ing) decimals?|larger decimal)\b/,round:/\b(?:rounding|round (?:up|down|to)|nearest hundredth)\b/,
 add:/\b(?:adding decimals?|decimal addition)\b/,decprod:/\b(?:multiply(?:ing)? decimals?|decimal multiplication)\b/,
 divideDecimal:/\b(?:divid(?:e|ing) (?:by )?(?:a )?decimals?|decimal division)\b/,
 parts:/\b(?:common denominator|add(?:ing)? fractions?|fraction addition)\b/,
 product:/\b(?:fraction of a fraction|multiply(?:ing)? fractions?|fraction multiplication)\b/,
 divideFrac:/\b(?:reciprocal|divid(?:e|ing) (?:by )?(?:a )?fractions?|fraction division)\b/,
 ratio:/\b(?:ratios?|proportions?)\b/,ratioTotal:/\b(?:ratio (?:difference|total)|difference in parts)\b/,
 percent:/\b(?:percentage|percent|percentages)\b/,change:/\b(?:percent(?:age)? (?:increase|decrease|change)|rate of change)\b/,
 balance:/\b(?:linear equations?|solving equations?|equation balanced)\b/,
 brackets:/\b(?:brackets?|distributive property|negative sign)\b/,angles:/\b(?:straight line|straight angle|supplementary angles?)\b/,
 triangleAngles:/\b(?:triangle angles?|angles? (?:in|of) a triangle|exterior angle)\b/,
 triangle:/\b(?:area of (?:a )?triangle|triangle area|triangle height)\b/,
 circle:/\b(?:circle|circumference|radius|diameter)\b/,expand:/\b(?:binomials?|expan(?:sion|ding)|foil)\b/,
 vertex:/\b(?:vertex|parabolas?|quadratic\w*)\b/
}
const clean=s=>String(s??"").toLowerCase().replace(/[’‘]/g,"'").replace(/[−–]/g,"-").replace(/[?!.,;:]+$/g,"").replace(/\s+/g," ").trim()
const inWords=s=>" "+clean(s).replace(/[^\p{L}\p{N}]+/gu," ").trim()+" "
const keep=(...parts)=>[...new Set(parts.filter(x=>typeof x==="string"&&x.trim()).map(t=>t.trim()))].join(" ")
const pastQuestion=s=>clean(s).split(" — ").at(-1)
const follow=/^(?:(?:but|and|so|wait|ok|okay|then)[ ,]+)*(?:why(?: is that| though| exactly| again| does that work| so| is it)?|how(?: so| come| exactly| did you get that)?|what do you mean|explain(?: that| it| this| more| again)?|say that again|another example|what about that|still confused|why not|meaning|more|simpler|huh)$/
const elaboration=/^(?:(?:can|could|would) you |please |but |so |wait,? )*(?:why (?:does|did) (?:this|it|the formula) work|explain (?:it|this|that)(?: again| more)?|tell me more|(?:simpler|more)(?: please)?|(?:how|where) (?:did|do|does) (?:we|you|that|the|i) (?:get |find |choose )?(?:[-+−\d/.]+|one|two|three|four|five|six|ten|that)(?: come from)?|how does (?:this|that|it) work)$/
const operation=/\b(?:multiply|multiplication|multiplying|addition|adding|add|plus|times|divid(?:e|ing|ed)|division|minus|subtract(?:ion|ing)?|squar(?:e|ing)|halv(?:e|ing)|double|cancel(?:ling|ing)?|product|denominator|reciprocal|factorial|sum|average)\b|[×÷+]/i
const backward=/\b(?:last|previous|earlier) (?:answer|question|turn|step|response)\b/
const confused=/\b(?:i(?:'m| am)? (?:still )?(?:lost|confused|stuck|unsure|unsure how|struggling)|don'?t (?:really |quite )?(?:get (?:it|this|that)|understand|follow|know)|no (?:idea|clue)|can'?t (?:follow|figure|understand|do this)|doesn'?t make sense|not sure|too hard|how (?:do|can|should) i (?:begin|start)|what (?:do|can|should) i (?:try|do) next|where (?:do|can|should) i (?:begin|start)|help me (?:start|get started)|first step|give me a clue)\b|^(?:help(?: me)?|lost|confused|stuck|unsure|idk|a hint|hint)$/
const hintOnly=/\b(?:hints?|clue|nudge|without (?:the |giving (?:me )?(?:the )?)?answer|don'?t (?:solve|tell|give|show)|no spoilers?)\b/
const diagnose=/\b(?:wrong|incorrect|mistake|error|misunderstand|mixed up|why not|what did i miss|what am i missing|got it backwards|what went (?:on|bad)|why isn'?t|why didn'?t|why can'?t|am i right|was i right|check my (?:answer|work)|what did i do)\b/
const simplify=/\b(?:explain this|simpler|simply|plain (?:words|english)|main idea|recap|break it down|summari[sz]e|summary|analogy|explain again|in other words)\b/
const sameTopic=(l,q)=>names[l.topic]?.test(q)||inWords(q).includes(inWords(l.title))
function named(q,items){
 if(modelInfo[items[0]?.topic]){
  const match=q.match(/(?:第\s*|(?:problem|exercise|question)\s*#?\s*|#)(\d{1,3})(?:\s*题|\b)/i)
  const section=match?sectionOf(Number(match[1])):sections.slice().sort((a,b)=>b.cn.length-a.cn.length).find(s=>q.includes(s.cn)||q.includes(s.cn.replace(/[（(].*$/,"").replace(/(?:最值)?模型$/,"")))
  if(section)return items.find(x=>x.topic===section.topic)
 }
 const num=q.match(/\blesson\s*(?:#|number )?(\d+)\b/)
 if(num&&items[+num[1]-1]?.topic)return items[+num[1]-1]
 const text=inWords(q),byTitle=items.filter(x=>x.topic&&text.includes(inWords(x.title))).sort((x,y)=>y.title.length-x.title.length)[0]
 if(byTitle)return byTitle
 if(jInfo[items[0]?.topic]){
  const topic=juniorTopic(q)
  return topic?items.find(x=>x.topic===topic):undefined
 }
 const candidates=items.filter(x=>x.topic&&names[x.topic]?.test(q))
 return candidates.sort((x,y)=>q.match(names[y.topic])[0].length-q.match(names[x.topic])[0].length)[0]
}
export function focusLesson(query,l,course,history=[],context={}){
 if(!l.topic)return l
 const q=clean(query),items=course?.items||[l]
 const target=named(q,items)
 if(target&&target!==l){
  const explicit=/\b(?:another topic|switch|tell me about|explain|what (?:is|are|about)|how (?:do|does)|lesson \d|define|compare)\b/.test(q)
  // A related word in the active problem shouldn't displace the problem itself.
  if(explicit||(jInfo[target.topic]&&/[\u4e00-\u9fff]|\bpage\s*\d/.test(q))||(modelInfo[target.topic]&&/[\u4e00-\u9fff]/.test(q))||(!sameTopic(l,q)&&!sameTopic(target,keep(l.summary,l.idea,context.problem?.question,context.turn?.prompt).toLowerCase())))return target
 }
 if(!context.problem&&(follow.test(q)||elaboration.test(q)||asksOperation(q)||localIntent(q)==="why")&&history.length){
  const last=history.at(-1),other=items.find(x=>x.id===last.id&&x.topic)
  if(other&&other.id!==l.id){
   // Only continue a deliberate detour. Older keyword matches can be unrelated.
   const previous=history.slice(-4).reverse().find(h=>h.id===other.id&&!follow.test(pastQuestion(h.q)))
   if(previous&&named(pastQuestion(previous.q),items)?.id===other.id)return other
  }
 }
 return l
}


// Normalize whole, context-only questions before subject matching. A new
// subject ("Explain photosynthesis") must still pass the evidence check.
export function localIntent(raw){
 const q=clean(raw)
  .replace(/^(?:(?:please|mira|hey mira)[, ]+|(?:can|could|would|will) you (?:please )?)*/,"")
  .replace(/(?:,? please| for me| to me)$/,"")
 if(/^(?:what(?: is|'s) (?:my |the )?next step|what (?:do|should) (?:i|we) do next)$/.test(q))return "hint"
 if(/^what does (?:that|it|this|this step|that step) mean$/.test(q))return "why"
 if(/^show (?:me|us) how to (?:do|solve|work out) (?:this|it|that|the problem)(?: problem| question)?$/.test(q))return "show the solution"
 if(/^why (?:do (?:i|we) (?:need|have) to|should (?:i|we)) (?:do|learn|study) (?:this|it|that)$/.test(q))return "relevance"
 if(/^(?:(?:how (?:do|can|should|would) (?:i|we|you) |how to )?(?:solve|work out|figure out) (?:this|that|it|the problem|the question)(?: problem| question| one)?|walk (?:me|us) through (?:it|this|that|the (?:problem|question|solution|answer))(?: step by step)?|(?:show|explain|give|tell)(?: me)? (?:the |your |this )?(?:solution|answer|steps|work)(?: step by step)?)$/.test(q))return "show the solution"
 if(/^(?:explain|go over|help me with|tell me about|repeat) (?:the |my )?(?:previous|last|earlier) (?:question|step|answer|problem|one)$/.test(q))return "explain the previous question"
 if(/^(?:explain(?: (?:why|how|it|that|this|that step|this step|this problem|this question|your reasoning|your thinking|what happened|that again|how this works))?|how does (?:this|that|it) work|help me understand(?: this| it| that)?|tell me why|why is (?:that|this) (?:right|true|correct))$/.test(q))return "why"
 if(/^(?:(?:i (?:need|want|could use) (?:some )?)?help(?: me)?(?: (?:solve|with|on) (?:this|that|it|the problem|the question)(?: problem| question| one)?)?|(?:what|which) (?:formula|equation|rule|method|strategy|approach|operation) (?:do|should|can|would) (?:i|we|you) (?:use|choose|apply|need)(?: here| for this)?|how (?:do|can|should) (?:i|we) (?:tackle|approach|start|begin) (?:this|that|it)(?: problem| question)?)$/.test(q))return "hint"
 return ""
}
// Hints and requests for an explanation never count as student answers.
export function requestsHint(raw){
 const s=clean(raw)
 return localIntent(s)==="hint"||hintOnly.test(s)||confused.test(s)&&!s.includes("why ")||/^(?:can (?:i|you)|please) (?:get |have |give me )?(?:some |a )?help\b/.test(s)
}
export function asksForExplanation(raw){
 const s=clean(raw)
 return diagnose.test(s)||follow.test(s)||/^(?:why|how|when|what|tell|please|could|can|explain|where|does|is it true|i wonder|wait|but why|show me|help)\b/.test(s)
}
const requestSolution=/\b(?:show (?:me )?(?:(?:the|a) )?(?:work|answer|solution|steps)|(?:tell|give) me (?:the )?answer|what(?:'s| is) (?:the )?(?:correct )?answer|solve (?:it|this)|walk me through|step by step|worked (?:example|problem))\b/
const asksOperation=q=>operation.test(q)&&(/\b(?:why|how|didn.t|difference between)\b/.test(q)||/^(?:(?:wait|and|but|ok|okay|so)[ ,]+)*(?:why|how|what|which|explain|when|is|should|do|can|where|instead|would|could)\b/.test(q)||q.split(" ").length<=4)
const takesContext=q=>backward.test(q)||follow.test(q)||elaboration.test(q)||requestsHint(q)||diagnose.test(q)||requestSolution.test(q)||asksOperation(q)||simplify.test(q)||/^(?:why|how come)(?: (?:is|isn't|did|it|that|the answer|this|we get|it is|we|do|you|so|to|get|here|that one|use|a|the|choose|there|and|at|by|[+\-−\d/.]+|five|six|two|zero)){1,9}$/.test(q)
const reasonFor={
 slope:"The slope of position is velocity. The slope of velocity is acceleration.",
 signed:"Distance counts both legs of a trip. For displacement, motion back toward the start cancels some of the outward trip.",
 vary:"The area under acceleration gives the change in velocity. A straight rise from zero fills half of its bounding rectangle.",
 flight:"Gravity changes vertical velocity by the same amount each second. Divide the initial upward speed by that rate to get the time to the top.",
 ramp:"The component along the ramp vanishes on a flat floor and grows to the full weight on a vertical ramp. Sine has exactly that behavior.",
 grip:"Subtract friction to get the net force. Dividing by the mass gives the acceleration of each kilogram.",
 pulley:"The two weights pull in opposite directions, but both masses must speed up. Divide the difference in weights by the sum of the masses.",
 drag:"At terminal speed, the drag force balances the weight. Divide the weight by the drag per unit speed to find that speed.",
 orbit:"An orbit takes one circumference divided by the speed. Moving farther out makes the path longer and the motion slower.",
 work:"The graph rises in a straight line from zero. The average force is halfway to its peak, so you get half the area of the rectangle.",
 well:"Total energy is shared between motion and position. Subtract the stored energy to find what remains for motion.",
 watts:"For a straight rise in power, the mean is halfway between the two endpoints. Add them and divide by two.",
 impulse:"The pulse changes momentum. Since momentum equals mass times velocity, divide the change in momentum by mass to find the change in velocity.",
 crash:"After the collision, both carts carry the momentum together. Divide the total momentum by their combined mass.",
 center:"Imagine splitting each mass into equal little weights. Each gets one vote, so divide the weighted sum of positions by the total mass.",
 angular:"A radian spans one radius of arc. Multiply radians by the radius to get the arc length, or divide the arc length by radius to recover the angle.",
 torque:"The perpendicular push turns the lever. Dividing its torque by the rotational inertia gives the angular acceleration.",
 rod:"An end is only half the rod’s length from its center. Square that distance when shifting the axis.",
 roll:"A rolling disk has two kinds of motion. Add the energy of the moving center and the energy of spinning around it.",
 spin:"Twice the distance from the axis means four times the rotational inertia for each mass. With fixed angular momentum the spin slows by the same factor.",
 impact:"When the clay sticks, it adds rotational inertia. Divide the unchanged angular momentum by the new inertia to get the final spin rate.",
 spring:"The angle inside the sine changes as time passes. The chain rule multiplies by the rate of change of that angle.",
 pendulum:"A longer pendulum swings more slowly. The period scales with the square root of length, so a fourfold length doubles the time.",
 swing:"Spring energy grows with the square of the displacement. Half the displacement leaves a quarter of that energy stored.",
 pairs:"Imagine a row for each sandwich. Every row gets the whole list of drinks, so each row adds the same number of lunches.",
 routes:"Multiply the choices for successive roads on one route. Add the totals for separate routes because a trip takes only one of them.",
 teams:"Ari with Bo and Bo with Ari are the same team of helpers. Divide by 2 to keep one copy of each pair.",
 banana:"Swapping identical letters leaves the word unchanged. Divide by the number of invisible rearrangements of those letters.",
 zero:"Reserve the last digit first. If it is nonzero, neither zero nor that reserved digit can go first.",
 gaps:"Choosing gaps gives the same selection in any order. Divide by the number of ways to order the chosen gaps before seating anyone in them.",
 block:"Keep the two neighbors in a single bundle first. Each position for the bundle works with either order inside it.",
 seating:"Every rotation gives the same neighbors. Divide by the number of starting seats or fix one person, while keeping mirror images distinct.",
 exclude:"Every code either has the desired letter or avoids it completely. Subtract the codes that avoid it from the full list.",
 sets:"A student on both lists is counted twice. Subtract one copy of the overlap so that student is counted once.",
 chance:"Each student has the same chance to be picked. Divide the number who qualify by the number of possible picks.",
 bounds:"Extra memberships beyond the number of people force an overlap. The overlap can never exceed the size of the smaller group.",
 three:"A person in all three clubs appears in three different pairs of clubs. Remove all three copies to count people in exactly two clubs.",
 multiples:"The pattern repeats every common multiple of the divisors. Divide the length of the list by the block size to count complete blocks.",
 cycle:"Dividing by the length of the cycle removes whole repeats. The remainder tells you where to stop in the next cycle.",
 reverse:"Swapping a tens digit with a ones digit shifts its weight from ten to one. That difference of nine explains the factor of nine.",
 clock:"Both hands move, so the gap changes at the difference in their speeds. Divide the angle to gain by that rate.",
 chase:"The lead shrinks by the difference in speeds each hour. Divide the lead by that difference to get hours to catch up.",
 tank:"First find how much water stays in the tank each minute. Dividing the volume by that net rate counts the minutes.",
 notch:"To count missing square units, multiply the number of rows by the squares in each row. Subtract that area from the full rectangle.",
 midline:"Halving each length halves the number of rows and the length of each row. That leaves one quarter of the area.",
 sector:"Four quarter-disks fit together to form one circle. Dividing the circular area by four keeps one of those pieces.",
 cancel:"Write the adjacent fractions with a common denominator. Each inner term appears once with each sign, so only the ends survive.",
 chain:"A denominator cancels with the numerator of the next factor. Only the first numerator and the last denominator survive.",
 array:"Each row holds the same number of dots. Adding a row adds a whole group, and multiplying counts all those groups at once.",
 divideWhole:"Division asks how many full groups fit. Multiply the number of groups by the size of one group to check the total.",
 order:"Only the packed objects come in equal groups. Multiply to count those first, then add the loose objects once.",
 place:"Each place to the right is one tenth as large. Two steps to the right of the decimal point give hundredths.",
 compare:"Rewrite both decimals in hundredths. They now count pieces of the same size, so you can compare those counts directly.",
 round:"Halfway is the average of the neighboring values. A number past that halfway point is closer to the upper neighbor.",
 add:"Line up the decimal points so each column counts pieces of the same size. Ten tenths trade for one whole.",
 decprod:"A tenth of a tenth is one square in a ten-by-ten grid. That is why the product counts hundredths.",
 divideDecimal:"Division asks how many bottles fit. Changing both quantities from liters to tenths of a liter scales both by ten and keeps the count unchanged.",
 parts:"The denominator names the size of each piece. Once the pieces are the same size, add their counts and keep that size.",
 product:"Only the squares in both shadings count. Each selected row crosses every selected column, so multiply rows by columns.",
 divideFrac:"Division asks how many groups of the second size fit in the first. Multiplying both amounts by the reciprocal makes one group exactly 1.",
 ratio:"Divide by the size of one batch to count batches. Then use that same number of batches for the other ingredient.",
 ratioTotal:"The difference belongs to the extra parts alone. Divide by the number of extra parts to find the size of one part.",
 percent:"Percent means per hundred. Divide the whole by 100 to find one percent, then count the number of those shares you need.",
 change:"A percentage increase compares the gain with the starting amount. Divide by the starting amount because that is the original 100%.",
 balance:"Equal groups of x make the remaining total. Divide both sides by the same group count to isolate one x and keep the balance.",
 brackets:"The number outside the parentheses multiplies the entire group. Divide both sides by that number before undoing the operation inside.",
 angles:"A straight line is half a full turn. Subtract the known part from 180° to find its neighbor.",
 triangleAngles:"The three corners fit along a straight line. Subtract the two known angles from 180° to leave the third.",
 triangle:"Two copies of the triangle make a parallelogram with the same base and height. Divide its area by two for one triangle.",
 circle:"Rearrange thin slices into a nearly rectangular strip. Its base is half the circumference and its height is the radius.",
 expand:"Each term in one bracket pairs with every term in the other. Add the two strips of equal width by combining their lengths.",
 vertex:"The two roots are equally far from the turning point. Add their positions and divide by two to land halfway between them."
}

function activeProblem(l,context){
 const item=context.problem||context.item
 if(!item)return
 if(item.mode==="lab"&&l.topic)return experimentFor(l.topic,item.seed??0)
 if(item.repair){
  const {lines,bad,reason}=item.repair
  return {question:"Which line needs fixing?",hint:reason,explain:keep(reason,"Check line "+(bad+1)+".",lines[bad]+".")}
 }
 return item.problem||item
}

function problemHelp(q,l,p,context){
 if(!takesContext(q)&&!/^(?:why|how|what) (?:that|this|the answer|would i|would you|did you|did we|do i|come|is it|was it)\b/.test(q))return
 const issue=issueFor(p,context.lastAnswer)
 const hint=clues[issue]||(typeof context.feedback==="string"?context.feedback:p.hint)
 const worked=p.explain||p.solution||p.why
 const prompt=p.question||p.prompt||""
 const attempted=!!(context.attempted||context.incorrect||context.lastAnswer!=null)
 if(requestsHint(q))return hint||"Which quantity are you trying to find?"
 if(requestSolution.test(q)||backward.test(q))return worked||hint
 const reason=reasonFor[l.topic]
 if(issue&&diagnose.test(q))return keep(clues[issue],worked)
 if(diagnose.test(q)&&context.lastAnswer!=null&&p.answer==null&&hint)return keep(hint,worked)
 if(l.topic==="pairs"&&/sandwich/i.test(prompt)&&/lunch/i.test(prompt)&&!/cannot|forbidden|restricted/i.test(prompt)){
  const [,a,b,c]=prompt.match(/(\d+) sandwiches?,? (\d+) drinks?(?: and (\d+) desserts?)?/i)||[]
  if(a&&b){
   const counts=[a,b,c].filter(Boolean),sum=counts.reduce((x,y)=>x+Number(y),0)
   const singles=counts.join(" + ")+" = "+sum+" counts single items."
   const pairs="Each sandwich goes with all "+b+" drinks"+(c?", and each pair goes with all "+c+" desserts.":".")
   return keep(singles,pairs,attempted&&worked)
  }
 }
 if(diagnose.test(q)&&!attempted)return keep(hint,"What did you try?")
 if(asksOperation(q)||diagnose.test(q)||follow.test(q)||elaboration.test(q)||backward.test(q)){
  const why={pairs:/sandwich|lunch/i,teams:/helpers|teams|committee/i,triangle:/[Tt]riangle/,divideFrac:/divide|divi[s]|÷/i,ratio:/batch/i,slope:/velocity|acceleration|tangent/i,change:/increas|percent change/i}
  const match=why[l.topic]?.test(prompt)
  const lead=l.topic==="teams"&&/3 equal helpers/.test(prompt)?"The same three helpers can line up in 3 × 2 × 1 = 6 orders. Dividing by 6 keeps one copy of each team.":match?reason:hint
  return keep(lead,attempted&&worked)||hint||worked
 }
 return hint||worked
}

function fromHistory(l,history){
 // Partner transcripts preserve the prompt before a dash. Text chat sometimes
 // gets the same prompt as a standalone question. Ignore references to old pages.
 for(const h of history.slice(-4).reverse()){
  if(h.id!=null&&h.id!==l.id)break
  const question=clean(h.q),turn=l.turns?.find(t=>question===clean(t.prompt)||question.startsWith(clean(t.prompt)+" — ")||h.text===t.hint||h.text===t.explain)
  if(turn)return turn
  if(!follow.test(question)&&!elaboration.test(question)&&!requestsHint(question)&&!diagnose.test(question))break
 }
}
function activeTurn(q,l,prior,ctx){
 const {turn,previousTurn,retry,incorrect}=ctx
 const old=fromHistory(l,prior)
 if(backward.test(q))return previousTurn||old
 if(turn&&(retry||incorrect||requestsHint(q)||requestSolution.test(q)))return turn
 if((diagnose.test(q)||follow.test(q)||elaboration.test(q))&&previousTurn)return previousTurn
 return old||turn||previousTurn
}
function cart(q,idx){
 const time=q.match(/(?:\bat |\bt\s*=\s*|\bwhen t is )(\d+(?:\.\d+)?)/)
 if(time&&!/accelerat/.test(q)&&/position|velocity|speed|moving|slope/.test(q)){
  const t=Number(time[1]),x=(t-2)**2-1,v=2*t-4
  const print=x=>String(+x.toFixed(5)).replace("-","−")
  if(Number.isFinite(x))return "At t = "+t+" s the cart is at "+print(x)+" m. Its velocity is 2 × "+t+" − 4 = "+print(v)+" m/s, so "+(v===0?"it stops for an instant.":v<0?"it moves left.":"it moves right.")
 }
 if(/negative velocity|velocity (?:is )?negative|slope (?:is )?negative/.test(q))return "A negative velocity means the cart moves left. At 1 second its position is 0 m, but the slope is −2 m/s, so the position is decreasing."

 if(/negative position|position (?:is )?(?:negative|below)|(?:left|below) (?:of )?zero|negative.*positive|wrong direction/.test(q)||idx===2&&!/accel/.test(q))
  return "At 2.5 seconds the cart is at −0.75 m and moving right at 1 m/s. Position tells you where it is, and the slope tells you which way it moves."
 if(/accelerat|changing|non.?zero|speeding up/.test(q)||idx===1)
  return "At 1, 2 and 3 seconds, the cart’s velocities are −2, 0 and +2 m/s. It gains 2 m/s each second, so its acceleration stays 2 m/s² even at the stop."
 if(/derivative|differentiat|(?:2t|4t)|formula/.test(q))
  return "Differentiate x(t) = t² − 4t + 3 to get velocity v(t) = 2t − 4. Its derivative is the acceleration, 2 m/s²."
 return "At 2 seconds the tangent is flat, so velocity is zero. Just before, the cart moves left and just after, it moves right. That brief stop is the turn."
}
function lunch(q,idx){
 if(/\b(?:hats?|scar(?:f|ves))\b/.test(q)||idx===2&&!/lunch|sandwich|drink/.test(q))return "The shop asks for one item. There are 3 hats or 2 scarves, so 3 + 2 = 5 choices. Counting 3 × 2 would give outfits with both."
 const add="3 + 2 = 5 counts single items."
 const multiply="Each of 3 sandwiches goes with both drinks, so 3 × 2 = 6 counts complete lunches."
 return idx===0?keep(multiply,add):keep(add,multiply)
}
export function contextualHelp(query,l,prior=[],context={}){
 const q=localIntent(query)||clean(query),p=activeProblem(l,context)
 if(p&&!(backward.test(q)&&context.previousTurn))return problemHelp(q,l,p,context)
 const turn=activeTurn(q,l,prior,context),idx=l.turns?.indexOf(turn)
 if(backward.test(q)&&turn?.explain)return turn.explain
 if(requestsHint(q)){
  if(turn?.hint)return turn.hint
  if(l.topic==="pairs")return "Fix one sandwich. How many different lunches can you make just by changing the drink? Now try the next sandwich."
  if(l.topic==="slope")return "Move the cart from 1 to 3 seconds. Watch the slope of the line touching the curve. Where does it flatten out?"
  return l.turns?.[0]?.hint||l.idea
 }
 if(!l.topic){
  if(turn&&(diagnose.test(q)||follow.test(q)||requestSolution.test(q)))return turn.explain||turn.hint
  return
 }
 if(l.topic==="pairs"&&(takesContext(q)||/\b(?:lunch(?:es)?|drinks?|sandwich(?:es)?|hats?|scarves|count both|or vs and|add or multiply|both lists)\b/.test(q)))return lunch(q,idx)
 if(l.topic==="slope"&&!/formula work|worked example|show (?:me )?the calculus/.test(q)&&(takesContext(q)||/\b(?:cart|accelerat\w*|revers\w*|tangent|stops?|flat|position|velocity|derivative|slope)\b/.test(q))){
  const last=prior.at(-1)
  if((follow.test(q)||elaboration.test(q))&&last&&(!last.id||last.id===l.id)&&/accel/.test(pastQuestion(last.q)))return "A ball thrown straight up pauses at the top while gravity still pulls it down. The cart also pauses, but its velocity keeps changing by 2 m/s each second."
  return cart(q,idx)
 }
 if(!takesContext(q)||l.steps&&q.includes("formula work"))return
 if(turn&&(follow.test(q)||elaboration.test(q)||diagnose.test(q)||requestSolution.test(q)))return turn.explain||turn.hint
 const row=moves[l.topic]
 if(asksOperation(q)||diagnose.test(q)||follow.test(q)||elaboration.test(q)||backward.test(q)){
  const middle=reasonFor[l.topic]||row?.[5]
  const example=row?.slice(0,3).join(" → ")
  return keep(middle,example&&example+".")
 }
 if(requestSolution.test(q))return l.example
 if(simplify.test(q))return keep(l.idea,l.example)
}

// Keep named lesson lookups independent of imported passage ranking.
export function namedTopic(q,l){
 return !!(l.topic&&(sameTopic(l,clean(q))||/\blesson\s*(?:#|number )?\d+\b/.test(clean(q))))
}
export function subjectWords(q,l){
 const alias=names[l.topic]
 return (alias?clean(q).replace(alias," "):clean(q)).replace(/\b(?:how come|please|so|actually|what's|because|us|briefly|simple|simply|exactly|would|could|about|else|called|give me|more|just|again|tell|basics|important|care|learn|learned|why|matter|matters|here|there|help|me|useful|teach|affect|do|did|show|look|like|that's|slowly|still|working|you're|thinking|does|you|use|using|step by step|talk|today|mean|means|happen|happens|please|isn't|doesn't|haven't|is|it's|this|that|these|number|numbers)\b/g," ")
}
export function refersToContext(q){
 const s=clean(q)
 return takesContext(s)||/^(?:yes|no|hi|hey|hello|thanks|what is this|help me understand|what's next|what should i notice|what's the point|what is the point|what should i (?:look|look at)|where do i start|next lesson|why should i care|what is this for|how does this apply|how will i use this)$/.test(s)
}

export function lessonRows(l){
 return [l.summary,l.idea,l.example,l.story?.insight,l.story?.hook,...(l.steps||[]).filter((_,i)=>i%2===0),
  ...(l.turns||[]).map(t=>t.explain),...(l.facts||[]).map(x=>x[1])].filter(Boolean)
}
// Vocabulary for answerable paraphrases supplements actual lesson sentences.
// Do not index bridges. They deliberately describe a later lesson.
export function localEvidence(l,context={}){
 const row=moves[l.topic],p=activeProblem(l,context)
 const supplemental={
  pairs:"items single buying choose total sandwich pairs hat scarf scarves hats shopping counting both choice combinations",
  slope:"nonzero zero derivative velocity stationary cart turning turn stop stopped negative positive reverse negative direction instant speed accelerating rest position tangent acceleration slope moves returns changes moving"
 }
 return keep(l.title,...lessonRows(l),...(l.turns||[]).flatMap(t=>[t.prompt,t.hint]),row?.[5],reasonFor[l.topic],supplemental[l.topic],p?.question,p?.prompt,p?.hint,p?.explain,p?.solution)
}
