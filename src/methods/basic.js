export default {
  array: {
    en: ["Split the rows", "When rows match, split them where the counting feels easy.", "Multiply for a familiar block of rows", "Count the dots in the remaining rows", "Add the two totals", "Turn the grid sideways and multiply again."],
    zh: ["整行分块数", "每行一样多时，先圈出几行，凑成好算的一块。", "用乘法算出这一块有多少", "数出剩下几行里的总个数", "把两块的个数相加", "把图转个方向，按列算一遍。"]
  },
  divideWhole: {
    en: ["Start with extra groups", "If your total is close to a handy multiple, count back in full groups.", "Multiply for an easy number of groups", "Remove whole groups until the total matches", "Count how many groups remain", "Multiply the groups left by the size of each group."],
    zh: ["先多算再退回", "总数略小于一个好算的倍数时，可以先多算几组。", "先算出几组一共有多少", "整组拿走，直到总数刚好", "算出还剩几组", "用剩下的组数乘每组的个数，看能否还原总数。"]
  },
  order: {
    en: ["Count the packs first", "When packs and loose items mix, only the packed items come in equal groups.", "Multiply packs by items per pack", "Count the loose items separately", "Add the loose items to the packed total", "Point to what each number counts before you multiply."],
    zh: ["先算整袋再加散装", "袋装和散装放在一起时，先用乘法数清袋装的。", "用袋数乘每袋的个数", "单独数散装的个数", "把两部分的个数相加", "乘之前，先说清哪个数表示袋数。"]
  },
  place: {
    en: ["Step from the decimal point", "Each step right of the decimal point makes the unit ten times smaller.", "Start with tenths beside the point", "Step right to the chosen digit", "Write the digit's value in that place", "Replace the other digits with zeros and keep the point still."],
    zh: ["从小数点往右数", "小数点右边，每往右一位，计数单位就变成原来的十分之一。", "从紧挨小数点的十分位开始", "向右数到指定数字的数位", "写出这个数字表示的大小", "保留小数点，把其他数字换成零看看。"]
  },
  compare: {
    en: ["Match the decimal places", "Decimals of different lengths are easier to compare in the same tiny units.", "Add trailing zeros to the shorter decimal", "Read both in the same units", "Subtract the smaller to find the gap", "A zero at the end of the decimal part changes no value."],
    zh: ["补零再比较", "小数位数不同时，换成一样大的小格就能直接比较。", "给小数位少的那个数末尾补零", "用相同的单位数一数", "用大数减小数求差", "在小数部分的末尾添零，大小不变。"]
  },
  round: {
    en: ["Find the halfway mark", "To round a measurement, see which tick lies closer.", "Mark the ticks on either side", "Find the point halfway between them", "Choose the closer tick", "For a positive measurement exactly halfway, choose the higher tick."],
    zh: ["看中点选刻度", "给测量值取近似数，看看它离哪条刻度更近。", "在要保留的数位找相邻刻度", "标出两条刻度的中点", "选离测量值更近的刻度", "正数正好落在中点时，按四舍五入取较大的数。"]
  },
  add: {
    en: ["Line up the points", "When adding decimals, each column must count pieces of the same size.", "Align decimal points and fill empty places", "Add each column from the right", "Carry each full ten one place left", "Subtract one part from the sum to recover the other."],
    zh: ["对齐小数点", "小数相加时，同一列里的数字要表示同样大小的单位。", "对齐小数点，空位补零", "从最右边开始逐列相加", "每满十向左进一", "用和减去一个加数，看能否得到另一个加数。"]
  },
  decprod: {
    en: ["Count tiny squares", "When both sides are measured in tenths, each little square covers a hundredth.", "Count tenths along the length", "Count tenths across the width", "Multiply to count the hundredths", "Picture the grid inside a whole square unit to place the decimal point."],
    zh: ["用小方格做乘法", "边长是十分之一的小方格，面积就是百分之一。", "看长有几个十分之一", "看宽有几个十分之一", "相乘求出有几个百分之一", "想想一个单位正方形里能排多少小格，再点小数点。"]
  },
  divideDecimal: {
    en: ["Choose a smaller unit", "For decimal divisors, try a smaller unit that makes both counts whole.", "Express the total in smaller units", "Measure one group in those same units", "Divide to count the groups", "Multiply your group count by the original group size."],
    zh: ["换小单位再除", "每份的量是小数时，换个小单位，两边都能写成整数。", "把总量换成较小的单位", "每份的量也换成同一单位", "用总量除以每份的量", "用份数乘原来每份的量，看是否等于总量。"]
  },
  equivFrac: {
    en: ["Split every piece", "A fraction keeps its size when you split all the pieces the same way.", "Count shaded pieces and total pieces", "Split every piece into equal smaller parts", "Recount both to write the equivalent fraction", "The shaded region should end in exactly the same place."],
    zh: ["每份都要平分", "把每一份都按同样的方法平分，涂色部分的大小就不会变。", "数出涂色份数和总份数", "每份都平分成同样多的小份", "重新数出分子和分母", "看看涂色部分的边界有没有移动。"]
  },
  parts: {
    en: ["Add matching pieces", "Fractions of the same whole can be added once each piece is the same size.", "Split larger pieces to match smaller ones", "Write the sum using matching denominators", "Add the numerators and keep the denominator", "The denominator tells you the piece size, which stays the same."],
    zh: ["同样大小才能加", "同一个整体中的两部分，分成一样大的小份后就能合起来数。", "把大份细分到和小份一样大", "把两个同分母分数写成加法", "分子相加，分母不变", "合起来以后，每一小份的大小应该不变。"]
  },
  minusFrac: {
    en: ["Use one shared scale", "To subtract fractions, find a scale where both amounts land on tick marks.", "Mark the starting amount in equal steps", "Count steps for the amount removed", "Subtract the steps and keep their size", "Add the removed amount back to recover the starting amount."],
    zh: ["用同一把尺减", "分数相减时，找一把能让两个量都落在刻度上的尺子。", "把原来的量换成小格数", "用同样的小格量出拿走的量", "格数相减，每格大小不变", "把拿走的量加回去，看能否回到原来的刻度。"]
  },
  product: {
    en: ["Find the overlap", "For a fraction of a fraction, shade columns first and rows next.", "Multiply all rows by all columns", "Multiply shaded rows by shaded columns", "Write the overlap over the full count", "Only squares shaded twice belong in the numerator."],
    zh: ["找两次重叠处", "求一部分中的几分之几，先按列涂，再按行涂。", "总行数乘总列数求总格数", "涂色行数乘涂色列数", "用重叠格数作分子，总格数作分母", "检查分子里的每一格是否都涂了两次。"]
  },
  divideFrac: {
    en: ["Count groups and leftovers", "When dividing fractions, use matching pieces to see how many groups fit.", "Count small pieces in the total", "Count matching pieces in one full group", "Divide and express leftovers in group units", "Compare leftovers with one full group to find the fraction left."],
    zh: ["看能装满几组", "分数除法求份数时，把总量和每份都切成一样大的小块。", "数出总量有多少小块", "数出完整一份有多少小块", "相除，余下的也折算成份数", "看余下的小块占完整一份的几分之几。"]
  },
  ratio: {
    en: ["Scale the whole batch", "To keep a recipe tasting the same, repeat the whole batch.", "Pair the amounts in one batch", "Divide the known amount to count batches", "Multiply the other amount by that count", "Both ingredients should grow by the same factor."],
    zh: ["整组一起放大", "要保持配比，每次都得把一整组一起增加。", "写出一组中两种材料的用量", "用已知总量除以它每组的量", "用组数乘另一种材料每组的量", "两种材料都放大了相同的倍数吗？"]
  },
  rateUnit: {
    en: ["Price a single serving", "When pack sizes differ, compare the cost of the same amount.", "Divide the first price by its quantity", "Do the same for the second offer", "Subtract unit prices to find the saving", "Read the unit aloud as money per serving."],
    zh: ["先算一份多少钱", "两份商品的分量不同时，先比同样一份要花多少钱。", "用第一家的总价除以份数", "同样算出第二家的单价", "用较高单价减去较低单价", "读一遍单位，看看算出的是不是每份多少钱。"]
  },
  ratioTotal: {
    en: ["Match the extra groups", "When equal groups differ in number, the extra groups explain the whole gap.", "Subtract group counts to find extra groups", "Divide the gap among those extra groups", "Multiply one group's size by all groups", "The two amounts should differ by the given gap."],
    zh: ["用差找每份", "每份一样多时，两边总数的差全在多出的几份里。", "把两边的份数相减", "用总数之差除以多出的份数", "用每份的量乘总份数", "分别算出两边的总数，再看相差多少。"]
  },
  percent: {
    en: ["Build from ten percent", "For multiples of five percent, build with ten percent and half that amount.", "Divide the whole by ten", "Use multiples and halves of that amount", "Add the parts you need", "Half of a tenth is five percent of the whole."],
    zh: ["从一成开始拼", "求百分之五的倍数时，可以用一成和半成来拼。", "用总量除以十求一成", "算出几成和半成各是多少", "把需要的几部分相加", "半成是一成的一半，占总量的百分之五。"]
  },
  change: {
    en: ["Compare with the start", "A percent increase measures the gain against the original amount.", "Subtract the start from the new amount", "Divide the gain by the starting amount", "Write the fraction as a percent", "Apply that percent to the starting amount to recover the gain."],
    zh: ["增长要看原数", "求增长百分之几，就是看增加的量占原来多少。", "用新值减去原值", "用增加的量除以原值", "把所得的分数化成百分数", "用原值乘增长率，看看能否得到增加的量。"]
  },
  balance: {
    en: ["Keep the scales level", "When identical boxes balance a known weight, isolate the boxes and share equally.", "Write both sides as equal weights", "Remove the extra weight from both sides", "Divide both sides by the box count", "Put the boxes and extra weight back together to check the total."],
    zh: ["天平两边一起动", "几个相同的盒子一起称时，先去掉额外的重量再平分。", "用等式写出两边一样重", "两边同时减去额外的重量", "两边同时除以盒数", "把几盒的重量和额外的重量加起来验算。"]
  },
  brackets: {
    en: ["Reverse the number machine", "If a machine changes a number in stages, undo the last stage first.", "Keep the bracketed expression together", "Undo the outside addition on both sides", "Divide by the negative factor, then solve inside", "Run your input forward and check the output."],
    zh: ["倒着走回输入", "一个数经过好几步变换，倒推时先撤销最后一步。", "先把括号里的式子看成整体", "两边同时减去括号外的加数", "两边除以负系数，再解括号里的式子", "把求出的数顺着原来的步骤算一遍。"]
  },
  both: {
    en: ["Cancel matching charges", "When two plans cost the same, the extra rate must cover the starting gap.", "Cancel the shared variable term on both sides", "Subtract the smaller fixed fee from both", "Divide the gap by the rate difference", "Try that visit count in both plans and compare totals."],
    zh: ["消去相同费用", "两种方案总价相等时，每次多付的钱正好补上起步价的差。", "两边减去相同的含未知数的项", "两边再减去较小的固定费用", "用起步价之差除以每次的差价", "把次数代入两种方案，看总价是否相等。"]
  },
  clear: {
    en: ["Multiply every term", "For an equation with a fraction, make enough copies to get whole units.", "Multiply every term by the denominator", "Subtract the extra amount from both sides", "Test the answer in the original equation", "Check that even the whole numbers were multiplied."],
    zh: ["整条等式一起乘", "方程里有分数时，把整条等式多拿几份就能凑成整份。", "等式两边每一项都乘分母", "两边同时减去多出的量", "把答案代回原方程", "检查原来没有分母的整数项有没有跟着乘。"]
  },
  models: {
    en: ["Walk halfway around", "In a rectangle, half the perimeter covers one length and one width.", "Write length as width plus the difference", "Subtract that difference from half the perimeter", "Halve for width, then find length", "Walk all four sides to check the full perimeter."],
    zh: ["先绕长方形半圈", "长方形绕半圈，刚好走过一条长和一条宽。", "用宽加差表示长，列半周长等式", "从半周长里减去长宽之差", "平分求宽，再加差求长", "把四条边都加起来，看周长是否正确。"]
  },
  rays: {
    en: ["Mark where the beam starts", "A ray starts at one point, but a midpoint needs a segment with two ends.", "Measure between the two marked points", "Find the midpoint of that segment", "Halve the length to reach the midpoint", "The ray's first letter marks its starting point."],
    zh: ["先认端点再找中点", "射线有起点，找中点时要看两个标记点之间的线段。", "量出两点之间的线段长度", "找出这条线段的中点", "用线段长除以二求一半的长度", "读射线名称时，第一个字母指起点。"]
  },
  angleKinds: {
    en: ["Trace both ways around", "When two turns connect the same rays, together they make a full turn.", "Find the vertex in the middle letter", "Measure the smaller turn", "Subtract it from a full turn", "Trace both turns together to see if they complete a circle."],
    zh: ["绕顶点转两条路", "两条射线从同一点出发，从一边转到另一边可以走两条路。", "看中间的字母找顶点", "量出较小的转角", "用周角减去较小的角", "沿两条路各走一次，看看能否正好转一圈。"]
  },
  angles: {
    en: ["Finish a half turn", "Adjacent angles that fill a straight line share a half turn.", "Trace the straight line through the vertex", "Mark the part you already know", "Subtract it from a half turn", "Check that the outside rays point in opposite directions."],
    zh: ["补成一个平角", "相邻的两个角刚好拼成一条直线时，它们合起来是半周。", "沿着过顶点的直线找平角", "标出已知角的度数", "用平角减去已知角", "检查最外面的两条射线是不是方向相反。"]
  },
  turn: {
    en: ["Go around the crossing", "Where two lines cross, opposite angles share the same neighbor.", "Mark the known angle", "Complete a straight angle for its neighbor", "Complete another using that neighbor", "Opposite angles meet only at the vertex."],
    zh: ["绕交点连补两次", "两条直线相交时，一对对顶角都能和同一个邻角拼成平角。", "标出已知角", "用平角减去它求邻补角", "再用平角减去这个邻补角", "对顶角只共用顶点，没有公共边。"]
  },
  triangleAngles: {
    en: ["Fit the corners together", "A triangle's three inside corners fit together along a straight line.", "Add the two known angles", "Picture all three making a half turn", "Subtract the sum from that half turn", "Use the angles inside the triangle, especially where a side extends."],
    zh: ["三个角拼半周", "把三角形的三个内角剪下来，正好能拼成一个平角。", "先把已知的两个角相加", "想象三个内角拼成平角", "用平角减去刚才的和", "遇到延长线时，确认用的是三角形里面的角。"]
  },
  isos: {
    en: ["Fold the matching sides", "If two triangle sides match, their opposite corners match too.", "Mark the angle between the equal sides", "Subtract it from a half turn", "Split the rest equally between base angles", "Double one base angle and add the peak to check."],
    zh: ["对折找等角", "三角形的两条腰对折重合时，它们所对的两个底角也重合。", "标出两条相等边夹着的顶角", "用平角减去顶角", "平分剩下的度数求一个底角", "把一个底角的两倍加上顶角，看是否为平角。"]
  },
  tiles: {
    en: ["Cover inside, trace outside", "A rectangle needs square units for its surface and length units for its edge.", "Count unit tiles in a row", "Multiply by the number of rows", "Add length and width, then double for trim", "Say the units aloud to tell area from perimeter."],
    zh: ["里面铺外面绕", "长方形里面铺方格求面积，沿边绕一圈量周长。", "数出一行有几个单位方格", "乘行数求出面积", "把长与宽的和乘二求周长", "面积用平方单位，周长用长度单位。"]
  },
  triangle: {
    en: ["Complete the rectangle", "A right triangle and a matching copy can fill a rectangle.", "Multiply the perpendicular sides for rectangle area", "Trace the diagonal between matching triangles", "Halve the rectangle's area", "Use the sides meeting at the right angle."],
    zh: ["拼成长方形", "拿两个完全一样的直角三角形，就能拼成一个长方形。", "两条直角边相乘求长方形面积", "沿对角线看清两个全等三角形", "把长方形面积平分", "用在直角处相交的两条边来乘。"]
  },
  shear: {
    en: ["Slide the end across", "Sliding a parallelogram's triangular end across reveals a rectangle of equal area.", "Choose a base", "Measure at right angles to the base", "Multiply base by perpendicular height", "A corner of your ruler should fit between base and height."],
    zh: ["切下再平移", "把平行四边形一端的三角形移到另一端，就能看清它的高。", "先选一条边作底", "沿垂直方向量底和对边的距离", "用底乘对应的高", "用三角尺的直角检查高和底是否垂直。"]
  },
  trap: {
    en: ["Turn a matching copy", "Two matching trapezoids make a parallelogram when you rotate one a half turn.", "Join the two bases end to end", "Multiply the new base by the height", "Halve the area for one trapezoid", "The joined pair keeps the original height."],
    zh: ["梯形转半圈", "把一个完全相同的梯形转半圈，两块就能拼成平行四边形。", "把上底和下底接起来求和", "用新底乘原来的高", "面积除以二求一个梯形的面积", "拼好后，两个底之间的垂直距离没有变。"]
  },
  frame: {
    en: ["Fill the missing corner", "When a rectangle loses a rectangular corner, picture the full rectangle first.", "Find the uncut rectangle's area", "Find the missing corner's area", "Subtract the missing area from the whole", "Trace the new edges to see which old lengths they replace."],
    zh: ["先补角再扣掉", "长方形切去一个小长方形角时，先在脑中把它补完整。", "算出完整长方形的面积", "算出切掉的小长方形面积", "从完整面积减去切掉的面积", "沿缺口走一遍，看新添的边分别替代了哪条旧边。"]
  },
  house: {
    en: ["Add shapes, subtract openings", "When a surface has openings, split it into familiar shapes before taking holes away.", "Multiply for the rectangular wall", "Halve base times height for the roof", "Add the areas and subtract the window", "A shared edge has no area to subtract."],
    zh: ["分块相加再扣空", "有空洞的图形，可以先分成会算的几块，再扣掉空洞。", "长乘宽求长方形墙面面积", "底乘高除以二求三角形面积", "两块相加再减去窗户面积", "两块之间的接缝没有面积，无需扣除。"]
  },
  circle: {
    en: ["Rearrange the wedges", "Alternating thin circle slices makes a shape closer and closer to a rectangle.", "Use the radius for the height", "Take half the circumference for the base", "Multiply that base by the radius", "The curved edges split between the top and bottom."],
    zh: ["扇形交错拼", "把圆切成细扇形交错排好，分得越细就越像长方形。", "把半径看作高", "用圆周长的一半作底", "用这个底乘半径", "圆弧一半排在上面，一半排在下面。"]
  },
  arch: {
    en: ["Follow the outside edge", "Where a semicircle joins a rectangle, their shared edge becomes an inside seam.", "Halve the shared diameter for the radius", "Add the rectangle and semicircle areas", "Add the exposed sides and curved arc", "Run a finger around the outline and skip the join."],
    zh: ["沿外圈找边界", "半圆和长方形拼在一起，公共的直径就藏到图形里面了。", "把公共直径减半求半径", "把长方形和半圆的面积相加", "把外侧直边与半圆弧长相加", "手指沿外圈走一圈，看看有没有走过接缝。"]
  },
  pyth: {
    en: ["Build squares on the sides", "A rectangle's diagonal forms a right triangle whose side squares reveal the missing length.", "Square each side beside the right angle", "Add the squares for the diagonal squared", "Take the positive square root for length", "The diagonal should be longer than either leg."],
    zh: ["沿三边作正方形", "求长方形对角线时，把它当作直角三角形的斜边。", "分别求两条直角边的平方", "两项相加求斜边的平方", "取正的平方根求长度", "对角线应该比任意一条直角边都长。"]
  },
  trigRatio: {
    en: ["Compare rise with run", "To compare ramps, ask how far each rises per unit of horizontal travel.", "Measure the vertical rise", "Measure the horizontal run", "Divide rise by run for the tangent", "Scaling both distances equally should leave the steepness unchanged."],
    zh: ["看每步升多高", "比较斜坡的陡峭程度，可以看水平方向每走一个单位升多高。", "量出竖直上升的高度", "量出水平方向的距离", "用高度除以水平距离求正切值", "把高度和水平距离都放大同样的倍数，坡度应不变。"]
  },
  expand: {
    en: ["Find the missing corner", "When a square grows in both directions, the new strips leave a corner to fill.", "Multiply the two added lengths", "Combine the areas of both strips", "Add the original square, strips and corner", "Each term in one bracket pairs with each term in the other."],
    zh: ["两条带加一个角", "正方形向两边扩展时，两条新长条之间还空着一角。", "把两段新增的长度相乘", "合并两条长条的面积", "把原正方形、长条和小角相加", "逐项连线，看看两个括号之间有没有漏乘。"]
  },
  roots: {
    en: ["Work back from zero", "When a factored quadratic equals zero, at least one factor must be zero.", "Find numbers with the required product and sum", "Write a factor for each root", "Set each factor to zero and solve", "With x² leading, the roots add to the opposite of the x coefficient."],
    zh: ["分解因式找零点", "二次式分解后，一个因式为零就能让乘积为零。", "按两根的积与和找出这对数", "用这对数写出两个一次因式", "分别令每个因式为零求解", "二次项系数为一时，两根之和是一次项系数的相反数。"]
  },
  squareForm: {
    en: ["Restore the shared corner", "When the squared term has coefficient one, two matching strips reveal the missing corner.", "Halve the coefficient of the linear term", "Square that half for the corner", "Complete the square and subtract the corner", "Expand the square again to check the constant term."],
    zh: ["补回重叠的角", "二次项系数为一时，把一次项平分成两条，找出缺角。", "把一次项系数连同符号减半", "把它平方求出要补的角", "配成完全平方再减回所补的数", "展开平方，检查常数项能否还原。"]
  },
  vertex: {
    en: ["Meet in the middle", "Two equal heights on a parabola sit equally far from its line of symmetry.", "Locate both crossings of the horizontal axis", "Average their horizontal coordinates", "Substitute that input to find the height", "Move equally far to either side and compare heights."],
    zh: ["同高两点取中间", "抛物线上同样高的两点，到对称轴的距离相等。", "找出曲线与横轴的两个交点", "取两点横坐标的平均数", "代入求出顶点的高度", "从对称轴左右各走相同的距离，看两点是否同高。"]
  }
}
