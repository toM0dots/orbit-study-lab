// Both the drawing and the spoken/visible readout use the same state.
// A playhead is a fraction of one slowed demonstration, not wall-clock time.
// A single separator joins a bilingual pair. Absolute-value bars in formulas stay intact.
export const choose=(s,zh)=>{
 const pair=s.split("|")
 return pair.length===2?pair[zh?1:0]:s
}
export const fmt=x=>Number.isFinite(x)?String(Number(x.toFixed(2))).replace("-","−"):String(x)
const knob=(label,min,max,step,start,unit="")=>({label,min,max,step,start,unit})
const flip=(label,a,b,start=0)=>({...knob(label,0,1,1,start),options:[a,b]})
const lab=(question,controls,read,play=false)=>({question,controls,read,play})
const result=(one,two,tip,rule,model={})=>({values:[one,two],tip,rule,...model})
const sec=(max,start)=>knob("Time|时间",0,max,.1,start,"s")
const mass=(max,start)=>knob("Mass|质量",1,max,1,start,"kg")
const power="Power|功率",current="Current|电流",speed="Speed|速率",accel="Acceleration|加速度",period="Period|周期",travel="Distance|路程",volts="Voltage|电压",resistance="Resistance|电阻",work="Work|功",stored="Stored|储能",turns="Turns|匝数"
const energySplit=(q,x,unit)=>[[stored,q*x*x,unit],["Kinetic|动能",q*(1-x*x),unit]]
const wiring=flip("Wiring|接法","Series|串联","Parallel|并联")
const {sqrt,sin,cos,PI,abs,exp}=Math
export const labs={
 slope:lab("Can the cart stop without being at the origin?|小车不在原点，也能停下来吗？",[sec(4,1)],t=>{
 const x=t*t-4*t+3,v=2*t-4
 return result(["Position|位置",x,"m"],["Velocity|速度",v,"m/s"],v===0?"The cart is at −1 m. The flat tangent means the cart is turning around.|小车还在 −1 m 处。切线变平，说明小车在这里掉头。":v<0?"The tangent tilts down. Move time toward 2 s and watch the cart slow to a stop.|切线向下倾斜。把时间调到 2 秒附近，看看小车如何减速到零。":"The tangent tilts up. The cart moves right even while its position is negative just after 2 s.|切线向上倾斜。刚过 2 秒时，位置仍为负，小车却已向右运动。","x = (t − 2)² − 1     v = 2t − 4",{x,v})
 },"sweep"),
 signed:lab("Can the odometer climb while you head back home?|往回走时，里程表还会增加吗？",[sec(7,5),knob("Return speed|返程速率",1,5,1,2,"m/s")],(t,b)=>{
 const out=3*Math.min(4,t),back=b*Math.max(0,t-4)
 return result(["Displacement|位移",out-back,"m"],[travel,out+back,"m"],t<=4?"The two readings agree on the way out. Keep going past 4 seconds.|去程两个读数相同。把时间调到 4 秒以后。":"The area below zero subtracts from displacement. Every meter still counts toward distance.|零线下方的面积要从位移里扣除，但路程会算上每一米。","Δx = ∫ v dt     d = ∫ |v| dt")
 },"sweep"),
 vary:lab("Where is the extra velocity hiding in this graph?|图上哪一块表示增加的速度？",[sec(5,3)],t=>result(["Velocity gain|速度增量",t*t,"m/s"],["Velocity|速度",2+t*t,"m/s"],"The triangle widens and grows taller. Twice the time gives four times the gain, on top of the initial 2 m/s.|三角形的底和高一起变长。时间加倍，速度增量变成四倍，再加上初速度 2 m/s。","a = 2t     Δv = ∫ a dt = t²"),"sweep"),
 flight:lab("Which launch sends the ball farthest across level ground?|在平地上，怎样抛球才最远？",[knob("Launch angle|抛射角",10,80,1,35,"°"),knob("Launch speed|初速",6,14,1,12,"m/s")],(a,b,p)=>{
 const u=b*cos(a*PI/180),v=b*sin(a*PI/180),T=v/5,R=u*T
 return result(["Range|射程",R,"m"],["Air time|飞行时间",T,"s"],a===45?"At 45° the balance is just right. No other angle goes farther at this speed without air drag.|忽略空气阻力，初速相同时，45° 的水平分量和竖直分量恰好让射程最大。":a<45?"A flatter shot flies faster sideways but lands sooner. Compare it with the dashed 45° path.|低角度时水平速度大，但落地更快。对照虚线的 45° 轨迹。":"A steeper shot stays up longer but loses sideways speed. Try the complementary angle.|角度越陡，滞空越久，水平速度却更小。试试它的余角。","R = v₀² sin(2θ) / g     g = 10 m/s²",{u,v,T,R,y:v*v/5*p*(1-p)})
 },true),
 ramp:lab("What part of gravity pulls a cart down a smooth ramp?|在光滑斜面上，重力的哪一部分拉动小车？",[knob("Tilt|坡度",0,60,1,30,"°"),mass(8,3)],(a,b)=>{
 const g=10*sin(a*PI/180)
 return result(["Downhill pull|沿斜面分力",g*b,"N"],[accel,g,"m/s²"],a?"Try doubling the mass. The pull doubles, and so does the inertia. The cart picks up speed just as fast.|试着把质量加倍。分力和惯性同时加倍，所以加速度不变。":"Gravity now points straight into the track. There is no downhill pull.|重力与轨道垂直，沿轨道的分力为零。","F∥ = mg sin θ     a = g sin θ",{g})
 },true),
 grip:lab("How hard must you push to start the crate moving?|推多用力，箱子才开始滑动？",[knob("Push|推力",0,40,1,16,"N")],a=>{
 const f=a>20?15:a
 return result(["Friction|摩擦力",f,"N"],[accel,(a-f)/5,"m/s²"],a>20?"Once it slips, friction falls to 15 N. The rest of your push accelerates the 5 kg crate.|箱子开始滑动后，摩擦力降至 15 N，剩余的力使 5 kg 的箱子加速。":"Static friction matches your push through 20 N. Try one newton above the limit.|静摩擦力会跟着推力增大，最大为 20 N。试试看再多 1 N。","a = (F − f) / 5 kg",{f})
 },true),
 pulley:lab("Can a heavier pair of weights accelerate more slowly?|两边都加重，系统反而会加速得更慢吗？",[knob("Left mass|左质量",1,8,1,3,"kg"),knob("Right mass|右质量",1,8,1,5,"kg")],(a,b)=>{
 const g=10*(b-a)/(a+b)
 return result(["Right acceleration ↓|右侧向下为正",g,"m/s²"],["Tension|拉力",a*(10+g),"N"],a===b?"The two pulls cancel. Releasing the weights from rest leaves them level.|两边重力大小相等，从静止释放后仍然等高。":"Add one kilogram to both sides. The pull difference stays fixed but more mass has to move.|两边各加 1 kg。重力差不变，带动的总质量却更大。","a = 10(m₂ − m₁) / (m₁ + m₂)",{g})
 },true),
 drag:lab("Why does a steady push stop raising the speed?|一直推着小车，它为什么不再明显加速？",[sec(8,2),knob("Drag coefficient|阻力系数",1,6,.5,3,"kg/s")],(t,b)=>{
 const v=12/b*(1-exp(-b*t/3))
 return result([speed,v,"m/s"],["Speed limit|极限速率",12/b,"m/s"],"As the cart speeds up, drag approaches the 12 N push. The remaining force shrinks toward zero.|速度越大，阻力越接近 12 N 的推力，合力逐渐趋近于零。","3 dv/dt = 12 − bv     v∞ = 12/b",{v})
 },"sweep"),
 orbit:lab("Why does a more distant satellite fall behind?|轨道更远的卫星为什么会落后？",[knob("Orbit radius|轨道半径",1,4,.25,2,"r₀")],a=>result(["Speed ratio|速率比",1/sqrt(a),"×"],["Period ratio|周期比",a**1.5,"×"],"The outer satellite covers a longer circle at a lower speed. Try four times the radius and follow the inner satellite.|外圈路更长，速度也更慢。试试四倍半径，再观察内圈卫星。","v ∝ r⁻¹ᐟ²     T ∝ r³ᐟ²"),true),
 work:lab("Does the last force reading tell you the work done?|只看最后的力，能算出做了多少功吗？",[knob("Travel|位移",1,20,1,14,"m"),knob("Final force|末端力",1,8,1,5,"N")],(a,b)=>result(["Mean force|平均力",b/2,"N"],[work,a*b/2,"J"],"A pull that rises evenly from zero averages half its peak. The shaded triangle adds every little push.|力从零均匀增大，平均值为峰值的一半。阴影三角形把每一小段的功加起来。","W = ∫ F dx = ½ Fₘₐₓ d"),"sweep"),
 well:lab("Where is the ball fastest in a frictionless bowl?|光滑碗里的球在哪里最快？",[knob("Position|位置",-2,2,.1,1,"m")],x=>result(...energySplit(8,x/2,"J"),"The total stays at 8 J. Lower the ball and each joule of lost height energy becomes motion.|总能量始终为 8 J。球越低，减少的每一焦耳势能都转化为动能。","U = 2x²     K = 8 − U")),
 watts:lab("What do you miss if you only count the rise in power?|只看功率的增加量，会漏掉什么？",[sec(5,3),knob("Starting power|初始功率",0,5,1,2,"W")],(a,b)=>result([power,b+2*a,"W"],[work,a*(b+a),"J"],"The rectangle counts the starting power every second. The triangle adds the extra output.|矩形表示初始功率一直在做的功，三角形表示额外增加的功。","P = P₀ + 2t     W = ∫ P dt"),"sweep"),
 impulse:lab("Can a gentler push give the same change in momentum?|轻一点的推力能带来同样的动量变化吗？",[knob("Pulse width|持续时间",.5,4,.5,2,"s"),knob("Peak force|峰值力",1,12,1,6,"N")],(a,b)=>result(["Impulse|冲量",a*b/2,"N·s"],["Velocity gain|速度增量",a*b/4,"m/s"],"Double the width and halve the peak. The triangle keeps its area, so the 2 kg cart gains the same speed.|把时间加倍、峰值减半，三角形面积不变，2 kg 小车增加的速度也相同。","J = ½ Fₘₐₓ Δt = m Δv")),
 crash:lab("What changes when two carts lock together?|两辆车撞在一起粘住后，什么变了？",[knob("Parked cart|静止车质量",1,10,1,5,"kg"),knob("Approach speed|来车速率",1,10,1,8,"m/s")],(a,b)=>result(["Momentum|总动量",3*b,"kg·m/s"],["Joined speed|共同速率",3*b/(3+a),"m/s"],"Keep the 3 kg cart’s speed fixed. The same momentum now carries both carts, so a heavier load slows the pair.|固定 3 kg 小车的初速。相同的动量要带动两辆车，负载越重，碰后越慢。","3v₀ = (3 + m) v"),true),
 center:lab("Where should you put a finger to balance this beam?|手指托在哪里，横梁才能平衡？",[knob("Right mass|右侧质量",1,7,1,3,"kg"),knob("Separation|间距",2,10,.5,8,"m")],(a,b)=>result(["Balance point|平衡点",a*b/(1+a),"m"],["Right arm|右力臂",b/(1+a),"m"],"The heavier load needs a shorter arm. The support moves toward it until the two turning effects match.|重的一侧只需较短的力臂。支点向它靠近，直到两侧力矩相等。","1 × x = m × (d − x)")),

 angular:lab("Do two dots on one wheel travel the same distance?|同一车轮上的两点走过的路程相同吗？",[sec(4,2),knob("Radius|半径",.2,1,.1,.6,"m")],(t,r)=>result(["Angle|转角",.75*t*t,"rad"],["Arc length|弧长",r*.75*t*t,"m"],"Both dots turn through the same angle. Move one toward the rim and it sweeps a longer arc.|两点转过的角度一样。把其中一点移向外缘，它走过的弧就更长。","θ = ½ αt²     α = 1.5 rad/s²     s = rθ"),"sweep"),
 torque:lab("How can the same push turn a handle more easily?|用同样的力，怎样更容易转动扳手？",[knob("Force angle|施力角",0,180,5,30,"°"),knob("Handle length|手柄长度",.2,1,.1,.5,"m")],(a,b)=>{
 const tau=12*b*sin(a*PI/180)
 return result(["Torque|力矩",tau,"N·m"],["Angular accel.|角加速度",tau/1.5,"rad/s²"],a===90?"All 12 N now act across the handle. A longer handle multiplies the turning effect.|12 N 的力全部垂直于扳手。手柄越长，力矩越大。":"Only the part of the 12 N push across the handle turns it. Try a right angle.|12 N 的力中只有垂直于手柄的分量产生力矩。试试直角。","τ = 12r sin θ     α = τ / I")
 }),
 rod:lab("Why is a rod harder to turn about one end?|为什么绕端点转动一根杆更费力？",[knob("Pivot offset|支点偏移",-1,1,.1,.6,"m"),mass(6,3)],(x,m)=>result(["Added inertia|增加的惯量",m*x*x,"kg·m²"],["Total inertia|总转动惯量",m/3+m*x*x,"kg·m²"],"Move the pivot twice as far from the middle of this 2 m rod. The extra inertia grows fourfold.|这根杆长 2 m。将支点到中点的距离加倍，增加的转动惯量变成四倍。","I = ML²/12 + Md²")),
 roll:lab("How much energy goes into spinning a rolling disk?|圆盘滚动时，有多少能量用来旋转？",[knob(speed,1,6,.5,4,"m/s"),mass(5,2)],(v,m)=>result(["Translation|平动",.5*m*v*v,"J"],["Rotation|转动",.25*m*v*v,"J"],"Follow the rim dot on this solid disk. With no slipping, rotation always takes one third of the kinetic energy.|跟踪实心圆盘边缘的小点。纯滚动时，转动动能总占总动能的三分之一。","K = ½mv² + ¼mv²     v = ωR"),true),
 spin:lab("Why do skaters speed up when they pull their arms in?|花滑运动员收起手臂，为什么转得更快？",[knob("Arm radius|伸臂半径",.4,1,.05,.7,"m")],r=>result(["Inertia|转动惯量",2*r*r,"kg·m²"],["Spin rate|角速度",3/(r*r),"rad/s"],"Halve the radius of the two 1 kg masses. Inertia falls to a quarter, so they spin four times as fast without outside torque.|两颗 1 kg 小球的半径减半，惯量变为四分之一。无外力矩时，角速度变为四倍。","I = 2mr²     Iω = 6 kg·m²/s"),true),
 impact:lab("Where should clay land to slow a spinning disk most?|把黏土落在转盘哪里，减速最明显？",[knob("Landing radius|落点半径",0,1,.05,.8,"m"),mass(4,1)],(r,m)=>result(["New inertia|新转动惯量",2+m*r*r,"kg·m²"],["Final spin|最终角速度",12/(2+m*r*r),"rad/s"],"The clay falls vertically with no spin about the axle. Near the edge it adds more inertia for the same angular momentum.|黏土竖直下落，绕转轴的初始角动量为零。落在边缘增加的惯量更多，而总角动量不变。","ω = 12 / (2 + mr²)"),true),
 spring:lab("Can a spring pull hardest when its mass is still?|振子的速度为零时，弹簧的拉力能最大吗？",[knob("Phase|相位",0,360,5,45,"°"),knob("Amplitude|振幅",1,4,.5,3,"m")],(a,b)=>{
 const t=a*PI/180
 return result(["Velocity|速度",2*b*cos(t),"m/s"],[accel,-4*b*sin(t),"m/s²"],"At either end the mass stops for an instant. The spring pulls it back hardest there. At the center it coasts fastest.|物体在两端瞬间静止，回复力却最大。经过中心时速度最大。","x = A sin(2t)     v = 2A cos(2t)     a = −4x",{x:b*sin(t)})
 },"sweep"),
 pendulum:lab("What would make a pendulum take twice as long?|怎样让单摆的周期加倍？",[knob("Length|摆长",.25,4,.25,2,"m"),knob("Gravity|重力加速度",2,12,.5,10,"m/s²")],(a,b)=>result([period,2*PI*sqrt(a/b),"s"],["Against 1 m|与 1 m 摆相比",sqrt(a),"×"],"Release both from a small angle. The longer pendulum travels farther. Four times the length doubles the period.|两个摆都从小角度释放。长摆走的弧线更长，摆长变成四倍，周期才加倍。","T ≈ 2π √(L/g)"),true),
 swing:lab("At half the amplitude, is half the energy in the spring?|位移是振幅的一半，弹簧里就有一半能量吗？",[knob("Displacement|位移",-4,4,.1,2,"cm")],x=>result(...energySplit(12,x/4,"mJ"),"Stretch and compression store the same energy at equal distances from center. Halfway out, the spring holds just a quarter.|离中心同样远，拉伸与压缩储能相同。位移减半，势能只剩四分之一。","U/E = (x/A)²     K = E − U")),
 jHeat:lab("How can two different actions warm your hands?|怎样用两种不同的方式让手变暖？",[flip("Action|动作","Rub palms|搓手","Hold a cup|捧热杯"),knob("Energy in|传入能量",0,100,5,50,"J")],(a,b)=>result([a?"Heat|热传递":"Work|做功",b,"J"],["Energy gain|内能增加",b,"J"],a?"The hotter cup transfers energy to cooler hands. The arrows follow the temperature difference.|热杯比手温度高，能量从热杯传给手。箭头指向温度较低的一侧。":"Rubbing does work against friction. Try the cup with the same energy input and compare the motion of particles.|搓手克服摩擦做功。换成捧杯，输入同样多的能量，再比较粒子运动。","ΔU = Q + Wᵢₙ"),true),
 jWater:lab("Why does less water warm up faster?|水越少，为什么升温越快？",[knob("Water|水量",100,500,50,200,"g"),knob("Heat|吸热",0,16800,840,8400,"J")],(m,q)=>result(["Temperature rise|温升",q/(4.2*m),"°C"],["Final temperature|末温",20+q/(4.2*m),"°C"],"Both start at 20°C and absorb the same heat. Twice as much water means half as much energy per gram.|两杯水都从 20℃ 开始，吸热相同。水量加倍，每克分到的热量就减半。","ΔT = Q / (cm)     c = 4.2 J/(g·°C)")),
 jEngine:lab("Where does the energy that misses the wheels go?|没用来推动车轮的能量去了哪里？",[knob("Efficiency|效率",10,60,5,30,"%"),knob("Fuel energy|燃料能量",100,1000,50,500,"J")],(a,b)=>result(["Useful work|有用功",a*b/100,"J"],["Heat released|放热",b*(1-a/100),"J"],"Follow the two streams. Improving efficiency sends a larger share of each fuel packet into useful work.|沿着两股能量看。效率提高，同一份燃料中就有更多能量转化为有用功。","Qᵢₙ = W + Qₒᵤₜ     η = W / Qᵢₙ")),
 jStatic:lab("Can a charged balloon pull on a neutral wall?|带电气球能吸引不带电的墙吗？",[flip("Balloon|气球","Negative|负电","Positive|正电"),knob("Gap|间距",1,8,1,3,"cm")],(a,b)=>result(["Wall charge|墙的净电荷",0,"C"],["Near side|靠近一侧",a?"−":"+",""],"Opposite charge shifts slightly closer. Reverse the balloon’s charge and the wall rearranges again. The pull is still attractive.|异种电荷稍微靠近。改变气球的电性，墙内电荷重新分布，仍然相吸。","Polarization in a neutral wall|中性墙壁内的电极化")),
 jLoop:lab("Can you disconnect one lamp and keep the other lit?|断开一盏灯，另一盏还能亮吗？",[wiring,flip("Lamp A|灯 A","Connected|接通","Broken|断开")],(a,b)=>{
 const i=a?1:b?0:.5
 return result(["Lamp A|灯 A",b?0:i,"A"],["Lamp B|灯 B",i,"A"],b?a?"Lamp B still has its own route to both battery terminals.|灯 B 仍有独立通路连到电池两端。":"One break cuts the only route. Try the parallel connection.|一处断开，唯一的通路就断了。试试并联。":"Break lamp A. Follow the wires from one battery terminal to the other through B.|断开 A 灯，再试着沿导线从电池一端经过 B 灯走到另一端。","6 V     Rₐ = Rᵦ = 6 Ω",{ia:b?0:i,ib:i,parallel:a,open:b})
 }),
 jAmps:lab("Where does the current go at a fork?|电流到了岔路口会去哪里？",[knob("Branch A|支路 A",3,12,1,6,"Ω"),knob("Branch B|支路 B",3,12,1,12,"Ω")],(a,b)=>result(["Main current|干路电流",6/a+6/b,"A"],["Branch A|支路 A",6/a,"A"],"Increase one resistance. Only that branch draws less current. The two streams reunite on the way back.|调大一条支路的电阻，只有这条支路的电流减小。两股电流在回路中重新汇合。","I = Iₐ + Iᵦ     U = 6 V",{ia:6/a,ib:6/b,parallel:true})),
 jVolts:lab("When do two lamps each see the full voltage?|什么时候两盏灯都能分到完整的电源电压？",[wiring,knob("Battery|电源电压",2,12,1,6,"V")],(a,b)=>result(["Across A|A 两端",a?b:b/2,"V"],["Across B|B 两端",a?b:b/2,"V"],a?"Both paths meet the very same two terminals. Each spans the full voltage.|两条通路都连接同一对接线柱，每一条都跨过完整的电压。":"Two identical lamps share one voltage drop equally. Rewire them in parallel to compare.|两盏相同的灯串联时平分总电压。改成并联，再看一次。",a?"Uₐ = Uᵦ = U":"Uₐ + Uᵦ = U",{ia:b/(a?6:12),ib:b/(a?6:12),parallel:a})),
 jWire:lab("How can a slider dim the lamp?|滑片怎么让灯泡变暗？",[knob("Wire in use|接入长度",0,100,5,50,"%")],a=>result(["Added resistance|接入电阻",a*.18,"Ω"],[current,6/(6+.18*a),"A"],"A longer stretch of the resistance wire adds more resistance to the 6 Ω lamp. Less current flows through both.|接入电路的电阻丝越长，和 6 Ω 灯泡串联的电阻越大，电流越小。","I = 6 V / (6 Ω + R)",{ia:6/(6+.18*a)})),
 jOhm:lab("Which ratio stays fixed when the battery voltage changes?|调节电压，哪个比值始终不变？",[knob(volts,1,12,1,6,"V"),knob(resistance,3,18,1,10,"Ω")],(a,b)=>result([current,a/b,"A"],["U ÷ I",b,"Ω"],"Keep the resistor at the same temperature. Each extra volt adds the same amount of current. A larger resistance flattens the line.|保持电阻温度不变。每增加 1 V，电流的增量相同。电阻越大，直线越平。","I = U / R")),
 jNetwork:lab("Can a second resistor make the total resistance smaller?|多接一个电阻，总电阻反而会变小吗？",[wiring,knob("Resistor B|电阻 B",2,12,1,6,"Ω")],(a,b)=>{
 const r=a?6*b/(6+b):6+b
 return result(["Total resistance|总电阻",r,"Ω"],[current,6/r,"A"],a?"Two routes together conduct better than either alone. The total resistance is below the smaller of the two.|两条路一起导电，总电阻比任意一条支路的电阻都小。":"The current has to cross both resistors in turn. Try adding a second path instead.|电流依次经过两个电阻。试着给电流多开一条路。",a?"1/R = 1/6 + 1/Rᵦ":"R = 6 + Rᵦ",{ia:a?1:6/r,ib:a?6/b:6/r,parallel:a})
 }),
 jMeter:lab("Can a fan use more energy than a kettle?|风扇比电热水壶还耗电，可能吗？",[knob("Fan time|风扇时间",0,12,.5,4,"h"),knob("Kettle time|水壶时间",0,24,1,10,"min")],(a,b)=>result(["Fan|风扇",.05*a,"kWh"],["Kettle|水壶",.025*b,"kWh"],"A 1,500 W kettle draws 30 times the power of a 50 W fan. Run the fan for 30 times as long to tie.|1500 W 水壶的功率是 50 W 风扇的 30 倍。风扇工作时间达到水壶的 30 倍，两者耗电相同。","E = Pt")),
 jPower:lab("At half voltage, how bright is this model lamp?|电压减半，模型灯泡的功率会怎样？",[knob(volts,0,12,.5,6,"V")],a=>result([power,a*a/12,"W"],["Rated power used|额定功率占比",100*(a/12)**2,"%"],"At fixed resistance a lower voltage also lowers the current. Halve both and the lamp gets one quarter of its rated 12 W.|电阻不变，电压减半，电流也减半。实际功率只剩额定 12 W 的四分之一。","P = U²/R     R = 12 Ω",{ia:a/12})),
 jJoule:lab("What makes a wire heat up four times as much?|怎样让电阻丝产生四倍的热量？",[knob(current,0,4,.25,2,"A"),knob("Time|通电时间",1,10,1,5,"s")],(a,b)=>result([power,2*a*a,"W"],["Heat|热量",2*a*a*b,"J"],"Double the current and watch the heat quadruple. Double the time instead and it only doubles.|电流加倍，热量变成四倍。如果只把通电时间加倍，热量就只加倍。","Q = I²Rt     R = 2 Ω")),
 jHome:lab("Why do two appliances together trip this model breaker?|为什么两个用电器同时工作会让模拟断路器跳闸？",[knob("Heater|加热器",0,2000,100,1200,"W"),knob("Kettle|电水壶",0,2000,100,900,"W")],(a,b)=>result(["Power demand|总功率需求",a+b,"W"],["Current demand|所需电流",(a+b)/220,"A"],a+b>2200?"Over 10 A requested. The idealized switch opens and the actual current drops to zero.|所需电流超过 10 A，理想开关断开，实际电流降到零。":"The parallel branches draw from one line. Their currents add at the breaker. Increase either load.|两个并联支路共用一条干路。电流在断路器处相加。试着调大一个负载。","I = (P₁ + P₂) / 220 V     10 A",{open:a+b>2200})),
 jMagnet:lab("Can a magnet break into two isolated poles?|把磁铁掰开，就能把两极分开吗？",[knob("Gap|间距",0,10,1,4,"cm"),flip("Orientation|方向","N · S","S · N")],a=>result(["Magnets|磁铁",a?2:1,""],["Poles|磁极",a?4:2,""],"At each new end another pole appears. Push the pieces together and separate them again. Both pieces keep a north and a south.|分开处出现新的磁极。把两块合上再分开，每一块都有南北两极。","One N and one S per magnet|每块磁铁都有 N、S 两极")),
 jCoil:lab("How does a crane let go without a hook?|电磁起重机不用钩子，怎样放下铁块？",[knob(current,-3,3,.5,1,"A"),knob(turns,4,16,1,8)],(a,b)=>result(["Coil strength|磁动势",abs(a*b),"A·turn"],["Left pole|左端磁极",a===0?"—":a>0?"N":"S",""],a===0?"With the current off, this ideal soft core releases the iron.|电流为零，理想软铁芯失去磁性，铁块落下。":"Reverse the current to swap the poles. Both orientations attract iron. Set the current to zero to release it.|反向电流让磁极互换，两个方向都能吸铁。把电流调到零，铁块就落下。","|B| ∝ N |I|")),
 jMotor:lab("How do you reverse a motor without moving its magnets?|不动磁铁，怎样让电动机反转？",[knob(current,-4,4,.5,2,"A"),flip("Field|磁场","N → S","S ← N")],(a,b)=>{
 const f=a*(b?-1:1)
 return result(["Force magnitude|安培力大小",abs(f)*.1,"N"],["Direction|方向",!f?"—":f>0?"↑":"↓",""],"Reverse the current or the field and the force flips. Reverse both and the original direction returns.|把电流或磁场中的一个反向，力就反向。两个都反向，力回到原来的方向。","F = B |I| L     B = 0.5 T     L = 0.2 m",{f})
 }),
 jInduce:lab("Can a strong but still magnet keep a lamp lit?|强磁铁停着不动，能让灯一直亮吗？",[knob("Flux change|磁通量变化率",-10,10,1,4,"mWb/s"),knob(turns,100,500,50,250)],(a,b)=>result(["Induced voltage|感应电压",-b*a/1000,"V"],["Lamp power|灯泡功率",(b*a/1000)**2/10,"W"],a?"Reverse the changing flux to reverse the voltage. The lamp glows either way. Stop the change to turn it off.|让磁通量的变化方向反过来，电压也反向，灯仍然亮。把变化率调到零，灯就熄灭。":"A magnetic field can be present and still produce no voltage. Change the flux through the turns.|有磁场也可以没有感应电压。试着改变穿过线圈的磁通量。","ε = −N ΔΦ/Δt     R = 10 Ω")),
 jWave:lab("How do more waves fit into one second in space?|在真空中，一秒内怎样通过更多波峰？",[knob("Frequency|频率",50,250,10,100,"MHz")],a=>result(["Wavelength|波长",300/a,"m"],[period,1000/a,"ns"],"Follow a crest. In vacuum its speed stays fixed. Twice the frequency puts crests half as far apart.|跟着一个波峰看。真空中波速不变，频率加倍，波峰间距就减半。","c = fλ     c ≈ 3 × 10⁸ m/s"),true),
 jEnergy:lab("How long can sunshine keep a radio playing after dark?|白天存的太阳能，够收音机在夜里用多久？",[knob("Sunlight|日照",0,8,.5,4,"h"),knob("Radio power|收音机功率",1,8,.5,4,"W")],(a,b)=>result([stored,a*8,"Wh"],["Play time|可播放时间",8*a/b,"h"],"A 10 W panel stores 80% of what it collects here. At night a lower-power radio stretches the same stored energy further.|这里的 10 W 面板有 80% 的电能存入电池。夜间功率越小，同样的储能就用得越久。","E = 0.8 × 10 W × t     T = E/P"))
}
export const initial=m=>m.controls.map(c=>c.start)
export function sample(m,values,phase=.42){
 const [a,b=0]=values
 return {...m.read(a,b,phase),a,b,p:phase}
}
export const reading=(values,zh)=>values.map(([label,v,unit])=>choose(label,zh)+" "+fmt(v)+(unit?" "+(zh&&unit==="A·turn"?"A·匝":unit):"")).join(" · ")

