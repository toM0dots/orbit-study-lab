import {labs} from "./junior/models.js"
import {jInfo,juniorPlan} from "./junior/outline.js"
import {geometryPlan,bookTitle,modelInfo} from "./geometry/outline.js"
import {newLessons} from "./paths/catalog.js"
import {amcPlan,basicPlan} from "./paths/outline.js"
import {pathPlan} from "./pathPlan.js"
import {moreLessons} from "./moreLessons.js"
import {reasoning} from "./reasoning.js"
import {calculus} from "./calculus.js"
import {books} from "./booklist.js"
import {examples} from "./lessons.js"

// Only plain data is persisted in IndexedDB. The source points to the teacher's
// worksheet, while the lesson and practice questions can apply it in a new way.
const T=(prompt,correct,other,hint,explain)=>({prompt,correct:String(correct),other:String(other),hint,explain})
const L=(topic,title,ref,anchor,summary,idea,tex,example,first,second,more=[])=>({
 topic,title,ref,anchor,summary,idea,tex,example,checks:[first,second],more
})
const mechanics=[
 L("slope","Motion from a curve","quadratic/1","Questions 3–4 · Read the input as time.",
 "A cart’s velocity is the slope of its position graph.",
 "Watch the cart turn around. Its position can be negative while its velocity is zero. The tangent tells you which way the cart moves, and its changing slope gives acceleration.",
 "x=t^2-4t+3,\\quad v=2t-4,\\quad a=2",
 "Use seconds and meters. At t = 2, x = −1 m and v = 0 m/s. At t = 3 the cart crosses x = 0 with v = 2 m/s. The acceleration is 2 m/s² throughout.",
 T("Move the cart to 2 seconds. Is it still moving?","It’s at rest","It’s moving","The curve is flat for an instant. Look at the tangent.","The tangent is horizontal, so the velocity is zero."),
 T("Is its acceleration also zero?","No","Yes","The slope goes from negative to positive.","Velocity changes by two meters per second every second.")),
 L("flight","Two directions, one flight","trig/1","Question 3 · Use the 6–8–10 triangle for velocity.",
 "The ball starts at 8 m/s across and 6 m/s up. Ignore air resistance.",
 "The velocity starts at 8 m/s across and 6 m/s up. Integrate each component separately, taking the launch point as the origin. Ignore air resistance and use g = 10 m/s².",
 "x=8t,\\quad y=6t-5t^2,\\quad v_y=6-10t",
 "At the peak, 6 − 10t = 0 gives 0.6 s. On level ground the ball lands at 1.2 s, so the range is 8 × 1.2 = 9.6 m.",
 T("Which velocity component vanishes at the top?","Vertical","Horizontal","The orange ball is still traveling toward the catcher.","Gravity changes only the upward component."),
 T("How fast is the ball moving at the top?","8 m/s","10 m/s","Keep only the horizontal part of the 6–8–10 triangle.","The horizontal component stays at eight meters per second."),["quadratic/1"]),
 L("ramp","Forces on a ramp","trig/2","Questions 14–18 · Resolve weight using special angles.",
 "The ramp is frictionless. Resolve gravity along and across the slope.",
 "On a frictionless incline, the support cancels the inward component of gravity. The parallel component changes the velocity. Choose downhill as positive.",
 "m\\frac{dv}{dt}=mg\\sin\\theta,\\qquad N=mg\\cos\\theta",
 "At 30°, sin 30° = 1/2. With g = 10 m/s², the downhill acceleration is 5 m/s². From rest, integration gives v = 5t, so the speed after 3 seconds is 15 m/s.",
 T("What fraction of the weight pulls downhill at 30°?","One half","All of it","At zero degrees, there is no pull along the surface. Which trig function is zero there?","The parallel component uses sine. The sine of thirty degrees is one half."),
 T("Double the mass. Does acceleration change?","No","Yes","Both inertia and the downhill force double.","Mass cancels from the equation of motion.")),
 L("drag","Approaching terminal speed","solve/20","Slide 20 · Move the terms containing the unknown to one side.",
 "From rest, a 3 kg cart feels a drive of 12 N and a drag of 3v.",
 "A 3 kg cart feels a drive of 12 N and resistance of 3v newtons. As it speeds up, the net force shrinks. Separate the variables or solve the linear differential equation from rest.",
 "3\\dot v=12-3v,\\qquad v(t)=4(1-e^{-t})",
 "With time in seconds, the speed approaches 4 m/s. At one second it reaches 4(1 − 1/e) ≈ 2.53 m/s. At v = 3 m/s there is still 3 N of net force.",
 T("At what speed would the forces balance?","4 m/s","12 m/s","Set twelve minus three times the speed equal to zero.","At four meters per second the resistance would match the drive."),
 T("Can the cart reach that speed in finite time?","No","Yes","The exponential term shrinks but stays positive.","Each second removes a fraction of the remaining gap.")),
 L("orbit","Why an orbit curves","ratio/1","Equivalent ratios · Compare how speed and force scale with radius.",
 "Gravity turns the velocity even when the speed stays fixed.",
 "In a circular orbit the velocity is tangent to the path. Its direction changes continuously. The inward gravitational force supplies the radial acceleration. Measure radius from the center of the planet.",
 "\\frac{GMm}{r^2}=\\frac{mv^2}{r},\\qquad v=\\sqrt{GM/r}",
 "For two circular orbits about the same planet, quadrupling the radius divides the speed by two. Since the path becomes four times as long, the orbital period increases eightfold.",
 T("Which way does acceleration point?","Toward the center","Along the path","Ask which way the planet pulls.","Gravity curves the path inward."),
 T("At four times the radius, how does circular speed change?","It halves","It doubles","Speed squared is inversely proportional to the radius.","One fourth of the squared speed gives half the speed."),["quadratic/1"]),
 L("work","Work under a curve","area/2","Question 6 · Use the same triangular area on a force graph.",
 "Each thin strip contributes force times a tiny displacement.",
 "A force along the motion grows from 0 to 5 N over 14 m. Adding the strips under the force graph gives work. Its time derivative gives instantaneous power.",
 "W=\\int F_x\\,dx=\\Delta K,\\qquad P=\\frac{dW}{dt}=F_xv_x",
 "The graph is triangular, so W = 14 × 5 ÷ 2 = 35 J. If the speed is 3 m/s at the final point, the power there is 5 × 3 = 15 W.",
 T("What is the average force over this displacement?","2.5 N","5 N","A straight line rises from zero to five.","For a linear ramp the average is halfway between the endpoints."),
 T("How much work over fourteen meters?","35 J","70 J","Use the area of the triangle, not its bounding rectangle.","Half of fourteen times five gives thirty-five joules.")),
 L("impulse","The area of a push","area/1","Question 4 · The base and height now represent time and force.",
 "The area under a force–time graph measures a change in momentum.",
 "The time integral of net force gives impulse. Stretching a triangular pulse in time can lower the peak force while preserving its area. This is one reason padding helps.",
 "J=\\int F_{\\rm net}\\,dt=\\Delta p",
 "The pulse lasts 2 s and peaks at 6 N. Its area is 6 N·s. For a 2 kg cart starting from rest, the final speed is 6 ÷ 2 = 3 m/s.",
 T("What is the impulse of the triangular pulse?","6 N·s","12 N·s","Its base is two seconds and its height is six newtons.","The area is six newton seconds."),
 T("Double the duration at the same impulse. What happens to the peak?","It halves","It doubles","The base doubles but the area stays fixed.","A wider triangle needs a lower peak.")),
 L("crash","When carts stick together","ratio/1","Question 1 · Use a mass ratio of 3 to 5.",
 "Momentum survives a collision even when kinetic energy decreases.",
 "Over a short collision, neglect the net external impulse. Each cart’s internal impulse is the negative of the other’s. Once joined, both carts have the same final velocity.",
 "m_1v_1+m_2v_2=(m_1+m_2)v_f",
 "A 3 kg cart at 8 m/s hits a stationary 5 kg cart and sticks. The momentum is 24 kg·m/s, giving a final speed of 3 m/s. Kinetic energy drops from 96 J to 36 J.",
 T("What mass moves after the carts lock?","8 kg","3 kg","Both carts now travel together.","Both masses contribute to the final momentum."),
 T("What is their shared speed?","3 m/s","8 m/s","Divide the original momentum of twenty-four by their combined mass.","The joined carts move at three meters per second."),["solve/20"]),
 L("torque","Turning a lever","trig/2","Question 14 · Find the component perpendicular to a lever.",
 "Only the force perpendicular to the lever turns it about the pivot.",
 "A force along a lever passes through the pivot and produces no torque there. For a fixed axis, add signed torques, then divide by rotational inertia to find angular acceleration.",
 "\\tau=rF\\sin\\theta,\\quad I=\\int r^2\\,dm,\\quad \\sum\\tau=I\\alpha",
 "A force of 12 N acts at 30° to a 0.5 m arm. Its perpendicular component is 6 N, giving 3 N·m. With I = 1.5 kg·m², the angular acceleration is 2 rad/s².",
 T("Which part of the pull turns this lever?","Perpendicular","Parallel","Imagine pulling straight out along the handle.","Only the perpendicular component produces a moment about the pivot."),
 T("Turn the pull from 30° to 90°. What happens to the torque?","It doubles","It halves","The sine rises from one half to one.","The full force now acts perpendicular to the arm.")),
 L("roll","Energy in rolling","quadratic/1","Questions 6–8 · Compare terms that depend on a square.",
 "A rolling wheel shares energy between travel and spin.",
 "For rolling without slipping, the center travels one radius for every radian turned. The kinetic energy adds motion of the center of mass and rotation about that center.",
 "K=\\tfrac12 Mv^2+\\tfrac12 I\\omega^2,\\qquad v=R\\omega",
 "For a uniform solid disk, I = MR²/2, so the spin energy is Mv²/4. A 2 kg disk rolling at 4 m/s has 16 J in translation and 8 J in rotation, for 24 J total.",
 T("For a solid disk, which part has more energy?","Travel","Spin","Compare one half with one quarter.","Travel carries twice as much energy as spin."),
 T("If speed doubles, total kinetic energy becomes…","Four times as large","Twice as large","Both terms grow with the square of speed.","Both the travel and spin energies quadruple.")),
 L("spin","Pulling mass inward","ratio/1","Equivalent ratios · Hold a product constant as one factor changes.",
 "Two equal masses move inward on a light rod with no external torque.",
 "For a symmetric rotor about its fixed axis, angular momentum is moment of inertia times angular velocity. A net external torque would change that angular momentum. Internal work can change the rotational energy.",
 "\\tau_{\\rm ext}=\\frac{dL}{dt},\\quad L=I\\omega,\\quad K=\\frac{L^2}{2I}",
 "Two equal point masses spin on a light rod. Halve both radii and I falls to one quarter. At fixed angular momentum a spin rate of 3 rad/s rises to 12 rad/s. Pulling the masses inward supplies energy.",
 T("Halve each radius. What fraction of the inertia remains?","One quarter","One half","Each point mass contributes mass times radius squared.","Half the radius gives one quarter of the inertia."),
 T("When both radii halve, how does the spin rate change?","It quadruples","It halves","Keep inertia times spin rate constant.","The rotor needs four times the spin rate to keep the same angular momentum."),["quadratic/1"]),
 L("spring","The rhythm of a spring","trig/3","Question 29 · Interpret the sine graph as position over time.",
 "The farther the spring stretches, the harder it pulls back.",
 "For an ideal horizontal spring, acceleration is proportional to displacement and points the other way. Differentiate a sinusoid twice to recover that rule.",
 "m\\ddot x=-kx,\\quad \\omega=\\sqrt{k/m},\\quad T=2\\pi/\\omega",
 "Take x = 3 sin(2t) cm with t in seconds. Then v = 6 cos(2t) cm/s and a = −12 sin(2t) cm/s². The amplitude is 3 cm and the period is π seconds.",
 T("Where is the speed greatest?","At the center","At either end","At an endpoint the mass reverses direction.","At the center the spring stores the least energy."),
 T("How long is a full cycle of this graph?","π seconds","2π seconds","The argument of sine advances twice as fast as time.","The phase increases by two pi in pi seconds."))
]

const contest=[
 L("pairs","One choice or a pair?","pairs/2","Compare a single item with a full lunch.",
 "Three sandwiches, two drinks. Each row pairs a sandwich with both drinks.",
 "First decide what makes one outcome. A single item comes from one of two separate lists. A complete lunch requires a choice from each list.",
 "3+2=5,\\qquad 3\\times 2=6",
 "With three sandwiches and two drinks, a student buying one thing has five options. Buying a sandwich and a drink gives three rows of two lunches.",
 T("How many ways can I buy just one item?",5,6,"Pick from one list or the other.","Three sandwiches plus two drinks give five single items."),
 T("How many different lunches include one of each?",6,5,"Each sandwich goes with both drinks.","Three rows of two make six pairs."),["add/1"]),
 L("teams","Teams and titles","permute/2","Questions 7–8 · Give the same two people different roles.",
 "Swap the people. Did the outcome change?",
 "Five people can fill two different roles in 5 × 4 ways. An unordered pair appears twice in this list, once in each order.",
 "P(5,2)=20,\\qquad {5\\choose 2}=\\frac{20}{2}=10",
 "A captain and deputy can be assigned in 20 ways. A pair of helpers with identical jobs can be chosen in just 10 ways.",
 T("Swap captain and deputy. Is it a new assignment?","Yes","No","The person wearing each badge changes.","The two jobs are different, so order matters."),
 T("How many pairs of helpers from five students?",10,20,"Each pair has been listed in both orders.","Divide twenty by two to remove duplicate pairs."),["count/2"]),
 L("zero","When zero comes last","case/5","Problem 13 · Three-digit even numbers without repetition.",
 "Make a three-digit even number using 0 to 5 without repeating a digit.",
 "Use digits 0 through 5. An even number must end in 0, 2 or 4. Split off zero because the first digit cannot be zero.",
 "5\\cdot4+2\\cdot4\\cdot4=52",
 "Ending in zero gives 5 choices for the first digit and 4 for the middle. For each of 2 and 4 at the end, the first digit has 4 choices and the middle also has 4.",
 T("If zero is last, how many first digits are possible?",5,4,"All five nonzero digits are still free.","Any of one through five can lead."),
 T("How many valid numbers end in two?",16,20,"Reserve two, then exclude zero only from the first position.","Four choices for the first digit and four for the middle make sixteen.")),
 L("gaps","Keeping objects apart","count/3","Method 6 · Leave space between the three marked people.",
 "Place X, Y and Z in separate gaps between or beside the four people.",
 "Line up the four unmarked people first. Three distinct marked people must occupy separate gaps. The two ends count as gaps too.",
 "4!\\binom{5}{3}3!=1440",
 "Start with 24 orders of the first group. Choose 3 gaps in 10 ways. Order the other three people in 6 ways. Each valid line can be built just once.",
 T("How many gaps do you see, including the ends?",5,3,"Count both outside spaces as well.","Three inside and two outside make five gaps."),
 T("Once three gaps are chosen, how many orders fill them?",6,3,"The first gap has three choices, the next has two.","Three times two times one gives six orders.")),
 L("block","Books that stay together","count/4","Method 7 · Arrange books A and B side by side.",
 "A block can move as one and still change order inside.",
 "Bind books A and B together. There are now four objects on the shelf. Each arrangement has two possible orders inside the block.",
 "4!\\times2!=48",
 "The block can occupy any of four positions among C, D and E. The remaining books have 6 orders. Allow AB and BA to get 4 × 6 × 2 = 48.",
 T("How many objects do we arrange after binding A and B?",4,5,"Count the pair once.","The block and three other books make four objects."),
 T("How many valid shelves are there?",48,24,"Remember to try both orders inside the block.","Twenty-four block arrangements each have two internal orders."),["combinatorics/6"]),
 L("sets","Count the overlap once","venn/8","Football and basketball · Read the four regions.",
 "Of 30 students, 18 play football, 14 play basketball and 6 play both.",
 "In a class of 30, 18 play football, 14 play basketball and 6 play both. Adding the two team counts includes the six shared students twice.",
 "|A\\cup B|=18+14-6=26",
 "There are 12 football-only students and 8 basketball-only students. Add 6 shared students for a total of 26 who play at least one sport. The remaining 4 play neither.",
 T("How many play only football?",12,18,"Take the overlap away from the football total.","Eighteen minus six leaves twelve."),
 T("How many play at least one sport?",26,32,"Add each of the three inside regions once.","Twelve, six and eight add to twenty-six."),["divisible/1"]),
 L("chance","At least one","venn/20","Use the complement of playing neither sport.",
 "Pick one of 30 students at random. Who plays at least one sport?",
 "Choose one student uniformly from a class of 30. All but four play at least one sport. The event we want and its complement partition the class.",
 "1-P(\\text{neither})=1-\\frac{4}{30}=\\frac{13}{15}",
 "To find the probability of exactly one sport, remove the six students who play both as well. That leaves 20 out of 30, or two thirds.",
 T("How many students play neither sport?",4,6,"Count the students in the orange group.","Four out of thirty play neither sport."),
 T("How many students play exactly one sport?",20,26,"Leave out the people who play both sports and those who play neither.","Removing six who play both and four who play neither leaves twenty students."),["venn/19","combinatorics/6"]),
 L("multiples","Divisibility in blocks","divisible/4","Problem 10 · Multiples of 2, 3 or 5 from 1 to 90.",
 "From 1 to 90, mark the multiples of 2, 3 or 5 in blocks of thirty.",
 "A block of 30 integers captures a full pattern because 30 is the least common multiple of 2, 3 and 5. In the first block, eight numbers escape all three tests.",
 "90-3\\times8=66",
 "The survivors in 1 through 30 are 1, 7, 11, 13, 17, 19, 23 and 29. Each later block has the same eight positions. Thus 24 of the 90 escape, and 66 are divisible by at least one divisor.",
 T("How many full blocks of thirty fit in ninety?",3,2,"Use one block for each group of thirty integers.","There are three identical patterns."),
 T("How many of the ninety escape all three divisors?",24,66,"Count the eight unmarked cells in each block.","Three groups of eight give twenty-four survivors.")),
 L("reverse","Reversing digits","word/2","Problem 5 · A two-digit number and its reverse.",
 "A number is four times its digit sum. Reversing it adds 27.",
 "A number is four times its digit sum. Reversing it adds 27. Let a denote the tens digit and b the ones digit. The reversal adds nine times their difference.",
 "9(b-a)=27,\\qquad 10a+b=4(a+b)",
 "The first relation gives b − a = 3, and the second gives b = 2a. So a = 3 and b = 6. Check that 36 is four times 9 and that 63 − 36 = 27.",
 T("How much larger is the ones digit than the tens digit?",3,9,"Divide the change of twenty-seven by nine.","The digits differ by three."),
 T("Which original number fits both clues?",36,47,"Test whether the number is four times its digit sum.","The digits add to nine. Four times nine gives thirty-six.")),
 L("clock","Two moving hands","word/1","Problem 1 · Find the first right angle after one o’clock.",
 "Start at one o’clock and wait for the first right angle.",
 "At one o’clock the minute hand trails by 30°. The minute hand turns 6° per minute and the hour hand turns 0.5°. Their relative speed is 5.5° per minute.",
 "5.5t=30+90,\\qquad t=21\\tfrac9{11}",
 "The minute hand first catches up, then gains another 90°. The time is 120 ÷ 5.5 = 240/11 minutes. The requested mixed-number sum is 21 + 9 + 11 = 41.",
 T("How many degrees must the minute hand gain?",120,90,"It starts thirty degrees behind.","Thirty degrees to catch up, then ninety more."),
 T("How many degrees does it gain per minute?","5.5","6","The hour hand is moving too.","Subtract half a degree from six degrees each minute.")),
 L("notch","A missing corner","corner/1","Problem 1 · Area and perimeter of a cut rectangle.",
 "Removing a corner takes away area. Trace what happens to the edge.",
 "A 12 by 8 rectangle loses a 5 by 3 corner. The two new edges exactly replace the horizontal and vertical lengths that disappeared.",
 "A=12\\cdot8-5\\cdot3,\\qquad P=2(12+8)",
 "The original area is 96 cm². Remove 15 cm² to get 81 cm². The two missing edges total 8 cm, and the two new edges also total 8 cm, so the perimeter stays 40 cm.",
 T("How many square centimeters are removed?",15,8,"Multiply the sides of the cutout.","Five times three gives fifteen square centimeters."),
 T("What happens to the perimeter?","It stays the same","It gets shorter","Match the two dashed edges to the new inside edges.","Each lost length is replaced by one of the same length."),["area/3"]),
 L("cancel","The terms that survive","sum/3","Problem 9 · Add the first forty terms.",
 "Split each 1/[k(k + 1)] into two fractions, from k = 1 to 40.",
 "For consecutive denominators, subtracting two unit fractions leaves a numerator of one. Write out the first few differences to see which terms disappear.",
 "\\frac{1}{k(k+1)}=\\frac1k-\\frac1{k+1}",
 "From k = 1 through 40, the negative half cancels the next positive half, and so on. The two surviving terms give 1 − 1/41 = 40/41.",
 T("Which positive term cancels the first negative half?","1/2","1/3","The second pair starts with a positive fraction.","The positive half in the next pair cancels it."),
 T("What is the final denominator after forty pairs?",41,40,"The negative term uses the next integer.","The last pair ends with negative one over forty-one."))
]

const foundations=[
 L("array","Equal groups","multiply/1","Problem 1 · Build six groups of seven.",
 "Six rows of seven dots. Try counting five rows first.",
 "Seven dots in each of six rows give six equal groups. Split the array after the fifth row to use a fact you already know.",
 "6\\times7=5\\times7+1\\times7",
 "Five rows contain 35 dots. The last row adds seven, so the full array has 42 dots. Reading seven columns of six gives the same total.",
 T("How many dots fill the first five rows?",35,30,"There are seven in each row.","Five groups of seven give thirty-five."),
 T("Add the last row. How many dots altogether?",42,40,"Add seven to thirty-five.","Six groups of seven make forty-two."),["basic/1"]),
 L("place","Decimal place value","place/3","Find each digit’s place in 258.3916.",
 "Every step to the right divides the place value by ten.",
 "The first place after the decimal point holds tenths. The next holds hundredths. A digit tells you how many copies of that place you have.",
 "0.3916=\\frac3{10}+\\frac9{100}+\\frac1{1000}+\\frac6{10000}",
 "In 258.3916 the 9 is in the hundredths place, so it contributes 0.09. The final 6 is four places after the decimal point, so it contributes 0.0006.",
 T("Which digit sits in the hundredths place?",9,3,"Count two steps to the right of the point.","The nine comes immediately after the tenths digit."),
 T("What is the value of that nine?","0.09","0.9","Think of nine pieces out of one hundred.","Nine hundredths is zero point zero nine."),["place/5"]),
 L("add","Adding decimals","decimal/1","Problem 5 · Add 4.6 and 2.75.",
 "Line up the decimal points to match each place.",
 "Writing 4.6 as 4.60 keeps the same value. Start in the hundredths column, then exchange ten tenths for one whole when adding the next column.",
 "4.60+2.75=7.35",
 "Zero hundredths plus five gives five. Six tenths plus seven gives thirteen tenths, or one whole and three tenths. Add the carried one to 4 and 2 to get 7.",
 T("Which digit can we write after 4.6 without changing its value?",0,6,"A trailing zero leaves the value unchanged.","Four point six equals four point six zero."),
 T("What is the sum of the two numbers?","7.35","6.35","The tenths column makes one extra whole.","The carried one gives seven wholes and thirty-five hundredths."),["place/5"]),
 L("parts","Adding fractions","fraction/1","Problem 3 · Add one quarter and three eighths.",
 "Rename the parts so they are all the same size.",
 "Each quarter can be split into two eighths. The size of the whole stays fixed. Count the shaded eighths after splitting.",
 "\\frac14+\\frac38=\\frac28+\\frac38=\\frac58",
 "The first strip covers two eighths. Put three more eighths beside it. Five out of eight equal pieces are now shaded.",
 T("How many eighths make one quarter?",2,4,"Split each quarter in half.","Two eighths cover the same length as one quarter."),
 T("What fraction is shaded altogether?","5/8","4/8","Count two blue pieces and three orange pieces.","Five of the eight equal parts are shaded."),["basic/2"]),
 L("product","A fraction of a fraction","fraction/2","Problem 17 · Multiply two thirds by four fifths.",
 "The overlap shows a part of a part.",
 "Use three rows and five columns. Shade two rows and mark four columns. Every little square has the same area, so the overlap can be counted.",
 "\\frac23\\times\\frac45=\\frac{2\\times4}{3\\times5}=\\frac8{15}",
 "The grid contains 15 equal squares. Eight squares belong to both shaded regions. That is why taking two thirds of four fifths gives eight fifteenths.",
 T("How many small squares make the whole?",15,8,"Count three rows of five.","The whole has fifteen equal squares."),
 T("How many squares are in both regions?",8,6,"Count four squares in each of two rows.","Two rows of four make eight squares in the overlap.")),
 L("ratio","Keeping a ratio","ratio/1","Problem 1 · Complete 3 to 5 as 12 to an unknown.",
 "Multiply both parts by the same factor.",
 "A recipe uses three parts blue to five parts orange. Four identical batches use four times as much of each color, preserving the mixture.",
 "3:5=12:20",
 "To get from 3 to 12, multiply by 4. Apply that same factor to 5 to get 20. Dividing both new numbers by 4 brings back the original ratio.",
 T("How many groups of three make twelve?",4,3,"Divide twelve by three.","Four identical groups make twelve."),
 T("How many orange parts go with twelve blue?",20,14,"Use that same factor on five.","Five parts in each of four groups makes twenty.")),
 L("percent","A share of a hundred","percent/1","Problem 7 · Find 35 percent of 80.",
 "One percent means one part in a hundred.",
 "Thirty-five shaded cells represent 35% of the grid. If the whole grid stands for 80, each cell stands for 0.8.",
 "35\\%=\\frac{35}{100}=0.35",
 "Ten percent of 80 is 8. Three groups give 24, and another five percent adds 4. Together 35% of 80 is 28.",
 T("How many cells represent thirty-five percent?",35,65,"The grid has one hundred cells.","Each square represents one percent."),
 T("If the whole is eighty, what is thirty-five percent of it?",28,35,"Add thirty percent of eighty to five percent of eighty.","Twenty-four plus four gives twenty-eight."),["place/7"]),
 L("balance","Keeping an equation balanced","solve/1","Opening puzzle · Find the value of each equal box.",
 "Whatever you remove from one side, remove from the other.",
 "Three identical boxes and five loose units weigh twenty units. Remove five from each side, then share the remaining weight equally across the boxes.",
 "3x+5=20\\quad\\Rightarrow\\quad 3x=15",
 "Subtract five on each side to leave fifteen. Divide both sides by three. Each box is five units, and 3 × 5 + 5 = 20 checks the result.",
 T("After taking away five, what total is left?",15,25,"Take five from twenty.","Both sides now equal fifteen."),
 T("What is in each of the three boxes?",5,3,"Share fifteen equally among three boxes.","Three fives make fifteen."),["solve/4"]),
 L("angles","Angles on a line","angles/3","Problem 14 · Points A, O and C are on a straight line.",
 "The two adjacent angles together make half a turn.",
 "A full turn is 360°. The straight path from ray OA to ray OC is half of that. Ray OB splits it into two smaller angles.",
 "\\angle AOB+\\angle BOC=180^\\circ",
 "With 68° on the left, the angle on the right is 180° − 68° = 112°. It must be obtuse because the given angle is acute.",
 T("How many degrees make a straight angle?",180,90,"Think of half a full turn.","Half of three hundred and sixty is one hundred and eighty."),
 T("One angle is 68 degrees. What is the other?",112,22,"Subtract sixty-eight from one hundred and eighty.","The missing angle is one hundred and twelve degrees.")),
 L("triangle","Half a rectangle","area/2","Question 6 · A triangle with base 14 cm and height 5 cm.",
 "Two copies of this right triangle fill a rectangle.",
 "The base and the perpendicular height set the area. For a slanted triangle, draw the perpendicular to the base line. The slanted edge can be longer than the height.",
 "A=\\frac12 bh",
 "A rectangle 14 cm across and 5 cm high has area 70 cm². Cut along a diagonal. Each triangle has half the area, or 35 cm².",
 T("What is the area of the full rectangle in square centimeters?",70,19,"Multiply fourteen by five.","Fourteen columns of five squares make seventy."),
 T("How many square centimeters belong to one triangle?",35,70,"The diagonal makes two equal pieces.","Half the area is thirty-five square centimeters."),["area/1"]),
 L("expand","Multiplying binomials","expand/1","Problem 4 · Expand the two side lengths.",
 "Each piece of one side pairs with each piece of the other.",
 "The area of a rectangle with sides x + 3 and x + 5 can be found as four smaller rectangles. Only pieces with the same power can be combined.",
 "(x+3)(x+5)=x^2+5x+3x+15",
 "Add the two strips to get 8x. The complete expression is x² + 8x + 15. As a check, use x = 2. Both calculations give 35.",
 T("What is the area of the small corner?",15,8,"Its sides are three and five.","Three times five gives fifteen."),
 T("What is the coefficient of x after combining the strips?",8,15,"Add five copies of x to three copies.","The two strips add up to eight copies of x.")),
 L("vertex","Reading a parabola","quadratic/1","Questions 3–4 · Evaluate the function at zero and two.",
 "The turning point sits on the mirror line of a parabola.",
 "The two roots are equally far from the mirror line. Completing the square reveals both the horizontal shift and the lowest point.",
 "f(x)=x^2-4x+3=(x-2)^2-1",
 "At x = 0 the output is 3. The square is smallest at x = 2, where the output is −1. At x = 4 the output returns to 3.",
 T("Which input gives the lowest point?",2,3,"Look halfway between the two roots.","The roots are one and three, so the middle is two."),
 T("What is the output there?","−1","1","Substitute two into the function.","Four minus eight plus three is negative one."))
]

// Used only for teacher source audits. Student bundles omit the original file catalog.
export function material(ref){
 const [name,page]=ref.split("/"),book=books[name]
 if(name==="junior")return {reading:name,original:"Photo.pdf",length:15,page:+page,link:"./junior/"+page+".jpg",preview:"./junior/"+page+".jpg"}
 if(name==="model")return {reading:name,original:bookTitle,length:223,page:+page,link:"./models/"+(+page+21)+".webp",preview:"./models/"+(+page+21)+".webp"}
 return {...book,page:+page,reading:name,link:"./reading/"+name+".pdf#page="+page,preview:"./reading/"+name+"-"+page+".jpg"}
}
function course(id,title,cover,rows,units){
 return {id,title,cover,sample:true,classroom:true,items:rows.map((row,i)=>{
  const {topic,ref,anchor,more,title,summary,idea,example,tex}=row
  const checks=[...row.checks,T(...reasoning[topic])]
  const turns=checks.map(({prompt,correct,other,hint,explain},j)=>{
   const right=(topic.charCodeAt(0)+topic.length+cover+i+Math.floor(i/2)+j)%2
   return {lesson:true,prompt,choices:right?[other,correct]:[correct,other],right,hint,explain}
  })
  const facts=checks.map(t=>[t.prompt,t.correct+". "+t.explain])
  const unitGroup=units[i]
  const steps=row.steps||calculus[topic]
  const story=pathPlan[topic]
  const text=[title,...(jInfo[topic]?[jInfo[topic].cn,labs[topic].cn]:[]),...(modelInfo[topic]?[modelInfo[topic].cn]:[]),story.hook,summary,story.insight,idea,example,story.bridge,...checks.map(t=>t.explain),...(steps?[steps[0],steps[2]]:[])].join("\n")
  return {topic,steps,story,id:id+"-"+topic,kind:"class",title,summary,idea,example,tex,ref,anchor,more,turns,unitGroup,text,
   source:title,unit:"Lesson",page:i+1,facts,ask:["Explain this simply","Show a worked example",checks[2].prompt]}
 })}
}
const catalog=new Map([...mechanics,...contest,...foundations,...moreLessons,...newLessons].map(l=>[l.topic,l]))
function plan(id,title,cover,groups){
 const rows=[],units=[]
 for(const [group,topics] of Object.entries(groups)){
  for(const topic of topics.split(" ")){rows.push(catalog.get(topic));units.push(group)}
 }
 return course(id,title,cover,rows,units)
}
export const classes=[
 plan("physics-c","AP Physics C: Mechanics",0,{
  "Unit 1 · Kinematics":"slope signed vary flight",
  "Unit 2 · Forces":"ramp grip pulley drag orbit",
  "Unit 3 · Work and energy":"work well watts",
  "Unit 4 · Momentum":"impulse crash center",
  "Unit 5 · Torque and rotation":"angular torque rod",
  "Unit 6 · Rotating systems":"roll spin impact",
  "Unit 7 · Oscillations":"spring pendulum swing"
 }),
 plan("amc-8","AMC 8",1,amcPlan),
 plan("fundamental","Fundamental Math",2,basicPlan),
 plan("geometry-models","Geometry Models",3,geometryPlan),
 plan("middle-physics","Middle School Physics",4,juniorPlan)
]
// Refresh built-in content without losing a user's added files, bookmarks, chats or scores.
export function restoreCourses(previous=[]){
 const builtins=[...classes,...examples]
 const custom=previous.filter(c=>!builtins.some(b=>b.id===c.id))
 return [...builtins.map(b=>{
  const old=previous.find(c=>c.id===b.id)
  if(!old)return b
  const retained=old.items.filter(l=>l.imported&&!b.items.some(x=>x.id===l.id))
  return {...b,items:b.items.concat(retained)}
 }),...custom]
}
