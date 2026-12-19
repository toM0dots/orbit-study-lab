// Preserve the published section order. The reader uses the actual printed
// numbers, including the three jumps in the original student edition.
export const bookTitle="初中数学几何模型入门到精通520题（学生版）"
const rows=[
 ["gArms", "手拉手模型", 1],
 ["gFold", "多边形折叠模型", 36],
 ["gCycle", "平面直角坐标系中动点找规律", 66],
 ["gRiver", "将军饮马最值模型", 90],
 ["gPinwheel", "十字架模型(弦图模型)", 131],
 ["gMid", "中点模型", 141],
 ["gSpin", "旋转模型", 162],
 ["gHalf", "半角模型", 187],
 ["gLadder", "其它类型几何最值常考题", 206],
 ["gFeet", "一线三等角模型(三垂直模型)", 224],
 ["gScale", "三角形相似", 246],
 ["gTrace", "瓜豆原理最值模型", 275],
 ["gEqual", "逆等线最值模型", 291],
 ["gFermat", "费马点最值模型", 300],
 ["gHidden", "隐形圆最值模型", 312],
 ["gRatio", "阿氏圆最值模型", 330],
 ["gBeam", "探照灯原理最值模型", 350],
 ["gCyclic", "对角互补模型", 353],
 ["gChord", "圆的计算证明辅助线压轴题", 362],
 ["gCompass", "尺规作图有关的中考压轴题", 385],
 ["gWeight", "胡不归最值模型", 397],
 ["gProduct", "反比例函数中考数学压轴题", 419],
 ["gVertex", "二次函数的图像与系数的关系", 442],
 ["gIsos", "二次函数三角形存在性问题", 448],
 ["gPara", "二次函数平行四边形存在性问题", 460],
 ["gRhombus", "二次函数菱形存在性问题", 473],
 ["gSlope", "二次函数相等角存在性问题", 487],
 ["gSimilar", "二次函数三角形相似存在性问题", 503],
 ["gArea", "二次函数面积问题", 506],
 ["gCases", "图形变换多解分类讨论选填压轴题", 512]
]
export const sections=rows.map(([topic,cn,start],i)=>({topic,cn,start,end:(rows[i+1]?.[2]??521)-1,index:i+1}))
export const modelInfo=Object.fromEntries(sections.map(s=>[s.topic,s]))
export const sectionOf=n=>sections.find(s=>s.start<=n&&n<=s.end)
export const geometryPlan=Object.fromEntries(["Motion and paths", "Auxiliary lines", "Similarity and loci", "Circle geometry", "From lengths to graphs", "Constraints and cases"]
 .map((name,i)=>[name,sections.slice(i*5,i*5+5).map(s=>s.topic).join(" ")]))
