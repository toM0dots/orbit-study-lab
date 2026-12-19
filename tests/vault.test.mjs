import test from "node:test"
import assert from "node:assert/strict"
import "fake-indexeddb/auto"
import {deviceLogin,serverProfile} from "../src/vault.js"
import {priceText,checkoutURL,accountRequest} from "../src/accounts.js"
const input={username:"小松鼠",password:crypto.randomUUID()}
const base=()=>({last:{},progress:{},courses:[]})
test("Browser-only profiles isolate guest data, preserve blobs and require their local phrase",async()=>{
 const profile=await deviceLogin(input,true)
 assert.equal(profile.initial,null)
 const data={...base(),courses:[{items:[{text:"private contents",image:new Blob(["preview"],{type:"image/png"})}]}]}
 await profile.save(data,null)
 await assert.rejects(deviceLogin({...input,password:crypto.randomUUID()}),{code:"invalid_credentials"})
 await assert.rejects(deviceLogin(input,true),{code:"username_taken"})
 const loaded=await deviceLogin(input)
 assert.equal(await loaded.initial.courses[0].items[0].image.text(),"preview")
 assert.equal(loaded.initial.courses[0].items[0].text,"private contents")
 const req=indexedDB.open("orbit-profiles-v1")
 const record=await new Promise(resolve=>{req.onsuccess=()=>{
  const r=req.result.transaction("profiles").objectStore("profiles").get(profile.id)
  r.onsuccess=()=>resolve(r.result)
 }})
 assert.deepEqual(Object.keys(record).sort(),["cipher","iv","name","salt","version"])
 assert(!new TextDecoder().decode(record.cipher).includes("private contents"))
 assert.equal((await deviceLogin({...input,username:"another"},true)).initial,null)
})
test("Signing in loads only this account's local history, including concurrent edits",async()=>{
 const id=crypto.randomUUID()
 const session={user:{id,username:"family"},workspaceKey:Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString("base64")}
 const a=await serverProfile(session)
 await a.save(base(),null)
 const b=await serverProfile(session)
 await Promise.all([a.save({...base(),progress:{one:{done:true}}},base()),b.save({...base(),progress:{two:{done:true}}},b.initial)])
 const data=await serverProfile(session)
 assert.deepEqual(Object.keys(data.initial.progress).sort(),["one","two"])
 await assert.rejects(serverProfile({...session,workspaceKey:Buffer.alloc(32).toString("base64")}))
 assert.equal((await serverProfile({...session,user:{id:crypto.randomUUID()}})).initial,null)
})
test("The static build never posts account data and only hosted CNY checkout is accepted",async()=>{
 await assert.rejects(accountRequest("login",{}),{code:"storage"})
 assert.equal(priceText({amount:1990,currency:"cny",interval:"30_days"}),"¥19.90")
 assert.equal(priceText({amount:1990,currency:"usd",interval:"30_days"}),null)
 assert.equal(checkoutURL("https://checkout.stripe.com/c/pay/demo"),"https://checkout.stripe.com/c/pay/demo")
 assert.throws(()=>checkoutURL("https://checkout.stripe.com.example.org/"))
 assert.throws(()=>checkoutURL("https://example.org@checkout.stripe.com/pay"))
})
