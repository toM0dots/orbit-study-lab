import React,{createContext,useContext} from "react"
import {translate,chart} from "./ui.js"
export const Locale=createContext(false)
const attributes=["aria-label","aria-valuetext","title","alt","placeholder"]
const tags=new Map()
// Only presentation strings are localized. Control values, answer keys, event
// handlers, SVG geometry and React refs pass through unchanged. Cache by tag
// so a changed label does not unmount the input it describes.
export function localize(type,props,...children){
 if(type!==React.Fragment&&(typeof type!=="string"||/^(path|circle|rect|g|line|polygon|polyline|defs|ellipse|stop|linearGradient|use)$/.test(type)))
  return React.createElement(type,props,...children)
 if(!tags.has(type)){
  function Label(props){
   const zh=useContext(Locale)
   if(!zh||props.lang==="en"||props.translate==="no"||props.className==="user")return React.createElement(type,props)
   const tr=x=>type==="text"||type==="tspan"?chart(translate(x)):translate(x)
   const out={...props}
   for(const key of attributes)if(typeof out[key]==="string")out[key]=translate(out[key])
   if(typeof out.children==="string")out.children=tr(out.children)
   else if(Array.isArray(out.children))out.children=out.children.map(x=>typeof x==="string"?tr(x):x)
   return React.createElement(type,out)
  }
  tags.set(type,Label)
 }
 return React.createElement(tags.get(type),props,...children)
}
