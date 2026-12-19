import {labs} from "./models.js"

// These checks ask for a physical distinction before doing a calculation.
const pairs={
 jHeat:[["Rubbing palms","Work"],["Holding hot tea","Heating"],["Scent spreading","Diffusion"]],
 jWater:[["Twice the mass","Twice the heat needed"],["Half the mass","Half the heat needed"],["Equal mass","Same heat needed"]],
 jEngine:[["Intake","Gas enters"],["Compression","Gas squeezed"],["Power stroke","Gas drives piston"],["Exhaust","Spent gas leaves"]],
 jStatic:[["Gains electrons","Negative"],["Loses electrons","Positive"],["Equal + and −","Neutral"]],
 jLoop:[["Break in only path","No lamp lights"],["One parallel path breaks","Other branch still lit"],["Wire across battery","Short circuit"]],
 jAmps:[["0.6 A","600 mA"],["60 mA","0.06 A"],["6 mA","0.006 A"]],
 jVolts:[["Current","Ammeter in series"],["Voltage","Voltmeter across lamp"],["Resistance","Volts divided by amps"]],
 jWire:[["Double length","Twice R"],["Double area","Half R"],["Double both","Same R"]],
 jOhm:[["2 V across 4 Ω","0.5 A"],["6 V across 3 Ω","2 A"],["3 V across 1 Ω","3 A"]],
 jNetwork:[["Two 6 Ω in series","12 Ω"],["Two 6 Ω in parallel","3 Ω"],["One 6 Ω alone","6 Ω"]],
 jMeter:[["Power","kW"],["Time","h"],["Energy","kWh"]],
 jPower:[["Half voltage","¼ power"],["Twice voltage","4 × power"],["Three times voltage","9 × power"]],
 jJoule:[["Double I only","4 × heat"],["Double R only","2 × heat"],["Halve time only","½ the heat"]],
 jHome:[["Excessive total load","Overload"],["Low-resistance bypass","Short circuit"],["Broken path","Open circuit"]],
 jMagnet:[["N facing N","Repel"],["N facing S","Attract"],["Compass north tip","Field direction"]],
 jCoil:[["Reverse current","Poles swap"],["More turns at fixed I","Stronger field"],["Turn current off","Coil field disappears"]],
 jMotor:[["Motor","Electricity to motion"],["Generator","Motion to electricity"],["Heater","Electricity to heat"]],
 jInduce:[["Move magnet in","First pulse"],["Hold still","Zero after settling"],["Pull back out","Opposite pulse"]],
 jWave:[["Infrared","TV remote"],["Radio waves","Broadcast radio"],["Visible light","Human vision"]],
 jEnergy:[["Sunlight","Renewable source"],["Petroleum","Nonrenewable source"],["Battery","Energy storage"]]
}
const prompts={
 jWater:"Same material, same temperature rise. Pair the mass with the required heat.",
 jStatic:"Start neutral. Match each change to the final charge.",
 jWire:"Keep the material and temperature fixed. Match each change in the wire to its resistance.",
 jPower:"Hold resistance fixed. How does changing voltage affect power?",
 jJoule:"Start with the same heater run. Change only the named quantity.",
 jCoil:"Compare an air-core coil of fixed length before and after each change.",
 jInduce:"A magnet passes toward a fixed closed coil, pauses, then retreats. Match the meter readings."
}
const ordering={
 jEngine:["Follow one four-stroke cycle, starting when fresh gas enters.",["Intake","Compression","Power stroke","Exhaust"]],
 jWave:["Arrange these waves from longest wavelength to shortest in a vacuum.",["Radio","Infrared","Visible","Ultraviolet","X-rays"]],
 jHeat:["Start with cold hands. Put the energy changes in order.",["Muscles move your palms","Friction transfers energy","Internal energy rises","Hands feel warmer"]],
 jEnergy:["Trace energy from morning sunlight to a radio playing after sunset.",["Sunlight reaches panel","Panel supplies current","Battery stores energy","Radio plays at night"]]
}
const marked={
 jHome:["Which two faults can cause too much current in the supply?",["Too many loads","Short circuit","Open switch","Broken filament"],"Both excessive demand and a low-resistance bypass can cause overcurrent."],
 jCoil:["Choose both ways to strengthen a long coil’s field. Keep its length and core fixed.",["More turns at fixed I","More current at fixed turns","Reverse current","Open the switch"],"The field of an ideal long coil grows with turns per length and current."],
 jStatic:["Which two pairs repel? Each object has the charge shown.",["+ and +","− and −","+ and −","− and +"],"Like charges repel. Opposite charges attract."],
 jInduce:["A closed coil is fixed. When does a bar magnet produce a changing field through it?",["Approaching along the axis","Retreating along the axis","Resting inside","Resting outside"],"A changing field through the coil produces an induced voltage."],
 jEnergy:["Which sources are replenished naturally on a human timescale?",["Sunlight","Wind","Coal","Oil"],"Solar and wind energy are replenished as we use them. Fossil fuels take millions of years to form."]
}
const targets={
 jHeat:"The block loses a third of the work as heat. Give it a net gain of #.",
 jWater:"The heater transfers # to 1 kg of water. Set the temperature rise.",
 jEngine:"The engine takes in 200 J. How much work must it do for # efficiency?",
 jStatic:"Two electrons escape. Start with a neutral bead and leave it with #.",
 jLoop:"One row is broken. Set the number of working rows so the sign has #.",
 jAmps:"One branch carries 30 mA. Adjust the upper branch for a total of #.",
 jVolts:"The first lamp drops 2 V. Give the second lamp #.",
 jWire:"Slide the contact until the active wire has a resistance of #.",
 jOhm:"The resistor stays at 100 Ω. Set the battery so the ammeter reads #.",
 jNetwork:"Select two identical parallel resistors that together act like #.",
 jMeter:"Run the 60 W fan until it uses #.",
 jPower:"The model lamp stays at 4 Ω. Choose a voltage that gives # of power.",
 jJoule:"The resistor is 2 Ω. Make it release # of heat in 3 s.",
 jHome:"One load draws 3 A. Set the other so the simulated supply delivers #.",
 jMagnet:"Split the model bar magnet until the pieces have # in all.",
 jCoil:"Keep the current at 2 A. Choose a turn count that gives #.",
 jMotor:"A fifth of the input becomes heat. Deliver # to the axle.",
 jInduce:"Each turn adds 3 mV. Wind a coil that produces #.",
 jWave:"The signal travels 300 m per microsecond. Tune its wavelength for #.",
 jEnergy:"The radio used 8 Wh. How many hours of 10 W sunshine leave # in storage?"
}
export function juniorActivity(topic,n,{slider,match,mark,order,mix}){
 const m=labs[topic]
 if(!m)return
 if(n%5===1&&marked[topic]){
  const [prompt,all,why]=marked[topic]
  return mark(prompt,mix(all),s=>all.slice(0,2).includes(s),m.insight,why,2)
 }
 if(n%5===2&&ordering[topic]){
  const [prompt,steps]=ordering[topic]
  const why=topic==="jWave"?"As frequency rises, wavelength shrinks. Radio waves have the longest wavelengths in this set.":m.insight
  return order(prompt,steps,why,steps.join(" → ")+". "+why)
 }
 if(n%5===3){
  const rows=pairs[topic]
  return match(prompts[topic]||"Match each case to its effect or meaning.",rows,m.insight,rows.map(pair=>pair.join(" → ")).join(". ")+".")
 }
 const goal=3+Math.floor(n/5)%6
 const output=a=>m.make(a)[0][1]
 const read=a=>output(a)+(m.unit==="%"?"":" ")+m.unit
 const [,,,why,math]=m.make(goal)[0]
 const hint=topic==="jWater"?"One kilogram needs 4.2 kJ for every degree of temperature rise.":topic==="jLoop"?"Each intact row lights two lamps.":topic==="jStatic"?"Allow for two electrons that will leave.":why
 return slider(targets[topic].replace("#",read(goal)),m.label,2,9,goal,m.input,read,hint,why+". "+math+".",{draw:a=>[topic,a]})
}
