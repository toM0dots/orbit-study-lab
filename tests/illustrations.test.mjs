import {test} from 'node:test'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {writeFileSync} from 'node:fs'
import {renderToStaticMarkup} from 'react-dom/server'
import {createElement} from 'react'
import katex from 'katex'
import {classes} from '../src/classroom.js'

test("Every class has a valid equation and a renderable figure", async()=>{
 const compiled=await build({entryPoints:["src/Pictures.jsx"],bundle:true,write:false,platform:"node",mainFields:["module","main"],format:"esm",external:["react"],outdir:"tests",jsx:"transform"})
 const script=compiled.outputFiles[0].text.replaceAll('from "react"','from "'+import.meta.resolve('react')+'"')
 const {Pictures}=await import("data:text/javascript;base64,"+Buffer.from(script).toString('base64'))
 const pages=classes.map(c=>c.items.map(l=>{
  const markup=renderToStaticMarkup(createElement(Pictures,{l,focus:-1}))
  assert.match(markup,/<svg/)
  assert.doesNotMatch(markup,/NaN|undefined/)
  assert.ok(katex.renderToString(l.tex,{throwOnError:true}))
  if(l.steps)for(const i of [1,3])assert(katex.renderToString(l.steps[i],{throwOnError:true}))
  return markup
 }))
 if(process.env.ORBIT_GALLERY)writeFileSync(process.env.ORBIT_GALLERY,'<!doctype html><meta charset=utf-8><style>body{margin:0;display:grid;grid-template-columns:repeat(4,1fr)}figure{margin:0;border:1px solid #ddd}svg{display:block;width:100%;height:auto}.throw-frame{position:relative}.throw{width:100%}.throw-frame svg{position:absolute;inset:0}.ink-label{font-size:46px}</style>'+pages.flat().join(""))
})

