// Text of these 12 adaptations is available under CC BY-SA 4.0.
// Each record links to its original contributor and the post's license(s).
import {sources} from "./sources.js"
export const license=version=>"https://creativecommons.org/licenses/by-sa/"+version+"/"
export const changes="Orbit rewrote and translated the questions for Grade 9, adding predictions, choices, hints and worked explanations."
// caption | prompt | prediction | distractor | reason | distractor | clue | explanation
const rows=[
 [376340,"jWater",
 "Two cups|Identical heaters deliver the same energy to 100 g and 200 g of water. The smaller sample warms by 8°C. How much does the other warm?|4°C|16°C|Each gram gets half as much energy.|More water means more heat per gram.|Imagine sharing one energy packet between twice as many drops.|With no losses, Q = cmΔT. Doubling the mass while holding Q fixed halves the rise to 4°C.",
 "两杯水|相同的加热器给 100 g 和 200 g 水提供相同的热量。小杯升高 8℃，大杯升高多少？|4℃|16℃|每克水分到的能量减半。|水越多，每克分到的能量越多。|把同一份能量分给两倍的水。|忽略热损失，由 Q = cmΔT 可知，吸收热量相同，质量加倍，温升减半，得到 4℃。"],
 [759663,"jEngine",
 "A full cycle|An engine absorbs 500 J of heat. Expansion delivers 220 J of work and compression takes 70 J of work back. What is its efficiency?|30%|44%|Subtract the work needed to compress the gas.|Use all the expansion work as output.|How much work is left after the engine resets?|The net work is 220 − 70 = 150 J per cycle. Dividing by 500 J gives 30%.",
 "一个循环|一台热机吸热 500 J，膨胀时对外做功 220 J，压缩时外界对它做功 70 J。效率是多少？|30%|44%|要扣除压缩时消耗的功。|把膨胀时做的功全部算作净输出。|回到初始状态后，还剩多少功？|每个循环净做功 220 − 70 = 150 J。再用 150 除以 500，效率为 30%。"],
 [208528,"jStatic",
 "A sticky balloon|A charged rubber balloon touches a dry insulating wall. Does all its extra charge immediately spread over the wall?|No, much can stay on the balloon.|Yes, contact always equalizes charge.|Charges in an insulator can shift locally but move across it poorly.|An insulator has no charged particles.|Can a charge move a tiny distance without crossing the whole wall?|Nearby charges in the wall shift slightly. The closer opposite charges attract the balloon even while it retains excess electrons.",
 "黏在墙上的气球|带电的橡胶气球碰到干燥的绝缘墙壁，多余电荷会马上全部散到墙上吗？|不会，很多电荷仍留在气球上。|会，一接触就会均分。|绝缘体内的电荷能局部偏移，却很难自由移动。|绝缘体内没有带电粒子。|电荷能否稍微偏移，却不穿过整面墙？|墙内电荷略微分离。靠近气球的异性电荷吸引它，气球仍然可以保留多余的电子。"],
 [323595,"jAmps",
 "After the lamp|In a steady single loop, 300 mA enters a glowing lamp. What does a meter just after the lamp read?|300 mA|Less than 300 mA|The lamp transfers energy while charge keeps moving.|Light consumes some of the electric charge.|If less charge left each second, where would the rest collect?|Steady flow means no charge builds up inside. The current is 300 mA on both sides. Each coulomb transfers energy to the filament.",
 "灯泡之后|稳定的单回路中，流入发光灯泡的电流是 300 mA。紧接灯泡后的电流表读数是多少？|300 mA|小于 300 mA|灯泡转化电能，电荷继续流动。|发光会消耗一部分电荷。|如果每秒流出的电荷少一些，剩下的会积在哪里？|稳定时灯内没有电荷积累，所以两端电流均为 300 mA。每库仑电荷经过灯丝时传递能量。"],
 [154925,"jPower",
 "Brighter bulbs|Two identical fixed-resistance model lamps change from series to parallel on the same ideal 6 V battery. What happens to each lamp’s power?|It quadruples.|It doubles.|Each lamp’s voltage and current both double.|Only the voltage changes.|Compare the voltage across one lamp before and after.|A lamp goes from 3 V to 6 V. At fixed resistance P = U²/R, so each lamp uses four times the power.",
 "哪种接法更亮|两个相同的定电阻模型灯泡从串联改成并联，电源恒为 6 V。每盏灯的功率怎样变？|变为四倍。|变为两倍。|每盏灯的电压和电流都加倍。|只有电压改变。|先比较一盏灯在两次连接中的电压。|串联时每灯分到 3 V，并联时每灯为 6 V。电阻不变，根据 P = U²/R，功率变为四倍。"],
 [183051,"jWire",
 "Stretching a wire|A uniform 3 Ω wire stretches to twice its length. Its volume, temperature and resistivity stay fixed. What is its new resistance?|12 Ω|6 Ω|Its length doubles and its cross-sectional area halves.|The cross section stays fixed.|Volume equals length times cross-sectional area.|Doubling L halves A. Both changes double resistance, so R = ρL/A becomes four times as large. 4 × 3 = 12 Ω.",
 "拉长的电阻丝|一根均匀的 3 Ω 电阻丝被均匀拉长到原来的两倍，体积、温度和电阻率不变。新电阻是多少？|12 Ω|6 Ω|长度加倍，横截面积减半。|横截面积不变。|体积等于长度乘以横截面积。|长度加倍，面积减半。由 R = ρL/A，这两个变化都使电阻加倍，得到 4 × 3 = 12 Ω。"],
 [736829,"jWire",
 "Same metal|Two wires have the same metal, thickness and temperature. One is three times longer. Which property is unchanged?|Resistivity ρ|Resistance R|Geometry changes the path, while ρ describes the material at that temperature.|A longer piece is a different material.|Compare R with the ratio RA/L.|The longer wire has three times the resistance. In RA/L, both R and L triple and the ratio stays the same.",
 "同一种金属|两根金属丝材料、粗细和温度都相同，第一根的长度是第二根的三倍。什么保持不变？|电阻率 ρ|电阻 R|几何形状改变通路，ρ 描述这种材料在该温度下的性质。|更长的金属丝属于另一种材料。|比较 R 和 RA/L。|较长金属丝的电阻为三倍。计算 RA/L 时，R 和 L 同时变为三倍，结果不变。"],
 [810628,"jMeter",
 "An energy bill|A 2 kW appliance runs for 30 minutes. How much energy appears on the meter?|1 kWh|60 kWh|The time must be in hours when multiplying kW by h.|A meter adds the number of minutes to the energy total.|What part of an hour is 30 minutes?|Half an hour at 2 kW uses 2 × 0.5 = 1 kWh. That is 3.6 MJ of energy.",
 "电费单|一台 2 kW 的电器工作 30 分钟，电能表增加多少？|1 kWh|60 kWh|用 kW 乘以 h 时，时间应先换成小时。|电能表直接把分钟数累加到电能中。|30 分钟是几分之几小时？|半小时内消耗 2 × 0.5 = 1 kWh，也就是 1 度电，等于 3.6 MJ。"],
 [363109,"jJoule",
 "Why the square?|At a fixed resistance and time, a current of 1 A releases 6 J. How much heat does 3 A release?|54 J|18 J|Three times the charge passes and each coulomb transfers three times the energy.|The energy per coulomb is unchanged.|Use U = IR. What happens to U when I triples?|Tripling the current also triples the voltage. Power is UI, so heat in the same time increases ninefold to 54 J.",
 "为什么是平方|电阻和时间相同时，1 A 的电流产生 6 J 热量。电流变成 3 A 后，热量是多少？|54 J|18 J|通过的电荷变为三倍，每库仑传递的能量也变为三倍。|每库仑传递的能量不变。|由 U = IR，电流变为三倍时电压怎么变？|电流、电压都变为三倍，功率 P = UI 变为九倍。时间相同，电热为 9 × 6 = 54 J。"],
 [404048,"jMagnet",
 "New faces|A magnet splits across the middle. Slide its two pieces slightly apart without rotating them. What do the fresh faces do?|Attract|Repel|Each smaller magnet has both poles, with unlike poles facing across the gap.|The fresh faces must have the same pole.|Keep the original N and S labels on the two outer ends.|Read from left to right. N–S faces N–S, so the two inner ends are S and N and attract.",
 "新的断面|一根条形磁铁从中间横向断开。保持方向不变，把两段稍微分开。两个新断面会怎样？|相吸|相斥|每一段都有两极，中间相对的是异名磁极。|两个新断面一定是同名磁极。|保留原来最外端的 N 和 S 标记。|从左向右读作 N–S、N–S。中间相对的是 S 和 N，因此相吸。"],
 [696903,"jInduce",
 "A steady approach|A magnet approaches a coil at constant speed. The magnetic field through the coil is increasing. Can a voltage appear?|Yes|No, it must accelerate.|The field through the loop changes even at a steady speed.|Only a change of speed can induce voltage.|Compare what crosses the loop at two different times.|The magnet gets closer at every moment. A changing magnetic flux induces voltage, even when the speed is constant.",
 "匀速靠近|磁铁以恒定速度靠近线圈，穿过线圈的磁场增强。线圈中能产生感应电压吗？|可以|不可以，必须加速。|速度不变，穿过线圈的磁场仍可变化。|只有速度变化才能产生感应电压。|比较前后两个时刻，穿过线圈的磁场有没有改变？|匀速运动时磁铁仍在靠近，穿过线圈的磁通量发生变化，因此有感应电压。"],
 [575856,"jInduce",
 "The stopped magnet|A magnet moves into a closed copper coil, then stops. What happens to the current once the meter settles?|It drops to zero.|It stays at the same value.|The field remains, but the magnetic flux stops changing.|A nearby magnet always drives a current.|Separate the existence of a field from a change in that field.|The induced voltage disappears. The remaining current decays as the coil dissipates energy as heat. The permanent magnet still has a field.",
 "停下的磁铁|把磁铁移入闭合铜线圈后停住。待电表稳定后，感应电流怎样变化？|降为零。|保持原来的大小。|磁场仍然存在，穿过线圈的磁通量停止变化。|只要旁边有磁铁就一直有电流。|想一想，有磁场和磁场变化有什么区别？|感应电压消失，原有电流逐渐衰减，线圈的一部分能量以热的形式耗散。永磁体的磁场仍然存在。"]
]
export const challenges=rows.map(([id,topic,en,zh])=>{
 const source=sources.find(s=>s.id===id)
 return {source,topic,en:en.split("|"),zh:zh.split("|")}
})
export function nearestChallenge(topic){
 const index=challenges.findIndex(x=>x.topic===topic)
 if(index>=0)return index
 const related={jHeat:"jWater",jLoop:"jAmps",jVolts:"jPower",jOhm:"jWire",jNetwork:"jPower",jHome:"jJoule",jCoil:"jInduce",jMotor:"jInduce",jWave:"jInduce",jEnergy:"jMeter"}
 return Math.max(0,challenges.findIndex(x=>x.topic===related[topic]))
}
