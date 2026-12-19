import {createServer} from 'node:http'
import {createReadStream,statSync} from 'node:fs'
import {resolve,extname,sep} from 'node:path'
const types={".js":"text/javascript",".mjs":"text/javascript",".css":"text/css",".html":"text/html",".txt":"text/plain",".wasm":"application/wasm",".pdf":"application/pdf",".png":"image/png",".svg":"image/svg+xml",".mp3":"audio/mpeg",".woff2":"font/woff2"}
const root=resolve("dist")
createServer((req,res)=>{
 try{
 const pathname=decodeURIComponent(new URL(req.url,"http://localhost").pathname)
 const path=resolve(root,"."+(pathname==="/"?"/index.html":pathname))
 if(!path.startsWith(root+sep)||!statSync(path).isFile())throw Error()
 res.setHeader("Content-Type",types[extname(path)]||"application/octet-stream")
 createReadStream(path).pipe(res)
 }catch{res.writeHead(404);res.end("Not found")}
}).listen(8080,"127.0.0.1",()=>console.log("Open http://127.0.0.1:8080 in a browser."))

