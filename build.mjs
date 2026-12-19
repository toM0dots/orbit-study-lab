import {build} from "esbuild"
import fs from 'node:fs'
import {createHash} from 'node:crypto'
import {gunzipSync,gzipSync} from 'node:zlib'
const to="dist/"
fs.mkdirSync(to,{recursive:true})
for(const folder of ["reading","models","junior"])fs.rmSync(to+folder,{recursive:true,force:true})
fs.cpSync("public",to,{recursive:true,filter:file=>!["public/reading","public/models","public/junior"].includes(file)})
// This optional public link is the only account setting in a static build.
if(process.env.ORBIT_FAMILY_URL){
 const url=new URL(process.env.ORBIT_FAMILY_URL)
 if(url.protocol!=="https:"||url.href!==url.origin+"/")throw Error("ORBIT_FAMILY_URL must be a public HTTPS origin")
 const page=to+"index.html"
 fs.writeFileSync(page,fs.readFileSync(page,"utf8").replace("<head>",'<head><meta name="orbit-family-url" content="'+url.origin+'">'))
}
function cp(from,dest){fs.cpSync("node_modules/"+from,to+dest,{recursive:true})}
cp("@wllama/wllama/esm/single-thread/wllama.wasm","cpu.wasm")
cp("katex/dist/katex.min.css","math/katex.min.css")
cp("katex/dist/fonts","math/fonts")
for(const folder of ["standard_fonts","cmaps","wasm"])cp("pdfjs-dist/"+folder,"pdf/"+folder)
cp("pdfjs-dist/legacy/build/pdf.worker.min.mjs","pdf/pdf.worker.min.mjs")
cp("tesseract.js/dist/worker.min.js","ocr/worker.min.js")
cp("tesseract.js/dist/worker.min.js.LICENSE.txt","ocr/worker.min.js.LICENSE.txt")
cp("tesseract.js-core/tesseract-core-lstm.wasm.js","ocr/tesseract-core-lstm.wasm.js")
fs.writeFileSync(to+"ocr/eng.traineddata",gunzipSync(fs.readFileSync("node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz")))
fs.writeFileSync(to+"speech.bin",gzipSync(fs.readFileSync("node_modules/@echogarden/flite-wasi/flite.wasm")))
await build({entryPoints:["src/speech.js"],outfile:to+"speech.js",minify:true,bundle:true,format:"iife",target:"es2020"})
cp("onnxruntime-web/dist/ort-wasm-simd-threaded.wasm","ear.wasm")
cp("onnxruntime-web/dist/ort-wasm-simd-threaded.mjs","ear.mjs")
await build({entryPoints:["src/hear.js"],alias:{"onnxruntime-web":"onnxruntime-web/wasm"},outfile:to+"hear.js",minify:true,bundle:true,format:"esm",target:["safari16.4","chrome117","firefox120"],legalComments:"eof"})
const info=JSON.parse(fs.readFileSync("package-lock.json")).packages
let notes=["Orbit • Third-party notices\n\nOn-device speech recognition uses the optional Whisper tiny.en model downloaded from https://huggingface.co/Xenova/whisper-tiny.en (see https://github.com/openai/whisper for the original project).\n\nThe optional compact model is https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct-GGUF. The optional Qwen 2.5 1.5B Instruct model is downloaded separately from mlc-ai on Hugging Face. Review its model card and applicable terms at https://huggingface.co/Qwen/Qwen2.5-1.5B-Instruct and https://github.com/mlc-ai/web-llm . The optional WebGPU download for DeepSeek R1 Distill Qwen 7B uses the MLC model from Hugging Face. See https://huggingface.co/deepseek-ai/DeepSeek-R1-Distill-Qwen-7B and https://github.com/mlc-ai/web-llm for model information and terms.\nOCR language data from https://github.com/tesseract-ocr/tessdata_best (Apache-2.0). KaTeX fonts are distributed under the SIL Open Font License. See https://github.com/KaTeX/KaTeX/tree/main/fonts . Additional component notices are in pdf/ and ocr/."]
for(const [dir,record] of Object.entries(info)){
 if(!dir||record.dev||!fs.existsSync(dir)||dir.includes("@napi"))continue
 notes.push(dir.replace("node_modules/","")+" "+record.version+"  "+(record.license||""))
 for(const name of fs.readdirSync(dir).filter(s=>/^(licen[sc]e|notice|copying)(?:$|[-.])/i.test(s)))if(fs.statSync(dir+"/"+name).isFile())notes.push(fs.readFileSync(dir+"/"+name,"utf8"))
}
fs.writeFileSync(to+"notices.txt",notes.join("\n\n"))
const out=await build({external:["./plates/*"],entryPoints:["src/App.jsx","src/inference.js"],bundle:true,splitting:true,outdir:to,minify:true,format:"esm",target:["safari16.4","chrome117","firefox120"],define:{"process.env.NODE_ENV":'"production"'},legalComments:"eof",chunkNames:"part-[hash]",metafile:true})
const keep=new Set(Object.keys(out.metafile.outputs))
for(let file of fs.readdirSync(to))if(file.startsWith("part-")&&!keep.has(to+file))fs.rmSync(to+file)
// A returning browser can otherwise keep the previous entry point after deploy.
const html=fs.readFileSync(to+"index.html","utf8").replace(/"\.\/(App\.(?:css|js))"/g,(_,asset)=>{
 const digest=createHash("sha256").update(fs.readFileSync(to+asset)).digest("hex").slice(0,16)
 return '"./'+asset+'?v='+digest+'"'
})
fs.writeFileSync(to+"index.html",html)
console.log("Built Orbit",keep.size,"bundles")
