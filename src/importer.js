import {unzipSync, gunzipSync, strFromU8} from 'fflate'
import {segmentText,buildLesson} from './engine.js'
function xml(buf){
 let s=strFromU8(buf)
 if(s.includes("<!DOCTYPE")||s.includes("<!ENTITY"))throw Error("Use a plain Office document or export a PDF.")
 const doc=new DOMParser().parseFromString(s,"application/xml")
 if(doc.getElementsByTagName("parsererror").length)throw Error("The Office file has an unreadable page. Export it to PDF and try again.")
 return doc
}
const els=(node,tag)=>Array.from(node.getElementsByTagNameNS("*",tag))
export function office(buf,type){
 let size=0,visualBytes=0
 const data=unzipSync(buf,{filter(e){
  if(type==="pptx"&&/^ppt\/(?:slides\/_rels\/slide\d+\.xml\.rels|media\/[^/]+\.(?:jpe?g|png|webp))$/i.test(e.name)){
   if(e.originalSize>8000000||visualBytes+e.originalSize>32000000)return false
   visualBytes+=e.originalSize
   return true
  }
  if(!/^(?:ppt\/(?:slides\/slide\d+\.xml|presentation\.xml|_rels\/presentation\.xml\.rels)|word\/document\.xml)$/.test(e.name))return false
  size+=e.originalSize
  if(e.originalSize>8000000||size>24000000)throw Error("This file expands to too much text. Split it and try again.")
  return true
 }})
 const extract=bytes=>els(xml(bytes),"p").map(p=>els(p,"t").map(r=>r.textContent).join("").trim()).filter(Boolean).join("\n")
 if(type==="docx"){
  if(!data['word/document.xml']) throw Error("This DOCX has no readable body.")
  return sectionPages(extract(data['word/document.xml']))
 }
 let files=Object.keys(data).filter(k=>/^ppt\/slides\/slide\d+\.xml$/.test(k)).sort((a,b)=>a.localeCompare(b,"en",{numeric:true}))
 if(data['ppt/presentation.xml']&&data['ppt/_rels/presentation.xml.rels']){
  const refs=new Map(els(xml(data['ppt/_rels/presentation.xml.rels']),"Relationship").map(r=>[r.getAttribute("Id"),r.getAttribute("Target")]))
  const order=els(xml(data['ppt/presentation.xml']),"sldId").map(a=>refs.get(a.getAttribute("r:id"))).filter(Boolean).map(k=>k.startsWith("/")?k.slice(1):"ppt/"+k).filter(k=>files.includes(k))
  if(order.length)files=order
 }
 if(files.length>180)throw Error("Import up to 180 slides at a time.")
 // Select the largest embedded raster picture by its displayed area.
 // A linked URL from the document is never requested.
 return files.map((file,i)=>{
  const page={text:extract(data[file]),unit:"Slide",page:i+1}
  const relationships=data[file.replace("slides/","slides/_rels/")+".rels"]
  if(!relationships)return page
  const refs=els(xml(relationships),"Relationship")
  const images=els(xml(data[file]),"pic").map(pic=>{
   const embed=els(pic,"blip")[0]?.getAttribute("r:embed")
   const rel=refs.find(n=>embed&&n.getAttribute("Id")===embed&&n.getAttribute("TargetMode")!=="External")
   const path=rel?.getAttribute("Target")
   if(!path||!/^(\.\.\/|\/ppt\/)media\/[^/]+\.(png|jpe?g|webp)$/i.test(path))return
   const bytes=data[path.replace(/^\.\.\//,"ppt/").replace(/^\//,"")]
   if(!bytes)return
   const ext=els(pic,"ext").find(e=>e.hasAttribute("cx"))
   const area=ext?Number(ext.getAttribute("cx"))*Number(ext.getAttribute("cy")):bytes.length
   const mime=/\.png$/i.test(path)?"image/png":/\.webp$/i.test(path)?"image/webp":"image/jpeg"
   return {bytes,mime,area}
  }).filter(Boolean).sort((a,b)=>b.area-a.area)
  if(images.length)page.embedded=new Blob([images[0].bytes],{type:images[0].mime})
  return page
 })
}
export const sectionPages=t=>segmentText(t).map((text,i)=>({page:i+1,text,unit:"Section"}))
let reader=null
async function recognize(image,progress){
 if(!reader){
  progress("Preparing English text recognition…")
  const {default:{createWorker}}=await import("tesseract.js")
  const root=new URL("./ocr/",document.baseURI).href
  const kit=window.orbitPack
  const lang=kit?[{code:"eng",data:gunzipSync(kit.bytes("eng"))} ]:"eng"
  let timer
  const timeout=new Promise((_,fail)=>{timer=setTimeout(()=>fail(Error("Text recognition couldn’t start. Reopen the app or paste the scan text.")),45000)})
  const init=new Promise((ok,fail)=>createWorker(lang,1,{workerPath:kit?.worker("ocr")||root+"worker.min.js",workerBlobURL:false,corePath:kit?kit.worker("ocrCore")+"#core.js":root+"tesseract-core-lstm.wasm.js",langPath:root,gzip:false,cacheMethod:kit?"none":"write",errorHandler:()=>fail(Error("Couldn’t recognize this image. Try a clearer copy or paste its text."))}).then(ok,fail))
  try{reader=await Promise.race([init,timeout])}finally{clearTimeout(timer)}
 }
 const r=await reader.recognize(image)
 return r.data.text
}
// Bound retained previews. Keep originals and microphone data out of storage.
async function thumbnail(image){
 if(typeof document==="undefined")return
 let decoded
 try{
  decoded=image instanceof Blob?await createImageBitmap(image):image
  const {width:w,height:h}=decoded
  if(!w||!h||Math.min(w,h)<38)return
  const ratio=Math.min(1,1080/Math.max(w,h))
  const canvas=document.createElement("canvas")
  canvas.width=Math.max(Math.round(w*ratio),1);canvas.height=Math.max(Math.round(h*ratio),1)
  const ctx=canvas.getContext("2d")
  ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.drawImage(decoded,0,0,canvas.width,canvas.height)
  const pic=await new Promise(ok=>canvas.toBlob(ok,"image/jpeg",.84))
  canvas.width=0
  if(pic?.size&&pic.size<=420000)return pic
 }catch{/* An unreadable picture should not break the text import. */}
 finally{decoded?.close?.()}
}
export async function pdfPages(buf,progress=()=>{},base){
 const lib=await import("pdfjs-dist/legacy/build/pdf.mjs")
 if(typeof document!=="undefined"){
  base=new URL("./pdf/",document.baseURI).href
  lib.GlobalWorkerOptions.workerSrc=window.orbitPack?.worker("pdf")||base+"pdf.worker.min.mjs"
  if(window.orbitPack)base=null
 }
 const job=lib.getDocument({data:buf,isEvalSupported:false,enableXfa:false,maxImageSize:18000000,
   ...(base?{standardFontDataUrl:base+"standard_fonts/",cMapUrl:base+"cmaps/",cMapPacked:true,wasmUrl:base+"wasm/"}:{})})
 try{
  const doc=await job.promise
  if(doc.numPages>150)throw Error("Import up to 150 pages at a time. Split this PDF first.")
  const pages=[]
  let previewBudget=12000000
  for(let i=1;i<=doc.numPages;i++){
   progress("Reading page "+i+" of "+doc.numPages+"…")
   let p=await doc.getPage(i),line="",prev
   for(const item of (await p.getTextContent()).items){
    if(!item.str)continue
    const y=item.transform[5]
    line+=((prev!=null&&Math.abs(y-prev)>Math.max(2,item.height*.55))?"\n":" ")+item.str+(item.hasEOL?"\n":"")
    prev=y
   }
   let ocr=false,preview
   if(line.trim().length<15&&typeof document!=="undefined"){
    ocr=true
    progress("Reading scanned page "+i+" of "+doc.numPages+"…")
    const view=p.getViewport({scale:1})
    const viewport=p.getViewport({scale:Math.min(2.2,2000/Math.max(view.width,view.height))})
    const canvas=document.createElement("canvas")
    canvas.width=viewport.width;canvas.height=viewport.height
    await p.render({canvas,canvasContext:canvas.getContext("2d"),viewport}).promise
    line=await recognize(canvas,progress)
    if(previewBudget>0)preview=await thumbnail(canvas)
    canvas.width=0
   }else if(previewBudget>0&&typeof document!=="undefined"){
    try{
     const ops=await p.getOperatorList()
     const hasArt=ops.fnArray.some(op=>op===lib.OPS.paintImageXObject||op===lib.OPS.paintInlineImageXObject)||ops.fnArray.filter(op=>op===lib.OPS.constructPath).length>10
     if(hasArt){
      const view=p.getViewport({scale:1})
      const viewport=p.getViewport({scale:1080/Math.max(view.width,view.height)})
      const canvas=document.createElement("canvas")
      canvas.width=viewport.width;canvas.height=viewport.height
      await p.render({canvas,canvasContext:canvas.getContext("2d"),viewport}).promise
      preview=await thumbnail(canvas)
      canvas.width=0
     }
    }catch{/* Text remains usable even if the page preview fails. */}
   }
   if(preview)previewBudget-=preview.size
   pages.push({preview,page:i,text:line.replace(/ *\n+ */g,"\n").trim(),unit:"Page",ocr})
   p.cleanup()
  }
  return pages
 }finally{await job.destroy()}
}
export const supported=".pdf,.pptx,.docx,.txt,.md,.png,.jpg,.jpeg,.webp"
export async function readMaterials(files,note,progress){
 let items=[],skipped=0,previewBudget=12000000
 try{
  if(files.length>10)throw Error("Choose up to 10 files at once.")
  const add=(pages,name)=>{
   for(const p of pages){
    const lesson=buildLesson(p,name,crypto.randomUUID())
    if(lesson&&p.preview?.size<=previewBudget){lesson.image=p.preview;previewBudget-=p.preview.size}
    if(lesson)items.push(lesson);else skipped++
   }
   if(items.length>200||items.reduce((s,r)=>s+r.text.length,0)>500000)throw Error("There is too much material for one import. Try a smaller set of chapters.")
  }
  for(const file of files){
   const ext=file.name.split(".").pop().toLowerCase()
   if(file.size>32*1024*1024)throw Error("Choose files smaller than 32 MB each.")
   if(!supported.split(",").includes("."+ext))throw Error("Use PDF, PPTX, DOCX, TXT, Markdown, JPG, PNG or WebP.")
   progress("Reading "+file.name+"…")
   if(ext==="pdf")add(await pdfPages(new Uint8Array(await file.arrayBuffer()),progress),file.name)
   else if(["docx","pptx"].includes(ext)){
    const pages=office(new Uint8Array(await file.arrayBuffer()),ext)
    for(const p of pages){
     if(p.embedded&&previewBudget>0)p.preview=await thumbnail(p.embedded)
     if(p.embedded&&!p.text.trim()){
      try{p.text=await recognize(p.embedded,progress);p.ocr=true}catch{/* Count it as skipped below. */}
     }
     add([p],file.name)
    }
   }
   else if(["jpg","jpeg","png","webp"].includes(ext))add([{page:1,text:await recognize(file,progress),unit:"Image",ocr:true,preview:await thumbnail(file)}],file.name)
   else add(sectionPages(await file.text()),file.name)
  }
  if(note.trim())add(sectionPages(note),"Pasted notes")
  if(!items.length)throw Error("No readable text found. Try a clearer scan, export the slides as PDF, or paste your notes.")
  return {items,skipped}
 }finally{if(reader){await reader.terminate();reader=null}}
}
