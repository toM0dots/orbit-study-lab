/** @jsx localize */
import {localize} from "./zh/i18n.js"
import {labs} from "./junior/models.js"
import Board from "./paths/Boards"
import React from "react"
const ink="#143956",blue="#2865ab",green="#087359",orange="#b55515",pale="#d5e9fb"
const rep=(n,fn)=>Array.from({length:n},(_,i)=><g key={i}>{fn(i)}</g>)
const txt=(x,y,t,c=ink,s=16)=><text x={x} y={y} textAnchor="middle" dominantBaseline="central" fontSize={s} fill={c}>{t}</text>
const line=(x1,y1,x2,y2,stroke=ink,strokeWidth=2,strokeDasharray)=><line {...{x1,y1,x2,y2,stroke,strokeWidth,strokeDasharray}}/>
const dot=(cx,cy,r,fill)=><circle {...{cx,cy,r,fill}}/>
const rect=(x,y,width,height,fill,rx=5)=><rect {...{x,y,width,height,fill,rx}}/>
const scene=(label,children,h=135)=><svg className="probe-art" role="img" aria-label={label} viewBox={`0 0 380 ${h}`} strokeLinejoin="round" strokeLinecap="round">{children}</svg>
// The diagrams belong to specific authored questions and appear only as a hint
// or during feedback. A changed question must never silently inherit the visual.
export default function ProbePicture({topic}){
 if(labs[topic])return <Board cls="probe-art" data={[topic,7]} desc={labs[topic].make(7)[0][0]}/>
 switch(topic){
 case "pairs":return scene("Each row is a wrap and each column is a drink. Each dot is a different lunch.",<>
  {rep(3,j=>txt(152+75*j,14,"Drink "+(j+1),ink,15))}
  {rep(4,i=><g transform={`translate(0 ${40+i*28})`}>
   {txt(67,0,"Wrap "+(i+1),ink,15)}{rect(114,-12,226,24,i===0?pale:"#edf3f9")}
   {rep(3,j=>dot(152+75*j,0,7,[blue,orange,green][j]))}
  </g>)}
 </>,145)
 case "signed":return scene("A path goes from zero to five then retraces two meters.",<>
  {line(39,92,339,92)}
  {rep(6,i=><>{line(39+i*60,92,39+i*60,100)}{txt(39+i*60,116,i)}</>)}
  <path d="M39 33 H339 l-9 -6 m9 6 l-9 6" fill="none" stroke={blue} strokeWidth="3"/>
  <path d="M339 62 H219 l9 -6 m-9 6 l9 6" fill="none" stroke={orange} strokeWidth="3"/>
  {line(219,62,219,92,green,2,"3 4")}{txt(180,14,"5 m east",blue)}{txt(275,48,"2 m west",orange)}
  {txt(71,74,"Start")}{dot(39,92,5,blue)}{dot(219,92,5,green)}
 </>)
 case "slope":return scene("The line drops by six meters over three seconds. Compare vertical change with elapsed time.",<>
  {line(63,9,63,108)}{line(63,108,346,108)}
  {line(63,17,309,95,blue,3)}{dot(63,17,5,blue)}{dot(309,95,5,blue)}
  {txt(33,18,"7 m")}{txt(33,94,"1 m")}
  {line(63,95,309,95,green,2,"4 4")}{line(309,17,309,95,orange,2,"4 4")}
  {txt(185,84,"3 seconds",green)}{txt(337,49,"−6 m",orange)}{txt(62,124,"0 s")}{txt(310,124,"3 s")}
 </>,141)
 case "array":return scene("Four rows of five stars.",<>
  {rep(20,i=><g transform={`translate(${103+42*(i%5)} ${19+32*Math.floor(i/5)})`}>
    <path d="M0 -13 L4 -4 L13 -4 L6 3 L8 12 L0 7 L-8 12 L-6 3 L-13 -4 L-4 -4 Z" fill={i<5?orange:blue}/>
  </g>)}
 </>)
 case "order":return scene("Two loose beads are beside three packs, each containing five beads.",<>
  {rep(2,i=>dot(35+i*26,60,9,orange))}
  {rep(3,i=><g transform={`translate(${93+i*91} 20)`}>
    {rect(0,0,78,77,pale,9)}{rep(5,j=>dot([19,59,39,19,59][j],[18,18,38,59,59][j],7,blue))}
  </g>)}
 </>,116)
 case "round":return scene("A ribbon from 3.7 to 3.8 divided into ten equal parts. A pin is eight divisions from the left.",<>
  {rect(30,44,320,10,pale)}{rep(11,i=>line(30+i*32,44,30+i*32,i%5?58:65,ink))}
  {txt(30,83,"3.7")}{txt(190,83,"3.75")}{txt(350,83,"3.8")}
  {txt(286,15,"3.78",orange)}{dot(286,47,6,orange)}{line(286,29,286,48,orange,3)}
 </>,105)
 case "parts":return scene("The bar has six parts. One third takes two pieces. One sixth takes another.",<>
  {rep(6,i=>rect(27+55*i,22,51,54,i<2?blue:i===2?orange:pale))}
  {txt(81,95,"⅓",blue,21)}{txt(163,95,"⅙",orange,21)}
 </>,114)
 case "percent":return scene("Forty buttons in four equal groups, one of the four green.",<>
  {rep(4,i=><g transform={`translate(${17+i*88} 12)`}>
   {rect(0,0,82,101,i?"#edf3fa":"#ddf4ec",8)}
   {rep(10,j=>dot(17+12*(j%5),32+36*Math.floor(j/5),5,i?blue:green))}
  </g>)}
 </>,125)
 case "change":return scene("Twenty dollars is four equal five-dollar pieces. A fifth piece shows the increase.",<>
  {rep(4,i=>rect(32+i*62,15,59,30,blue))}{rep(5,i=>rect(32+i*62,59,59,30,i===4?orange:blue))}
  {txt(153,30,"$20 at the start","white")}{txt(310,74,"+$5","white")}
 </>,105)
 case "triangle":return scene("A diagonal separates a rectangle into two equal triangles.",<>
  {rect(61,9,256,96,pale,0)}
  <path d="M61 9 L317 105 H61 Z" fill={blue}/>
  {txt(189,123,"8 cm")}{txt(34,57,"3 cm")}
 </>,141)
 default:return null
 }
}
