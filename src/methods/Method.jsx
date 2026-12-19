import React,{useState} from "react"
import amc from "./amc"
import basic from "./basic"
import geometry from "./geometry"
import {moves,givens} from "../steps.js"
import {data} from "../zh/catalog.js"
import Steps from "./Steps"

export const methods={...amc,...basic,...geometry}
export default function Method({l,action,context,save}){
 const [step,set]=useState(save.current?.step||0)
 const [name,principle,...rest]=methods[l.topic][l.zh?"zh":"en"]
 const actions=rest.slice(0,3),check=rest[3]
 const work=(l.work||moves[l.topic]).slice(0,3)
 const giv=!["array","pairs"].includes(l.topic)&&givens[l.topic]&&(l.zh?data[l.topic]:givens[l.topic])
 const intro=l.zh?"解题思路":"Method"
 const text=[name,principle,actions[step],work[step],step===2&&check].filter(Boolean)
  .map(s=>/[.。？！?!]$/.test(s)?s:s+(l.zh?"。":".")).join(" ")
 const observe=[l.story.insight,actions[step],work[step],step===2&&check].filter(Boolean).join("\n")
 context.current={discovery:"method",observation:observe,problem:{question:l.story.hook,hint:principle,explain:text}}
 return <>
 <p className="lead-question">{l.story.hook}</p>
 <section className="method-stage" aria-label={intro}>
 <div className="method-figure">
 <Steps l={l} step={step} desc={actions[step]+" · "+work[step]}/>
 {giv&&<p className="method-given">{giv}</p>}
 </div>
 <div className="method-info">
 <h2>{name}</h2><p>{principle}</p>
 <ol>{actions.map((word,i)=><li key={word}>
 <button aria-pressed={step===i} onClick={()=>{save.current={step:i};set(i)}}>
 <span className="step-number">{i+1}</span><span>{word}</span></button>
 </li>)}</ol>
 <div className="step-result" aria-live="polite">
 <p>{work[step]}</p>
 {step===2&&<p className="method-check">{check}</p>}
 </div>
 </div>
 </section>
 {action(text)}
 </>
}
