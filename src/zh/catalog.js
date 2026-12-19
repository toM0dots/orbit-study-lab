import ap from "./ap.js"
import amc from "./amc.js"
import basic from "./basic.js"
import geometry from "./geometry.js"
import junior from "./junior.js"
import {chapters} from "../paths/outline.js"

export const packs={"physics-c":ap,"amc-8":amc,fundamental:basic,"geometry-models":geometry,"middle-physics":junior}
const names=["AP 物理 C 力学","AMC 8 数学竞赛","基础数学","几何模型","初中物理"]
const units=[
 ["第一单元 · 运动学","第二单元 · 力与运动","第三单元 · 功与能","第四单元 · 动量","第五单元 · 力矩与转动","第六单元 · 转动系统","第七单元 · 振动"],
 ["代数","数论","计数","几何","概率","解题策略","趣味探索"],
 ["整数运算","小数","分数","比与百分数","方程","几何","代数"],
 ["运动与路径","辅助线","相似与轨迹","圆的几何","从长度到图像","约束与分类讨论"],
 ["热和热机","电荷与电路","电阻与欧姆定律","生活用电","电与磁","电磁波与能源"]
]
export const guiding=[
 ["怎样从图像看出小车的运动？","哪些力会改变物体的运动？","变化的力传递了多少能量？","碰撞之前，能预测哪些结果？","怎样更省力地转动车轮？","物体旋转时，能量和动量如何变化？","什么决定秋千摆动的节奏？"],
 ["怎样把故事翻译成等式或不等式？","哪些因数和余数值得关注？","两种选法怎样才算不同？","图形在变，什么量始终不变？","多一条线索，哪些结果就不可能了？","动笔之前能排除哪些选项？","相消之后，最后还剩下什么？"],
 ["每组一样多，怎么数更快？","一个整体的一部分怎么表示？","分法不同，为什么能表示同样多？","食谱加倍时，哪些比例不变？","怎样让等号两边一直平衡？","角、形状和面积之间有什么联系？","从乘积能看出图像的哪些特征？"],
 ["旋转或翻折后，哪些长度不变？","添哪一条线能找到熟悉的图形？","动点会留下怎样的轨迹？","角和弦藏着哪些圆的性质？","怎样从图中读出条件，列出方程？","哪些解满足所有条件？"],
 ["搓手为什么会变暖？","什么流过灯泡，什么在途中发生了变化？","导线变长，灯泡为什么会变暗？","电器铭牌和电能表上的数字分别表示什么？","移动磁铁为什么能点亮小灯泡？","什么传递信号，又是什么为发射器供能？"]
]
export const sections={translate:"从文字到方程",factor:"二次方程与数列",chase:"速度与效率",prime:"因数与倍数",residue:"余数",pairs:"分类与分步",gaps:"排列方法",clock:"角与旋转",notch:"边长与坐标",baseRatio:"相似与面积比",cornerCuts:"阴影面积",butterfly:"相交线",sets:"读懂韦恩图",conditional:"样本空间的变化",rays:"符号与角",tiles:"面积与高",frame:"组合图形",pyth:"直角三角形"}
export const data={
 signed:"小车先以 +3 m/s 行驶 4 s，再以 −2 m/s 行驶 3 s。",vary:"加速度随时间增大。采用国际单位制，a(t) = 2t。",flight:"忽略空气阻力，取 g = 10 m/s²。",ramp:"小车从光滑的 30° 斜面上由静止释放。取 g = 10 m/s²，观察前 3 s。",grip:"木箱 5 kg · 最大静摩擦力 20 N · 动摩擦因数 0.3 · g = 10 m/s²",pulley:"两物体分别为 3 kg、5 kg，使用理想滑轮和轻绳。取 g = 10 m/s²。",drag:"3 kg 的小车从静止出发。以 m/s 为单位的速率乘 3，得到以 N 为单位的阻力大小。",orbit:"两条绕地球的圆轨道，半径分别是 r 和 4r。",work:"拉力从 0 线性增加到 5 N。",well:"忽略摩擦。x 以 m 为单位，势能 U(x) = 2x² J。",impulse:"2 kg 的小车原来静止。力随时间的图像是底为 2 s、高为 6 N 的三角形。",crash:"质量 3 kg 的小车以 8 m/s 撞上静止的 5 kg 小车。忽略摩擦。",center:"0 m 处有 1 kg，8 m 处有 3 kg。忽略杆的质量。",angular:"轮子在 4 s 内从静止匀加速转到 6 rad/s。观察离轴 0.5 m 的点。",torque:"手柄长 0.5 m，拉力 12 N，与手柄成 30°。转动惯量为 1.5 kg·m²。",rod:"均匀细杆长 2 m，质量 3 kg。比较两处支点。",roll:"一个 2 kg 的实心圆盘以 4 m/s 无滑动滚动。",spin:"相同的两个质点以 3 rad/s 转动。外力矩为零，同时把两个半径减半。",impact:"圆盘转动惯量为 2 kg·m²，角速度为 6 rad/s。1 kg 的物体竖直落到距轴 1 m 处。",spring:"x(t) = 3 sin(2t)。位移单位为 cm，时间单位为 s。",pendulum:"在同一地点比较摆长 L 和 4L。",swing:"振幅 4 cm · 位移 2 cm · 总能量 12 mJ",
 routes:"经 B 有 2 条进路和 4 条出路，经 C 有 3 条进路和 2 条出路。",block:"5 本书各不相同，指定的两册可以互换顺序。",seating:"整体旋转视为同一种坐法，反向排列算另一种。",sets:"18 人踢足球，14 人打篮球。",chance:"30 人中有 18 人踢足球，14 人打篮球，其中 6 人两项都参加。",three:"两两重叠的人数是 12、10、9，都包含三项都参加的 5 人。",reverse:"十位数字记作 a，个位数字记作 b。",tank:"水箱容量取 180 升，这样每根管子每分钟的水量都是整数升。",notch:"长方形横幅长 12 cm、宽 8 cm，剪去一个 5 cm × 3 cm 的角。",midline:"底 18 cm · 高 8 cm · 沿平行于底边的方向切开",sector:"正方形边长 6 m。",array:"6 行珠子，每行 7 颗。试着从第 5 行后分开。",expand:"用 x 表示原来的边长，单位为米。",vertex:"相对路面的高度 y = x² − 4x + 3，单位为米。"
}

// Chinese is a view of the same catalog. IDs, source pages, progress and imported
// material remain untouched. Functions in a language pack never enter IndexedDB.
function asChinese(l,p,unitGroup,courseId){
 const {title,hook,insight,bridge,work,probe,small,derivation}=p
 const turns=p.turns.map(([prompt,yes,no,hint,explain],i)=>{
  const right=l.turns[i].right
  return {lesson:true,zh:true,prompt,right,choices:(right?[no,yes]:[yes,no]).map(String),hint,explain}
 })
 const facts=turns.map(t=>[t.prompt,t.choices[t.right]+"　"+t.explain])
 const mathLabels={neither:"都没有",cost:"总价",cups:"杯数","reflex turn":"优角"," midpoints":" 中点","ampere-turns":"安匝"}
 const subscripts={small:"小",large:"大",int:"内",on:"外界",in:"吸",useful:"有用",before:"前",after:"后",lit:"亮灯","branches\\ closed":"闭合支路","lamps/branch":"每支路灯数",series:"串",parallel:"并",total:"总",poles:"磁极",pieces:"段",electrical:"电",mechanical:"机械",coil:"线圈",turn:"每匝",stored:"存",used:"用"}
 const tex=l.tex?.replace(/\\rm ([^}]+)/g,(whole,name)=>subscripts[name]?"\\text{"+subscripts[name]+"}":whole).replace(/\\text\{([^}]+)\}/g,(whole,name)=>mathLabels[name]?"\\text{"+mathLabels[name]+"}":whole)
 const steps=derivation&&l.steps?[derivation[0],l.steps[1],derivation[1],l.steps[3]]:undefined
 return {...l,courseId,zh:true,enTitle:l.title,title,source:title,unit:"课",unitGroup,turns,facts,steps,tex,
  story:{hook,insight,bridge},summary:insight,idea:turns[0].explain,example:turns[1].explain,
  work,small,probe:{skill:title,question:probe[0],choices:probe.slice(1,4).map(String),misconception:probe[4],hint:insight,why:probe[5]},
  text:[title,hook,insight,...work.slice(0,3),...facts.flat(),bridge,...(derivation||[])].join("\n"),
  ask:["讲讲思路","看一个例子",turns[2].prompt],chapter:chapters[courseId]?.[l.topic]&&sections[l.topic]}
}
const cache=new WeakMap()
export function translateCourse(c){
 if(!c.classroom||!packs[c.id]||c.zh)return c
 if(cache.has(c))return cache.get(c)
 const labels=new Map()
 const items=c.items.map(l=>{
  const row=packs[c.id][l.topic]
  if(!row||!l.topic)return l
  if(!labels.has(l.unitGroup))labels.set(l.unitGroup,units[c.cover][labels.size])
  return asChinese(l,row,labels.get(l.unitGroup),c.id)
 })
 const result={...c,title:names[c.cover],zh:true,items}
 cache.set(c,result)
 return result
}
export function displayCourses({courses,languages={},language="en"}){
 return courses.map(c=>(languages[c.id]||language)==="zh"?translateCourse(c):c)
}
