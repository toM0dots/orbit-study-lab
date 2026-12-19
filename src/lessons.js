export const lessons = {
 projectile:{
 title:"Projectile Motion",
 summary:"A projectile moves in two directions at once. Explore how launch angle and initial speed shape its path through the air.",
 idea:"Think of the flight as two independent motions that share one clock. The ball keeps moving forward at a steady speed while gravity pulls it down. Together, these motions trace a parabola.",
 facts:[
 ["Horizontal motion","Without air resistance, there is no horizontal force. The horizontal velocity stays constant throughout the flight.","x(t)=v_0\\cos(\\theta)\\,t"],
 ["Vertical motion","Gravity reduces the upward velocity by about 9.81 m/s each second. At the highest point, vertical velocity is zero and acceleration still points down.","y(t)=v_0\\sin(\\theta)\\,t-\\tfrac{1}{2}gt^2"],
 ["Range","For a launch and landing at the same height, the range is greatest at 45°. Complementary angles such as 30° and 60° give the same range at the same speed.","R=\\frac{v_0^2\\sin(2\\theta)}{g}"]
 ],
 example:"Try a 20 m/s launch at 30°. The upward component is 10 m/s. Divide by 9.81 to get 1.02 s to the peak. The ball spends twice that long in the air and travels 35.31 m horizontally.",
 ask:["Why is the path curved?","What happens at the peak?","Why does 45° go farthest?"],
 quiz:["What is zero at the top of the flight?","Vertical velocity","Horizontal velocity","Gravity","Time of flight"],
 speech:"Imagine rolling a ball off the edge of a table. It moves forward as if the table continued. At exactly the same time, it drops as if you had simply let go of it. Now imagine throwing it upward at an angle. The vertical part of the motion changes, but the forward part still carries on at a steady pace. At the very top, the ball is still moving sideways. Try the same speed at thirty and sixty degrees. Notice how the taller arc buys time in the air, while the flatter arc moves forward faster. With no air resistance and a level landing, they reach the same spot."
 },
 vectors:{
 title:"Vectors & Scalars",summary:"How far did you walk, and where did you end up? A vector includes direction. A scalar needs only a magnitude.",
 idea:"A vector is a displacement, force or velocity that you can resolve along independent axes. The size of the vector is the length of the diagonal.",
 facts:[["Components","An eastward step of 3 m and a northward step of 4 m give a net displacement of 5 m.","|\\vec v|=\\sqrt{v_x^2+v_y^2}"],["Scalars","Distance, speed and mass are scalars. A round trip can have a large distance and zero displacement."]],
 example:"Walk 6 m east and 8 m north. The legs of the right triangle are 6 and 8. Its hypotenuse is 10 m, while the path you walked is 14 m.",
 ask:["What is a vector?","Why is distance different?","Show me an example"],
 quiz:["Which measurement always needs a direction?","Velocity","Mass","Speed","Time"]
 },
 linear:{
 title:"Linear Motion",summary:"Follow an object moving at constant velocity. The slope of its position graph tells you how fast it moves and in which direction.",
 idea:"Every second adds the same displacement. A negative slope means the object moves toward smaller coordinates.",
 facts:[["Position","Start at the initial position, then add the product of velocity and elapsed time.","x(t)=x_0+vt"],["Velocity","On a position versus time graph, divide the change in position by the change in time.","v=\\frac{\\Delta x}{\\Delta t}"]],
 example:"A cart starts at 3 m and moves at 2 m/s for 5 s. It travels another 10 m and ends at 13 m.",
 ask:["What does the slope mean?","Explain negative velocity","Give me an example"],
 quiz:["What does a flat position–time graph indicate?","Zero velocity","Constant nonzero speed","Rising speed","Negative acceleration"]
 },
 force:{
 title:"Newton’s Laws",summary:"A force changes how an object moves. Vary the mass and net force to see what determines acceleration.",
 idea:"A nonzero net force changes velocity. A larger mass resists that change more strongly. When all forces balance, the velocity stays constant.",
 facts:[["Inertia","An object with zero net force keeps its velocity. This includes staying at rest."],["Acceleration","Net force equals mass times acceleration. Doubling the mass at the same force halves the acceleration.","\\vec F_{\\mathrm{net}}=m\\vec a"],["Force pairs","If you push on a wall, it pushes back with an equal and opposite force. The two forces act on different bodies."]],
 example:"A 12 N net force on a 3 kg cart gives 4 m/s² of acceleration. Adding another 3 kg reduces the acceleration to 2 m/s².",
 ask:["What is inertia?","Why does mass matter?","What is a force pair?"],
 quiz:["Which quantity stays constant with zero net force?","Velocity","Position in every case","Distance traveled","Net displacement"]
 },
 energy:{
 title:"Work & Energy",summary:"Moving twice as fast changes the energy of an object by a factor of four. See why speed matters so much.",
 idea:"Work transfers energy. A net force that speeds up an object does positive work and increases its kinetic energy.",
 facts:[["Kinetic energy","Kinetic energy grows linearly with mass and quadratically with speed.","K=\\tfrac12 mv^2"],["Net work","Net work is the change in kinetic energy. A force perpendicular to motion does no work.","W_{\\mathrm{net}}=K_f-K_i"]],
 example:"A 2 kg ball at 3 m/s has 9 J of kinetic energy. At 6 m/s it has 36 J. The extra 27 J must come from net work.",
 ask:["Why does speed matter?","What is net work?","Show a worked example"],
 quiz:["What happens to kinetic energy if speed doubles at fixed mass?","It quadruples","It doubles","It halves","It stays constant"]
 },
 tangent:{
 title:"Derivatives",summary:"Zoom in on a smooth curve and it looks like a straight line. The slope of that line measures the instantaneous rate of change.",
 idea:"Start with the slope between two nearby points. Let the points approach each other. If the slopes settle on a number, that limit is the derivative.",
 facts:[["Tangent line","The derivative at a point gives the slope of the tangent line there.","f'(x)=\\lim_{h\\to0}\\frac{f(x+h)-f(x)}h"],["Power rule","For a positive integer power, multiply by the exponent and reduce the exponent by one.","\\frac{d}{dx}x^n=nx^{n-1}"]],
 example:"For f(x) = x², expanding (x + h)² gives x² + 2xh + h². Subtract x² and divide by h to get 2x + h. As h shrinks to zero, the slope tends to 2x.",
 ask:["Explain the tangent line","How does the power rule work?","Show me an example"],
 quiz:["What is the derivative of x² at x = 3?","6","9","3","12"]
 },
 quadratic:{
 title:"Quadratic Functions",summary:"A quadratic function draws a parabola. Explore how changing its coefficients shifts the vertex and changes its curvature.",
 idea:"The squared term makes positive and negative inputs of equal magnitude contribute equally. With no linear term, the graph is symmetric about the vertical axis.",
 facts:[["Vertex","In vertex form, h shifts the graph horizontally and k shifts it vertically.","f(x)=a(x-h)^2+k"],["Concavity","A positive leading coefficient gives an upward opening. A negative coefficient gives a downward opening."]],
 example:"With a = 2 and k = 1, f(x) = 2x² + 1. At x = 3 the value is 19. At x = −3 it is also 19.",
 ask:["Where is the vertex?","What does a change?","Show me an example"],
 quiz:["Where is the vertex of y = x² + 4?","(0, 4)","(4, 0)","(0, −4)","(−4, 0)"]
 },
 integral:{
 title:"Definite Integrals",summary:"Break a region into thin rectangles. The sum of their signed areas approaches the integral as the widths shrink.",
 idea:"An integral accumulates a rate over an interval. If the rate is velocity, the integral is net displacement. Contributions below the axis count negatively.",
 facts:[["Signed area","The integral of x squared from zero to b is one third of b cubed.","\\int_0^b x^2\\,dx=\\frac{b^3}{3}"],["Accumulation","The fundamental theorem of calculus relates the integral to a difference of antiderivative values.","\\int_a^b f(x)\\,dx=F(b)-F(a)"]],
 example:"Integrating x² from 0 to 3 gives 3³/3 − 0 = 9. Compare the shaded area with the height at the right endpoint.",
 ask:["What is signed area?","Why use rectangles?","Show me an example"],
 quiz:["What does integrating velocity over time give?","Displacement","Acceleration","Kinetic energy","Force"]
 },
 growth:{
 title:"Population Growth",summary:"Why does a population grow so quickly under ideal conditions? Each generation adds new individuals that can reproduce.",
 idea:"In an idealized culture, each cell can divide into two. A constant doubling time leads to exponential growth. Limited food or space eventually slows the growth.",
 facts:[["Doubling time","Every doubling interval multiplies the population by two. After three intervals it has grown eightfold.","N(t)=N_0\\,2^{t/T}"],["Limits","Real environments have limited resources. The largest population a habitat can sustain over time is its carrying capacity."]],
 example:"A culture starts with 100 bacteria and doubles every 2 hours. After 6 hours, three doublings give 100 × 8 = 800 bacteria.",
 ask:["What is doubling time?","What limits growth?","Give me an example"],
 quiz:["A population doubles four times. What is its final size relative to its start?","16 times","8 times","4 times","32 times"]
 },
 photo:{
 title:"Photosynthesis",summary:"Plants use light to build sugars from carbon dioxide and water. Follow the flow of energy through a leaf.",
 idea:"Chlorophyll absorbs light. The light reactions convert that energy into chemical carriers that help the Calvin cycle assemble organic molecules from carbon dioxide.",
 facts:[["Light reactions","In the thylakoid membranes, light powers the formation of ATP and NADPH. Splitting water releases oxygen."],["Calvin cycle","In the stroma, the Calvin cycle uses ATP and NADPH to fix carbon dioxide into molecules that can form sugars."],["Overall reaction","A simplified net equation balances the carbon, hydrogen and oxygen atoms.","6CO_2+6H_2O\\longrightarrow C_6H_{12}O_6+6O_2"]],
 example:"Trace an oxygen atom from water. It can leave the leaf as oxygen gas when water is split in the light reactions. Carbon in sugar enters through carbon dioxide.",
 ask:["Where does oxygen come from?","What does chlorophyll do?","Explain the Calvin cycle"],
 quiz:["Which molecule supplies the oxygen released during photosynthesis?","Water","Carbon dioxide","Glucose","ATP"]
 }
}
export const examples=[
 {id:"physics",title:"Physics 101",icon:"atom",topics:["vectors","linear","projectile","force","energy"],start:2,file:"Mechanics.pdf"},
 {id:"calculus",title:"Calculus I",icon:"function",topics:["quadratic","tangent","integral"],start:1,file:"Calculus.pdf"},
 {id:"biology",title:"Biology 101",icon:"leaf",topics:["photo","growth"],start:0,file:"Biology.pdf"}
].map(c=>({...c,sample:true,items:c.topics.map((k,i)=>{
 const a=lessons[k]
 return {...a,id:c.id+i,kind:k,source:c.file,page:i+1,unit:"Page",text:[a.title,a.summary,a.idea,...a.facts.map(([n,t])=>n+". "+t),a.example].join("\n\n")}
})}))
// Read the assignment as supplied. Worked solutions are revealed separately.
export const speechText=l=>(l.imported?l.text.replace(/^#{1,3}\s*/gm,"").replace(/\n+/g,". "):[l.title+".",l.speech||[l.summary,l.idea,...l.facts.map(f=>f[1]),l.example].filter(Boolean).join(" ")].join(" ")).replace(/m\/s²/g,'meters per second squared').replace(/m\/s/g,'meters per second').replace(/°/g,' degrees').replace(/²/g,' squared').replace(/×/g,' times ').replace(/ = /g,' equals ')
