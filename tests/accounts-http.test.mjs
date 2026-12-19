import test from "node:test"
import {DatabaseSync} from "node:sqlite"
import {mkdtempSync,writeFileSync,rmSync} from "node:fs"
import {tmpdir} from "node:os"
import {join} from "node:path"
import assert from "node:assert/strict"
import {createOrbitServer} from "../server/app.mjs"

async function fixture(t,billing){
 const db=new DatabaseSync(":memory:"),root=mkdtempSync(join(tmpdir(),"orbit-http-"))
 writeFileSync(join(root,"index.html"),"<html><head></head><body></body></html>")
 const origin="https://orbit.example"
 const server=createOrbitServer({db,origin,root,billing,env:{}})
 await new Promise(resolve=>server.listen(0,"127.0.0.1",resolve))
 t.after(()=>{server.close();db.close();rmSync(root,{recursive:true,force:true})})
 const base="http://127.0.0.1:"+server.address().port
 let cookie=""
 async function post(route,data={},headers={}){
  const r=await fetch(base+"/api/"+route,{method:"POST",headers:{origin,"Content-Type":"application/json","X-Orbit-Request":"1",cookie,...headers},body:JSON.stringify(data)})
  const set=r.headers.get("set-cookie")
  if(set)cookie=set.split(";")[0]
  const json=await r.json()
  assert.equal(r.headers.get("cache-control"),"no-store")
  return {status:r.status,json,set}
 }
 return {base,post}
}
const credentials=()=>({username:"parent_"+crypto.randomUUID().slice(0,8),password:crypto.randomUUID(),adult:true})
test("Same-origin family account lifecycle works without Stripe and does not expose private files",async t=>{
 const {base,post}=await fixture(t)
 const account=credentials()
 assert.match(await (await fetch(base)).text(),/name="orbit-accounts" content="server"/)
 assert.equal((await fetch(base+"/server/billing.mjs")).status,404)
 assert.equal((await fetch(base+"/api/login")).status,405)
 assert.equal((await post("register",account,{origin:"https://example.org"})).status,403)
 assert.equal((await post("register",account,{"x-orbit-request":""})).status,403)
 assert.equal((await post("register",{...account,adult:false})).status,400)
 const {json:registered,set}=await post("register",account)
 assert.match(set,/HttpOnly; SameSite=Lax; Secure/)
 assert(registered.recoveryKey)
 assert(!registered.cookie)
 const userId=registered.user.id
 const s=(await post("session")).json
 assert.equal(registered.workspaceKey,s.workspaceKey)
 assert.equal(s.recoveryKey,undefined)
 assert.equal((await post("billing",{userId})).json.enabled,false)
 assert.equal((await post("checkout",{userId,adult:true})).status,503)
 assert.equal((await post("challenges",{userId,active:true})).status,403)
 assert.equal((await post("logout",{userId})).status,200)
 assert.equal((await post("challenges",{userId})).status,401)
 assert.equal((await post("login",account)).json.workspaceKey,s.workspaceKey)
})
test("A changed price, stale session, or forged success redirect cannot unlock the daily set",async t=>{
 let owner,paid=false
 const price={amount:1990,currency:"cny",interval:"30_days"}
 const billing={
  async status(user){return {enabled:true,active:paid&&user.id===owner,price}},
  async checkout(user){owner=user.id;return {url:"https://checkout.stripe.com/c/pay/demo"}},
  async webhook(bytes,signature){assert(Buffer.isBuffer(bytes));assert.equal(bytes.toString(),'{"value":1}');assert.equal(signature,"unit-test");return {received:true}}
 }
 const {post}=await fixture(t,billing)
 const userId=(await post("register",credentials())).json.user.id
 assert.equal((await post("checkout",{userId,...price})).status,400)
 assert.equal((await post("checkout",{userId,...price,amount:1,adult:true})).status,409)
 assert.equal((await post("checkout",{userId:"other",...price,adult:true})).status,409)
 assert.equal((await post("checkout",{userId,...price,adult:true})).status,200)
 assert.equal((await post("challenges?billing=success",{userId,active:true})).status,403)
 assert.equal((await post("stripe/webhook",{value:1},{"stripe-signature":"unit-test",origin:"https://stripe.com"})).status,200)
 paid=true
 const {items}=(await post("challenges",{userId,zh:true})).json
 assert.equal(items.length,5)
 assert.match(items[0].question,/[\u4e00-\u9fff]/)
 const {sets}=(await post("challenges",{userId,includeCourses:true})).json
 assert.equal(sets.length,5)
 assert(sets.every(set=>set.length===5&&set.every(q=>q.course===set[0].course)))
 paid=false
 assert.equal((await post("challenges",{userId,includeCourses:true})).status,403)
})
