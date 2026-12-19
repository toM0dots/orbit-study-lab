import {createServer} from "node:http"
import {randomBytes} from "node:crypto"
import {isIP} from "node:net"
import {createReadStream,readFileSync,statSync,realpathSync} from "node:fs"
import {resolve,extname,sep} from "node:path"
import {createAuth} from "./auth.mjs"
import {createBilling} from "./billing.mjs"
import {challengeSet,courseChallenges} from "./challenges.mjs"

const types={".js":"text/javascript",".mjs":"text/javascript",".css":"text/css",".html":"text/html",".txt":"text/plain",".wasm":"application/wasm",".pdf":"application/pdf",".png":"image/png",".svg":"image/svg+xml",".mp3":"audio/mpeg",".woff2":"font/woff2",".woff":"font/woff",".ttf":"font/ttf",".pptx":"application/vnd.openxmlformats-officedocument.presentationml.presentation"}
const fail=(status,code)=>{throw Object.assign(new Error(code),{status,code})}
async function body(req,limit){
 const parts=[]
 let count=0
 for await (const chunk of req){
  if((count+=chunk.length)>limit)fail(413,"too_large")
  parts.push(chunk)
 }
 return Buffer.concat(parts)
}
export function createOrbitServer({db,origin,root=resolve("dist"),env=process.env,billing,now=Date.now}){
 const publicURL=new URL(origin)
 const secure=publicURL.protocol==="https:"
 if(publicURL.origin!==origin || (!secure&&!(publicURL.protocol==="http:"&&["127.0.0.1","localhost"].includes(publicURL.hostname))))throw Error("Set ORBIT_ORIGIN to a single HTTPS origin without a trailing slash.")
 const auth=createAuth(db,{secure,now})
 billing??=createBilling(db,{origin,env})
 db.exec("CREATE TABLE IF NOT EXISTS workspace_keys (user_id TEXT PRIMARY KEY REFERENCES auth_users(id) ON DELETE CASCADE, material BLOB NOT NULL) STRICT")
 function account(user){
  if(!user)return {user:null}
  db.prepare("INSERT OR IGNORE INTO workspace_keys VALUES (?,?)").run(user.id,randomBytes(32))
  const bytes=db.prepare("SELECT material FROM workspace_keys WHERE user_id=?").get(user.id).material
  return {user,workspaceKey:Buffer.from(bytes).toString("base64")}
 }
 const base=realpathSync(root)
 const index=readFileSync(resolve(base,"index.html"),"utf8").replace("<head>",'<head><meta name="orbit-accounts" content="server">')
 return createServer({requestTimeout:20000,headersTimeout:15000},async(req,res)=>{
  res.setHeader("X-Content-Type-Options","nosniff")
  res.setHeader("Referrer-Policy","no-referrer")
  res.setHeader("X-Frame-Options","DENY")
  res.setHeader("Content-Security-Policy","frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'")
  res.setHeader("Cache-Control","no-store")
  const send=(value,status=200)=>{
   res.writeHead(status,{"Content-Type":"application/json; charset=utf-8"})
   res.end(JSON.stringify(value))
  }
  try{
   const url=new URL(req.url,origin)
   if(url.origin!==origin)fail(400,"invalid_url")
   const path=url.pathname
   if(path==="/healthz")return send({ok:true})
   if(!path.startsWith("/api/")){
    if(!["GET","HEAD"].includes(req.method))fail(405,"method")
    if(path==="/"||path==="/index.html"){res.setHeader("Content-Type","text/html; charset=utf-8");return res.end(index)}
    let file
    try{file=realpathSync(resolve(base,"."+decodeURIComponent(path)))}catch{fail(404,"missing")}
    if(!file.startsWith(base+sep)||!statSync(file).isFile())fail(404,"missing")
    res.setHeader("Content-Type",types[extname(file)]||"application/octet-stream")
    res.setHeader("Cache-Control","no-cache")
    return createReadStream(file).on("error",()=>res.destroy()).pipe(res)
   }
   if(req.method!=="POST")fail(405,"method")
   if(path==="/api/stripe/webhook"){
    await billing.webhook(await body(req,1024*1024),req.headers["stripe-signature"])
    return send({received:true})
   }
   // This API is same-origin only. The Stripe webhook above uses its own signature.
   if(req.headers.origin!==origin||req.headers["x-orbit-request"]!=="1"||
      !/^application\/json(?:\s*;|$)/i.test(req.headers["content-type"]||""))fail(403,"origin")
   let input
   try{input=JSON.parse((await body(req,4096)).toString("utf8"))}catch(e){if(e.status)throw e;fail(400,"json")}
   if(!input||typeof input!=="object"||Array.isArray(input))fail(400,"json")
   const cookie=req.headers.cookie,user=auth.session(cookie)
   if(path==="/api/session")return send(account(user))
   const action=path.slice(5)
   if(["register","login","recover"].includes(action)){
    if(user)fail(409,"changed_user")
    if(action==="register"&&input.adult!==true)fail(400,"adult_required")
    const lastHop=req.headers["x-forwarded-for"]?.split(",").at(-1)?.trim()
    const ip=env.ORBIT_TRUST_PROXY==="1"&&lastHop&&isIP(lastHop)?lastHop:req.socket.remoteAddress
    const result=await auth[action](input,ip)
    const info=account(result.user)
    res.setHeader("Set-Cookie",result.cookie)
    return send({...info,recoveryKey:result.recoveryKey})
   }
   if(!user)fail(401,"authentication_required")
   if(input.userId!==user.id)fail(409,"changed_user")
   if(action==="logout"){
    res.setHeader("Set-Cookie",auth.logout(cookie))
    return send({user:null})
   }
   if(action==="billing")return send(await billing.status(user))
   if(action==="checkout"){
    if(input.adult!==true)fail(400,"adult_required")
    const {price,enabled}=await billing.status(user)
    if(!enabled||!price)fail(503,"billing_unavailable")
    if(input.amount!==price.amount||input.currency!==price.currency||input.interval!==price.interval)fail(409,"price_changed")
    return send(await billing.checkout(user))
   }
   if(action==="challenges"){
    const status=await billing.status(user)
    if(!status.active)fail(403,"subscription_required")
    const day=new Date(now()).toISOString().slice(0,10)
    if(input.includeCourses===true)return send({day,sets:courseChallenges(day,input.zh===true)})
    return send({day,items:challengeSet(day,input.zh===true)})
   }
   fail(404,"missing")
  }catch(error){
   if(res.headersSent)return res.destroy()
   if(Number.isInteger(error.status)&&error.status>=400&&error.status<600&&/^[a-z_]{2,40}$/.test(error.code||""))
    return send({error:error.code},error.status)
   // Never log headers, payment details, passwords or raw provider errors.
   console.error("Orbit request failed",error.name)
   send({error:"unavailable"},503)
  }
 })
}
