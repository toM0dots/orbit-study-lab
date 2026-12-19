import {packs} from "./catalog.js"

const parts=s=>String(s).replace("−","-").split("/").map(Number)
function choices(answer,trap){
 const [num,den=1]=parts(answer)
 const values=new Map()
 function add(s){
  const [n,d=1]=parts(s)
  const key=(n/d).toPrecision(12)
  if(d&&Number.isFinite(n/d)&&!values.has(key))values.set(key,String(s))
 }
 add(answer);add(trap)
 for(let i=1;values.size<5&&i<=12;i++){
  for(const x of [num-i,num+i]){
   if(num>=0&&x<0)continue
   if(den>1&&num<den&&x>den)continue
   add(den===1?+x.toFixed(6):x===0?0:x===den?1:x+"/"+den)
  }
 }
 for(let d=2;values.size<5;d++)add("1/"+d)
 return Array.from(values.values()).slice(0,5)
}
export function exercise(l,a,hard=false){
 const [question,value,hint,explain,wrong]=packs[l.courseId][l.topic].make(a,hard)
 const answer=String(value).replace("−","-")
 const fraction=answer.includes("/")
 const picture=l.courseId==="geometry-models"||l.courseId==="middle-physics"?[l.topic,a,hard]:undefined
 return {zh:true,question,answer,hint,explain,exact:true,numeric:!fraction,fraction,picture,
  patterns:!fraction&&Number.isFinite(+wrong)?[[+wrong,l.topic]]:[],wrong}
}
export function chineseProblem(l,n,mode,rng,shuffle){
 if(mode==="recall"){
  const t=l.turns[n%l.turns.length]
  return {zh:true,question:t.prompt,answer:t.choices[t.right],options:shuffle(t.choices,rng),hint:t.hint,explain:t.explain,illustrated:n%3<2}
 }
 const values=[3,6,8,9,10,11,12,13,14,15]
 const p=exercise(l,values[Math.floor(rng()*values.length)],mode==="challenge"||mode==="stretch")
 if(l.courseId==="amc-8")return {...p,options:shuffle(choices(p.answer,p.wrong),rng),fraction:false,numeric:false}
 return p
}
