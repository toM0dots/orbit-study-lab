import {packs} from "./catalog.js"
import {chart} from "./ui.js"

// Each template uses the quantities in the matching simulation, in display
// order. The existing model still owns the drawing, valid states and scoring.
const prompts={
 slope:"沿 x = (t − #)² − # 移动小车。反向的那一刻，切线是什么样的？",
 signed:"先向东走 # m，再以 # m/s 向西返回。何时到达起点以东 # m 处？",
 vary:"初速度为 # m/s，加速度 a = #t。拖动阴影边界，使末速度达到 # m/s。",
 flight:"球的竖直初速度为 # m/s。调节水平速度，让球落在旗子处。取 g = # m/s²，忽略空气阻力。",
 ramp:"改变光滑斜面的倾角，使沿斜面向下的加速度约为 # m/s²。取 g = # m/s²。",
 grip:"质量 # kg 的木箱在水平地面上，静摩擦因数为 #。找到不让箱子滑动的最大水平推力。取 g = # m/s²。",
 pulley:"改变理想滑轮右侧的质量，使右边物体向下的加速度为 #⅓ m/s²。取 g = # m/s²。",
 drag:"电机推力为 # N，阻力大小为 #v N，v 的单位为 m/s。多快时两力平衡？",
 orbit:"半径为 R 的圆轨道上，速率为 # km/s。找到速率为 # km/s 的另一条圆轨道。",
 work:"绳子拉力 F = #x，采用国际单位制。拉到哪里恰好做功 # J？",
 well:"小珠总能量为 # J，势能 U = #x²，采用国际单位制。找到正方向的折返点。",
 watts:"太阳能板功率 P = # + #t，单位为瓦。忽略损耗，储存 # J 需要多久？",
 impulse:"缓冲垫提供的冲量为 # N·s。调节三角形脉冲宽度，使峰值力为 # N。",
 crash:"一辆 # kg 的车撞上静止的 # kg 小车后粘在一起。不计外力，调节初速度，使共同速度为 # m/s。",
 center:"这根轻杆长 # m。拖动支点，让两侧平衡。",
 angular:"轮子从静止开始转动，ω = #t，采用国际单位制。转过 # rad 时停表。",
 torque:"沿水平杆移动竖直向下的 # N 推力，使它对左端铰链的力矩大小为 # N·m。",
 rod:"均匀杆长 # m，质量 # kg。从中心向右移动转轴，使转动惯量达到 # kg·m²。",
 roll:"一个 # kg 的均匀圆盘无滑动滚动。速率多大时总动能为 # J？",
 spin:"两个等质量质点起初距轴 # m，角速度为 # rad/s。无外力矩，向内拉到角速度为 # rad/s。",
 impact:"平台转动惯量 # kg·m²，角速度 # rad/s。将 # kg 的物体竖直放到哪里，角速度会变为 # rad/s？忽略外力矩。",
 spring:"弹簧振子从 +# cm 处出发，周期为 # s。第一次向左运动得最快是在何时？",
 pendulum:"小角度单摆的周期为 # s。只改变摆长，使周期变为 # s。",
 swing:"振幅 # cm，总能量 # mJ。在哪个正位移处，弹性势能占四分之一？",
 translate:"# 份午餐加上 # 美元服务费共 # 美元。按顺序还原求单价的步骤。",
 inequality:"一共有 # 美元，门票 # 美元，每玩一次再付 # 美元。选出所有付得起的次数。",
 reverse:"组成一个两位数，两个数字之和为 #，交换十位和个位后数值增加 #。",
 factor:"把每组长和宽与对应的长方形面积配对。边长单位为米。",
 vieta:"方程 x² − #x + # = 0 的两根为 u、v。给每个式子配上对应的值。",
 sequence:"还原这个递增数列，每次增加 #。",
 chase:"前面的人领先 # m，以 # m/s 跑。你以 # m/s 同向追赶。在追上时停表。",
 tank:"两根进水管每分钟分别注入 # L 和 # L。调节排水速度，恰好用 5 分钟注满 # L 的空水箱。",
 prime:"选出所有能整除 # 的正整数。",gcd:"选出 # 与 # 的所有公因数。",
 lcm:"两个铃铛每隔 # 分钟和 # 分钟各响一次，从零时刻一起响。选出所有再次同时响铃的时间。",
 multiples:"选出既不能被 # 整除，也不能被 # 整除的整数。",
 residue:"把每个数与它除以 # 所得的余数配对。",
 cycle:"从一次方开始，按顺序排出 # 的幂的个位数循环节。",
 pairs:"有 # 种三明治。任选一份三明治和一杯饮料，把饮料的种数与套餐总数配对。",
 routes:"到 B 有 # 条路，B 到 D 有 # 条。到 C 有 # 条路，C 到 D 有 # 条。先数经过 B 的走法，再排列求总数的步骤。",
 zero:"每个数字用一次，组成一个大于 # 的三位偶数，个位不能为零。",
 clock:"从 # 点整开始，时针和分针的小夹角第一次为 $2° 是几分钟后？按整分钟调节。",
 angleChase:"改变顶角，让两条底角平分线在 O 点所成的角为 #°。每格 #°。",
 notch:"在 $1 × $2 的花园边上开一个宽 $0 的缺口。调节缺口深度，使周长变为 $3。",
 gridArea:"底边从 (#, #) 到 (#, #)。向上移动顶点，使面积达到 #。",
 baseRatio:"三角形地块面积为 #，底边长 #。移动分界点，使左侧面积为 #。",
 midline:"三角形的高为 #。移动平行于底边的线，让上方小三角形占总面积的四分之一。",
 bands:"三角帆面积为 #。从顶点起，每次移动三分之一高，让水平接缝下方占总面积的九分之八。",
 garden:"帐篷宽 #、高 #。长方形入口的两个上角接触篷顶，怎样调高使入口面积最大？",
 cornerCuts:"正方形边长 #。从各顶点顺时针沿边量相同距离，让内接正方形面积最小。",
 sector:"在边长为 # 的正方形中调节四分之一圆的半径，让未覆盖面积为 # − #π。",
 lens:"正方形两对角各有一个喷头，射程等于边长。调节边长，使两个四分之一圆的面积之和为 #π，重叠部分算两次。",
 butterfly:"梯形顶部三角形面积为 #。改变底边比，使左右两个三角形面积各为 #。",
 cevians:"AD 与 BE 交于 P，BD∶DC = #∶#，AE∶EC = #∶#。总面积为 #，把每个区域和面积配对。",
 sets:"全班 # 人，# 人下棋，# 人游泳，每人至少参加一项。调整两项都参加的人数。",
 bounds:"班里有 # 人，其中 # 人喜欢苹果，# 人喜欢香蕉。两种都喜欢的最少有多少人？",
 three:"三项都参加的有 # 人，已计入每个两两交集。把每块区域与对应的计算式配对。",
 conditional:"# 名营员中 # 人下棋，其中 # 人也唱歌。格子只表示下棋的人，涂出其中也唱歌的人。",
 expected:"每个转盘分成面积相等的两份。把两种奖金与平均每次所得的期望值配对。",
 backsolve:"将候选值代入 #x + #，把每个输入和输出配对。",
 estimate:"哪些数的平方根严格介于 # 和 # 之间？",
 cancel:"在和式里找相反数，每次点两个相消。",chain:"在分数乘法中约分。先点一个分子，再点与它相同的分母。",
 array:"每盘 # 个松饼。点选 # 盘，看看一共有多少个。",divideWhole:"把 # 颗珠子平均装进 # 个袋子。每袋放几颗才能正好装完？",
 order:"有 # 枚散装硬币和 # 卷硬币，每卷 # 枚。先数整卷的，再排出计算步骤。",
 place:"把 # 的每个数字和它表示的数值配对。",compare:"选出所有比 # 大的数。",round:"把标记移到 # 四舍五入到百分位的位置。",
 add:"算一算 # + #。对齐小数点，调出结果的十分位和百分位数字。",
 decprod:"调出宽 #、高 # 的长方形。每格长 0.1。",divideDecimal:"水壶能装 # L，每杯 # L。几整杯刚好装满？",
 equivFrac:"给 # 个方格中的三分之二涂色。",parts:"在同一个整体中涂出 #/# + #/#。",
 minusFrac:"原来有一盘的四分之三，拿走整盘的一半。用 # 个格子表示一整盘，涂出剩余的部分。",
 product:"求 $2/$3 的 $0/$1。涂出前两行和前 $4 列重叠的部分。",
 divideFrac:"量出 ¾ 杯面粉，一勺装 #/# 杯。每次可以移动半勺。",ratio:"果汁和水按 #∶# 混合。把果汁量与需要的水量配对。",
 rateUnit:"每杯饮料 # 美元。把杯数和总价配对。",ratioTotal:"两队人数之比为 #∶#，让大队恰好多 # 人。",
 percent:"花园里每块地一样大。涂出 #%。",change:"分数从 # 分提高到 # 分。调节增长百分比，使两条柱子对齐。",
 balance:"# 个相同盒子加 # 个砝码，与 # 个砝码平衡。一个盒子相当于几个砝码？",
 brackets:"用逆运算解 # − #(x − #) = #。按顺序点击。",both:"解 #x + # = x + #。先合并含 x 的项，再排列步骤。",clear:"解 x/# + # = #。先去分母。",
 models:"这些长方形的周长都是 #。把宽和长配对。",rays:"A 在 #，B 在 #。把 M 移到它们的中点。",
 angleKinds:"调节较小的角，使优角为 #°。每格 #°。",angles:"两角组成一个平角。转动中间的射线，让橙色角为 #°。",
 turn:"每次转动 $1°，使上方的角等于 $0°。",triangleAngles:"三角形的两个底角是 #° 和 #°。调节顶角，刚好拼成一个平角。",
 isos:"调节屋顶，使每个底角都是 #°。顶角每格变化 #°。",tiles:"房间长 # m。选多大的宽，才能用完 # m 的围边？",
 triangle:"旗子底边长 # cm。移动顶点，使面积为 # cm²。",shear:"把面积为 # 的平行四边形放在长为 # 的底边上，上边向右错开 # 个单位。",
 trap:"梯形下底 #、高 #。调整上底，使面积为 #。",frame:"在 $1 × $2 的长方形中央边缘挖去宽 $0 的缺口。让周长变为 $3。",
 house:"墙宽 #、高 #，窗户面积 #。改变屋顶高度，让需要粉刷的面积为 #。",
 circle:"扩大圆形花园，使它的面积为 #π 平方米。",arch:"在长 # 的招牌上加半圆顶。改变半径，让外沿的直边总长为 #。",
 pyth:"梯子底端距墙 # m。调节竖直高度，使梯长为 # m。",trigRatio:"坡道每上升 #，就水平前进 #。水平距离为 # 时，应上升多少？",
 expand:"长方形两边为 x + # 和 x + #。把每一部分与它的面积配对。",roots:"选出方程 (x − #)(x − #) = # 的所有根。",
 squareForm:"为 x² + bx 配上使它成为完全平方式的常数。",vertex:"沿曲线移动点，找到 y = (x − #)² + # 的最低点。"
}
function wording(e){
 const {topic:k,prompt:p}=e
 const caps=p.match(/\b[A-Z01]\b/g)||[]
 if(k==="teams")return "每组两人，不计顺序。选出包含 "+caps.at(-1)+" 的所有小组。"
 if(k==="banana")return "选出用 "+p.match(/\b[A-Z]{3}\b/)[0]+" 的全部字母能排出的不同顺序。"
 if(k==="gaps")return "保持 A、B、C 的先后顺序。X 和 Y 不能相邻，"+caps.at(-1)+" 坐最左边。"
 if(k==="block")return "五本书排一排。"+caps[0]+" 与 "+caps[1]+" 相邻，"+caps[2]+" 放在最右边。"
 if(k==="seating")return "顺时针排座位。A 在最上方，"+caps[1]+" 不与 A 相邻。"
 if(k==="exclude")return "只保留同时包含 "+caps[0]+" 和 "+caps[1]+" 的编码。选中所有需要删去的编码。"
 if(k==="chance")return "抛三次硬币，H 表示正面，T 表示反面。选出至少两次为"+(p.includes("heads")?"正":"反")+"面的所有结果。"
 const nums=p.match(/-?\d+(?:\.\d+)?/g)||[]
 let i=0
 return prompts[k].replace(/\$(\d)|#/g,(_,j)=>nums[j??i++])
}

const juniorGoals={
 jHeat:"摩擦做功的三分之一散失到周围。让物块的内能增加 #。",
 jWater:"1 kg 水吸收 # 的热量。把温度变化调到对应的数值。",
 jEngine:"热机得到 200 J 能量。要达到 # 的效率，应做多少有用功？",
 jStatic:"小球原来不带电。得到电子后有两个电子离开，最后留下 #。它最初得到几个电子？",
 jLoop:"一条支路断开，每条完好的支路有两盏灯。要有 #，需要几条完好的支路？",
 jAmps:"一条支路的电流为 30 mA。调节上方支路，使干路电流为 #。",
 jVolts:"第一盏灯两端电压为 2 V。改变电源电压，让串联的第二盏灯两端电压为 #。",
 jWire:"移动滑片，让接入电路的电阻为 #。",jOhm:"电阻保持 100 Ω。调节电源电压，使电流表读数为 #。",
 jNetwork:"选两个相同的电阻并联，使总电阻为 #。",jMeter:"一台 60 W 电风扇，开多久消耗 # 电能？",
 jPower:"模型灯泡的电阻保持 4 Ω。调节电压，使功率达到 #。",
 jJoule:"一个 2 Ω 的电阻在 3 s 内放出 # 的热量。电流要多大？",
 jHome:"一个用电器的电流为 3 A。调节另一个支路，让模拟干路电流达到 #。",
 jMagnet:"将条形磁铁分成几段，才会一共有 #？",jCoil:"电流为 2 A。调节线圈匝数，使匝数和电流之积为 #。",
 jMotor:"输入电能的五分之一转化为热。调节输入，使转轴得到 # 的机械能。",
 jInduce:"每匝线圈贡献 3 mV 的感应电压。多少匝能得到 #？",
 jWave:"信号每微秒传播 300 m。调节波长，使频率为 #。",
 jEnergy:"收音机已用去 8 Wh。太阳能板按 10 W 供电多久，才能剩下 #？"
}
const jrPairs={
 jHeat:"搓手|做功|捧热茶|热传递|香味散开|扩散",jWater:"质量加倍|所需热量加倍|质量减半|所需热量减半|质量不变|所需热量不变",
 jEngine:"吸气|气体进入|压缩|气体被压缩|做功|气体推动活塞|排气|废气排出",
 jStatic:"得到电子|带负电|失去电子|带正电|正负电荷量相等|不带电",
 jLoop:"唯一通路断开|灯都不亮|一条并联支路断开|另一支路的灯仍亮|电源两端直接用导线相连|电源短路",
 jVolts:"电流|电流表串联|电压|电压表并联|电阻|电压除以电流",
 jWire:"长度加倍|电阻加倍|横截面积加倍|电阻减半|两者都加倍|电阻不变",
 jOhm:"4 Ω 两端为 2 V|0.5 A|3 Ω 两端为 6 V|2 A|1 Ω 两端为 3 V|3 A",
 jNetwork:"两个 6 Ω 串联|12 Ω|两个 6 Ω 并联|3 Ω|一个 6 Ω|6 Ω",
 jMeter:"功率|kW|时间|h|电能|kWh",jPower:"电压减半|功率变为 ¼|电压加倍|功率变为 4 倍|电压变为 3 倍|功率变为 9 倍",
 jJoule:"只把电流加倍|热量变为 4 倍|只把电阻加倍|热量加倍|只把时间减半|热量减半",
 jHome:"总负载过大|过载|电阻极小的旁路|短路|通路断开|断路",jMagnet:"N 对 N|相斥|N 对 S|相吸|静止小磁针 N 极指向|磁场方向",
 jCoil:"电流反向|两磁极互换|电流不变，增加匝数|磁场增强|切断电流|线圈磁场消失",
 jMotor:"电动机|电能转化为机械能|发电机|机械能转化为电能|电热器|电能转化为内能",
 jInduce:"磁铁靠近|第一次偏转|保持静止|稳定后回零|磁铁远离|反向偏转",
 jWave:"红外线|传统电视遥控|无线电波|电台广播|可见光|肉眼观察",
 jEnergy:"太阳光|可再生能源|石油|不可再生能源|蓄电池|储能装置"
}
const jrMatch={
 jWater:"同种物质升高相同温度。把质量的变化与所需热量配对。",jStatic:"从不带电开始，把变化和最终的带电情况配对。",
 jWire:"材料和温度不变。导线的变化会怎样影响电阻？",jPower:"电阻不变，电压改变时功率怎样变化？",
 jJoule:"每次只改变一个量。把它与产生的热量变化配对。",jCoil:"空心线圈的长度不变。操作后会发生什么？",
 jInduce:"闭合线圈固定。磁铁先靠近、停住、再离开。把运动和电流表指针的变化配对。"
}
const jrOrder={
 jHeat:"从手冷开始，按顺序排列能量的变化。|肌肉带动双手|摩擦做功|内能增加|感到手变暖",
 jEngine:"从气体进入开始，排列四冲程热机的一个工作循环。|吸气|压缩|做功|排气",
 jWave:"按真空中波长从长到短排列。|无线电波|红外线|可见光|紫外线|X 射线",
 jEnergy:"从清晨阳光到夜里播放广播，按顺序追踪能量。|阳光照到电池板|电池板供电|电池储能|夜里收音机播放"
}
const jrMark={
 jHome:["哪些情况可能使干路电流过大？选两项。",{"Too many loads":"总负载过大","Short circuit":"短路","Open switch":"断开开关","Broken filament":"灯丝断开"}],
 jCoil:["线圈长度和铁芯不变。选出两种增强磁场的做法。",{"More turns at fixed I":"电流不变，增加匝数","More current at fixed turns":"匝数不变，增大电流","Reverse current":"反向通电","Open the switch":"断开开关"}],
 jStatic:["哪两组带电体相互排斥？",{}],
 jInduce:["闭合线圈固定，磁铁怎样运动会使穿过线圈的磁场发生变化？",{"Approaching along the axis":"沿轴靠近","Retreating along the axis":"沿轴远离","Resting inside":"静止在线圈内","Resting outside":"静止在线圈外"}],
 jEnergy:["哪些能源能在人的一生中自然补充？",{"Sunlight":"阳光",Wind:"风",Coal:"煤",Oil:"石油"}]
}
function withDial(e,p){
 const k=e.topic, [label,unit]=p.dial
 if(e.kind==="match"){
  if(juniorGoals[k]){
   const values=jrPairs[k]?.split("|")
   return {...e,prompt:jrMatch[k]||"把每种情况和它的含义或结果配对。",left:values?.filter((_,i)=>!(i%2))||e.left,right:values?.filter((_,i)=>i%2)||e.right}
  }
  return {...e,prompt:"观察同一作图方法，把已知量和对应结果配对。",left:e.left.map(x=>label+" "+x.split(" ").at(-1)),right:e.right.map(x=>unit+" "+x.split(" ").at(-1))}
 }
 if(e.kind==="order"){
  const [prompt,...order]=jrOrder[k].split("|")
  return {...e,prompt,tiles:e.tiles.map((_,i)=>order[e.answer.indexOf(i)])}
 }
 if(e.kind==="mark"){
  const [prompt,words]=jrMark[k]
  return {...e,prompt,tiles:e.tiles.map(t=>words[t]||t.replace(" and "," 与 "))}
 }
 const read=a=>juniorGoals[k]?p.make(a,false)[1]+" "+unit:unit+" = "+p.make(a,false)[1]
 return {...e,label,read,prompt:juniorGoals[k]?juniorGoals[k].replace("#",read(e.answer)):"调节「"+label+"」，使"+read(e.answer)+"。"}
}
export function localLab(e,l){
 const p=packs[l.courseId][l.topic]
 let r
 if(p.dial)r=withDial(e,p)
 else{
  r={...e,prompt:wording(e)}
  if(e.read)r.read=v=>chart(e.read(v))
  if(e.label)r.label=chart(e.label)
  if(e.format)r.format=v=>chart(e.format(v))
  if(e.fields)r.fields=e.fields.map(f=>({...f,name:chart(f.name)}))
  if(e.tiles&&e.kind!=="arrange")r.tiles=e.tiles.map(chart)
  if(e.kind==="match"){r.left=e.left.map(x=>chart(x).replace("种饮料","杯饮料"));r.right=e.right.map(chart)}
 }
 const a=r.answer
 let summary
 if(r.kind==="match")summary=r.left.map((x,i)=>x+" → "+r.right[i]).join("，")
 else if(r.kind==="shade")summary="共涂了 "+a.length+" 格，占 "+a.length+"/"+r.size
 else if(r.kind==="dials")summary=r.fields.map((f,i)=>f.name+" "+a[i]).join("，")+"。"+r.read(a)
 else if(r.read)summary=r.label+" "+r.format(a)+"，"+r.read(a)
 else summary=(r.kind==="arrange"?"一种排法为 ":"")+a.map(i=>r.tiles[i]).join(r.kind==="order"?" → ":"、")
 if(p.dial&&r.read){
  const [,,,explain]=p.make(a,false)
  const detail=r.topic==="jWater"?"水的质量是 1 kg，所需温升为 "+p.make(a,false)[1]+" ÷ 4.2 = "+5*a+" ℃。":r.topic==="jLoop"?a+" 条完好的支路共点亮 "+a+" × 2 = "+2*a+" 盏灯。":explain
  const target=juniorGoals[e.topic]?(e.topic==="jHeat"?"内能增加 ":"目标 ")+r.read(a):r.read(a)
  summary=r.label+" "+r.format(a)+"，"+target
  return {...r,zh:true,hint:hints[r.topic]||p.insight,solution:summary+"。"+detail}
 }
 const hint=hints[e.topic]||p.insight
 return {...r,zh:true,hint,solution:summary+"。"+hint}
}
export function labHelp(e,v,misses){
 if(!misses)return e.hint
 if(e.kind==="match"){
  const i=v.findIndex((n,i)=>n!==i)
  if(i>=0)return "先看「"+e.left[i]+"」。"+(misses>1?"它对应「"+e.right[i]+"」。":e.hint)
 }
 if(misses>1)return "对照这一步再试一次。"+e.solution
 if(e.format&&e.topic==="jWave")return (v<e.answer?"试着增大波长。":"试着减小波长。")+e.hint
 if(e.format)return (v<e.answer?"试着调大一点。":"试着调小一点。")+e.hint
 if(e.kind==="shade")return (v.length===e.answer.length?"格子数对了，再看看重叠的位置。":v.length>e.answer.length?"多涂了一些。":"还少了一些。")+e.hint
 return "再检查一下。"+e.hint
}
const hints={
 slope:"反向时速度过零，位置图的切线水平。",signed:"返回时，位置减小，路程仍在增加。",vary:"把加速度图下的面积加到初速度上。",flight:"两个方向共用一段飞行时间，先由竖直运动确定时间。",ramp:"沿斜面的重力分量与倾角的正弦成正比。",grip:"物体刚好要滑动时，静摩擦力达到上限。",pulley:"用两侧重力的差除以总质量。",drag:"阻力恰好抵消推力时，合力为零。",orbit:"速率与轨道半径的平方根成反比。",work:"力与位移图下的三角形面积就是功。",well:"折返点的动能为零，势能等于总能量。",watts:"功率与时间图下的面积就是储存的能量。",impulse:"冲量等于三角形面积。底边变宽，峰值就要减小。",crash:"两车粘在一起，碰撞前后的总动量相同。",center:"支点两侧的质量与力臂的乘积应相等。",angular:"角速度图下的面积就是转过的角度。",torque:"垂直施力时，力矩大小等于力乘以力臂。",rod:"把质心处的转动惯量加上质量乘偏移距离的平方。",roll:"总动能要把平动和转动两部分相加。",spin:"角动量不变。半径缩小，转动惯量按平方减小。",impact:"落下的物体增加转动惯量，角动量保持不变。",spring:"经过平衡位置时速率最大，向左时速度为负。",pendulum:"周期与摆长的平方根成正比。",swing:"弹性势能占比等于位移与振幅之比的平方。",
 jWave:"波速一定时，波长越长，频率越低。",jHeat:"能量可以通过做功或热传递改变物体的内能。",jWater:"1 kg 水每升高 1 ℃ 需要吸收 4.2 kJ 的热量。",jEngine:"有用功占输入能量的比例就是效率。",jStatic:"同种电荷相斥，异种电荷相吸。得到电子会增加负电荷。",jLoop:"并联支路各有自己的通路，每条完好的支路可以点亮两盏灯。",jEnergy:"阳光和风可再生，电池可以储存能量。"
}

// Keep hints independent of the random numbers and objects in the opening example.
Object.assign(hints,{
 translate:"先从账单中扣掉只收一次的固定费用，再平分。",inequality:"先留出门票钱，每次的费用乘次数不能超过余额。",reverse:"两位数交换数位后，增加量是个位与十位之差的 9 倍。",factor:"每个长方形的面积都等于长乘宽。",vieta:"先看一次项和常数项，分别读出根的和与积。",sequence:"从最小的一项开始，每一步增加相同的数。",chase:"领先的距离每秒缩小两人速度之差。",tank:"每分钟的净进水量是两个入口的流量之和减去排水量。",
 prime:"把原数写成质因数的乘积，因数只能用这些质因数构成。",gcd:"分别检查能否整除两个数。别漏掉 1。",lcm:"先找到两个周期的最小公倍数，再找它的倍数。",multiples:"排除偶数，再排除 3 的倍数。",residue:"减去不超过原数的最大整倍数，剩下的就是余数。",cycle:"每次把上一个个位数字乘以底数，只保留新的个位。",
 pairs:"每一种三明治都能配上任意一种饮料，用乘法计数。",routes:"同一条路线的两段用乘法，经过不同中转点的走法再相加。",teams:"只看这个人和谁搭档，交换两人的顺序不会产生新队伍。",banana:"检查每个字母出现的次数，先决定只出现一次的字母放在哪里。",zero:"先安排非零偶数作个位，百位还要超过给定门槛。",gaps:"先放最左边的人。另一个人和他之间至少要隔一个座位。",block:"相邻的两本书可以先看成一组，然后留出最右端。",seating:"圆桌的第一个位置和最后一个位置也相邻。",exclude:"只用一种符号组成的编码应该被删掉。",
 clock:"分针每分钟比时针多走 5.5°。先看两针第一次靠近的过程。",angleChase:"两条底角平分线在内心所成的钝角是 90° 加上顶角的一半。",notch:"缺口底边代替了原来的一段。增加的周长只来自两条竖边。",gridArea:"用面积的两倍除以底边长，得到顶点比底边高出的距离。",baseRatio:"两个三角形的高相同，所以面积之比等于底边之比。",midline:"顶端三角形与原三角形相似。高度比的平方才是面积比。",bands:"先找顶部小三角形的面积占比，再开平方求高度比。",garden:"入口越高就越窄。比较几种高度下宽和高的乘积。",cornerCuts:"内接正方形最小时，四个角剪下的总面积最大。",sector:"用正方形面积减去未覆盖的部分，就得到四分之一圆的面积。",lens:"两个四分之一圆合计为半个圆的面积。",butterfly:"侧面三角形面积等于顶部面积乘以底边比。",cevians:"从分点的比例可得到三块面积之比为 2∶3∶4。",
 sets:"直接相加会把两项都参加的人重复算一次。",chance:"至少两次包含恰好两次和三次。",bounds:"尽量让每个人都在至少一组中，重复人数就会最少。",three:"从两组的交集里扣掉三项都参加的人，才是仅参加这两项的人。",conditional:"现在只看下棋的人，分母就是这一组的人数。",expected:"两种奖金的机会相同，取平均数即可。",backsolve:"把每个候选数代替 x，先做乘法。",estimate:"把上下界平方，再比较中间的数。",cancel:"找数值相同、符号相反的两项。",chain:"连乘中可以把不同分数的相同分子和分母约掉。",
 array:"总数等于每盘的个数乘盘数。",divideWhole:"每袋的数量乘袋数，应该正好等于珠子的总数。",order:"卷里的硬币先用乘法数，散装的最后加。",place:"小数点后第一位是十分位，往右一位，单位就缩小到十分之一。",compare:"在小数末尾补零，对齐数位，从左向右比。",round:"保留到百分位就看千分位。千分位是 5 或更大时进一。",add:"对齐小数点，先算百分位，满十要进一。",decprod:"一小格边长是 0.1，面积是 0.01。",divideDecimal:"总量除以每杯的容量，或用杯数乘每杯的容量来检验。",
 equivFrac:"把方格平均分成三组，涂其中两组。",parts:"先通分，每一格就代表同样大的一份。",minusFrac:"把一半换成两个四分之一，再做减法。",product:"只涂同时满足行数和列数要求的格子。",divideFrac:"装满一勺是多少？把量勺的容量乘勺数与目标比较。",ratio:"果汁和水要乘相同的倍数。",rateUnit:"每杯的价格乘杯数等于总价。",ratioTotal:"用人数差除以份数差，就能算出一份有几人。",percent:"用总格数乘所给的百分数。",change:"用增加的分数除以原来的分数。",
 balance:"先拿走两边同样多的砝码，再把剩下的平均分。",brackets:"从括号外开始倒推，注意负号要和乘数一起处理。",both:"等式两边减去同一个含 x 的项，等式仍然成立。",clear:"等号两边的每一项都要乘分母。",models:"长与宽的和等于周长的一半。",
 rays:"中点到线段两个端点的距离相等。",angleKinds:"大小两个角合起来是一整圈。",angles:"两个相邻角正好组成 180°。",turn:"两条直线相交，相邻的角互补。",triangleAngles:"三个内角之和为 180°，扣去两个底角即可。",isos:"顶角之外剩下的角度由两个底角平分。",tiles:"从周长里减去两条长边，再除以 2。",triangle:"两个同样的三角形可以拼成一个长方形。",shear:"面积看底和垂直高度，与横向错开的距离无关。",trap:"用面积的两倍除以高，得到两底之和。",frame:"缺口底边与被替换的边等长，增加量是两倍深度。",house:"从粉刷面积里扣掉墙面实际要涂的部分，剩下的就是三角形屋顶。",circle:"面积除以 π 后开平方，得到半径。",arch:"只数直边，两条长边加上一个直径。",pyth:"斜边长的平方减水平距离的平方，得到竖直高度的平方。",trigRatio:"坡度不变，水平和竖直距离按同样的倍数变化。",expand:"每个小长方形的面积都是它的两条邻边之积。",roots:"乘积为零时，至少有一个因式等于零。",squareForm:"先把一次项系数减半，再平方。",vertex:"平方项最小为零，此时到达最低点。"
})
