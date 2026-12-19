import {juniorPlan,questions} from "./junior/outline.js"
import {geometryPlan} from "./geometry/outline.js"
import {column} from "./paths/catalog.js"
import {amcPlan,basicPlan,links} from "./paths/outline.js"
// Read in course order. Each bridge carries an idea into the next investigation.
export const unitPlan={
 "middle-physics":questions,
 "geometry-models":[
  "Which lengths survive a turn or a fold?",
  "What extra line reveals a familiar shape?",
  "How does a moving point trace a path?",
  "What can angles and chords tell us about a circle?",
  "How can a picture turn a constraint into an equation?",
  "Which solutions satisfy every condition?"
 ],
 "physics-c":[
  "What can a graph tell us about a moving cart?",
  "Which forces change the way something moves?",
  "How much energy does a changing force transfer?",
  "What can we predict about a collision before it happens?",
  "What makes a wheel easier to turn?",
  "Where do energy and momentum go when objects spin?",
  "What sets the rhythm of a swing?"
 ],
 "amc-8":[
  "What equation or bound captures a story?",
  "Which factors and remainders matter?",
  "When do two choices count as different?",
  "What stays the same as a shape changes?",
  "How does a clue change the possible outcomes?",
  "Can we rule out choices before solving?",
  "What survives after all the cancellations?"
 ],
 fundamental:[
  "How do equal groups help us count?",
  "How do we measure parts of one whole?",
  "How can different pieces name the same share?",
  "What stays in proportion when we scale a recipe?",
  "How do we keep both sides balanced?",
  "How do angles, shapes and areas fit together?",
  "What can a product tell us about a graph?"
 ]
}

const original={
 slope:{
  hook:"A delivery cart passes the same doorway twice. How can its position graph tell us when it turned around?",
  insight:"Trace the blue curve downhill and back up. The orange tangent lies flat for the instant between those two directions.",
  bridge:"A driver logs every meter, even on the way back. How can one graph show both the trip length and the final position?"
 },
 signed:{
  hook:"The cart drives forward, then backs up. Why would its odometer and a map give different answers?",
  insight:"Treat each rectangle as a stretch of road. The orange stretch adds to the distance traveled and takes the cart back toward the start.",
  bridge:"A motor takes time to speed up the cart. What does the area under an acceleration graph tell us?"
 },
 vary:{
  hook:"A cart starts at 2 m/s and its motor pushes harder each second. How fast is it three seconds later?",
  insight:"The triangle on the left gives the speed gained. Add that gain to the starting speed to reach the green dot.",
  bridge:"A ball gains downward velocity in much the same way. While gravity changes that part, what happens to its forward motion?"
 },
 flight:{
  hook:"You throw a ball at 8 m/s forward and 6 m/s up. Where can your friend catch it at the same height?",
  insight:"At the top, the blue arrow still points forward. Run the upward trip in reverse for the fall. Multiply the full flight time by the forward speed.",
  bridge:"A ramp changes which directions are useful. How much of gravity pulls a load along the ramp, and how much presses it into the surface?"
 },
 ramp:{
  hook:"A box slips down a smooth loading ramp. Why does it pick up speed more slowly than a falling box?",
  insight:"Follow the short green arrow along the slope. The ramp supports the box against the part of its weight that points into the surface.",
  bridge:"Real loading ramps have grip. Can you predict the push that will finally get a heavy crate moving?"
 },
 grip:{
  hook:"You push a crate with 12 N and it stays put. What changes when you raise the push to 25 N?",
  insight:"Watch how much of the 20 N bar the push uses. Friction can match the push only up to that limit.",
  bridge:"Two forces can also compete through a rope. How fast can a falling load pull a counterweight upward?"
 },
 pulley:{
  hook:"An elevator uses a counterweight. Why does a small difference between two heavy loads decide which way they move?",
  insight:"Trace the rope over the wheel. The weights pull in opposite directions, yet every kilogram on both sides has to speed up.",
  bridge:"The pull of gravity stays nearly steady in an elevator shaft. Air resistance grows with speed. Could that put a limit on how fast a motor can drive?"
 },
 drag:{
  hook:"A cart’s motor keeps pushing with 12 N. Why does its speed creep toward a limit?",
  insight:"As the blue curve approaches the dashed line, drag catches up with the motor’s push. The shrinking force difference flattens the curve.",
  bridge:"This cart settles into straight, steady motion. A satellite can also keep a steady speed while gravity keeps pulling. How?"
 },
 orbit:{
  hook:"Gravity keeps pulling a satellite toward Earth. Why does the satellite keep missing the ground?",
  insight:"Compare the two arrows. The inward acceleration turns the velocity a little at every instant, bending the path into a circle.",
  bridge:"An inward pull does no work in a circular orbit. How much energy can a motor add when it pushes along the path instead?"
 },
 work:{
  hook:"A winch pulls harder with every meter of cable. How much energy does it deliver over 14 meters?",
  insight:"Read each narrow strip as one short pull. All the strips fill a triangle with half the area of a steady 5 N pull.",
  bridge:"A winch can store that energy by lifting a load. Could a graph of stored energy predict where a moving object turns back?"
 },
 well:{
  hook:"A bead starts from rest at x = 2 m and slides through a bowl. How far up the other side can it climb?",
  insight:"The green line marks the total energy. The gap above the blue curve is energy of motion, which runs out where the two meet.",
  bridge:"Lifting a bead back up costs energy. To choose a motor for a whole conveyor, we also need to know how quickly it can supply that energy."
 },
 watts:{
  hook:"A motor’s output rises steadily from 2 to 8 watts in three seconds. How much work does it deliver in that time?",
  insight:"The green rectangle counts what a steady 2 W would deliver. The blue triangle adds the output gained during the rise.",
  bridge:"The axes decide what an area means. If a crash sensor records force over time, what change can its graph reveal?"
 },
 impulse:{
  hook:"A bumper softens a collision by spreading the push over time. How can we tell how much the cart’s momentum changed?",
  insight:"Measure the whole blue triangle. A lower peak and a longer push can give exactly the same area.",
  bridge:"Two bumpers exert equal and opposite pushes. What can that tell us about the speed of two carts after they lock together?"
 },
 crash:{
  hook:"A moving cart couples to a parked one. How fast will the two roll away together?",
  insight:"Follow the blue cart from the top row to the bottom. Its original momentum now belongs to all eight kilograms.",
  bridge:"One point keeps moving smoothly through the collision even as each cart changes speed. Where is that point between unequal loads?"
 },
 center:{
  hook:"A crane must lift two unequal loads on one beam. Where should the hook go to keep the beam level?",
  insight:"Compare the lengths on either side of the support. The heavier load needs a shorter arm to balance the lighter one.",
  bridge:"A wheel can turn around its balance point. If every mark turns through the same angle, why does a mark near the rim travel farther?"
 },
 angular:{
  hook:"Two paint marks sit on the same spinning wheel. Which travels farther as the wheel speeds up?",
  insight:"The shaded triangle gives the angle both marks sweep. Trace the two arcs to see what the larger radius adds.",
  bridge:"Distance from the axle also changes how effectively a push turns a wheel. Where and in what direction should you push a wrench?"
 },
 torque:{
  hook:"You have one wrench and a stubborn bolt. How should you aim the same push to turn it more easily?",
  insight:"Project the slanted blue push onto the orange arrow. Only that perpendicular part turns the lever, and a longer arm magnifies its effect.",
  bridge:"Even equal turning effects can give different accelerations. How hard would it be to swing the same bar about its middle and about its end?"
 },
 rod:{
  hook:"Why is a long pole easier to twirl around its center than to swing from one end?",
  insight:"Look at how far each tip must travel. Doubling a piece’s distance from the pivot makes its contribution to inertia four times as large.",
  bridge:"A bicycle wheel puts much of its mass far from the axle. How much of a rider’s effort goes into spinning it as it rolls?"
 },
 roll:{
  hook:"A disk rolls across the floor. Where does its energy go besides carrying its center forward?",
  insight:"Follow the straight arrow for the moving center and the curved arrow for the spin. The contact point ties the two speeds together.",
  bridge:"A wheel has a fixed shape. A skater can move mass closer to the axis. What can change the spin rate without an outside twist?"
 },
 spin:{
  hook:"A skater pulls both arms inward. Why does the spin suddenly speed up?",
  insight:"Compare the two circles. Halving the radius leaves a quarter of the inertia, so the spin rate must rise to preserve angular momentum.",
  bridge:"Imagine adding mass at the rim instead. Can angular momentum predict what happens when a new passenger lands on a spinning platform?"
 },
 impact:{
  hook:"A lump of clay lands on the rim of a spinning disk. Why does the disk slow down?",
  insight:"The falling lump brings no spin about the axle. Once it sticks at the rim, the disk must share its angular momentum with it.",
  bridge:"Imagine the platform rests on springs. The landing slows its spin and sets it bouncing. What sets the rhythm of that bounce?"
 },
 spring:{
  hook:"A cart on a spring pauses at both ends of its track. What sends it back each time?",
  insight:"At the orange dots the curve is flat, yet the spring pulls hardest toward the middle. The cart gains speed as it returns.",
  bridge:"A playground swing also gets pulled toward the middle. Can gravity produce the same rhythm as a spring?"
 },
 pendulum:{
  hook:"Two children start gentle swings together. Why does the shorter swing come back first?",
  insight:"Trace the two arcs. At the same angle, the longer swing travels farther. Quadrupling the length doubles the time per cycle.",
  bridge:"At the bottom of a swing, stored energy has become motion. How much has changed form halfway back to the center?"
 },
 swing:{
  hook:"A spring cart is halfway from the center to its turning point. What fraction of its energy is still in motion?",
  insight:"Compare the 2 cm stretch with the 4 cm limit, then square that share. The orange block is stored energy and the blue blocks are motion.",
  bridge:"Design a spring bumper for the delivery cart. If it arrives twice as fast, how much farther must an ideal spring compress to stop it?"
 },

 pairs:{
  hook:"Five items are on the lunch menu. How can the café offer more than five different meal deals?",
  insight:"Pick one sandwich row and slide across both drink columns. Every square is a complete lunch.",
  bridge:"Choosing a route works like choosing lunch, except the second road depends on where the first one takes you."
 },
 routes:{
  hook:"A bus takes students from A to D with one stop. How many different journeys could the driver take?",
  insight:"Trace a complete trip through B before trying C. Multiply the choices along each branch, then add the branch totals.",
  bridge:"A bus also needs a driver and a guide. If the same two people switch jobs, have you made a different choice?"
 },
 teams:{
  hook:"Five friends volunteer. Why are there twice as many ways to pick a captain and deputy as two equal helpers?",
  insight:"Swap B and D in the two boxes. The badges change hands, but the list of people helping stays the same.",
  bridge:"A word puzzle can hide many more copies of the same answer. Which swaps disappear when the tiles carry identical letters?"
 },
 banana:{
  hook:"A word game shuffles the tiles in BANANA. How many different strings can a player actually see?",
  insight:"Look at the tiny numbers on the top tiles, then erase them. Reordering the three As or the two Ns leaves the bottom row unchanged.",
  bridge:"A number puzzle adds a different restriction. What happens when the same tile is legal at the end and forbidden at the start?"
 },
 zero:{
  hook:"A race uses even three-digit numbers made from 0 through 5 without repeats. How many runners can get different numbers?",
  insight:"Reserve the orange units slot first. An ending of zero frees all five other digits to lead. An ending of two or four leaves zero to exclude.",
  bridge:"You can also reserve safe places for people. How can three runners join a line without standing next to one another?"
 },
 gaps:{
  hook:"Three coaches need to stand among four players for a photo. How many lineups keep every coach apart from the others?",
  insight:"Arrange A through D first. Put X, Y and Z into different dashed gaps, remembering the spaces at the two ends.",
  bridge:"A photo editor might want two teammates side by side. What if we temporarily treated them as one object?"
 },
 block:{
  hook:"A librarian has five books. How many shelf orders keep the two volumes of a story together?",
  insight:"Slide the outlined pair along the shelf as one bundle. In every arrangement, the two books can still trade places.",
  bridge:"On a straight shelf the first position matters. At a round dinner table, what changes if everyone shifts one seat clockwise?"
 },
 seating:{
  hook:"Five friends want a new clockwise seating order each day. How many days can they go before repeating one?",
  insight:"Hold A at the top. Read the other four names clockwise so turning the whole table never creates an extra count.",
  bridge:"Fixing A works because every seating has one A. In a code that may have several As, how can we avoid counting the same code twice?"
 },
 exclude:{
  hook:"A game accepts five-letter codes using A through E, with repeats. How many contain at least one A?",
  insight:"Cross out every code like the lower row, where A never appears. Every code left in the full list qualifies exactly once.",
  bridge:"A school needs one shirt per athlete, even for someone on two teams. How can we spot the names that appear twice?"
 },
 sets:{
  hook:"The football and basketball teams share six players. How many shirts should the school order if each player gets one?",
  insight:"Start with the orange overlap. Each team list includes those six names, so remove one copy of each when the totals are added.",
  bridge:"Now draw one name from the whole class. Which part of the picture is the fastest way to find the chance of picking an athlete?"
 },
 chance:{
  hook:"You draw one classmate’s name for a sports interview. What is the chance they play at least one sport?",
  insight:"Count the small orange group first. Every other name works, including the six students who play both sports.",
  bridge:"Schools often know the group totals without knowing who belongs to both. How far can those totals narrow down the answer?"
 },
 bounds:{
  hook:"For a class picnic, 28 students like apples and 24 like bananas. How many of the 45 must like both?",
  insight:"Fit both colored bars into the space for 45 people. Push them as far apart as possible and the orange overlap is still there.",
  bridge:"With a third choice, one student can appear in three different overlaps. Where does that student belong in the picture?"
 },
 three:{
  hook:"The art, music and drama clubs meet at once. How many students face a clash between exactly two clubs?",
  insight:"Start at the dark center. Subtract those five students from each pair total before adding the three regions around the center.",
  bridge:"A number can belong to three groups too. If a machine flags multiples of 2, 3 or 5, which numbers get through?"
 },
 multiples:{
  hook:"A ticket wins if its number is divisible by 2, 3 or 5. How many tickets from 1 through 90 win?",
  insight:"Look for the orange outlines in one block of 30. Adding 30 preserves all three divisibility tests, so the same positions escape each time.",
  bridge:"A short repeating block lets you skip thousands of checks. Could it also predict the final digit of a number too large to write?"
 },
 cycle:{
  hook:"Your calculator cuts off the digits of 3 raised to the power 42. How can you recover the last digit?",
  insight:"Follow the arrows from 3 to 9 to 7 to 1. Skip complete trips around the loop and count the steps left over.",
  bridge:"The last digit can also expose a copying error. How much could a two-digit score change if the scorer reversed its digits?"
 },
 reverse:{
  hook:"A score is four times its digit sum. Reversing the digits adds 27 points. What was the score?",
  insight:"Watch the colors trade places. The new tens digit gains nine copies of itself while the old one loses nine.",
  bridge:"Tracking the difference can be faster than tracking both numbers. On a clock, how quickly does the minute hand gain on the hour hand?"
 },
 clock:{
  hook:"You start watching a clock at one o’clock. How long until the hands first form a right angle?",
  insight:"The blue hand begins 30 degrees behind. It must catch the moving orange hand and then gain another 90 degrees.",
  bridge:"A cyclist with a head start is like that hour hand. How long will the faster rider need to close the gap?"
 },
 chase:{
  hook:"Alex rides at 12 km/h. Ben sets off 15 minutes later at 19 km/h. How long does Ben need to catch up?",
  insight:"Start the clock at the green line’s first point. The gap is already 3 km, and the steeper line gains 7 km each hour.",
  bridge:"On the road, subtracting speeds gave a rate of change. In a tank, what happens when two flows help and a third works against them?"
 },
 tank:{
  hook:"Pipes fill a tank in 12 and 18 minutes separately. A drain empties it in 30. What happens with all three open?",
  insight:"Call a full tank 180 parts. Each minute the two green arrows add parts and the orange arrow takes some away.",
  bridge:"Subtracting what leaves also helps when cutting material. If you remove a corner of a sheet, what happens to the length of its edge?"
 },
 notch:{
  hook:"You cut a corner out of a rectangular banner. Why might you still need just as much ribbon around the edge?",
  insight:"Trace the two dashed edges, then the two new edges. Each missing length reappears farther in, even as the banner loses area.",
  bridge:"A triangular banner brings another surprise. If you cut halfway down each side, what fraction of the fabric comes off?"
 },
 midline:{
  hook:"A designer cuts a triangular flag across the midpoints of its sides. How much fabric remains below the cut?",
  insight:"The orange triangle has half the width and half the height. Multiply those two fractions before removing its area from the whole.",
  bridge:"The same subtraction can measure a piece with a curved edge, as long as we recognize the shape that came out."
 },
 sector:{
  hook:"A sprinkler sits at one corner of a square garden and just reaches the two neighboring corners. What area stays dry?",
  insight:"Follow the blue arc between the two edges. The wet part is a quarter of a disk, so subtract it from the square.",
  bridge:"Imagine watering a little more ground each day. When each day’s gain is the difference between two totals, how much arithmetic can we skip?"
 },
 cancel:{
  hook:"On day k, a tank gains 1/[k(k + 1)] of its capacity. Starting empty, how full is it after 40 days?",
  insight:"Write each share as the drop between neighboring unit fractions. The crossed-out halves and thirds show why only the starting and ending amounts matter.",
  bridge:"Some tanks lose a fraction of what is left at each step. Can a long chain of multiplications collapse just as neatly?"
 },
 chain:{
  hook:"A tank keeps half its water, then two thirds of the remainder, then three quarters. What fraction remains after 99 steps?",
  insight:"Follow each orange slash from a denominator to the next numerator. They match, leaving the very first numerator over the last denominator.",
  bridge:"Start with 100 liters. Compare the amount lost at each step with the differences in the previous sum. Can both methods predict what remains?"
 },

 array:{
  hook:"You need a bead for every dot in this design. How can you count them without losing your place?",
  insight:"Split after row five. Count five sevens in blue, then add one last seven in orange.",
  bridge:"Now you know how many beads you have. What if you know the total and need to find how many bags to pack?"
 },
 divideWhole:{
  hook:"You have 72 beads and put eight in each bag. How many full bags can you give your friends?",
  insight:"Each little box holds eight dots. Picture ten boxes first, then take away the extra eight beads.",
  bridge:"A craft table might have full packs and loose beads. How can one calculation count both kinds?"
 },
 order:{
  hook:"You find 18 loose beads and six packs of four. What should you count first?",
  insight:"Cover the loose dots with your hand. Count the beads in the green packs together, then uncover the rest and add them.",
  bridge:"Groups of ten can also help you measure a piece of string. How do you write a length between two whole numbers?"
 },
 place:{
  hook:"A machine cuts 258.3916 centimeters of string. How much length does the orange 9 stand for?",
  insight:"Start at the decimal point. One step to the right counts tenths and the next counts hundredths.",
  bridge:"Two rulers might show different numbers of digits. How can you tell which string is longer?"
 },
 compare:{
  hook:"You need the longer ribbon for a bow. Which should you pick, 0.7 meter or 0.68 meter?",
  insight:"Match one blue column to ten small squares. The two orange gaps show how far the green ribbon falls short.",
  bridge:"What if your measurement falls between two marks on the ruler? The size of each gap tells you which mark to use."
 },
 round:{
  hook:"A ribbon measures 4.376 meters. Which length should you write down if the shop records only hundredths?",
  insight:"Find the halfway mark at 4.375. The orange dot sits just past it, closer to the mark on the right.",
  bridge:"When joining two ribbons, keep their full lengths until you have the total. How can you line up measurements with different numbers of digits?"
 },
 add:{
  hook:"A tailor joins 4.6 meters of ribbon to 2.75 meters. How long is the ribbon before trimming?",
  insight:"Line up the decimal points. Write a zero in the empty hundredths place, then trade ten tenths for one whole.",
  bridge:"Ribbon needs a length. A patch of fabric needs a length and a width. How much of a square meter will the patch cover?"
 },
 decprod:{
  hook:"You cut a piece of cloth 1.2 meters long and 0.4 meter wide. How much area does it cover?",
  insight:"Count the four colored rows. Each little square is a tenth of a meter on each side, so a hundred fill one square meter.",
  bridge:"Small units made the cloth easy to count. Can they also tell us how many little bottles will fill a big tank?"
 },
 divideDecimal:{
  hook:"Your team brings water in 0.6-liter bottles. How many bottles will fill a 12.6-liter cooler?",
  insight:"Measure both amounts in tenths of a liter. The blue bottles fill 12 liters and the orange one fills the last six tenths.",
  bridge:"Tenths worked because both amounts fit the same scale. How can you get quarters and eighths onto one scale?"
 },
 parts:{
  hook:"Two friends share a chocolate bar. One eats a quarter and the other eats three eighths. How much is gone?",
  insight:"Split the large blue piece down the middle. The blue pieces and the orange pieces now have the same size, so you can count them together.",
  bridge:"Sharing changes when someone takes a piece of what remains. How do you find a fraction of another fraction?"
 },
 product:{
  hook:"Four fifths of the brownies are left. You give away two thirds of those. What fraction of the original tray is that?",
  insight:"Keep four of the five columns, then take two of the three rows. Only the green squares pass both tests.",
  bridge:"You found the size of a share. What if you know the size of each share and need to count how many will fit?"
 },
 divideFrac:{
  hook:"Each bow needs two fifths of a meter. After one bow, how much of another can a three-quarter-meter ribbon make?",
  insight:"Line up the green strip under the blue pieces. A full strip takes eight little pieces, so compare the seven left with eight.",
  bridge:"Finding how many groups fit can help you make a bigger batch of punch. How do you keep both flavors in balance?"
 },
 ratio:{
  hook:"A punch uses three cups of water for five cups of juice. How much juice goes with 12 cups of water?",
  insight:"Circle each batch in your mind. Every group of three blue dots needs its own five orange dots.",
  bridge:"What if you only know the difference between two amounts? Matching up equal groups can still tell you how large each group is."
 },
 ratioTotal:{
  hook:"You have five boxes of pencils and two of pens, all equally full. There are 18 more pencils than pens. How many items are there altogether?",
  insight:"Pair the blue boxes. The three orange boxes hold the whole difference, so divide 18 among just those boxes.",
  bridge:"Equal boxes make it easy to compare amounts. What happens if we always divide the whole into a hundred equal parts?"
 },
 percent:{
  hook:"A class has finished 35% of an 80-page book. How many pages have they read?",
  insight:"The blue rows cover three tenths of the book. The orange half row adds half of one more tenth.",
  bridge:"The whole book counted as 100%. When a test score goes up, which score should count as the whole?"
 },
 change:{
  hook:"Your score climbs from 60 to 72 points. Why is gaining 12 points different from gaining 12 percent?",
  insight:"The five blue boxes make up your starting score. The extra orange box adds one fifth of that original amount.",
  bridge:"Suppose you knew the final score and the increase, but the starting score was missing. How can you work backward to find an unknown?"
 },
 balance:{
  hook:"Three identical boxes and a 5-gram weight balance 20 grams. How heavy is each box?",
  insight:"Take five grams off both sides of the scale. Share what remains on the right equally among the three blue boxes.",
  bridge:"Removing the same amount from both sides undoes addition. How do you undo several steps when one of them changes the sign?"
 },
 brackets:{
  hook:"A number machine subtracts 3, multiplies by negative 2, then adds 8. What input gives 4?",
  insight:"Start at the green output and follow the orange arrows backward. Undo the last step first, keeping the minus sign when you divide.",
  bridge:"Working backward can recover a missing angle too. What if you know the whole turn and only one part of it?"
 },
 angles:{
  hook:"A path meets a straight road at 68 degrees on one side. What angle does it make on the other side?",
  insight:"Trace the turn from A to C around O. The blue and orange angles fill a half turn, so subtract the blue part from 180 degrees.",
  bridge:"A triangle has three corners in different places. Could we bring them together to make the same half turn?"
 },
 triangleAngles:{
  hook:"You know two corners of a triangular sail measure 48 and 67 degrees. How can you find the top angle?",
  insight:"The line across the top runs parallel to the base. The blue and green angles appear again beside the orange one, filling a straight line.",
  bridge:"Those angles fix the sail’s shape. To order enough fabric, what lengths do you need to find its area?"
 },
 triangle:{
  hook:"A model sail is a right triangle, 14 cm wide and 5 cm tall. How much fabric does it need?",
  insight:"Fit a second copy above the diagonal. Both triangles fill the rectangle exactly, so each gets half its area.",
  bridge:"Making a familiar rectangle worked for a triangle. Could a round piece of fabric be cut and rearranged in a similar way?"
 },
 circle:{
  hook:"A round patch measures 5 cm from center to edge. How can you measure its area using a rectangle?",
  insight:"Turn every other wedge upside down. Thinner wedges make a straighter row, one radius high and half the circle’s edge long.",
  bridge:"Cutting and arranging pieces also helps when a shape can grow. How can we describe a rectangle before we know its side lengths?"
 },
 expand:{
  hook:"A square garden grows 3 meters wider and 5 meters longer. What is its total area now?",
  insight:"Find the original blue square, both green strips and the orange corner. Add the four areas to get the size of the enlarged garden.",
  bridge:"Plotting an expression with a squared length gives a parabola. How can you find where its two sides meet?"
 },
 vertex:{
  hook:"A bike path dips below street level, then climbs again. Where is its lowest point, and how far down is it?",
  insight:"Match the two dots at equal heights. The dashed line halfway between them passes through the lowest point where the two halves meet.",
  bridge:"Try fencing a garden with 8 meters of wire. Its area is x times (4 − x). Where does that upside-down parabola reach its peak?"
 }
}

const stories={...original,...column("story")}
const order=[...Object.keys(original).slice(0,24),...[amcPlan,basicPlan,geometryPlan,juniorPlan].flatMap(plan=>Object.values(plan).flatMap(v=>v.split(" ")))]
export const pathPlan=Object.fromEntries(order.map(k=>[k,links[k]?{...stories[k],bridge:links[k]}:stories[k]]))
