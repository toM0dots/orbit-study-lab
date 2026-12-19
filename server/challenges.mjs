// Only the authenticated server imports this file. A set has no student data.
// Day and subject choose the numbers and answer order before localization.
const courses = [
  ["AP Physics C: Mechanics", "AP 物理 C 力学"],
  ["AMC 8", "AMC 8 数学竞赛"],
  ["Fundamental Math", "基础数学"],
  ["Geometry Models", "几何模型"],
  ["Middle School Physics", "初中物理"]
]

function generator(seed) {
  let state = seed >>> 0
  return (min, max) => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0
    return min + Math.floor(state / 2 ** 32 * (max - min + 1))
  }
}

// The first entry is the answer before shuffling. Each distractor represents
// a different misreading of a quantity, relationship or counting rule.
function item(values, title, question, hint, explanation) {
  return {values, title, question, hint, explanation}
}

const physics = [
  pick => {
    const a = 2 * pick(1, 5), t = pick(2, 8), b = a * t * t / 2
    return item([5*b, 3*b, 4*b, b],
      ["At the turn", "转向的一刻"],
      [`A cart travels along a rail with v(t) = ${a}(t − ${t}) m/s, where t is in seconds. How many meters does it travel from t = 0 to t = ${3*t}?`,
       `小车沿直轨运动，速度 v(t) = ${a}(t − ${t}) m/s，t 的单位是秒。从 t = 0 到 t = ${3*t}，小车经过的路程是多少米？`],
      ["Where does velocity change sign? Count the area on each side of that time.",
       "速度何时变号？分别算出该时刻前后速度图线与时间轴围成的面积。"],
      [`At ${t} s the cart reverses. The two triangles have areas ${b} m and ${4*b} m. Both count toward distance, so the total is ${5*b} m. Subtracting would give displacement.`,
       `小车在 ${t} s 时转向。两个三角形的面积分别是 ${b} m 和 ${4*b} m。求路程要相加，得 ${5*b} m。相减得到的是位移。`])
  },
  pick => {
    const a = 6 * pick(1, 4), t = pick(2, 6), initial = pick(2, 13), change = a * t**3 / 3
    return item([initial+change, change, initial+3*change, initial+1.5*change],
      ["A growing torque", "逐渐增大的力矩"],
      [`A wheel starts with angular momentum ${initial} kg·m²/s. Its net torque about the axle is τ(t) = ${a}t² N·m in the same direction, with t in seconds. What is its angular momentum in kg·m²/s at t = ${t}?`,
       `轮子绕轴的初始角动量为 ${initial} kg·m²/s。合力矩 τ(t) = ${a}t² N·m，与角动量同向，t 的单位是秒。t = ${t} 时，角动量是多少 kg·m²/s？`],
      ["What does the area under the torque curve measure?", "力矩随时间变化的图线下的面积代表什么？"],
      [`Torque changes angular momentum. Integrating ${a}t² from 0 to ${t} gives ${a} × ${t}³ / 3 = ${change}. Add the starting value to get ${initial+change} kg·m²/s.`,
       `力矩对时间的积分等于角动量的变化量。将 ${a}t² 从 0 到 ${t} 积分得 ${a} × ${t}³ / 3 = ${change}。加上初值，得 ${initial+change} kg·m²/s。`])
  },
  pick => {
    const k = 200 * pick(1, 7), x = pick(1, 5), scale = k * x * x / 100
    return item([4*scale, 4.5*scale, 2*scale, 6*scale],
      ["Already stretched", "弹簧已经拉长了"],
      [`An ideal spring with k = ${k} N/m is stretched ${10*x} cm beyond its natural length. How many more joules are stored when the extension reaches ${30*x} cm?`,
       `劲度系数为 ${k} N/m 的理想弹簧已经伸长 ${10*x} cm。当伸长量达到 ${30*x} cm 时，弹性势能又增加了多少焦耳？`],
      ["Measure both extensions from the natural length. How does energy scale with extension?",
       "两次伸长量都从原长算起。弹性势能与伸长量有什么关系？"],
      [`The energy ½kx² starts at ${scale/2} J. Tripling the extension makes the energy nine times as large, or ${4.5*scale} J. The increase is ${4*scale} J.`,
       `初始弹性势能 ½kx² 为 ${scale/2} J。伸长量变为原来的三倍，能量变为九倍，即 ${4.5*scale} J。增加量为 ${4*scale} J。`])
  },
  pick => {
    const a = pick(1, 5), b = a+pick(1, 6), k = pick(1, 4), v = (a+b)*k
    return item([a*k, v, v/2, b*k],
      ["A shared ride", "相撞后一起走"],
      [`A ${a} kg cart moving at ${v} m/s strikes a stationary ${b} kg cart on a frictionless horizontal track. They stick together. What is their common speed in m/s?`,
       `在光滑水平轨道上，质量为 ${a} kg 的小车以 ${v} m/s 的速度撞上静止的 ${b} kg 小车，两车粘在一起。共同速度是多少 m/s？`],
      ["Which quantity survives even when the carts stick together?", "两车粘在一起，什么物理量仍然守恒？"],
      [`The initial momentum is ${a} × ${v} = ${a*v} kg·m/s. This momentum now moves ${a+b} kg, so the speed is ${a*k} m/s.`,
       `初始动量为 ${a} × ${v} = ${a*v} kg·m/s。碰后动量守恒，总质量为 ${a+b} kg，所以速度为 ${a*k} m/s。`])
  },
  pick => {
    const x = pick(2, 9), a = pick(3, 12), b = a+2*pick(1, 8), mean = (a+b)/2
    return item([mean*x, a*x, b*x, (a+b)*x],
      ["A growing pull", "逐渐增大的拉力"],
      [`While a sled slides ${x} m, the forward pull increases linearly with position from ${a} N to ${b} N. How many joules of work does this pull do?`,
       `雪橇前进 ${x} m，沿运动方向的拉力随位置线性增大，从 ${a} N 增至 ${b} N。拉力做了多少焦耳的功？`],
      ["Sketch force against position. What shape lies below the graph?", "画出拉力随位置变化的图像，图线下方是什么形状？"],
      [`Work is the area of the trapezoid. The mean force is (${a} + ${b}) / 2 = ${mean} N, so the work is ${mean} × ${x} = ${mean*x} J.`,
       `功等于图线下的梯形面积。平均拉力为 (${a} + ${b}) / 2 = ${mean} N，做功为 ${mean} × ${x} = ${mean*x} J。`])
  }
]

const contest = [
  pick => {
    const n = pick(6, 30), pairs = n * (n - 1) / 2, valid = pairs - n + 1
    return item([valid, pairs, 2*valid, pairs-n],
      ["Keep a gap", "留个空位"],
      [`A rack has ${n} hooks in a row. How many ways can you hang two identical hats on different hooks with at least one empty hook between them?`,
       `一排共有 ${n} 个挂钩。把两顶相同的帽子挂在不同的钩子上，中间至少空一个挂钩，有多少种挂法？`],
      ["Count all pairs first. Each neighboring pair corresponds to one gap.", "先算所有的挂钩对。每对相邻的挂钩对应一个间隙。"],
      [`The hats are identical, so there are ${n} × ${n-1} / 2 = ${pairs} pairs. Remove the ${n-1} neighboring pairs. That leaves ${valid}.`,
       `帽子相同，挂钩对共有 ${n} × ${n-1} / 2 = ${pairs} 对。去掉相邻的 ${n-1} 对，还剩 ${valid} 种。`])
  },
  pick => {
    const k = pick(2, 9), a = 2*k, b = 3*k, r = pick(1, a-1)
    return item([6*k+r, 6*k, 6*k-r, a*b+r],
      ["Same leftovers", "余数相同"],
      [`Packing beads in groups of ${a} or groups of ${b} always leaves ${r} over. What is the smallest possible number of beads greater than ${b}?`,
       `珠子每 ${a} 颗一组或每 ${b} 颗一组，都余 ${r} 颗。珠子总数大于 ${b}，最少有多少颗？`],
      ["Set aside the leftovers. Which group sizes divide the rest exactly?", "把多出的珠子先拿走。剩下的总数能被哪些数整除？"],
      [`After setting aside ${r}, the rest must be a positive common multiple. The smallest is ${6*k}, which makes three small groups or two large ones. Put back the leftovers to get ${6*k+r}.`,
       `拿走 ${r} 颗后，剩下的颗数是两个数的正公倍数。最小的是 ${6*k}，正好分成三小组或两大组。再放回余下的珠子，得 ${6*k+r} 颗。`])
  },
  pick => {
    const a = pick(10, 23), b = pick(12, 25), both = pick(2, 8), neither = pick(1, 8)
    const total = a + b - both + neither
    return item([a+b-2*both, a+b-both, a+b, a-both],
      ["One club only", "只参加一个社团"],
      [`A school has ${total} students. Of them, ${a} join art, ${b} join music and ${neither} join neither. How many join exactly one of these clubs?`,
       `学校有 ${total} 名学生，其中 ${a} 人参加美术社，${b} 人参加音乐社，${neither} 人两个社都没参加。恰好参加一个社团的有多少人？`],
      ["Compare the number of memberships with the number of students in at least one club.", "把社团报名总人次和至少参加一个社团的人数作比较。"],
      [`There are ${total-neither} students in at least one club. The lists contain ${a+b} entries, so ${both} students are on both lists. Remove them from the ${total-neither} participants to get ${a+b-2*both}.`,
       `至少参加一个社团的有 ${total-neither} 人。两份名单共有 ${a+b} 人次，多出的 ${both} 人次就是重复报名的人数。再从 ${total-neither} 人中去掉他们，得 ${a+b-2*both} 人。`])
  },
  pick => {
    const n = pick(4, 12), r = pick(3, 8), limit = n*(r-1)
    return item([limit+1, limit, n*r, n+1],
      ["A guaranteed match", "保证凑齐"],
      [`A bag has ${n} colors of beads, with plenty of each. Without looking or replacing beads, how many draws guarantee at least ${r} beads of one color? Choose the smallest number.`,
       `袋里有 ${n} 种颜色的珠子，每种都足够多。不看颜色，每次摸一颗且不放回。最少摸多少颗，能保证有至少 ${r} 颗同色？`],
      ["Imagine the most evenly spread collection that still misses the target.", "设想每种颜色都刚好差一颗才达标。"],
      [`You could draw ${r-1} of each color, or ${limit} beads, without a match of ${r}. The next bead must complete a match. The guarantee starts at ${limit+1}.`,
       `每种颜色各摸到 ${r-1} 颗，共 ${limit} 颗，仍未凑齐 ${r} 颗同色。再摸一颗必定达标，所以最少要摸 ${limit+1} 颗。`])
  },
  pick => {
    const n = pick(4, 23), count = (n+2)*(n+1)/2
    return item([count, 2*count, n*(n+1)/2, (n+1)**2],
      ["Two steps north", "向北两步"],
      [`On an open grid, a robot takes ${n} steps east and 2 steps north in any order. How many different paths are possible?`,
       `机器人在无障碍方格网上向东走 ${n} 步，向北走 2 步，先后顺序不限。共有多少条不同的路径？`],
      ["A path is fixed once you mark the positions of the northward steps.", "标出哪两步向北，整条路径就确定了。"],
      [`Choose two of ${n+2} positions. Swapping the identical northward steps leaves the path unchanged, so the count is ${n+2} × ${n+1} / 2 = ${count}.`,
       `从 ${n+2} 个位置中选两个。交换两次向北的步子，路径不变，所以共有 ${n+2} × ${n+1} / 2 = ${count} 条。`])
  }
]

const basic = [
  pick => {
    const a = pick(2, 6), b = pick(a+1, 10), k = pick(3, 10), total = (a+b)*k
    return item([a*k, b*k, total-k, k],
      ["Mix the colors", "调配颜色"],
      [`Blue and white paint are mixed in the ratio ${a} to ${b}. The jar holds ${total} mL of this mixture. How many mL are blue paint?`,
       `蓝色和白色颜料的体积比为 ${a} 比 ${b}。罐里有 ${total} mL 混合颜料，其中蓝色颜料有多少 mL？`],
      ["How many equal parts does the whole jar contain?", "整罐颜料一共分成了多少等份？"],
      [`The jar contains ${a+b} parts, each worth ${total} ÷ ${a+b} = ${k} mL. Blue takes ${a} parts, or ${a*k} mL.`,
       `整罐共 ${a+b} 份，每份 ${total} ÷ ${a+b} = ${k} mL。蓝色占 ${a} 份，即 ${a*k} mL。`])
  },
  pick => {
    const n = pick(3, 9), cm = pick(12, 59), extra = pick(2, 11), total = n*cm+extra
    return item([extra, total-cm, cm+extra, cm],
      ["Last piece of ribbon", "最后一截丝带"],
      [`A ribbon is ${(total/100).toFixed(2)} m long. Cut off ${n} pieces of ${cm} cm each. How many centimeters are left?`,
       `一条丝带长 ${(total/100).toFixed(2)} m。剪下 ${n} 段，每段 ${cm} cm。还剩多少厘米？`],
      ["Put the whole ribbon and each piece in the same unit.", "先统一整条丝带和每一段的长度单位。"],
      [`The original ribbon measures ${total} cm. The cut pieces use ${n} × ${cm} = ${n*cm} cm, leaving ${extra} cm.`,
       `丝带原长 ${total} cm，剪去 ${n} × ${cm} = ${n*cm} cm，还剩 ${extra} cm。`])
  },
  pick => {
    const a = pick(3, 8), b = pick(3, 6), k = pick(2, 7), total = a*b*k, left = (a-1)*(b-1)*k
    return item([left, (a-1)*b*k, (a*b-b-a)*k, (a-1)*k],
      ["A fraction of the rest", "剩下的几分之一"],
      [`A tray has ${total} tiles. Use 1/${a} of them, then use 1/${b} of the remaining tiles. How many tiles are left?`,
       `托盘里有 ${total} 块拼片。先用掉全部的 1/${a}，再用掉剩余拼片的 1/${b}。最后还剩多少块？`],
      ["What is the whole for the second fraction?", "第二个分数是以哪一部分为整体的？"],
      [`After the first step, ${(a-1)*b*k} tiles remain. Use ${(a-1)*b*k} ÷ ${b} = ${(a-1)*k} of those, leaving ${left}.`,
       `第一步后还剩 ${(a-1)*b*k} 块。再从中用掉 ${(a-1)*b*k} ÷ ${b} = ${(a-1)*k} 块，最后剩 ${left} 块。`])
  },
  pick => {
    const price = 20*pick(2, 14), rate = 5*pick(2, 9), saved = price*rate/100
    return item([price-saved, saved, price+saved, price],
      ["The sale tag", "折后价格"],
      [`A bag costs ${price} yuan before a ${rate}% discount. How many yuan will you pay?`,
       `一个背包原价 ${price} 元，现减去原价的 ${rate}%。应付多少元？`],
      ["Does the percentage describe what you save or what you pay?", "这个百分数指省下的钱，还是要付的钱？"],
      [`You save ${price} × ${rate}% = ${saved} yuan. Subtract this from the original price to pay ${price-saved} yuan.`,
       `省下的钱是 ${price} × ${rate}% = ${saved} 元。从原价中减去这部分，应付 ${price-saved} 元。`])
  },
  pick => {
    const n = pick(3, 8), x = pick(4, 18), extra = pick(1, n-1), total = n*x+extra
    return item([x, n*x, x+1, total],
      ["Packed pencils", "盒子里的铅笔"],
      [`There are ${n} equally full boxes of pencils and ${extra} loose ${extra === 1 ? "pencil" : "pencils"}. Together they hold ${total} pencils. How many pencils are in each box?`,
       `${n} 盒铅笔每盒支数相同，另有 ${extra} 支散装铅笔，共 ${total} 支。每盒有多少支铅笔？`],
      ["First separate the pencils that do not belong to a box.", "先把盒子外面的铅笔拿开。"],
      [`The boxes contain ${total} − ${extra} = ${n*x} pencils. Sharing equally gives ${n*x} ÷ ${n} = ${x} pencils per box.`,
       `盒内共有 ${total} − ${extra} = ${n*x} 支铅笔。每盒有 ${n*x} ÷ ${n} = ${x} 支。`])
  }
]

const geometry = [
  pick => {
    const [u,v,w] = [[3,4,5],[5,12,13],[8,15,17]][pick(0,2)], k = pick(1, 9)
    const r = w*k, d = u*k, half = v*k
    return item([2*half, half, 2*r, r-d],
      ["A hidden triangle", "藏在圆里的直角三角形"],
      [`A circle has radius ${r} cm. The perpendicular distance from the center to a chord is ${d} cm. How long is the chord in centimeters?`,
       `一个圆的半径为 ${r} cm。圆心到一条弦的距离为 ${d} cm。弦长是多少厘米？`],
      ["Draw a radius to an endpoint. Which part of the chord lies in your right triangle?",
       "连接圆心和弦的一个端点。直角三角形的一条直角边是弦的哪一部分？"],
      [`The perpendicular from the center bisects the chord. The half-chord is √(${r}² − ${d}²) = ${half} cm. The full chord is ${2*half} cm.`,
       `从圆心向弦作垂线，垂足平分弦。半弦长为 √(${r}² − ${d}²) = ${half} cm。弦长是 ${2*half} cm。`])
  },
  pick => {
    const a = pick(2, 5), b = a + pick(1, 4), k = pick(2, 9), total = b*b*k, small = a*a*k
    return item([total-small, small, b*(b-a)*k, total],
      ["Slice parallel to the base", "平行于底边切一刀"],
      [`A triangle has area ${total} cm² and base ${b*2} cm. A cut parallel to the base has length ${a*2} cm. What is the area of the trapezoid below the cut in cm²?`,
       `三角形面积为 ${total} cm²，底边长 ${b*2} cm。用一条长 ${a*2} cm、平行于底边的线段将它分开。靠底边的梯形面积是多少 cm²？`],
      ["Compare the two triangles. How many dimensions shrink?", "比较大小两个三角形。有几个方向的长度缩小了？"],
      [`The top triangle is similar to the whole. Base and height each scale by ${a}/${b}, so its area is ${total} × (${a}/${b})² = ${small} cm². Subtract it to get ${total-small} cm².`,
       `小三角形与原三角形相似，底和高都变成原来的 ${a}/${b}，所以面积为 ${total} × (${a}/${b})² = ${small} cm²。用总面积减去它，得 ${total-small} cm²。`])
  },
  pick => {
    const k = pick(2, 15), x = pick(1, 3*k-1), y = 3*k-x
    return item([5*k, 7*k, 4*k, 3*k],
      ["Touch the river", "到河边走一趟"],
      [`Two tents on the same side of a straight riverbank are ${x} m and ${y} m from it. Their nearest points on the bank are ${4*k} m apart. What is the shortest walk in meters from one tent to the other that touches the bank?`,
       `两顶帐篷在同一直线河岸的同侧，到岸的距离分别为 ${x} m 和 ${y} m。两垂足相距 ${4*k} m。从一顶帐篷走到另一顶，中途必须到达河岸，最短路程是多少米？`],
      ["Reflect the second tent across the bank. Which distances stay the same?", "把第二顶帐篷沿河岸作镜像。哪些距离没有改变？"],
      [`Any point on the bank is equally far from the second tent and its mirror image. Walk straight toward the image and turn at the bank. The straight distance is √(${x+y}² + ${4*k}²) = ${5*k} m.`,
       `河岸上任一点到第二顶帐篷和它的镜像等距。朝镜像沿直线走，在河岸处折回。最短路程为 √(${x+y}² + ${4*k}²) = ${5*k} m。`])
  },
  pick => {
    const angle = pick(20, 58)
    return item([angle, 2*angle, 180-angle, 360-2*angle],
      ["From the rim", "从圆周看弦"],
      [`The minor arc AB of a circle measures ${2*angle}°. Point C lies on the major arc AB. How many degrees is angle ACB?`,
       `圆的劣弧 AB 的度数是 ${2*angle}°。点 C 在优弧 AB 上，∠ACB 是多少度？`],
      ["Which arc between A and B does not contain C?", "连接 A 和 B 的哪段弧不经过 C？"],
      [`The angle at C intercepts the minor arc. An inscribed angle measures half its intercepted arc, so the answer is ${2*angle}° ÷ 2 = ${angle}°.`,
       `∠ACB 所对的是劣弧。圆周角的度数是所对弧度数的一半，所以 ${2*angle}° ÷ 2 = ${angle}°。`])
  },
  pick => {
    const [u,v,w] = [[3,4,5],[5,12,13],[8,15,17]][pick(0,2)], k = 2*pick(1, 10)
    const a = u*k, b = v*k, h = w*k
    return item([h/2, h, b, a+b],
      ["Midpoint of a diagonal", "斜边中点"],
      [`The legs of a right triangle are ${a} cm and ${b} cm. How many centimeters separate its right-angle vertex from the midpoint of its hypotenuse?`,
       `直角三角形两条直角边分别长 ${a} cm 和 ${b} cm。直角顶点到斜边中点的距离是多少厘米？`],
      ["Complete a rectangle around the triangle. Where do its diagonals cross?", "把三角形补成一个长方形。两条对角线在哪里相交？"],
      [`The hypotenuse is √(${a}² + ${b}²) = ${h} cm. The equal diagonals of the rectangle bisect each other, so the distance is ${h/2} cm.`,
       `斜边长为 √(${a}² + ${b}²) = ${h} cm。长方形的两条对角线相等且互相平分，所以所求距离为 ${h/2} cm。`])
  }
]

const junior = [
  pick => {
    const r = pick(2, 9), s = r + pick(1, 6), i = pick(2, 5), u = (r+s)*i
    return item([s*i, r*i, u, u/2],
      ["Where the voltage drops", "电压怎样分配"],
      [`Resistors of ${r} Ω and ${s} Ω are in series across a ${u} V supply. What is the voltage in volts across the larger resistor?`,
       `${r} Ω 和 ${s} Ω 的电阻串联在 ${u} V 的电源两端。较大电阻两端的电压是多少伏？`],
      ["Both resistors carry the same current. Use the entire circuit to find it.", "串联时电流相同。先用总电压和总电阻算出电流。"],
      [`The series current is ${u} ÷ (${r} + ${s}) = ${i} A. The larger resistor gets the larger drop, ${i} × ${s} = ${i*s} V.`,
       `电路中的电流为 ${u} ÷ (${r} + ${s}) = ${i} A。电阻越大，分得的电压越大，为 ${i} × ${s} = ${i*s} V。`])
  },
  pick => {
    const per = pick(2, 9), delta = pick(6, 18), start = pick(12, 24), end = start+delta
    return item([per*delta, per*end, delta, per*(end+start)],
      ["How much heat?", "吸收了多少热量"],
      [`A metal block needs ${per} J for every 1 °C rise. It warms from ${start} °C to ${end} °C. How many joules of heat does it absorb?`,
       `金属块每吸收 ${per} J 的热量就升温 1 °C。从 ${start} °C 升到 ${end} °C，它吸收了多少焦耳的热量？`],
      ["Count how many one-degree steps the temperature climbed.", "数一数温度一共升高了几度。"],
      [`The rise is ${end} − ${start} = ${delta} °C. Each step takes ${per} J, so the block absorbs ${per} × ${delta} = ${per*delta} J.`,
       `升高的温度为 ${end} − ${start} = ${delta} °C。每升高一度需要 ${per} J，共吸收 ${per} × ${delta} = ${per*delta} J。`])
  },
  pick => {
    const input = 100*pick(3, 15), percent = pick(4, 8)*5, output = input*percent/100
    return item([input-output, output, input, input+output],
      ["Energy that leaves", "没有变成功的能量"],
      [`An engine absorbs ${input} J of heat per cycle and converts ${percent}% to useful work. How many joules per cycle are not converted to useful work?`,
       `某热机每个循环吸收 ${input} J 的热量，其中 ${percent}% 转化为有用功。每个循环有多少焦耳的能量没有转化为有用功？`],
      ["What percentage of the input remains after the useful work is counted?", "扣除有用功后，还剩输入能量的百分之几？"],
      [`The useful work is ${output} J. Energy is conserved, so the other ${100-percent}% accounts for ${input} − ${output} = ${input-output} J.`,
       `有用功为 ${output} J。根据能量守恒，剩余 ${100-percent}% 的能量为 ${input} − ${output} = ${input-output} J。`])
  },
  pick => {
    const watts = pick(3, 25), minutes = pick(2, 12), energy = watts*minutes*60
    return item([energy, watts*minutes, watts*60, energy*60],
      ["A lamp on a timer", "定时台灯"],
      [`A lamp draws ${watts} W for ${minutes} minutes at constant power. How many joules of electrical energy does it use?`,
       `一盏台灯以 ${watts} W 的恒定功率工作 ${minutes} 分钟。它消耗多少焦耳的电能？`],
      ["A watt counts joules per second. Check your time unit.", "瓦特表示每秒消耗的焦耳数。注意时间单位。"],
      [`The lamp runs for ${minutes} × 60 = ${minutes*60} s. Multiply by the power to get ${watts} × ${minutes*60} = ${energy} J.`,
       `工作时间为 ${minutes} × 60 = ${minutes*60} s。乘以功率，得 ${watts} × ${minutes*60} = ${energy} J。`])
  },
  pick => {
    const n = pick(2, 6), r = pick(3, 12), wire = n*n*r
    return item([r, wire/n, wire, wire*n],
      ["Shorter, then side by side", "剪短再并联"],
      [`A uniform wire has resistance ${wire} Ω. It is cut into ${n} equal lengths, then all pieces are connected in parallel at the same temperature. What is the equivalent resistance in ohms?`,
       `一根均匀导线的电阻为 ${wire} Ω。将它等分为 ${n} 段，再把各段并联，温度不变。等效电阻是多少欧姆？`],
      ["First find the resistance of a single piece. Then count the parallel paths.", "先求单段电阻，再数一数并联支路。"],
      [`Resistance scales with length, so each piece has ${wire/n} Ω. The same voltage drives current along ${n} equal paths. Divide again to get ${wire/n} ÷ ${n} = ${r} Ω.`,
       `电阻与长度成正比，每段电阻为 ${wire/n} Ω。相同电压下，电流分成 ${n} 条相同支路。电阻再除一次，得 ${wire/n} ÷ ${n} = ${r} Ω。`])
  }
]

function generate(day, zh, mixed) {
  const date = new Date(day + "T00:00:00.000Z")
  if (!Number.isFinite(+date) || date.toISOString().slice(0,10) !== day) {
    throw new RangeError("Expected a UTC date in YYYY-MM-DD format")
  }
  const serial = +date / 86400000
  const lang = zh ? 1 : 0
  return [physics, contest, basic, geometry, junior].map((templates, i) => {
    const n = templates.length
    const first = ((serial + i) % n + n) % n
    const draw = slot => {
      const pick = generator(Math.imul(serial, 2654435761) + Math.imul(i, 2246822519) + Math.imul(slot, 3266489917))
      const problem = templates[(first+slot) % n](pick)
      const {values,title,question,hint,explanation} = problem
      const answer = values[0]
      for (let j = values.length - 1; j > 0; j--) {
        const k = pick(0, j)
        ;[values[j], values[k]] = [values[k], values[j]]
      }
      return {
        course: courses[i][lang], title: title[lang], question: question[lang],
        choices: values.map(String), correct: values.indexOf(answer),
        hint: hint[lang], explanation: explanation[lang]
      }
    }
    return mixed ? draw(0) : templates.map((_,slot)=>draw(slot))
  })
}

// The first prompt in each subject matches the mixed set for the same date.
export function challengeSet(day, zh = false) {
  return generate(day, zh, true)
}

export function courseChallenges(day, zh = false) {
  return generate(day, zh, false)
}
