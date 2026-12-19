// Make a desktop browser edition. No host metadata, login, server or npm at runtime.
import fs from 'node:fs'
import {resolve} from 'node:path'
import {build} from 'esbuild'
const output=process.argv[2]
if(!output||fs.existsSync(output))throw Error("Provide a new output path")
fs.mkdirSync(output,{recursive:true})
const base=resolve(output)
for(const file of ["orbit.svg","math","plates","narration","samples","notices.txt"])fs.cpSync("dist/"+file,base+"/"+file,{recursive:true})
const opts={bundle:true,format:"iife",target:["safari16.4","chrome117","firefox120"],define:{"process.env.NODE_ENV":'"production"'},legalComments:"eof",minify:true,logLevel:"error"}
await build({...opts,external:["./plates/*"],entryPoints:["src/App.jsx"],outfile:base+"/study.js"})
const boot=await build({...opts,entryPoints:["src/inference.js"],format:"esm",write:false})
const files={
 hear:"dist/hear.js",ear:"dist/ear.wasm",earJs:"dist/ear.mjs",cpu:"dist/cpu.wasm",voice:"dist/speech.bin",speech:"dist/speech.js",pdf:"dist/pdf/pdf.worker.min.mjs",
 ocr:"dist/ocr/worker.min.js",ocrCore:"dist/ocr/tesseract-core-lstm.wasm.js",
 eng:"node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz"
}
const all=Object.fromEntries(Object.entries(files).map(([k,file])=>[k,fs.readFileSync(file).toString("base64")]))
// Tesseract 7 expects raw language data for loading, then its code for initialization.
const languageInit='self.addEventListener("message",e=>{if(e.data?.action==="initialize")e.data.payload.langs="eng"});\n'
all.ocr=Buffer.concat([Buffer.from(languageInit),fs.readFileSync(files.ocr)]).toString("base64")
all.inference=Buffer.from(boot.outputFiles[0].contents).toString("base64")
function embedded(entries){
 const memo={}
 const bytes=key=>{
  const binary=atob(entries[key]),a=new Uint8Array(binary.length)
  for(let i=0;i<binary.length;i++)a[i]=binary.charCodeAt(i)
  return a
 }
 function worker(key){
  return memo[key]??=URL.createObjectURL(new Blob([bytes(key)],{type:"text/javascript"}))
 }
 window.orbitPack={worker,bytes}
}
fs.writeFileSync(base+"/embedded.js","("+embedded.toString()+")("+JSON.stringify(all)+");")
let doc=fs.readFileSync("public/index.html","utf8").replace("./App.css","./study.css").replace('<script type="module" src="./App.js"></script>','<script src="./embedded.js"></script><script src="./study.js"></script>')
fs.writeFileSync(base+"/Open-Orbit.html",doc)
fs.copyFileSync("dist/ocr/worker.min.js.LICENSE.txt",base+"/ocr-notices.txt")
const notice=fs.readFileSync(base+"/notices.txt","utf8").replace("Additional component notices are in pdf/ and ocr/.","See also ocr-notices.txt.")
fs.writeFileSync(base+"/notices.txt",notice)
console.log("Created",base)
