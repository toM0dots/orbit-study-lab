export default {
  gArms: {
    en: [
      "Turn the whole segment",
      "When two arms turn together, the segment between their tips turns with them.",
      "Pair each tip with its image",
      "Rotate both tips around the same center",
      "Carry the length to the new segment",
      "Check that both turns match in angle and direction."
    ],
    zh: [
      "连线整体旋转",
      "两条臂绕同一点同步转动时，端点间的连线也跟着转动。",
      "配对旋转前后的端点",
      "让两端绕同一中心旋转",
      "用原线段的长度求新线段长",
      "两端旋转的角度和方向都要相同。"
    ]
  },
  gFold: {
    en: [
      "Fold and mirror",
      "A crease cuts the segment from a point to its mirror image in half at right angles.",
      "Join the point to its reflection",
      "Mark equal halves across the crease",
      "Double the perpendicular distance",
      "Measure straight across the crease at a right angle."
    ],
    zh: [
      "沿折痕对称",
      "折叠前后，两个对应点的连线被折痕垂直平分。",
      "连接折叠前后的对应点",
      "标出折痕两侧的等长段",
      "把到折痕的垂距加倍",
      "量到折痕的距离时，连线要与折痕垂直。"
    ]
  },
  gCycle: {
    en: [
      "Skip full turns",
      "Repeated quarter turns bring a point home after each full revolution.",
      "Count the steps in one revolution",
      "Keep only the leftover steps",
      "Rotate and read the requested coordinate",
      "Counterclockwise about the origin, the old x becomes the new y."
    ],
    zh: [
      "整圈取余",
      "连续转直角时，每转满一圈就回到出发点。",
      "数一圈要转几次",
      "除去整圈只留余数",
      "按余数旋转后读出坐标",
      "绕原点逆时针转一个直角，原横坐标变成新纵坐标。"
    ]
  },
  gRiver: {
    en: [
      "Straighten the detour",
      "To reach the bank between two stops on the same side, reflect one stop across the bank.",
      "Mark both distances to the bank",
      "Reflect one endpoint and add the heights",
      "Find the straight distance with Pythagoras",
      "Check that the straight segment crosses the allowed stretch of bank."
    ],
    zh: [
      "对称化折为直",
      "两点在河岸同侧时，把一点翻到对岸就能将折线路径拉直。",
      "标出两点到岸边的垂距",
      "对称一点并把两段垂距相加",
      "用勾股定理求直线段长",
      "检查连线与河岸的交点是否在允许停靠的范围内。"
    ]
  },
  gPinwheel: {
    en: [
      "Cut away the corners",
      "When matching triangles frame a square, find the center by subtracting the corners.",
      "Build the outer side from both legs",
      "Find the outer area and corner areas",
      "Subtract all the corner areas",
      "Only take a square root if you need a side length."
    ],
    zh: [
      "外方减四角",
      "全等直角三角形围出正方形时，剪去外框四角就剩下它。",
      "用两条直角边拼出外框边长",
      "求外框和四角的面积",
      "从外框面积中减去四角面积",
      "求面积算到这里就好，求边长才开方。"
    ]
  },
  gMid: {
    en: [
      "Find the smaller triangle",
      "Joining two side midpoints creates a similar triangle with half the side lengths.",
      "Mark the two side midpoints",
      "Match the parallel sides",
      "Halve the original base length",
      "The lengths halve, but the area drops to a quarter."
    ],
    zh: [
      "中位线缩小三角形",
      "连接三角形两边的中点，得到的小三角形各边都是对应边的一半。",
      "标出两边的中点",
      "找出互相平行的对应边",
      "把原三角形底边长减半",
      "边长减半，面积就变成原来的四分之一。"
    ]
  },
  gSpin: {
    en: [
      "Join the turning tips",
      "A 60° turn makes an equilateral triangle with the pivot and the two tip positions.",
      "Join the tip positions to form a chord",
      "Use equal radii to find both base angles",
      "Match the chord to a radius",
      "The chord measures displacement while the arc measures travel."
    ],
    zh: [
      "旋转巧构等边",
      "转过六十度时，旋转中心与针尖前后两个位置正好围成等边三角形。",
      "连接针尖前后位置作弦",
      "用半径相等求出两个底角",
      "由等边三角形得出弦长",
      "弦长表示两位置的直线距离，弧长才是走过的路程。"
    ]
  },
  gHalf: {
    en: [
      "Rebuild the whole angle",
      "When the normal bisects the opening, either half determines the whole angle.",
      "Locate the normal between the rays",
      "Mark the matching angles on either side",
      "Double the angle from the normal",
      "An angle measured from the surface complements the angle from the normal."
    ],
    zh: [
      "由半角求全角",
      "法线平分两条光线的夹角时，知道一半就能求出整个夹角。",
      "找到两条光线之间的法线",
      "标出法线两侧相等的角",
      "把光线与法线的夹角加倍",
      "光线与镜面的夹角和它与法线的夹角互余。"
    ]
  },
  gLadder: {
    en: [
      "Complete the rectangle",
      "Complete a rectangle to see why the hypotenuse midpoint sits equally far from all three vertices.",
      "Mark the midpoint of the hypotenuse",
      "Draw the rectangle’s other diagonal",
      "Take half the common diagonal length",
      "Sliding the ladder changes its tilt while both diagonals stay equal."
    ],
    zh: [
      "补矩形看中线",
      "把直角三角形补成矩形，就能看出斜边中点到三个顶点等距。",
      "标出斜边中点",
      "补成矩形并画另一条对角线",
      "取对角线长度的一半",
      "梯子滑动时倾角会变，两条对角线始终等长。"
    ]
  },
  gFeet: {
    en: [
      "Swap the legs",
      "After a quarter turn, the original horizontal distance becomes vertical before any stretching.",
      "Drop perpendiculars from both tips",
      "Match the old run to the new height",
      "Multiply by the arm’s scale factor",
      "Use the turn direction to check which tip lands above the rail."
    ],
    zh: [
      "直角旋转换边",
      "旋转一个直角后，原来的水平距离就成了竖直距离，再按比例伸缩。",
      "从两端点向导轨作垂线",
      "把原水平距离对应到新高度",
      "再乘新臂长与原臂长之比",
      "根据旋转方向，确认端点落在导轨上方还是下方。"
    ]
  },
  gScale: {
    en: [
      "Scale by the shadows",
      "Under the same sun on level ground, upright objects and their shadows form similar triangles.",
      "Pair each height with its shadow",
      "Divide the new shadow by the reference shadow",
      "Scale the known height by that ratio",
      "A longer shadow should give a taller object."
    ],
    zh: [
      "借影长测高度",
      "同一时刻在水平地面上，竖直物体和各自的影子构成相似三角形。",
      "把物高与各自的影长配对",
      "用待测物影长除以参照物影长",
      "把已知高度乘这个比值",
      "相同条件下，影子越长，物体应越高。"
    ]
  },
  gTrace: {
    en: [
      "Shrink the orbit",
      "The midpoint between a fixed point and a circling point traces a smaller circle.",
      "Join the fixed point to the original center",
      "Connect the two midpoints",
      "Halve the original radius",
      "Place the new center halfway from the fixed point to the old center."
    ],
    zh: [
      "中点轨迹缩圆",
      "动点沿圆运动时，它和定点之间的中点也会画出一个圆。",
      "连接定点与原圆心",
      "连接两条线段的中点",
      "把原圆半径减半",
      "新圆心是定点与原圆心连线的中点。"
    ]
  },
  gEqual: {
    en: [
      "Turn, then reflect",
      "Matching offsets on opposite rectangle edges let a half turn bring two moving endpoints together.",
      "Pair the moving points using equal offsets",
      "Rotate a half turn, then reflect one endpoint",
      "Measure the straightened path with Pythagoras",
      "Check that the straight path meets the edge where the point can slide."
    ],
    zh: [
      "先旋转再对称",
      "矩形对边上两点关于中心对称时，转半圈就能重合。",
      "按等长条件配对两个动点",
      "转半圈后再对称一个定点",
      "用勾股定理求拉直后的路长",
      "直线段与边的交点要在动点可达的范围内。"
    ]
  },
  gFermat: {
    en: [
      "Balance three branches",
      "In an equilateral triangle, three equal pulls balance at the center and minimize the total length.",
      "Mark the three symmetric destinations",
      "Join each corner to the center",
      "Add the three equal lengths",
      "The branches meet at 120° even though each corner measures 60°."
    ],
    zh: [
      "三线平衡选址",
      "三个地点围成等边三角形时，从中心连到三地总长最短。",
      "标出等边三角形的三个顶点",
      "把三个顶点都连到中心",
      "将三段相等的长度相加",
      "中心处相邻两线的夹角是120°，三角形的内角是60°。"
    ]
  },
  gHidden: {
    en: [
      "Reveal the hidden circle",
      "When a fixed segment subtends a right angle at a moving point, that segment is a diameter.",
      "Mark the midpoint of the fixed segment",
      "Draw the circle with this diameter",
      "Subtract the radius from the center-to-target distance",
      "Check that the nearest point on the circle is allowed."
    ],
    zh: [
      "直角找隐形圆",
      "固定线段在动点处所对的角为直角时，它就是轨迹圆的直径。",
      "标出两定点连线的中点",
      "以中点为圆心过两端点作圆",
      "从外点到圆心的距离减去半径",
      "检查离目标最近的圆上点是否符合动点的限制。"
    ]
  },
  gRatio: {
    en: [
      "Find both division points",
      "For a fixed positive distance ratio other than one, the internal and external division points define a diameter.",
      "Put both anchors on one axis",
      "Find the internal and external division points",
      "Halve the distance between those points",
      "Equal distances give a perpendicular bisector instead of a circle."
    ],
    zh: [
      "内外分点定圆",
      "距离比固定且两段不等长时，内外分点连成轨迹圆的直径。",
      "把两个定点放在同一数轴上",
      "按距离比求内分点和外分点",
      "把两分点的间距减半",
      "若两段距离相等，轨迹就是两定点连线的垂直平分线。"
    ]
  },
  gBeam: {
    en: [
      "Double the viewing angle",
      "An inscribed angle is half the central angle subtending the same arc.",
      "Mark the arc opposite the viewer",
      "Double the viewing angle at the center",
      "Use the equilateral triangle to read the radius",
      "The radius equals the chord only for a 60° minor central angle."
    ],
    zh: [
      "圆周角转圆心角",
      "圆周上的视角确定一段弧，同弧所对的圆心角是这个视角的两倍。",
      "标出视点对面的那段弧",
      "把视角加倍得到圆心角",
      "借等边三角形求半径",
      "只有当劣弧所对圆心角为六十度时，弦长才等于半径。"
    ]
  },
  gCyclic: {
    en: [
      "Pair opposite corners",
      "Opposite angles of an inscribed convex quadrilateral intercept arcs that complete the circle.",
      "Identify the corner opposite the known angle",
      "Halve the full turn for their sum",
      "Subtract the known angle from that sum",
      "Opposite corners share no side."
    ],
    zh: [
      "圆内对角互补",
      "圆内接凸四边形的一组对角所对的两段弧刚好拼成整圆。",
      "找出已知角的对角",
      "取周角的一半作为两角之和",
      "从两角之和中减去已知角",
      "沿四边形看，互为对角的两个角没有公共边。"
    ]
  },
  gChord: {
    en: [
      "Bisect the chord",
      "A perpendicular from the center bisects a chord and reveals a right triangle.",
      "Join the center to a chord endpoint",
      "Find the half chord with Pythagoras",
      "Double it for the full chord",
      "The radius is the hypotenuse, so the half chord cannot exceed it."
    ],
    zh: [
      "垂径平分弦",
      "从圆心向弦作垂线，半弦、弦心距和半径就组成了直角三角形。",
      "连接圆心与弦的一个端点",
      "作垂线用勾股定理求半弦",
      "将半弦长加倍得到弦长",
      "半径是斜边，半弦长不能超过半径。"
    ]
  },
  gCompass: {
    en: [
      "Cross equal circles",
      "Two equal intersecting circles share a chord that bisects the line between their centers at right angles.",
      "Mark the midpoint between the centers",
      "Find one crossing’s height with Pythagoras",
      "Double that height to span both crossings",
      "Two crossings require a radius greater than half the center distance."
    ],
    zh: [
      "等圆相交作中垂线",
      "两等圆相交时，公共弦垂直平分两圆心的连线。",
      "标出两圆心连线的中点",
      "用勾股定理求交点到中点的距离",
      "把这段距离加倍求两交点间距",
      "要有两个不同交点，半径必须大于圆心距的一半。"
    ]
  },
  gWeight: {
    en: [
      "Turn cost into distance",
      "At a 30° angle to the road, the perpendicular distance equals half the distance traveled along the road.",
      "Drop a perpendicular to the tilted line",
      "Locate the side opposite the 30° angle",
      "Take half the hypotenuse length",
      "Apply the discount only to the part traveled along the road."
    ],
    zh: [
      "折扣化垂距",
      "过起点作与道路成三十度角的直线，就能把半段路长表示成垂距。",
      "从动点向斜线作垂线",
      "找出三十度角的对边和斜边",
      "取斜边长的一半",
      "只有沿公路走的那一段享受折扣。"
    ]
  },
  gProduct: {
    en: [
      "Read area from the product",
      "On a reciprocal curve in the first quadrant, the rectangle against the axes keeps the same area.",
      "Complete the rectangle against both axes",
      "Read its area from the coordinate product",
      "Halve the area along the diagonal",
      "Slide the corner along the curve and check that width times height stays constant."
    ],
    zh: [
      "补矩形看定积",
      "第一象限内，反比例函数图像上各点的横纵坐标之积不变。",
      "沿两坐标轴补出矩形",
      "用横纵坐标之积求矩形面积",
      "沿对角线把面积平分",
      "试着移动顶点，检查矩形的长乘宽是否保持不变。"
    ]
  },
  gVertex: {
    en: [
      "Average the roots",
      "Two x-intercepts mirror each other across the parabola’s axis, which passes through its vertex.",
      "Mark both roots on the axis",
      "Place the symmetry line midway between them",
      "Average the roots for the vertex’s x-coordinate",
      "Each root should be equally far from your symmetry line."
    ],
    zh: [
      "两根取中点",
      "抛物线与横轴的两个交点关于对称轴对称，顶点就在这条轴上。",
      "标出抛物线与横轴的两个交点",
      "过两交点的中点画对称轴",
      "取两根的平均数作顶点横坐标",
      "检查两根到对称轴的距离是否一样。"
    ]
  },
  gIsos: {
    en: [
      "Follow the perpendicular bisector",
      "For equal distances to two endpoints, look where their perpendicular bisector meets the curve.",
      "Identify the base between the fixed points",
      "Find the x-coordinate of its vertical bisector",
      "Substitute into the curve to get height",
      "Check that the candidate lies on the curve and both sides match."
    ],
    zh: [
      "中垂线找顶点",
      "曲线上一点到两端点等距时，可找底边的中垂线与曲线的交点。",
      "连接两个定点作为底边",
      "用底边中点确定中垂线的横坐标",
      "代入曲线方程求高度",
      "把求得的点代回曲线，再核对两腰是否等长。"
    ]
  },
  gPara: {
    en: [
      "Share a diagonal midpoint",
      "A parallelogram’s diagonals share a midpoint, so opposite coordinate pairs have equal sums.",
      "Pair the opposite corners",
      "Use equal x-coordinate sums to find x",
      "Substitute into the curve to find y",
      "Check that the opposite y-coordinate sums agree too."
    ],
    zh: [
      "对角线共中点",
      "平行四边形的对角线互相平分，两组对顶点的对应坐标之和相等。",
      "把相对的顶点配成两组",
      "令两组横坐标的和相等并求解",
      "代入曲线方程求纵坐标",
      "再检查两组纵坐标之和是否也相等。"
    ]
  },
  gRhombus: {
    en: [
      "Recover both diagonals",
      "When a rhombus has diagonals along the axes, each tip lies half a diagonal from the origin.",
      "Read the upper tip from the curve",
      "Double both half-diagonals",
      "Multiply the full diagonals and halve",
      "The upper tip’s height covers only half the vertical diagonal."
    ],
    zh: [
      "还原整条对角线",
      "菱形的对角线沿坐标轴时，顶点到原点只走了半条对角线。",
      "从曲线求出上顶点的高度",
      "把两条半对角线分别加倍",
      "将两条对角线长度相乘再减半",
      "上顶点的高度只占竖直对角线的一半。"
    ]
  },
  gSlope: {
    en: [
      "Read x from slope",
      "On y = x², the slope from the origin to any other point equals its x-coordinate.",
      "Write the ray’s slope as rise over run",
      "Replace the rise with x²",
      "Cancel x and read the remaining factor",
      "Set aside the origin before dividing by x."
    ],
    zh: [
      "由斜率读横坐标",
      "在 y=x² 上，从原点连到另一点，斜率就是该点的横坐标。",
      "把斜率写成纵坐标除以横坐标",
      "用横坐标的平方替换纵坐标",
      "约去非零的横坐标得到结果",
      "先排除原点，才能除以横坐标。"
    ]
  },
  gSimilar: {
    en: [
      "Transfer the tilt",
      "Ramps with the same tilt form similar right triangles, so their rise-to-run ratios agree.",
      "Identify the model’s rise and run",
      "Match both ratios to find the run",
      "Use the curve to recover the height",
      "Divide rise by run in both triangles in the same order."
    ],
    zh: [
      "相似传递坡度",
      "倾角相同的坡道形成相似直角三角形，高与水平距离的比相同。",
      "标出模型的高度和水平距离",
      "列出相等的比求水平距离",
      "代入曲线方程求高度",
      "两个三角形都要用高度除以水平距离，顺序要一致。"
    ]
  },
  gArea: {
    en: [
      "Maximize the height",
      "With a fixed horizontal base, a triangle under an arch is largest when its tip reaches the peak.",
      "Use the intercepts to fix the base",
      "Find the peak halfway between the roots",
      "Multiply half the base by peak height",
      "Measure the height perpendicular to the base."
    ],
    zh: [
      "底定看高",
      "水平底边固定时，顶点越高面积越大，沿拱线找到最高点即可。",
      "用两个交点确定底边长",
      "取两根的平均数代入求最大高度",
      "用底边长的一半乘最大高度",
      "三角形的高要沿垂直于底边的方向量。"
    ]
  },
  gCases: {
    en: [
      "Keep both intersections",
      "A rotating arm traces a circle, and a line crossing it can give two possible tip positions.",
      "Draw the whole circle and the line",
      "Keep both signs when taking square roots",
      "Subtract the left coordinate from the right",
      "Check each point against any limits on the turn or the line."
    ],
    zh: [
      "保留两个交点",
      "臂端沿圆转动，直线穿过圆时两个交点都可能是臂端的位置。",
      "画出完整的圆和直线",
      "开方时保留正负两个解",
      "用右端横坐标减去左端横坐标",
      "逐一核对两点是否满足转角和线段范围的限制。"
    ]
  }
}
