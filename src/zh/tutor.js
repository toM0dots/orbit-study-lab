import {juniorTopic} from "../junior/outline.js"
import {modelInfo} from "../geometry/outline.js"

const norm=s=>s.normalize("NFKC").toLowerCase().replace(/[。！？，,?!\s]/g,"").replace(/\.$/,"").replace(/[−–]/g,"-")
export function checkTurn(turn,raw){
 const s=norm(raw)
 const exact=turn.choices.findIndex(x=>norm(x)===s)
 if(exact>=0)return exact===turn.right
 if(/^(选|我选|答案是)?[ab甲乙]$/i.test(s))return (/[a甲]$/i.test(s)?0:1)===turn.right
 if(/提示|线索|不知道|帮帮我|不会|hint/.test(s))return "hint"
 return null
}
export function chineseNote(l,s){
 if(!s?.last)return "先试一道小题，看看卡在哪一步。"
 if(s.last.guessed)return "你说上次是猜的。换一道题，看看能不能说清原因。"
 if(s.last.step!==undefined&&s.last.step!==null)return (s.last.step?"拆开后这一步做对了。":"下次先检查这一步。")+l.small[3]
 if(s.issue==="probe")return l.probe.misconception
 if(s.separate&&s.attention)return "单独判断时你做对了。再看看从题意到列式的这一步。"
 if(s.mode==="supported")return "上次看过提示后做对了。这次试着独立完成。"
 if(s.mode==="clue")return "上次你用了一条提示。我们可以先试一个更简单的例子。"
 if(s.mode==="ready"||s.mode==="checking")return "上次你独立做对了。换一个情境，还能用同样的思路吗？"
 return (s.misses>1?"有两道题需要再试。":"我们一起看看这一步。")+l.small[3]
}
function relevant(q,l,course){
 const pool=course?.items.filter(x=>x.zh)||[l]
 const direct=pool.find(x=>q.includes(x.title)||q.toLowerCase().includes(x.enTitle.toLowerCase())||modelInfo[x.topic]&&q.includes(modelInfo[x.topic].cn))
 if(direct)return direct
 if(l.courseId==="middle-physics"){
  const found=pool.find(x=>x.topic===juniorTopic(q))
  if(found)return found
 }
 const words=Array.from(new Set(q.match(/[\u4e00-\u9fff]+/g)?.flatMap(w=>Array.from(w.slice(1),(_,i)=>w.slice(i,i+2)))||[]))
 const score=x=>words.reduce((n,w)=>n+(x.title.includes(w)?5:x.story.insight.includes(w)?1:0),x===l?4:0)
 return pool.reduce((a,b)=>score(b)>score(a)?b:a,l)
}
export function chineseReply(q,l,course,context={}){
 const result=(text,target=l,action)=>({text,id:target.id,grounded:true,...action&&{action}})
 if(/^(你好|嗨|hi|hello)/i.test(q))return result("你好！我们一起看图。"+l.turns[0].prompt)
 if(/想休息|不想学|没动力|好累|feel like studying/.test(q))return result("可以先休息。想继续时，做一道小题就好。")
 if(/再来一题|做题|来道题|做练习|练习题|^practice$/i.test(q))return result("换个情境再试一次。",l,"practice")
 if(/卡片|闪卡|flashcard/i.test(q))return result("用记忆卡回想一下。",l,"cards")
 const item=context.problem
 const current=item?.problem||item||context.turn
 const show=/解答|步骤|过程|答案|怎么做|怎么解|完整|solution|answer|steps/i.test(q)
 const clue=/提示|卡住|线索|不会|不懂|错|哪里|起步|第一步|hint|where|stuck/i.test(q)
 if(item?.repair&&(clue||show||/为什么/.test(q))){
  const {bad,lines,reason}=item.repair
  return result(show?"第 "+(bad+1)+" 行应为「"+lines[bad]+"」。"+reason:l.story.insight)
 }
 if(current&&(show||clue||/这道|这题|为什么|why/i.test(q))){
  if(show)return result([current.answer!=null?"答案是 "+current.answer+"。":"",current.explain||l.example].join(""))
  return result(context.incorrect||clue?current.hint||l.story.insight:current.explain||l.idea)
 }
 const target=relevant(q,l,course)
 const turn=target.turns.find(t=>q.includes(t.prompt))
 const prefix=target===l?"":"「"+target.title+"」"
 const text=turn?turn.explain:show||/例子|举例|例题|example|推导/.test(q)?target.work.slice(0,3).join("\n"):
  /延伸|还能|应用|生活/.test(q)?target.story.bridge:
  clue?target.turns[0].hint:target.story.insight+"\n"+target.turns[0].explain
 return result(prefix+text,target)
}
