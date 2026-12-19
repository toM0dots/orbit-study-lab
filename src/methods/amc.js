export default {
  "translate": {
    en: ["Separate the fixed fee","If identical items share one fee, remove it before dividing.","Subtract the one-time fee.","Divide by the number of items.","Rebuild the bill with the fee.","Check that you charged the fee only once."],
    zh: ["先扣再平分","总价里有一笔固定费用，先扣掉它再平分。","先减去一次性费用","按件数平均分配余款","用单价和费用还原总价","检查固定费用是否只算了一次。"],
  },
  "inequality": {
    en: ["Test the spending limit","For the most items you can afford, round down to a whole number.","Set aside the fixed cost.","Divide the balance by the unit price.","Test that count and one more.","One more item must put you over budget."],
    zh: ["试出预算上限","求最多能买几件，找出刚好还买得起的整数。","扣除固定开支","用余额除以单价求上限","试算整数份和多买一份的总价","多买一份就该超出预算。"],
  },
  "reverse": {
    en: ["Split the digits","When digits swap places, their difference controls the change in value.","Subtract the original from its reversal.","Use the digit sum to relate the digits.","Solve and rebuild the original number.","Swap the digits back and verify both clues."],
    zh: ["拆开十位和个位","两位数颠倒后，数值的变化取决于两个数字的差。","用颠倒后的数减去原数","用数字和找出两位之间的关系","联立求解并还原原数","把求出的原数代入两条条件逐一检查。"],
  },
  "factor": {
    en: ["Match sum and product","A rectangle’s perimeter gives a sum and its area gives a product.","Halve the perimeter for the side sum.","Write the area using one unknown.","Find both lengths that satisfy the equation.","Check both the perimeter and area with your pair."],
    zh: ["用和与积找边长","已知长方形的周长和面积，就知道长宽的和与积。","周长减半得到长宽之和","用一个未知数表示面积","解方程求出两条边长","分别验算周长和面积。"],
  },
  "vieta": {
    en: ["Square the root sum","To add the squares of two roots, start with their sum and product.","Read the root sum and product from coefficients.","Square the sum of the roots.","Subtract twice the product.","Expand the square to see both cross terms."],
    zh: ["用根的和与积","求两根的平方和，可以从系数直接得到两根的和与积。","由系数求两根的和与积","把两根之和平方","减去两根乘积的两倍","展开完全平方，看看交叉项出现了几次。"],
  },
  "sequence": {
    en: ["Count the jumps","When growth is constant, count the gaps between terms.","Record the first value.","Multiply the gap count by the common difference.","Add the change to the first value.","The first term takes zero jumps."],
    zh: ["数间隔求通项","每次增量相同，先看从首项到目标项隔了几步。","写下首项的值","用间隔数乘公差","把总变化量加到首项上","从首项到首项应当是零步。"],
  },
  "chase": {
    en: ["Close the gap","When a faster rider starts behind, the speed difference closes the gap.","Find the distance gained before the chase.","Subtract the slower speed from the faster one.","Divide the lead by the closing speed.","At catch-up, both riders have covered equal distances."],
    zh: ["用速度差追及","同向追赶时，每小时缩短的距离就是两人的速度差。","算出先出发者领先的路程","用较快的速度减去较慢的速度","用领先路程除以速度差","追上时，两人从同一起点走的总路程相等。"],
  },
  "tank": {
    en: ["Combine the flow rates","When pipes work together, measure every flow in the same units per minute.","Add the incoming rates in common units.","Subtract the outgoing rate.","Divide tank capacity by the net inflow.","If net inflow is zero or negative, filling is impossible."],
    zh: ["合并进出水速度","多管同时开，先把水量换成每分钟相同单位的份数。","把各管每分钟的进水份数相加","减去每分钟排出的份数","用总容量除以每分钟净增量","每分钟净增量必须为正才能注满空池。"],
  },
  "prime": {
    en: ["Choose the exponents","To build a divisor, choose how many copies of each prime to keep.","Factor the number into primes.","Count exponent choices for each prime.","Multiply the independent choice counts.","Include exponent zero so a prime can be absent."],
    zh: ["选指数数约数","每个正约数都由各质因数保留几次决定。","把原数分解成质因数","数出各质因数的指数选法","把各组选法数相乘","指数可以取零，表示不用这个质因数。"],
  },
  "gcd": {
    en: ["Keep the shared factors","To pack identical kits without leftovers, find the greatest common divisor.","Factor the first supply count.","Factor the other count the same way.","Multiply common primes using their smaller exponents.","Dividing each count by your result should leave no remainder."],
    zh: ["取公共质因数","要分成尽量多份相同的套装，份数必须整除每种物品的数量。","分解第一种物品的数量","同样分解另一种物品的数量","公共质因数取较小指数再相乘","每种物品的数量除以总份数都应整除。"],
  },
  "lcm": {
    en: ["Find the first overlap","Repeating events coincide again after the least common multiple of their periods.","List multiples of the first period.","List multiples of the second period.","Choose the smallest positive match.","Exclude the shared start when looking for the next meeting."],
    zh: ["找首次重合","两个周期从同一时刻开始，下次重合的时间就是最小公倍数。","列出第一个周期的倍数","列出第二个周期的倍数","取最小的正公倍数","别把开始时的重合算成下一次。"],
  },
  "multiples": {
    en: ["Count misses in blocks","When divisibility tests overlap, count numbers that miss every test in one repeating block.","Group numbers by the least common multiple.","Count misses per block and scale up.","Subtract all misses from the total.","Check any partial block separately."],
    zh: ["分周期数反面","多个整除条件有重叠，就在每个周期里数全都不满足的数。","按最小公倍数分组","数出每组落选数再乘组数","从总数中减去所有落选数","最后不满一组的部分要单独数。"],
  },
  "residue": {
    en: ["Skip complete laps","On a loop, each full lap returns you to your starting point.","Find the steps in all complete laps.","Subtract those steps from the total.","Move the remainder from the start.","The leftover steps must be fewer than one lap."],
    zh: ["绕圈只看余数","沿环走满一圈就回到起点，终点由剩余步数决定。","算出所有整圈的总步数","从总步数中减去整圈步数","从起点走完剩余步数","余下的步数要比一整圈的步数少。"],
  },

  "cycle": {
    en: ["Track the last digit","For a large positive power, a repeating units digit lets you skip whole cycles.","List units digits from the first power.","Divide the exponent by the cycle length.","Use the remainder to locate the digit.","A zero remainder points to the final entry."],
    zh: ["找个位数的循环","求高次幂的个位数时，可以跳过完整的循环。","从一次幂起列出个位数","用指数除以循环长度","按余数定位循环中的数字","余数为零时取循环的最后一项。"],
  },
  "pairs": {
    en: ["Multiply paired choices","If every first choice has the same number of partners, multiply the two counts.","Count choices for the first item.","Count partners for each first choice.","Multiply to count complete pairs.","Check that each first item really has equally many partners."],
    zh: ["配对用乘法","每种选择能搭配的选项一样多时，两步的选法数可以相乘。","数出第一种物品的选法","数出每种选法能搭配的选项","把两步的选法数相乘","逐一核对每种选择可搭配的数量是否相同。"],
  },
  "routes": {
    en: ["Multiply along each route","When routes split at different stops, count journeys through each stop separately.","Multiply leg counts through the first stop.","Repeat for each other stop.","Add the separate route counts.","Each complete journey must belong to exactly one group."],
    zh: ["分路乘再相加","中转站不同，先按中转站把路线分组。","把经第一站的两段走法数相乘","依次计算其余各站的走法数","把各组路线数相加","每条完整路线都应该恰好属于一组。"],
  },
  "teams": {
    en: ["Remove duplicate pairs","When two roles become interchangeable, swapping the people gives the same pair.","Count choices for the first role.","Count remaining choices for the second.","Multiply and halve for equal roles.","Keep both orders if swapping changes anyone’s job."],
    zh: ["去掉配对的重复","两个人的职责相同时，交换顺序仍是同一组。","数出第一个职位的人选","从剩下的人中选第二位","两步相乘再除以二得到组数","如果交换后分工变了，两种顺序就都要算。"],
  },
  "banana": {
    en: ["Undo invisible swaps","Repeated letters can trade places without changing the visible word.","Label every tile and count all orders.","Multiply the factorials for each repeated letter.","Divide by the invisible swap count.","Use a separate factorial for each repeated letter."],
    zh: ["消去相同字母的交换","相同字母互换位置，看到的字符串仍然一样。","给每块字母牌编号再全排列","把各组相同字母个数的阶乘相乘","用总排法数除以重复倍数","每一种重复字母都要单独算阶乘。"],
  },
  "zero": {
    en: ["Split by the last digit","In even numbers without repeated digits, placing zero last changes the choices up front.","Count valid numbers ending in zero.","Count those with other even endings.","Add the disjoint ending cases.","A zero in the first position shortens the number."],
    zh: ["按个位是否为零分类","用不重复的数字组成偶数时，零放在个位会影响首位的选法。","先数个位为零的情况","再数个位为其他偶数的情况","把两类结果相加","首位放零会让数的位数变少。"],
  },
  "gaps": {
    en: ["Place people in gaps","To keep one group apart, let everyone else create gaps.","Arrange the people who may stand together.","Choose as many gaps as people left.","Multiply all counts, including orders of the newcomers.","Remember the two gaps at the ends."],
    zh: ["先排再插空","要求同组成员互不相邻，可以让其余人先排出空隙。","先排可以相邻的人","选出所需数量的不同空隙","再乘上待插入者的排列数","队伍两端各有一个空隙。"],
  },
  "block": {
    en: ["Bundle neighboring objects","When objects must stay together, move them as one block.","Group the required neighbors into one object.","Arrange the block with the remaining objects.","Multiply by the orders inside the block.","Try reversing the block to test whether internal order matters."],
    zh: ["相邻就捆绑","几个物品必须相邻，就把它们捆成一个整体来排。","把必须相邻的物品捆在一起","把整体和其余物品一起排列","乘上整体内部的排法数","试着调换内部顺序，看看是否得到新排法。"],
  },
  "seating": {
    en: ["Anchor the circle","If rotating a seating plan changes nothing, fix one person as your starting point.","Fix one person in place.","Arrange the others clockwise.","Count reversed orders separately when direction matters.","After a rotation, everyone keeps the same clockwise neighbor."],
    zh: ["圆桌先固定一人","整桌旋转后座次不变，就选一人固定为起点。","固定一人的位置","沿顺时针排列其余人","顺序有方向时镜像另算","整桌旋转后，每个人顺时针方向的邻座都没变。"],
  },
  "exclude": {
    en: ["Count the complement","When a letter must appear at least once, count strings that omit it.","Count all possible strings.","Count strings omitting the target letter.","Subtract the second count from the first.","A string with several matches still counts just once."],
    zh: ["从反面数更快","遇到至少出现一次，可以先数一次也没出现的情况。","求所有字符串的数量","求完全不含目标字母的数量","用总数减去不含它的数量","同一个字符串含多个目标字母也只算一次。"],
  },
  "clock": {
    en: ["Track the angle gained","On a clock, subtract the hands’ speeds to see how fast the gap changes.","Subtract the hands’ angular speeds.","Find the first forward gain giving that angle.","Divide that gain by the relative speed.","Check that the hour hand moved during the wait."],
    zh: ["用角速度差追角度","两针都在走，分针每分钟多转的角度取决于角速度差。","用分针角速度减去时针角速度","找出首次成目标角需多转的角度","用需多转的角度除以角速度差","核对这段时间内时针也转过了相应角度。"],
  },
  "angleChase": {
    en: ["Halve the combined angles","Two angle bisectors let you halve the sum without finding either angle separately.","Subtract the vertex angle from a straight angle.","Halve the sum of the base angles.","Use the smaller triangle’s angle sum.","The angle facing the base at the incenter must be obtuse."],
    zh: ["两角相加再平分","两条底角平分线相交时，可以直接平分两个底角的和。","用平角减去顶角","把两个底角的和减半","用小三角形内角和求交角","内心处正对底边的角一定是钝角。"],
  },
  "notch": {
    en: ["Restore the missing corner","For a rectangular corner cutout, restore the whole shape before finding the area left.","Find the full rectangle’s area.","Find the missing rectangle’s area.","Subtract the missing area from the whole.","Each lost edge segment has an equal replacement, so the perimeter stays fixed."],
    zh: ["补全再减去","长方形被剪去一个矩形角，先补成原图就容易求剩余面积。","算出完整长方形的面积","算出缺角长方形的面积","从原面积中减去缺角面积","剪掉的两段边各有等长的新边替代，周长不变。"],
  },
  "gridArea": {
    en: ["Read lengths from coordinates","For a triangle with a horizontal base, vertical distance gives the height.","Subtract horizontal coordinates for the base length.","Find the vertical distance to the base.","Halve the product of base and height.","Sliding the top vertex horizontally should leave the area unchanged."],
    zh: ["坐标相减求底高","三角形的底边水平时，纵坐标之差的绝对值就是高。","用底边两端的横坐标求底长","求顶点到底边的竖直距离","底乘高再除以二","顶点水平移动时，三角形的面积应保持不变。"],
  },
  "baseRatio": {
    en: ["Share area by base","When triangles share a height, equal pieces of base carry equal areas.","Add the base segments.","Divide total area by total base length.","Multiply by the chosen base segment’s length.","The areas should have the same ratio as their bases."],
    zh: ["等高时按底分面积","几个三角形的高相同，每单位底长就对应相同的面积。","把各段底长相加","用总面积除以总底长","乘上所求部分的底长","各部分的面积比应等于对应的底边长度比。"],
  },

  "midline": {
    en: ["Shrink both dimensions","A cut joining two side midpoints halves both the base and height of the top triangle.","Find the original triangle’s area.","Halve both dimensions and find the top area.","Subtract the top area from the whole.","The original triangle should have four times the top triangle’s area."],
    zh: ["中位线让底高减半","连接两边中点后，上方小三角形的底和高都减半。","先求整个三角形的面积","底和高减半求出上方面积","用总面积减去上方面积","原三角形的面积应是上方小三角形的四倍。"],
  },
  "bands": {
    en: ["Subtract nested triangles","Parallel cuts make similar triangles whose areas grow with the square of their heights.","Square the height ratios measured from the tip.","Subtract the smallest area from the next.","Repeat the subtraction for each lower strip.","Add all strip areas to recover the largest triangle."],
    zh: ["逐层求面积差","平行于底边的切线形成相似三角形，面积比等于高之比的平方。","从顶点起量高并把高度比平方","用下一层累计面积减去顶层面积","逐层相减求出下方各条带面积","把各条带面积相加，应得到整个三角形的面积。"],
  },
  "garden": {
    en: ["Maximize by completing the square","When a taller rectangle must be narrower, express its area using height alone.","Use similar triangles to express width through height.","Multiply by height and complete the square.","Find where the subtracted square vanishes.","Check that the maximizing height fits inside the triangle."],
    zh: ["配方法求最大面积","矩形越高就越窄时，可以只用高度来表示面积。","用相似三角形找出宽和高的关系","用宽乘高，再配成完全平方","让减去的平方项为零","检查求得的高度是否能让矩形放进三角形。"],
  },
  "cornerCuts": {
    en: ["Subtract the corner triangles","For a tilted shape in a square, the corners offer easy perpendicular lengths.","Find the enclosing square’s area.","Add the areas of the right triangles.","Subtract their sum from the square’s area.","Check that the corner triangles cover every outside piece exactly once."],
    zh: ["减去四角三角形","斜放的图形嵌在正方形里，四角的直角边往往更容易量。","求外围正方形的面积","把四角直角三角形的面积相加","用正方形面积减去四角面积之和","检查四角三角形是否刚好盖住外部，既无重叠也无遗漏。"],
  },
  "sector": {
    en: ["Subtract a quarter circle","A sprinkler at a square corner covers a quarter disk if its spray fits inside.","Square the side length.","Find a quarter of the disk’s area.","Subtract the sector from the square.","The distance from the corner to the arc is the radius."],
    zh: ["减去四分之一圆","以正方形顶点为圆心、边长为半径画弧，框内正好是四分之一圆。","把正方形边长平方","求圆面积的四分之一","用正方形面积减去扇形面积","从圆心到弧上任意一点的距离都是半径。"],
  },
  "lens": {
    en: ["Recover the double coverage","If two regions cover a square, adding their areas counts the overlap twice.","Find one quarter circle’s area.","Add the two sector areas.","Subtract the area covered at least once.","Verify that the sectors together leave no dry patch before subtracting the square."],
    zh: ["多算的就是重叠","两个扇形合起来盖满正方形时，面积之和里重叠部分算了两次。","求一个四分之一圆的面积","把两个扇形的面积相加","减去合起来覆盖的面积","减去整个正方形面积前，先确认两扇形之间没有空白。"],
  },
  "butterfly": {
    en: ["Scale across the diagonals","A trapezoid’s diagonals form similar triangles along the two parallel bases.","Take the square root of their area ratio.","Multiply the smaller area by that length ratio.","Add both equal side areas and both ends.","Each side area squared equals the product of the two end areas."],
    zh: ["从面积比还原边长比","梯形对角线相交后，分别紧靠两条平行底边的三角形相似。","用大面积除以小面积再开平方","用小面积乘边长比求一侧面积","把两侧和上下三角形的面积相加","任一侧三角形的面积平方，应等于上下两个三角形面积的乘积。"],
  },
  "cevians": {
    en: ["Link two area ratios","Two paths through a triangle create area ratios linked by a shared triangle.","Use the first path’s split to compare areas.","Use the second split, matching the shared area.","Scale the total by the target share.","Give the shared triangle the same number of parts in both ratios."],
    zh: ["用公共三角形连比","三角形内两条线段相交时，可以用公共小三角形串起两个面积比。","根据第一条线的分点求面积比","按另一分点求比并对齐公共项","总面积乘所求部分占比","检查公共三角形在两个比中是否对应同样的份数。"],
  },
  "sets": {
    en: ["Count each person once","When two lists share names, the combined count includes each shared name twice.","Add the two list sizes.","Count names on both lists.","Subtract the shared count once.","A person on both lists should still count once."],
    zh: ["重复的人只减一次","两份名单直接相加，同时上榜的人就被算了两遍。","把两份名单的人数相加","数出同时在两份名单上的人","从总人次中减去重复人数","两份名单上都有的人，最后应当保留一次。"],
  },
  "chance": {
    en: ["Start with neither","For a random pick, find the chance of neither activity to get at least one.","Count everyone equally likely to be chosen.","Count those in neither group.","Subtract their fraction from one.","The probabilities of neither and at least one must add to one."],
    zh: ["先看两项都不选","随机抽一人时，至少参加一项和两项都不参加恰好互补。","数出所有等可能被抽到的人","数出两项都不参加的人","用一减去这些人所占的比例","两项都不参加与至少参加一项的概率之和应为一。"],
  },
  "bounds": {
    en: ["Bound the overlap","Two groups must overlap when their combined sizes exceed the population.","Add the group sizes.","Find the excess, using zero if none.","Use the smaller group as the upper bound.","Imagine fitting the smaller group entirely inside the larger one."],
    zh: ["夹出重叠人数范围","两组人数相加超过总人数时，必定有人同时属于两组。","把两组人数相加","求超出总人数的部分，没超取零","用较小组的人数作上限","试想小组全部包含在大组中，重叠人数就达到上限。"],
  },
  "three": {
    en: ["Remove the triple members","When counting exactly two clubs, each three-club member appears in every pair.","Add all pairwise overlap counts.","Multiply triple membership by the number of pairs.","Remove all those appearances from the sum.","A three-club member must contribute zero to the final count."],
    zh: ["扣掉三项全占的人次","求恰好参加两项的人数时，三项都参加的人会出现在每一对中。","把两两重叠的人数相加","算出三项全参加者被计入的人次","从总人次中扣掉这些人次","同时参加三项的人最后应当一次也不计。"],
  },
  "conditional": {
    en: ["Narrow the sample space","Once a condition is known, only people meeting it remain possible choices.","Count everyone meeting the given condition.","Count those who also meet the target condition.","Divide by the eligible group size.","The denominator includes every eligible person, even those missing the target."],
    zh: ["缩小抽取范围","已知被抽到的人满足某个条件，就只在满足条件的人中计算概率。","数出满足已知条件的人","数出其中也满足目标条件的人","用后者人数除以前者人数","分母要包含所有符合已知条件的人。"],
  },
  "expected": {
    en: ["Average the equal sectors","For equally likely sectors, average their rewards to predict value per spin.","Count all equally likely sectors.","Add every sector’s prize value.","Divide by the number of sectors.","Repeated prizes and zero prizes each keep their own sector."],
    zh: ["等可能时求平均","每个扇区被转到的机会相同，按扇区求平均就能估算每次的奖励。","数出所有等可能的扇区","把每个扇区的奖励值相加","除以扇区总数","奖励重复或为零的扇区也要分别计入总数。"],
  },
  "backsolve": {
    en: ["Test the middle choice","If larger inputs always give larger outputs, a middle choice can rule out half the options.","Order the choices and pick the middle.","Substitute it into the original rule.","Compare the output with the target.","Before discarding choices, check which way the output changes."],
    zh: ["从中间选项试起","输入越大结果也越大时，试中间选项就能排除一半左右的选项。","把选项排序后取中间值","代入原题的运算规则","把算出的结果与目标值比较","排除选项前，先确认输入变大时结果怎样变化。"],
  },
  "estimate": {
    en: ["Bracket with perfect squares","To estimate a square root, find the perfect squares on either side.","Find the nearest perfect square below.","Square the next whole number.","Place the root between those whole numbers.","Square both bounds to verify that they surround the target."],
    zh: ["用相邻平方数夹逼","估算平方根时，可以找出原数两旁的完全平方数。","找出下方最近的完全平方数","把下一个整数平方","确定平方根所在的整数区间","把上下界分别平方，看原数是否落在中间。"],
  },
  "cancel": {
    en: ["Cancel neighboring terms","Consecutive factors in a denominator suggest a difference of fractions that cancels across terms.","Rewrite each term as a difference of reciprocals.","Cancel matching terms with opposite signs.","Combine the two surviving end terms.","Recombine one difference over a common denominator to check the split."],
    zh: ["拆成差再相消","分母是相邻整数的乘积时，试着拆成两个分数之差，让相邻项相消。","把每项写成两个倒数之差","消去相邻的互为相反数的项","合并剩下的首尾两项","把其中一组差通分，看看能否还原原式。"],
  },
  "chain": {
    en: ["Cancel across a product","When each step keeps a fraction of the remainder, multiply the retained fractions.","Write each retained share as one fraction.","Multiply neighboring fractions and cancel matching factors.","Divide the surviving numerator by the surviving denominator.","Each step that removes water must reduce the running product."],
    zh: ["连乘时逐步约分","每次保留剩余量的一部分，就把各次保留的比例连乘。","把每次保留的比例写成一个分数","把相邻分数相乘并约分","用剩下的分子除以剩下的分母","每次取走一部分水后，连乘的结果都应变小。"],
  },
}
