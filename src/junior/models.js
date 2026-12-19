import {lesson} from "../paths/lesson.js"
import {jInfo} from "./outline.js"

export const juniorLessons={},labs={}
// Each family supplies two different questions per setting. The lesson,
// interactive diagram, diagnostic and practice share the same quantities.
function J(k,title,prereq,hook,insight,cn,tex,starter,pitfall,bridge,dial,make){
 const [q,right,other,hint]=starter.split("|")
 const [label,unit,input]=dial
 labs[k]={title,cn,label,unit,input,make,insight,hint,pitfall}
 const turn=([prompt,key,wrong,why,math])=>[prompt,key,wrong,why,why+". "+math+"."].join("|")
 const first=make(4)[0],second=make(5)[1]
 const [prompt,v,w,why,math]=make(7)[0]
 const options=[v,w,v+1===w?v+2:v+1]
 const work=[first[0],first[3],first[4],2,"Result = "+first[2],pitfall]
 const ref=jInfo[k].pages.map(n=>"junior/"+n).join(" ")
 juniorLessons[k]=lesson(title,ref,prereq,hook,insight,tex,work.join("|"),starter+"|"+insight,turn(first),turn(second),
  [prompt,...options,pitfall,why+". "+math+"."].join("|"),[q,right,other,insight].join("|"),bridge)
 juniorLessons[k].example=first[0]+" "+first[3]+". "+first[4]+"."
}
export function juniorProblem(k,a,t=false){
 const [question,answer,wrong,step,eq]=labs[k].make(a)[+t]
 return {question,answer:String(answer),numeric:true,exact:true,hint:step,explain:step+". "+eq+".",
  patterns:t?[]:[[wrong,k]],picture:[k,a,t]}
}

J("jHeat","Why hands get warm",null,
 "Rub your palms together, then hold a warm cup. How does energy reach your hands each time?",
 "Rubbing transfers energy by work. A hotter cup transfers energy by heating. Both can raise internal energy. Faster random motion also helps a scent spread through warm air.",
 "搓手时摩擦做功，捧热杯时发生热传递。两种方式都能增加内能。温度越高，分子无规则运动越剧烈，扩散通常越快。",
 "\\Delta E_{\\rm int}=W_{\\rm on}+Q_{\\rm in}",
 "What warms your hands as you rub them?|Work by friction|Heat from a hotter object|Imagine the hands start at the same temperature.",
 "Follow both arrows. Energy escaping to the air reduces the gain.",
 "Would the same amount of energy warm a mug and a full kettle equally?",
 ["Work done","J",a=>3*a+" J"],
 a=>[[`Rubbing transfers ${3*a} J to a block. It gives ${a} J to the air. How many joules does it gain overall?`,2*a,4*a,"Start with the work done and subtract the heat lost",`Gain = ${3*a} − ${a} = ${2*a} J`],
 [`Air in a pump gains ${2*a} J while losing ${a} J as heat. How many joules of work compress it?`,3*a,a,"The work must also replace the heat that escaped",`Work = ${2*a} + ${a} = ${3*a} J`]])

J("jWater","The half-full kettle","jHeat",
 "Why does a half-full kettle reach the same temperature sooner?",
 "Each kilogram of water needs 4.2 kJ per degree Celsius. For the same material, a smaller mass needs less energy for the same rise. Count the degrees between the two marks.",
 "水每千克升高 1℃ 需要 4.2 kJ。用末温减初温得到温差，再乘质量和比热容。相同热量分给更多水，温升更小。",
 "Q=cm\\Delta T",
 "A cup warms from 20°C to 40°C. Which value belongs in ΔT?|20°C|40°C|Count only the degrees the water climbed.",
 "The thermometer starts above zero. Use the temperature change, then multiply by the mass and specific heat.",
 "A flame also heats the room. How much of the fuel energy actually reaches its target?",
 ["Temperature rise","kJ",a=>5*a+"°C"],
 a=>[[`1 kg of water goes from 20°C to ${20+5*a}°C. At 4.2 kJ per kg per °C, how much heat in kJ enters the water?`,21*a,21*a+84,`Use the rise of ${20+5*a} − 20 = ${5*a}°C`,`Q = 4.2 × 1 × ${5*a} = ${21*a} kJ`],
 [`Two kilograms of water at 20°C absorb ${42*a} kJ. Using c = 4.2 kJ per kg per °C, what is the final °C reading?`,20+5*a,5*a,"Divide by the heat needed per degree, then add 20",`Final = 20 + ${42*a} ÷ 8.4 = ${20+5*a}°C`]])

J("jEngine","Where the fuel goes","jWater",
 "A toy engine burns fuel. Why does the exhaust warm up as the wheels turn?",
 "Follow the split. Only part of the fuel energy becomes useful work. In a four-stroke engine, intake and compression prepare the gas, expansion does work, then exhaust carries energy out.",
 "燃料完全燃烧放出 Q = qm 的热量。热机效率是有用功除以燃料放热量。四冲程中，做功冲程把内能转化为机械能。",
 "Q=qm,\\quad\\eta=\\frac{W_{\\rm useful}}{Q}",
 "Which energy belongs on top in engine efficiency?|Useful work|All fuel energy|What did you want the engine to do?",
 "The output is one share of the total input. The energy leaving as heat is the other share.",
 "Batteries transfer energy without burning fuel. What moves in their wires?",
 ["Useful work","%",a=>10*a+" J"],
 a=>[[`A model engine receives 200 J and does ${10*a} J of useful work. What is its efficiency in percent?`,5*a,a===10?25:100-5*a,"Divide useful work by the full energy input",`Efficiency = ${10*a} ÷ 200 × 100% = ${5*a}%`],
 [`A fuel releases 40 kJ per gram. An engine burns ${a} g completely at 25% efficiency. How many kJ become useful work?`,10*a,40*a,"Multiply the fuel mass by its heating value, then keep one quarter",`Work = 40 × ${a} ÷ 4 = ${10*a} kJ`]])

J("jStatic","A balloon on the wall",null,
 "Rub a balloon on cloth. How can it stick to a wall that has no net charge?",
 "Electrons can move from cloth to rubber. The negative balloon shifts charge slightly inside the wall. The nearer side becomes more positive, so attraction wins. Two negative balloons repel.",
 "摩擦起电是电子转移。得到电子的物体带负电。带电气球让墙内电荷略微分离，近处异性电荷的吸引更强。同种电荷相互排斥。",
 "Q_{\\rm before}=Q_{\\rm after}",
 "A neutral balloon gains electrons. Which sign does it have now?|Negative|Positive|Each electron carries one negative charge.",
 "Track electrons moving in and out separately. Electrons that leave cancel part of the excess.",
 "Rubber holds charge in place. What lets charge keep moving through a lamp?",
 ["Electrons gained","extra electrons",a=>String(2*a)],
 a=>[[`A neutral bead gains ${2*a} electrons and loses 2. How many extra electrons remain?`,2*a-2,2*a+2,"Take away the electrons that left",`Excess = ${2*a} − 2 = ${2*a-2} electrons`],
 [`Two neutral beads together gain ${3*a} electrons. The first ends with ${a} extra. How many extra electrons are on the second?`,2*a,3*a,"The final excess is shared between both beads",`Second bead = ${3*a} − ${a} = ${2*a} electrons`]])

J("jLoop","One broken lamp","jStatic",
 "Why can a bike’s rear light stay on when the front lamp breaks?",
 "Trace a full loop back to the battery. A break stops every lamp on that path. Parallel branches have their own return paths. A wire bypassing the load can create a short circuit.",
 "串联只有一条通路，一处断开会影响全路。并联各支路可独立通电。只沿导线直接连通电源两端会造成短路，不能在实物上尝试。",
 "N_{\\rm lit}=N_{\\rm branches\\ closed}\\times N_{\\rm lamps/branch}",
 "If one branch breaks, does the other complete path stay lit?|Yes|No|Trace a route that avoids the break.",
 "A break darkens the whole series string on that branch. Count the intact branches before counting bulbs.",
 "If charge has two paths, how much of the current takes each one?",
 ["Intact branches","lit lamps",a=>String(a)],
 a=>[[`A sign has ${a+1} parallel rows of two series lamps each. One row breaks. How many lamps stay lit?`,2*a,2*a+1,"Remove the entire broken row, then count two per working row",`Lit = (${a+1} − 1) × 2 = ${2*a} lamps`],
 [`A sign has ${2*a} parallel rows with three series lamps each. Only ${3*a} lamps light. How many rows are dark?`,a,3*a,"Find the lit row count by dividing by three",`Dark rows = ${2*a} − ${3*a} ÷ 3 = ${a}`]])

J("jAmps","A fork in the circuit","jLoop",
 "Two lights share a battery. Does either light use up the current passing through it?",
 "An ammeter counts charge passing a point each second. Put it in series in the model. Current stays the same along a single path and the branches add at a junction.",
 "电流表串联在被测电路中。电荷不会被灯泡消耗，串联电路各处电流相同。并联中干路电流等于各支路电流之和。",
 "I=I_1+I_2,\\quad 1\\,\\mathrm{A}=1000\\,\\mathrm{mA}",
 "Two branch currents rejoin. Which operation gives the main current?|Add|Average|Count all the charge crossing in one second.",
 "The branches carry charge at the same time. Add their rates instead of taking an average.",
 "Is the voltage also split at this fork?",
 ["Upper branch","mA",a=>20*a+" mA"],
 a=>[[`Branch meters show ${20*a} mA and 30 mA. How many mA pass through the main meter?`,20*a+30,10*a+15,"Add the two currents arriving at the junction",`I = ${20*a} + 30 = ${20*a+30} mA`],
 [`The main current is 0.5 A. One branch carries ${20*a} mA. What is the current in mA in the other branch?`,500-20*a,500+20*a,"Convert the total to milliamps before subtracting",`Other branch = 500 − ${20*a} = ${500-20*a} mA`]])

J("jVolts","What a voltmeter sees","jAmps",
 "Why can two lights each get the full battery voltage?",
 "A voltmeter compares two points. Across the same two rails it reads the same voltage. Along one series loop, the voltage drops add up to the battery voltage.",
 "电压表并联在被测元件两端。并联各支路跨接同一对端点，电压相同。串联各部分电压之和等于总电压。",
 "U_{\\rm series}=U_1+U_2,\\qquad U_{\\rm parallel}=U_1=U_2",
 "Where does a voltmeter go relative to a lamp?|Across its two ends|In the path of its current|It compares two points.",
 "The two drops share one supply. The known drop is already part of that supply.",
 "What could change the current while the battery voltage stays fixed?",
 ["Battery voltage","V",a=>a+2+" V"],
 a=>[[`Two lamps in series share ${a+2} V. The first drops 2 V. What voltage in V is across the second?`,a,a+4,"Subtract the first drop from the supply",`U₂ = ${a+2} − 2 = ${a} V`],
 [`Two parallel lamps are connected across ${2*a} cells of 1.5 V each, in series aiding. How many volts are across one lamp?`,3*a,1.5*a,"Add the cell voltages. Each branch spans the full pack",`U = ${2*a} × 1.5 = ${3*a} V`]])

J("jWire","A sliding dimmer","jVolts",
 "How can a sliding contact dim a lamp without changing the battery?",
 "Only the wire between the fixed end and the slider carries current here. A longer path adds resistance. A thicker wire gives charge more room to pass. Keep material and temperature fixed.",
 "滑动变阻器用一个固定端和滑片接入电路。看电流实际经过多长的电阻丝。同种材料、温度相同时，越长电阻越大，横截面积越大电阻越小。",
 "R=\\rho\\frac{L}{A}",
 "Which length matters in this dimmer?|Wire up to the slider|All the wire on the coil|Trace where the current leaves.",
 "The reading depends on how much wire is active and the resistance per unit length.",
 "With the dimmer fixed, can we predict the meter reading from the voltage?",
 ["Active length","Ω",a=>a+" cm"],
 a=>[[`A slider selects ${a} cm of wire rated 3 Ω per cm. What is the active resistance in Ω?`,3*a,a,"Each centimeter adds another 3 Ω in series",`R = 3 × ${a} = ${3*a} Ω`],
 [`A wire has resistance ${2*a} Ω. A replacement has the same length, material and temperature but twice the area. How many Ω now?`,a,4*a,"Doubling the cross section halves the resistance",`R = ${2*a} ÷ 2 = ${a} Ω`]])

J("jOhm","Reading two meters","jWire",
 "Can two meter readings tell you the resistance of a sealed component?",
 "The ammeter sits in the loop. The voltmeter spans the component. For a fixed resistor at constant temperature, twice the voltage gives twice the current. At fixed voltage, doubling resistance halves current.",
 "电流表串联，电压表并联。伏安法用 R = U/I 求电阻。一定温度下的定值电阻，电压加倍，电流也加倍，比值不变。电压不变时，电阻越大，电流越小。",
 "I=\\frac{U}{R},\\qquad R=\\frac{U}{I}",
 "Double the voltage across a fixed ohmic resistor. What happens to current?|It doubles|It halves|Keep resistance fixed.",
 "Voltage drives the current. Divide voltage by resistance to find the rate of charge flow.",
 "How do we replace a group of resistors with a single equivalent one?",
 ["Source voltage","mA",a=>a+" V"],
 a=>[[`A 100 Ω resistor has ${a} V across it. What current in mA does the ammeter read?`,10*a,100*a,"Divide volts by 100 Ω to get amperes, then multiply by 1,000",`I = ${a} ÷ 100 × 1,000 = ${10*a} mA`],
 [`A voltmeter reads ${a} V and an ammeter reads 200 mA. What is the measured resistance in Ω?`,5*a,200*a,"Convert 200 mA to 0.2 A and divide voltage by current",`R = ${a} ÷ 0.2 = ${5*a} Ω`]])

J("jNetwork","Two paths or one","jOhm",
 "Can adding another resistor actually make it easier for charge to flow?",
 "Two identical parallel branches each draw the original current at the same voltage. Twice the total current means half the equivalent resistance. In series the two resistances add.",
 "同样的两个电阻并联，电压不变而总电流加倍，所以等效电阻减半。串联时电阻直接相加。",
 "R_s=R_1+R_2,\\qquad \\frac{1}{R_p}=\\frac{1}{R_1}+\\frac{1}{R_2}",
 "A second equal branch opens a new path. What happens to total resistance?|It falls|It rises|Compare the main current before and after.",
 "Adding the two resistances describes a single route. Here there are two equal routes.",
 "The battery supplies more current. Where does the extra energy show up?",
 ["Each resistor","Ω",a=>2*a+" Ω"],
 a=>[[`Two ${2*a} Ω resistors are in parallel. How many Ω would one equivalent resistor have?`,a,4*a,"With two equal paths, halve one branch resistance",`R = ${2*a} ÷ 2 = ${a} Ω`],
 [`A ${a} Ω resistor sits in series with two parallel ${4*a} Ω resistors. What is the total resistance in Ω?`,3*a,9*a,"Replace the equal pair by half of one, then add the series part",`R = ${a} + ${4*a} ÷ 2 = ${3*a} Ω`]])

J("jMeter","Reading the energy bill","jNetwork",
 "A small fan runs all night. Can it use more energy than a kettle?",
 "The width of the shaded block is time. Its height is power. The area gives the total electrical energy. A meter records that total in kilowatt-hours.",
 "电功 W = Pt。功率乘以时间得到电能，图中就是长方形的面积。1 度电即 1 kWh，等于 3.6 × 10⁶ J。",
 "W=Pt=UIt,\\qquad 1\\,\\mathrm{kWh}=3.6\\times10^6\\,\\mathrm J",
 "The bill measures total energy. Which unit belongs on it?|kWh|kW|An extra hour changes the total.",
 "A power rating gives a rate. For watt-hours, count the watts supplied in every hour.",
 "What sets the height of this block when the supply voltage changes?",
 ["Run time","Wh",a=>a+" h"],
 a=>[[`A 60 W fan runs for ${a} h. How many watt-hours does it use?`,60*a,60,"Multiply the power by all the hours of use",`W = 60 × ${a} = ${60*a} Wh`],
 [`An energy meter flashes 600 times per kWh. It flashes ${150*a} times. How many Wh were used?`,250*a,150*a,"Divide by 600 for kWh, then multiply by 1,000 for Wh",`W = ${150*a} ÷ 600 × 1,000 = ${250*a} Wh`]])

J("jPower","A lamp at half voltage","jOhm",
 "If a lamp gets half its rated voltage, will it give off half the power?",
 "For a fixed resistance, halving voltage also halves current. Power is their product, so only one quarter remains. Real filaments change resistance as they warm.",
 "电功率 P = UI。假定电阻不变，电压减半时电流也减半，实际功率只有原来的四分之一。真实灯丝电阻会随温度改变。",
 "P=UI=\\frac{U^2}{R}",
 "Half the voltage and half the current give what fraction of the power?|One quarter|One half|Both factors change together.",
 "Current measures charge passing each second. Multiply by the voltage to get watts.",
 "Even a wire can get warm. Which electrical change heats it fastest?",
 ["Lamp voltage","W",a=>2*a+" V"],
 a=>[[`A model lamp has a constant resistance of 4 Ω and a supply of ${2*a} V. What power in W does it use?`,a*a,a,"Square the voltage before dividing by resistance",`P = ${2*a}² ÷ 4 = ${a*a} W`],
 [`A fixed resistor uses ${4*a} W at 12 V. The supply falls to 6 V. What is the new power in W?`,a,2*a,"Half the voltage gives one quarter of the original power",`P = ${4*a} ÷ 4 = ${a} W`]])

J("jJoule","Heat in a wire","jPower",
 "A wire carries twice as much current. Why does the heating jump so sharply?",
 "Twice the current sends twice as much charge each second. At fixed resistance it also takes twice as much voltage. The two changes multiply, so the wire releases four times as much heat in the same time.",
 "焦耳定律 Q = I²Rt。电阻和通电时间相同时，电流加倍，电热变为四倍。电动机的电能还会转化为机械能。",
 "Q=I^2Rt",
 "With R and time fixed, how much heat does twice the current produce?|Four times as much|Twice as much|Current appears twice in the product.",
 "Square the current before multiplying by resistance and time.",
 "What happens to the shared supply wire when many appliances run together?",
 ["Current","J",a=>a+" A"],
 a=>[[`A model 2 Ω resistor carries ${a} A for 3 s. How many joules of heat are released?`,6*a*a,6*a,"Use the square of the current and multiply by 2 Ω and 3 s",`Q = ${a}² × 2 × 3 = ${6*a*a} J`],
 [`A motor draws 2 A for ${a} s through a 1 Ω winding and takes in ${10*a} J. If the only loss is winding heat, how many J do useful work?`,6*a,4*a,"Find the winding heat, then take it away from the input",`Work = ${10*a} − 2² × 1 × ${a} = ${6*a} J`]])

J("jHome","When a circuit overloads","jJoule",
 "Two appliances work separately. Why might a breaker trip when both run?",
 "The supply carries the sum of the branch currents. An overload can heat the wiring. A fuse or breaker interrupts excessive current. Use the simulation only and leave household wiring to qualified adults.",
 "并联用电器各自工作，干路电流会相加。总功率过大或短路都可能造成过电流。这里仅作模拟，切勿用家用电路实验。",
 "I_{\\rm total}=I_1+I_2=\\frac{P_{\\rm total}}{U}",
 "Which current matters to the shared fuse?|The sum of the branch currents|Only the largest branch|Trace the wire before it splits.",
 "A separate branch still draws current from the same supply. Include every active load.",
 "Can a current affect anything near a wire before the wire gets hot?",
 ["Second load","A",a=>a+" A"],
 a=>[[`A simulated supply feeds two parallel loads drawing 3 A and ${a} A. How many amps pass through the main line?`,a+3,a,"Add the currents from both branches",`Total = 3 + ${a} = ${a+3} A`],
 [`In a 220 V model, two resistive loads use 440 W and ${220*a} W. How many amps does the supply deliver?`,a+2,a,"Add the powers, then divide by the supply voltage",`I = (440 + ${220*a}) ÷ 220 = ${a+2} A`]])

J("jMagnet","Can you split a pole?",null,
 "A bar magnet snaps in two. Could you keep a north pole in one pocket and a south pole in the other?",
 "Each piece is still a magnet with two poles. Outside a bar magnet, the north tip of a compass points along field lines from N toward S. Earth also has a magnetic field.",
 "把条形磁铁横向分成几段，每段仍有南北两极。磁体外部磁感线由 N 极指向 S 极。小磁针北极所指方向就是该点磁场方向。",
 "N_{\\rm poles}=2N_{\\rm pieces}",
 "How many magnetic poles does one new piece have?|Two|One|Zoom in on the ends of a single piece.",
 "Count the new faces too. Each magnetic piece has both a north and a south pole.",
 "A coil of wire can also act like a bar magnet. How do we switch its poles?",
 ["Magnetic pieces","poles",a=>String(a)],
 a=>[[`A bar magnet breaks into ${a} separate little magnets. How many poles are there altogether?`,2*a,a,"Count a north and a south pole on every piece",`Poles = 2 × ${a} = ${2*a}`],
 [`A model cuts a magnet across its axis ${a} times, one piece per cut. How many north poles are there now?`,a+1,a,"Each cut adds one piece and each piece has a north pole",`North poles = 1 + ${a} = ${a+1}`]])

J("jCoil","A magnet with a switch","jMagnet",
 "How can a crane pick up scrap metal and let go without a hook?",
 "Current makes a magnetic field. The turns of a coil reinforce it. Curl your right fingers along conventional current and your thumb points to the north end. Reversing current swaps the poles.",
 "奥斯特实验说明电流周围有磁场。右手四指顺着螺线管电流方向弯曲，拇指指向北极。其他条件相同，匝数越多、电流越大，磁性通常越强。",
 "\\text{ampere-turns}=NI",
 "Which change swaps an electromagnet’s poles?|Reverse current|Add more turns|Think about the direction your fingers curl.",
 "The same current flows around each turn. Multiply turns by current to compare similar coils.",
 "Can that magnetic field push a wire hard enough to spin a wheel?",
 ["Coil turns","ampere-turns",a=>String(a)],
 a=>[[`A coil has ${a} turns carrying 2 A. How many ampere-turns does it have?`,2*a,a,"Multiply the number of turns by the current through the coil",`NI = ${a} × 2 = ${2*a} ampere-turns`],
 [`A coil with ${2*a} turns carries 3 A. How many turns at 6 A give the same ampere-turns?`,a,4*a,"Hold the product of turns and current fixed",`Turns = ${2*a} × 3 ÷ 6 = ${a}`]])

J("jMotor","What turns a motor?","jCoil",
 "Why can swapping the battery leads make a toy fan spin the other way?",
 "In a permanent-magnet motor, opposite sides of the coil carry current in opposite directions. The field pushes them opposite ways, turning the axle. Reverse the current alone and the turning effect reverses.",
 "通电线圈的两边电流方向相反，在磁场中受到方向相反的力，使线圈转动。只改变电流方向，转动方向就会反过来。电动机把电能转化为机械能。",
 "W_{\\rm electrical}=W_{\\rm mechanical}+Q",
 "What is the useful output of the toy motor?|Motion|Electrical energy|Follow the axle to the fan blades.",
 "The electrical input already includes the energy that heats the motor. Subtract that loss once.",
 "If we turn the axle by hand instead, can motion produce electricity?",
 ["Electrical input","J",a=>5*a+" J"],
 a=>[[`A toy motor takes in ${5*a} J. It loses ${a} J as heat and has no other losses. How many J turn the axle?`,4*a,6*a,"Separate the heat loss from the electrical input",`Useful work = ${5*a} − ${a} = ${4*a} J`],
 [`A motor delivers ${3*a} J of work at 75% efficiency. How many joules of electrical energy does it use?`,4*a,3*a,"Useful work is three quarters of the whole input",`Input = ${3*a} ÷ 0.75 = ${4*a} J`]])

J("jInduce","A lamp powered by motion","jMotor",
 "A bicycle dynamo has a magnet and a coil. Why does its lamp fade when you stop?",
 "A changing magnetic field through a coil induces voltage. A closed path lets current flow. Holding the magnet still in a fixed coil gives no sustained current. Reversing the motion reverses the signal.",
 "穿过线圈的磁通量发生变化时会产生感应电压，电路闭合才有感应电流。磁铁和线圈都静止且磁场不变时没有持续的感应电流。发电机把机械能转化为电能。",
 "U_{\\rm coil}=N\\,U_{\\rm turn}",
 "Which gives a steady zero reading in a fixed coil?|A stationary magnet|A magnet moving into it|Is the field through the coil changing?",
 "The turns share the same changing field. Their voltages add when wound in the same direction.",
 "A moving magnet changes a field nearby. How can a changing field travel much farther?",
 ["Number of turns","mV",a=>String(a)],
 a=>[[`A moving magnet induces 3 mV in each of ${a} identical turns wound the same way. What total voltage in mV appears?`,3*a,3,"Add the voltage contributed by each turn",`U = ${a} × 3 = ${3*a} mV`],
 [`A coil produces ${2*a} mV during a pass. What voltage in mV would triple the turns give for the same change per turn?`,6*a,2*a,"Each extra copy of the winding adds the same voltage",`U = 3 × ${2*a} = ${6*a} mV`]])

export const waveLength=[0,0,1,2,3,4,5,6,10,12,15,20,25,30,50,60,75]
J("jWave","A signal through space","jInduce",
 "How can a satellite send a voice through the vacuum of space?",
 "Radio waves can travel through a vacuum. Measure from one crest to the next. At fixed speed, twice as many crests passing each second means half the spacing. Optical fiber carries signals as light.",
 "电磁波能在真空中传播，波速约为每秒三亿米。相邻波峰间的距离是波长。波速一定时，频率越高，波长越短。卫星通信和光纤通信都利用电磁波。",
 "c=\\lambda f,\\quad c\\approx3.0\\times10^8\\,\\mathrm{m/s}",
 "At the same speed, doubling frequency makes the wavelength…|Half as long|Twice as long|Fit twice as many cycles into the same distance.",
 "One wave spans the gap between adjacent crests. Divide the wave speed by this spacing.",
 "What supplies a transmitter with energy when it is far from the power grid?",
 ["Wavelength","MHz",a=>waveLength[a]+" m"],
 a=>{const w=waveLength[a],f=300/w
 return [[`A radio wave in vacuum has wavelength ${w} m. It travels 300 m per microsecond. What is its frequency in MHz?`,f,w===1?30:300*w,"Divide 300 m by the distance occupied by one cycle",`f = 300 ÷ ${w} = ${f} MHz`],
 [`A radio signal at ${f} MHz travels 300 m per microsecond. What is the distance in meters across three full cycles?`,3*w,w,"Find one wavelength, then triple it",`Distance = 3 × 300 ÷ ${f} = ${3*w} m`]]})

J("jEnergy","Power after sunset","jMeter",
 "How can a solar-powered radio keep playing after sunset?",
 "Sunlight is replenished. Coal and oil form too slowly to replace what we burn. A battery can store daytime energy for later. Compare the energy collected with what the radio needs.",
 "太阳能、风能和水能可以再生。煤和石油在人的时间尺度上不可再生。电池可以把白天收集的能量留到晚上使用，比较时要统一能量单位。",
 "E_{\\rm stored}=Pt-E_{\\rm used}",
 "Which supplies fresh energy to a solar charger each day?|Sunlight|The storage battery|Distinguish the source from the place energy is stored.",
 "Include every hour of generation. Energy already used cannot also be saved for the night.",
 "Design a station for two cloudy days. How would a more efficient radio change the battery size?",
 ["Sun hours","Wh",a=>a+" h"],
 a=>[[`A solar panel delivers 10 W for ${a} h. The radio uses 8 Wh by sunset. With no losses, how many Wh remain?`,10*a-8,10*a,"Multiply power by time and subtract the daytime use",`Stored = 10 × ${a} − 8 = ${10*a-8} Wh`],
 [`A charged battery holds ${12*a} Wh. Only 75% reaches a 3 W radio. How many hours can it run?`,3*a,4*a,"Take three quarters of the energy, then divide by watts",`Time = ${12*a} × 0.75 ÷ 3 = ${3*a} h`]])
