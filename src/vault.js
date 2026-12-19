// Each profile has one encrypted workspace. Keys live only in the open tab.
import {changesForSave} from "./workspace.js"

const enc=new TextEncoder(),dec=new TextDecoder()
const problem=code=>Object.assign(new Error(code),{code})
const random=n=>crypto.getRandomValues(new Uint8Array(n))
let database
function open(){
 if(!database)database=new Promise((resolve,reject)=>{
  const req=indexedDB.open("orbit-profiles-v1",1)
  req.onupgradeneeded=()=>req.result.createObjectStore("profiles")
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 return database
}
async function retrieve(id){
 const db=await open()
 return new Promise((resolve,reject)=>{
  const req=db.transaction("profiles").objectStore("profiles").get(id)
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
}
// Compare and swap inside one transaction, after the async crypto work.
// A losing tab reads the winning version and merges its own changes again.
async function commit(id,old,next){
 const db=await open()
 return new Promise((resolve,reject)=>{
  const tx=db.transaction("profiles","readwrite"),store=tx.objectStore("profiles"),r=store.get(id)
  let changed=false
  r.onsuccess=()=>{
   if(r.result?.version!==old?.version)return
   store.put({...next,version:(old?.version||0)+1},id)
   changed=true
  }
  tx.oncomplete=()=>resolve(changed)
  tx.onabort=()=>reject(tx.error)
 })
}
async function unlockKey(secret,salt){
 const base=await crypto.subtle.importKey("raw",enc.encode(secret),"PBKDF2",false,["deriveKey"])
 return crypto.subtle.deriveKey({name:"PBKDF2",hash:"SHA-256",salt,iterations:600000},base,
  {name:"AES-GCM",length:256},false,["encrypt","decrypt"])
}
function encode(bytes){
 let s=""
 for(let i=0;i<bytes.length;i+=24576)s+=String.fromCharCode(...bytes.subarray(i,i+24576))
 return btoa(s)
}
// Imported PDF and slide previews are Blobs. Never save unencrypted thumbnails.
async function pack(data){
 const images=[]
 const json=JSON.stringify(data,(_,v)=>{
  if(!(v instanceof Blob))return v
  const i=images.length
  images.push(v.arrayBuffer().then(buf=>[v.type,encode(new Uint8Array(buf))]))
  return {orbitBlob:i}
 })
 return enc.encode(JSON.stringify([json,await Promise.all(images)]))
}
function unpack(bytes){
 const [json,images]=JSON.parse(dec.decode(bytes))
 return JSON.parse(json,(_,v)=>{
  if(!v||!Number.isInteger(v.orbitBlob)||Object.keys(v).length!==1||!images[v.orbitBlob])return v
  const [type,base64]=images[v.orbitBlob]
  return new Blob([Uint8Array.from(atob(base64),c=>c.charCodeAt(0))],{type})
 })
}
async function seal(data,key,id){
 const iv=random(12),aad=enc.encode(id)
 const cipher=await crypto.subtle.encrypt({name:"AES-GCM",iv,additionalData:aad},key,await pack(data))
 return {iv,cipher}
}
async function unseal(record,key,id){
 const data=await crypto.subtle.decrypt({name:"AES-GCM",iv:record.iv,additionalData:enc.encode(id)},key,record.cipher)
 return unpack(data)
}
function profile(id,key,name,initial){
 let pending=Promise.resolve()
 async function update(data,before){
  for(let attempt=0;attempt<8;attempt++){
   const record=await retrieve(id)
   if(!record)throw problem("storage")
   const current=await unseal(record,key,id)
   const merged=changesForSave(current,before,data)
   if(await commit(id,record,{...record,...await seal(merged,key,id)}))return
  }
  throw problem("storage")
 }
 return {id,name,initial,flush:()=>pending,save(data,before){
  pending=pending.catch(()=>{}).then(()=>update(data,before))
  return pending
 }}
}
export async function deviceLogin({username,password},create=false){
 if(!globalThis.crypto?.subtle||!globalThis.indexedDB)throw problem("storage")
 const name=username.trim().normalize("NFKC")
 if(!/^[\p{L}\p{N}_-]{2,32}$/u.test(name))throw problem("invalid_username")
 const id="local:"+name.toLowerCase()
 let record=await retrieve(id)
 if(create){
  if(record)throw problem("username_taken")
  if(password.length<12||password.length>128)throw problem("invalid_password")
  const salt=random(16),key=await unlockKey(password,salt)
  if(!await commit(id,null,{salt,name,...await seal(null,key,id)}))throw problem("username_taken")
  return profile(id,key,name,null)
 }
 if(!record)throw problem("invalid_credentials")
 try{
  const key=await unlockKey(password,record.salt)
  return profile(id,key,record.name,await unseal(record,key,id))
 }catch{throw problem("invalid_credentials")}
}
export async function serverProfile({user,workspaceKey}){
 const id="account:"+user.id
 const key=await crypto.subtle.importKey("raw",Uint8Array.from(atob(workspaceKey),c=>c.charCodeAt(0)),"AES-GCM",false,["encrypt","decrypt"])
 let record=await retrieve(id)
 if(!record){
  if(await commit(id,null,await seal(null,key,id)))return profile(id,key,user.username,null)
  record=await retrieve(id)
 }
 return profile(id,key,user.username,await unseal(record,key,id))
}
