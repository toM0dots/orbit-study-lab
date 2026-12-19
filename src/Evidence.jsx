/** @jsx localize */
import {localize} from "./zh/i18n.js"
import {labs} from "./junior/models.js"
import Board from "./paths/Boards"
import {models} from "./geometry/models.js"
import React from "react"

// A second view after a prediction. These use the numbers and the situation in
// the new question, so students can check their reasoning against the picture.
const ink="#193953",blue="#215fa8",green="#07735d",amber="#af5212"
const sky="#dcecfb",sand="#ffe2b2",mint="#bfeadf",grid="#bfcee0"
const repeat=(n,fn)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>)
const text=(x,y,s,c=ink,size=16)=><text x={x} y={y} fontSize={size} fill={c} textAnchor="middle" dominantBaseline="central">{s}</text>
const line=(x1,y1,x2,y2,stroke=grid,strokeWidth=2,dash)=><line {...{x1,y1,x2,y2,stroke,strokeWidth}} strokeDasharray={dash}/>
const dot=(cx,cy,r=5,fill=blue,stroke="none")=><circle {...{cx,cy,r,fill,stroke}} strokeWidth="1.7"/>
const tile=(x,y,width,height,fill=sky,stroke=blue,rx=5)=><rect {...{x,y,width,height,fill,stroke,rx}} strokeWidth="1.6"/>
const path=(d,stroke=blue,fill="none",strokeWidth=2,dash)=><path {...{d,stroke,strokeWidth,fill}} strokeDasharray={dash}/>
const arrow=(x,y,dx,dy,c=blue)=><g transform={`translate(${x} ${y}) rotate(${Math.atan2(dy,dx)*180/Math.PI})`}>
 {line(0,0,Math.hypot(dx,dy),0,c,2.6)}{path(`M${Math.hypot(dx,dy)-7} -4 l7 4 -7 4`,c)}
</g>
const draw=(description,children,height=132)=><svg className="evidence" viewBox={`0 0 420 ${height}`} role="img" aria-label={description} strokeLinecap="round" strokeLinejoin="round">{children}</svg>

export default function Evidence({topic,description}){
 const image=(label,children,height)=>draw(description||label,children,height)
 if(labs[topic])return <Board cls="evidence" data={[topic,5,true]} desc={description||labs[topic].make(5)[1][0]+" "+labs[topic].make(5)[1][3]}/>
 if(models[topic])return <Board cls="evidence" data={[topic,5,true]} desc={description||models[topic].make(5)[1][0]+" "+models[topic].make(5)[1][3]}/>
 switch(topic){
 case "frame":
  return image("Move the 5 by 3 opening inside the same 12 by 8 floor. Its area stays 81, but trim rises from 40 to 56 meters.",<>
   {path("M25 10H95V40H145V90H25Z",blue,sky)}{path("M95 10V40H145",amber)}
   {path("M260 10H380V90H260Z",blue,sky)}{path("M295 35H345V65H295Z",amber,"white")}
   {arrow(181,48,38,0)}{text(85,113,"40 m")}{text(320,113,"40 + 16 = 56 m")}</>)
 case "bands":
  return image("With four equal heights the areas grow by one, three, five and seven shares.",<>
   {repeat(4,i=><>{path("M"+(210-39*i)+" "+(5+30*i)+"h"+(78*i)+"l39 30H"+(171-39*i)+"Z",blue,[sky,mint,sand,sky][i])}
   {text(210,24+30*i,2*i+1)}</>)}</>)
 case "turn":
  return image("A diagonal splits a right angle into a 37 degree corner and its 53 degree complement.",<>
   {path("M134 12V114H321",blue)}{path("M134 102H146V114",green)}
   {line(134,114,265,15,amber)}{text(165,42,"53°",green)}{text(239,82,"37°",amber)}</>)
 case "butterfly":
  return image("A top area of four and a bottom area of twenty-five give matching side areas of ten.",<>
   {path("M150 9H270L360 123H60Z",blue,sky)}
   {path("M150 9H270L210 41.57Z",amber,sand)}{path("M60 123H360L210 41.57Z",green,mint)}
   {text(210,21,"4")}{text(143,64,"10")}{text(277,64,"10")}{text(210,88,"25")}</>)
 case "translate":
  return image("One extra ticket adds ten dollars. The same booking fee is paid only once.",<>
   {repeat(2,i=><>{repeat(3+i,j=><>{tile(24+76*j,15+57*i,68,40,j===3?mint:sky,j===3?green:blue)}{text(58+76*j,35+57*i,"$10")}</>)}
    {tile(328,15+57*i,64,40,sand,amber)}{text(360,35+57*i,"$6")}</>)}</>)
 case "cycle":
  return image("The cycle restarts at exponent 97. Exponent 100 is the fourth entry.",<>
   {repeat(4,i=><>{text(66+96*i,30,"n = "+(97+i))}{tile(28+i*96,57,76,48,i===3?mint:sky,i===3?green:blue)}
   {text(66+i*96,81,["1st","2nd","3rd","4th"][i])}</>)}</>)
 case "expected":
  return image("Four equally likely payouts after the three-point entry cost.",<>
   {repeat(4,i=><>{text(66+i*96,23,[0,0,2,6][i]+" − 3")}{tile(28+i*96,50,76,50,i===3?mint:sand,i===3?green:amber)}
   {text(66+i*96,75,["−3","−3","−1","+3"][i])}</>)}</>)
 case "estimate":
  return image("A 10 by 15 rectangle and a square can both cover 150 square meters.",<>
   {tile(42,16,95,95,sky,blue,0)}{text(89,64,"150")}
   {tile(226,26,120,80,mint,green,0)}{text(286,66,"150")}{text(206,66,"10")}{text(286,121,"15")}</>)
 case "models":
  return image("A six by nine rectangle becomes seven by eight. Both perimeters are thirty.",<>
   {tile(39,27,108,72,sky,blue,0)}{tile(256,21,96,84,mint,green,0)}
   {text(24,63,"6")}{text(93,116,"9")}{text(241,63,"7")}{text(304,122,"8")}{arrow(179,62,36,0)}</>)
 case "trigRatio":
  return image("Doubling an eight-meter run doubles the rise from six to twelve meters.",<>
   {path("M42 108H102V63Z",blue,sky)}{text(68,123,"8")}{text(117,84,"6")}
   {path("M213 108H333V18Z",green,mint)}{text(273,123,"16")}{text(355,63,"12")}
   {line(273,108,273,63,blue,2,"4 4")}</>)
 case "cevians":
  return image("Two medians meet at P. Triangles APB, APC and BPC each cover one third.",<>
   {path("M210 10L36 115L210 80Z",blue,sky)}{path("M210 10L384 115L210 80Z",amber,sand)}
   {path("M36 115L210 80L384 115Z",green,mint)}
   {line(210,10,210,115,ink,1.5,"4 4")}{line(36,115,297,62.5,ink,1.5,"4 4")}
   {text(156,66,"⅓")}{text(244,57,"⅓")}{text(238,103,"⅓")}{text(22,114,"B")}{text(396,114,"C")}{text(199,66,"P")}</>)
 case "slope":
  return image("At 1.5 and 2.5 seconds the cart is at −0.75 m. First it moves left, then right.",<>
   {repeat(2,i=><g transform={`translate(0 ${58*i})`}>
    {text(44,27,i?"2.5 s":"1.5 s")}{line(90,34,382,34,grid,2)}
    {line(354,26,354,41,ink)}{text(354,50,"0 m",ink,14)}
    {i?arrow(205,22,55,0,green):arrow(175,22,-55,0,amber)}
    {tile(175,9,30,18,i?mint:sand,i?green:amber,4)}{dot(182,30,4,ink)}{dot(198,30,4,ink)}
    {text(190,49,"−0.75 m",ink,14)}
   </g>)}
  </>,122)
 case "flight":
  return image("At each instant the two coins have fallen by exactly the same amount. Both reach the ground together.",<>
   {line(19,111,402,111,ink)}
   {path("M150 15 Q250 15 350 105",blue,"none",2)}
   {repeat(5,i=><>
    {line(63,15+90*(i/4)**2,150+i*50,15+90*(i/4)**2,grid,1.6,"4 4")}
    {dot(63,15+90*(i/4)**2,5,sand,amber)}
    {dot(150+i*50,15+90*(i/4)**2,5,sky,blue)}
   </>)}
   {text(63,128,"Dropped",amber,15)}{text(260,128,"Launched sideways",blue,15)}
  </>,144)
 case "orbit":
  return image("Gravity bends both paths together. The wrench stays beside the astronaut while the cabin falls around them.",<>
   {path("M6 121 Q210 49 414 121",green,mint)}
   {path("M15 65 Q210 −19 405 65",blue,"none",1.8,"5 6")}
   {tile(142,9,136,52,sky,blue,17)}
   {dot(176,28,9,"white",ink)}{path("M163 48 Q176 31 189 48",ink)}
   {path("M228 44 L244 27 M244 27 l-1 -6 M244 27 l6 1",amber,"none",4)}
   {arrow(176,54,0,34,green)}{arrow(238,54,0,34,green)}
   {text(210,107,"Earth",green)}
  </>,125)
 case "watts":
  return image("The same eight joules cover equal areas. Four watts for two seconds equals two watts for four seconds.",<>
   {repeat(2,i=><g transform={`translate(${31+i*206} 0)`}>
    {line(0,12,0,97,ink)}{line(0,97,154,97,ink)}
    {tile(1,i?17:57,i?72:144,i?79:39,i?mint:sky,i?green:blue,1)}
    {text(i?37:73,i?57:77,"8 J",ink,17)}
    {text(76,117,i?"4 W × 2 s":"2 W × 4 s",i?green:blue)}
   </g>)}
  </>)
 case "center":
  return image("After the burst two equal pieces separate. The midpoint of each pair stays on the original dashed arc.",<>
   {path("M22 110 Q202 −58 382 110",blue,"none",2.3,"5 5")}
   {path("M22 110 Q103 34.4 184 26.84",blue)}
   {repeat(4,i=>{
    const t=.45+i*.145,x=22+360*t,y=110-336*t*(1-t),h=i*14
    return <>{line(x,y-h,x,y+h,grid)}{dot(x,y-h,5,amber)}{dot(x,y+h,5,green)}{dot(x,y,4.7,blue)}</>
   })}
   {text(95,18,"Burst",ink)}{arrow(123,18,51,9,ink)}
   {text(209,106,"Center of mass",blue)}{arrow(209,92,25,-42,blue)}
  </>,137)
 case "rod":
  return image("The distance triples. A square with three times the side has nine times the area, the factor that enters rotational inertia.",<>
   {tile(66,67,26,26,sky,blue,2)}
   {repeat(9,i=>tile(252+i%3*26,15+26*Math.floor(i/3),26,26,mint,green,2))}
   {arrow(124,60,85,0,ink)}{text(166,40,"r × 3",ink,16)}
   {text(79,113,"1² = 1",blue,18)}{text(291,113,"3² = 9",green,18)}
  </>)
 case "impact":
  return image("A lump on the rim adds mR². A point on the axis is zero distance from it and adds no rotational inertia.",<>
   {repeat(2,i=><g transform={`translate(${103+210*i} 49)`}>
    {dot(0,0,41,sky,blue)}{dot(0,0,4,ink)}
    {!i&&line(0,0,41,0,ink)}{dot(i?0:41,0,8,sand,amber)}
    {text(0,63,i?"Center · r = 0":"Rim · r = R",ink,16)}
   </g>)}
  </>)
 case "pairs":
  return image("Three hats and two scarves give five possible purchases of one item.",<>
   {repeat(3,i=><g transform={`translate(${33+i*70} 18)`}>
    {path("M0 37 Q2 1 21 5 Q39 6 39 37 Z",blue,[sky,mint,sand][i])}
    {tile(-7,32,53,10,"white",blue,5)}
   </g>)}
   {line(238,9,238,88)}
   {repeat(2,i=><g transform={`translate(${279+i*68} 14)`}>
    {path("M0 0 H31 V14 H23 V51 H8 V14 H0 Z",amber,i?sand:"#f7ccbd")}
    {line(9,41,22,41,amber)}{line(9,46,22,46,amber)}
   </g>)}
   {text(127,86,"3 hats",blue)}{text(329,86,"2 scarves",amber)}
  </>,106)
 case "zero":
  return image("The leading zero in 024 disappears. A zero at the end of 240 holds the ones place.",<>
   {repeat(2,i=><g transform={`translate(${38+i*205} 10)`}>
    {repeat(3,j=><>
     {tile(j*48,0,42,49,(i?j===2:j===0)?sand:sky,(i?j===2:j===0)?amber:blue)}
     {text(j*48+21,24,(i?"240":"024")[j],ink,23)}
    </>)}
    {text(69,74,i?"240 · three digits":"24 · two digits",i?green:amber)}
   </g>)}
  </>,107)
 case "exclude":
  return image("In a simpler three-letter code using A and B, excluding codes with no A keeps both the one-A and many-A groups.",<>
   {repeat(3,i=><g transform={`translate(${13+i*136} 0)`}>
    {text(59,16,["No A","One A","More than one"][i],i?green:amber,15)}
    {tile(0,32,118,84,i?mint:sand,i?green:amber)}
    {["BBB","ABB BAB BBA","AAB ABA BAA AAA"][i].split(" ").map((word,j)=><g key={j}>{text(59,46+j*18,word,ink,15)}</g>)}
    {!i&&line(32,46,86,46,amber,2.6)}
   </g>)}
  </>)
 case "three":
  return image("One student in all three clubs appears in three individual counts and three pair counts. A final addition counts that student once.",<>
   {repeat(3,i=><>
    {tile(27+i*53,10,46,44,sky,blue)}{text(50+i*53,33,["A","M","D"][i],blue)}
    {tile(235+i*53,10,46,44,sand,amber)}{text(258+i*53,33,["AM","AD","MD"][i],amber)}
   </>)}
   {text(210,31,"−",ink,24)}
   {text(103,78,"3 lists",blue)}{text(311,78,"3 overlaps",amber)}
   {text(210,111,"3 − 3 = 0",ink,22)}
  </>)
 case "reverse":
  return image("Reversal changes a two-digit number by a multiple of 9. The increase 25 falls between 18 and 27.",<>
   {line(22,58,398,58,ink)}
   {repeat(5,i=><>{line(30+i*90,50,30+i*90,66,blue)}{text(30+i*90,82,9*i,blue,17)}</>)}
   {dot(280,58,5,amber)}{text(280,17,"25",amber,18)}{arrow(280,31,0,17,amber)}
  </>,100)
 case "tank":
  return image("Equal flows in opposite directions leave the level at one half.",<>
   {tile(144,51,132,47,sky,"none",0)}{path("M144 5 V98 H276 V5",ink)}
   {line(144,51,276,51,blue)}{text(210,74,"½",blue,22)}
   {arrow(35,51,88,0,green)}{text(79,30,"+⅙ per hour",green,15)}
   {arrow(297,51,88,0,amber)}{text(341,30,"−⅙ per hour",amber,15)}
  </>,112)
 case "sector":
  return image("Doubling the radius doubles both dimensions of the enclosing square. The same quarter-circle fraction fills each square.",<>
   {repeat(2,i=><g transform={`translate(${70+i*180} 93)`}>
    {tile(0,-42*(i+1),42*(i+1),42*(i+1),"none",grid,1)}
    {path(`M0 0 v-${42*(i+1)} a${42*(i+1)} ${42*(i+1)} 0 0 1 ${42*(i+1)} ${42*(i+1)} Z`,blue,sky)}
    {i===1&&<>{line(42,0,42,-84,blue,1.3,"4 4")}{line(0,-42,84,-42,blue,1.3,"4 4")}</>}
    {text(21*(i+1),20,i?"2r · area 4A":"r · area A")}
   </g>)}
  </>)

 case "array":
  return image("The same 42 beads, rotated one quarter turn. The last orange row becomes the first column.",<>
   {repeat(42,i=><>
    {dot(50+14*(i%7),19+14*Math.floor(i/7),5,i<35?blue:amber)}
    {dot(343-14*Math.floor(i/7),12+14*(i%7),5,i<35?blue:amber)}
   </>)}
   {path("M173 62 Q190 18 235 46 l-11 3 M235 46 l-2 -11",green)}
   {text(92,117,"6 × 7",ink,19)}{text(308,117,"7 × 6",ink,19)}
  </>,136)
 case "order":
  return image("Two single dots and three groups of five make 17. Counting two more groups of five instead makes 25.",<>
   {repeat(2,i=><g transform={`translate(${23+i*210} 0)`}>
    {repeat(5,j=><>
     {tile(32*j,8,28,(!i&&j<2)?20:84,j<2?sand:sky,j<2?amber:blue)}
     {repeat(!i&&j<2?1:5,k=>dot(14+32*j,18+16*k,4.5,j<2?amber:blue))}
    </>)}
    {text(78,114,i?"(2 + 3) × 5 = 25":"2 + 3 × 5 = 17",ink,16)}
   </g>)}
  </>)
 case "divideDecimal":
  return image("Each pair of half-liter bottles holds a liter. Three pairs make three liters.",<>
   {repeat(3,i=><g transform={`translate(${41+i*130} 4)`}>
    {repeat(2,j=><g transform={`translate(${j*45} 0)`}>
     {path("M11 6 H26 V13 L35 23 V64 Q35 69 30 69 H7 Q2 69 2 64 V23 L11 13 Z",blue,sky)}
     {tile(10,2,17,5,blue,blue,1)}{text(18,43,"½",blue,21)}
    </g>)}
    {path("M0 76 V82 H82 V76",ink)}{text(41,99,"1 L",ink,16)}
   </g>)}
  </>,121)
 case "divideFrac":
  return image("A half cup fills exactly two of four equal sections of a one-cup measure.",<>
   {repeat(4,i=><>
    {tile(49+i*81,14,80,45,i<2?mint:"white",i<2?green:grid,2)}
    {text(89+i*81,37,"¼",i<2?green:ink,19)}
   </>)}
   {path("M49 67 V74 H210 V67",green)}{text(129,93,"½ cup",green,17)}
  </>,111)
 case "change":
  return image("The first change adds 20 dollars. The second removes 24 because it is a fifth of 120. The price ends at 96 dollars.",<>
   {repeat(3,i=><g transform={`translate(2 ${40*i})`}>
    {text(42,25,["Start","+20%","−20%"][i],ink,16)}
    {tile(87,12,[215,258,206.4][i],26,sky,blue,2)}
    {i===1&&tile(302,12,43,26,mint,green,2)}
    {i===2&&<>{tile(293.4,12,51.6,26,sand,amber,2)}{line(295,36,342,14,amber)}</>}
    {text(383,25,["$100","$120","$96"][i],i===1?green:i===2?amber:ink,17)}
   </g>)}
  </>,135)
 case "brackets":
  return image("The outside minus two multiplies both terms. Multiplying minus three by minus two gives positive six.",<>
   {text(136,23,"−2",blue,23)}{text(212,23,"( x",ink,23)}{text(278,23,"− 3 )",amber,23)}
   {arrow(147,41,24,34,blue)}{arrow(215,41,-28,34,ink)}
   {arrow(153,37,119,39,blue)}{arrow(278,41,9,34,amber)}
   {text(178,96,"−2x",blue,23)}{text(282,96,"+ 6",green,23)}
  </>,117)
 case "circle":
  return image("A ten-meter diameter crosses the center. The radius is one half of that length.",<>
   {dot(182,68,57,mint,green)}
   {line(125,68,239,68,ink)}{dot(182,68,4,ink)}
   {line(182,68,239,68,amber,4)}{text(211,51,"5 m",amber)}
   {path("M125 78 V92 H239 V78",ink, "none",1.4)}
   {line(239,92,275,92,ink,1.4)}{text(303,92,"10 m",ink)}
  </>,137)
 default:return null
 }
}
