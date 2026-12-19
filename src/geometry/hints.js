import {models} from "./models.js"
import {sectionOf} from "./outline.js"

// Reader hints speak about the general method. Never substitute the labels or
// measurements from the interactive example for a printed problem.
const starts={
 1:["先标出 C 是旋转中心，再把 A、B 和各自的对应点相连。B′ 在过 D 的直线上，找一找旋转前后的直角。","C stays fixed. Join each tip to its image. Since D lies on the new line A′B′, look for the right angle that moved with B."],
 68:["把 Aₙ 的横坐标记为 xₙ。过 Bₙ 的直线与第二条直线平行，写成 y = √3(x − xₙ)。令它与第一条直线相交。","Use xₙ for the horizontal coordinate of Aₙ. The line through Bₙ has equation y = √3(x − xₙ). Intersect it with the first line to find xₙ₊₁."],
 520:["把 B 的对称点记为 B′。A 在折痕上，所以 AB′ = AB。以 A 为圆心、AB 为半径画圆，分别检查两条对角线所在的直线。","Call the image B′. Since A stays on the crease, AB′ = AB. Intersect the circle centered at A through B with each extended diagonal. Which creases meet the allowed part of BC?"]
}
const ideas={
 gArms:"Mark the shared pivot, angle and direction. Check where each endpoint goes before comparing segments.",
 gFold:"Join a point to its folded image. The crease bisects that segment at a right angle.",
 gCycle:"Draw the first few positions and record their coordinates. Look for a repeating direction, a fixed step, or a scale factor.",
 gRiver:"Reflect an endpoint across the constraint line. Test where the resulting straight path crosses the allowed segment.",
 gPinwheel:"Label the legs on each right triangle. Compare the remaining area with the square built on a hypotenuse.",
 gMid:"Circle the midpoints. Joining two often gives a parallel line and a factor of one half.",
 gSpin:"Connect a point and its image to the pivot. Mark the equal radii and the angle between them.",
 gHalf:"Look for a pair of equal angles. Reflect one side or rotate a triangle to bring the two halves together.",
 gLadder:"Identify which lengths or angles stay fixed. Sketch the allowed path of the moving point before optimizing.",
 gFeet:"Drop perpendiculars to one common line. Compare complementary angles before matching corresponding sides.",
 gScale:"Mark two matching angle pairs. Write the vertices in corresponding order before setting up a proportion.",
 gTrace:"Find the path of the point you control first. Apply the same rotation or scaling to the path’s center and radius.",
 gEqual:"Use the equal lengths to map one moving point onto the other. Then connect the distances into one route.",
 gFermat:"Check the triangle’s largest angle. For three equally weighted paths with all angles below 120°, try a 60° rotation.",
 gHidden:"A right angle facing a fixed segment reveals a circle. Locate its center and check which part of the circle is allowed.",
 gRatio:"To replace a weighted distance, try two similar triangles with the required ratio. A fixed ratio of distances can also reveal a circle.",
 gBeam:"Fix the two endpoints and the viewing angle. Draw the possible arc, then test the symmetric position against the constraints.",
 gCyclic:"Find opposite angles that add to 180°. In a convex quadrilateral, that is enough to establish a common circle.",
 gChord:"Try adding a radius, a diameter, or a perpendicular to a chord. Look for two equal triangles.",
 gCompass:"For each compass mark, ask which two distances are equal. Intersections satisfy both conditions at once.",
 gWeight:"Turn a coefficient below one into the sine of an angle. A perpendicular can represent that weighted length.",
 gProduct:"Complete a rectangle to the axes. Its area is the absolute value of the constant product xy.",
 gVertex:"Read the opening direction, y-intercept and axis of symmetry. Use the signs of the coefficients as a check.",
 gIsos:"Choose which sides or angles must match. Try each possible role for the moving vertex, then reject collinear triples.",
 gPara:"Choose a diagonal pair first. Their midpoint must also be the midpoint of the other pair.",
 gRhombus:"Check for perpendicular diagonals sharing a midpoint. The distances from that midpoint are half-diagonals.",
 gSlope:"Draw the rays making the equal angles. If you compare slopes, check signs, vertical lines and both possible directions.",
 gSimilar:"Write a vertex correspondence. If more than one order is possible, test each proportion separately.",
 gArea:"Hold one base fixed and find the perpendicular height. If maximizing a quadratic, check the endpoints as well as its vertex.",
 gCases:"Draw both possible images of the moving point. Check every candidate against the given segment, orientation and nondegeneracy conditions."
}
export function readerHint(n){
 const k=sectionOf(n).topic
 return starts[n]||[models[k].clue,ideas[k]]
}
