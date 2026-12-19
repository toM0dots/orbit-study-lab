import React,{useEffect,useRef,useState} from "react"
import {UserRound,LockKeyhole,LogOut,ChevronLeft,X,Check,CircleHelp,ShieldCheck,ExternalLink} from "lucide-react"
import {accountRequest,serverMode,priceText,checkoutURL,message} from "./accounts"
import {deviceLogin,serverProfile} from "./vault"
import {getWorkspace,saveWorkspace} from "./device"
import {unload} from "./model"
import "./account.css"

const translate=zh=>(en,cn)=>zh?cn:en
const cloud=serverMode
const billingResult=()=>cloud?new URLSearchParams(location.search).get("billing"):null
export const showBilling=()=>["success","cancel"].includes(billingResult())
// A session cookie is already set while a new owner is saving the one-time key.
let authenticating=false
const hosting=typeof document==="undefined"?null:document.querySelector('meta[name="orbit-family-url"]')?.content
const guest=async()=>({id:"guest",initial:await getWorkspace(),save:saveWorkspace})
async function loadProfile(data){
 try{return {...await serverProfile(data),user:data.user}}
 catch{
  // A denied or unreadable local store should never mix family and guest data.
  return {id:"account:"+data.user.id,name:data.user.username,user:data.user,temporary:true}
 }
}
const notice=locked=>{try{const channel=new BroadcastChannel("orbit-session");channel.postMessage({locked});channel.close()}catch{}}

export function AccountRoot({App}){
 const [space,setSpace]=useState(null),[noticeState,setNotice]=useState(null)
 useEffect(()=>{
  let current=true
  async function restore(){
   let profile
   if(cloud){
    try{
     const data=await accountRequest("session")
     if(data.user)profile=await loadProfile(data)
    }catch{
     if(current)setNotice("restore")
    }
   }
   if(!profile){
    try{profile=await guest()}catch{profile={id:"guest",temporary:true}}
   }
   if(current)setSpace(profile)
  }
  restore()
  return()=>{current=false}
 },[])
 useEffect(()=>{
  if(!space)return
  authenticating=false
  let canceled=false
  async function validate(){
   if(!cloud||document.hidden||canceled||authenticating)return
   try{
    const data=await accountRequest("session")
    if(!authenticating&&!canceled&&data.user?.id!==space.user?.id){
     await space.flush?.().catch(()=>{})
     if(!authenticating&&!canceled)location.reload()
    }
   }catch{/* Network loss must not erase local work. */}
  }
  let channel
  async function lock(){
   canceled=true
   unload()
   setSpace(null)
   await space.flush?.().catch(()=>{})
   setSpace(await guest().catch(()=>({id:"guest",temporary:true})))
  }
  try{
   channel=new BroadcastChannel("orbit-session")
   channel.onmessage=e=>e.data?.locked===space.id?lock():validate()
  }catch{}
  const tick=cloud?setInterval(validate,60000):null
  window.addEventListener("pageshow",validate)
  document.addEventListener("visibilitychange",validate)
  return()=>{canceled=true;channel?.close();clearInterval(tick);window.removeEventListener("pageshow",validate);document.removeEventListener("visibilitychange",validate)}
 },[space])
 if(!space)return <div className="account-wait" aria-busy="true"><img width="44" alt="Orbit" src="./orbit.svg"/></div>
 async function swap(profile){
  unload()
  setNotice(null)
  setSpace({...profile,openAccount:!!profile.user})
  if(space.name)notice(space.id)
  else if(cloud)notice(null)
 }
 return <App key={space.id} initial={space.initial} persistent={!space.temporary}
  space={space} swap={swap} initialNotice={noticeState} />
}

export function AccountButton({space,zh,open}){
 const t=translate(zh)
 const text=space.name||t("Sign in","登录")
 return <button className={"account-btn"+(space.name?" connected":"")} onClick={open} title={text} aria-label={text}>
  {space.name?<b>{Array.from(space.name)[0].toUpperCase()}</b>:<UserRound size={18}/>}<span>{text}</span>
 </button>
}

function ChooseSet({sets,zh,back}){
 const t=translate(zh),[choice,pick]=useState(null)
 if(choice!==null)return <DailySet items={sets[choice]} zh={zh} back={()=>pick(null)}/>
 return <>
  <button className="textbtn" onClick={back}><ChevronLeft/>{t("Account","账号")}</button>
  <h2>{t("Today’s five","今日五题")}</h2>
  <p>{t("Pick a course. Each set changes daily.","选择一门课，每天更新一组题。")}</p>
  <div className="course-pick">{sets.map((items,i)=><button key={i} className="soft" onClick={()=>pick(i)}>{items[0].course}</button>)}</div>
 </>
}
function DailySet({items,zh,back}){
 const t=translate(zh),[idx,setIdx]=useState(0),[answers,set]=useState({}),[hint,toggle]=useState(false)
 const question=items[idx],chosen=answers[idx],done=chosen!==undefined
 const missed=items.filter((q,i)=>answers[i]!==q.correct)
 if(!question)return <>
  <h2>{t("You got ","答对 ")}{items.length-missed.length} / {items.length}</h2>
  {missed.length>0?<><p>{t("Try these again while the steps are fresh.","趁思路还清晰，试着再做一次。")}</p>
    <button className="primary" onClick={()=>{
      set(Object.fromEntries(Object.entries(answers).filter(([i,v])=>items[i].correct===v)))
      setIdx(items.indexOf(missed[0]))
    }}>{t("Retry missed questions","重做错题")}</button></>:<p>{t("All five solved. See you tomorrow!","五题全部完成，明天见！")}</p>}
  <button className="soft" onClick={back}>{t("Back to courses","返回课程")}</button>
 </>
 return <>
  <button className="textbtn" onClick={back}><ChevronLeft/>{t("Courses","课程")}</button>
  <div className="account-kicker">{question.course} · {idx+1} / {items.length}</div>
  <h2>{question.title}</h2>
  <p>{question.question}</p>
  <div className="pass-choices">{question.choices.map((v,i)=><button key={i} aria-pressed={i===chosen}
   className={done&&i===question.correct?"right":chosen===i?"miss":""}
   disabled={done} onClick={()=>set({...answers,[idx]:i})}>{v}{done&&i===question.correct&&<Check size={16}/>}</button>)}</div>
  {done?<div className="account-card" aria-live="polite">
   <strong>{chosen===question.correct?t("Exactly.","答对了。"):t("Let’s check the reasoning.","再看一下解题思路。")}</strong>
   <p>{question.explanation}</p></div>:hint?<p>{question.hint}</p>:<button className="textbtn" onClick={()=>toggle(true)}><CircleHelp/>{t("Hint","提示")}</button>}
  <div className="between">
   <button className="textbtn" disabled={!idx} onClick={()=>{toggle(false);setIdx(idx-1)}}>{t("Previous","上一题")}</button>
   <button className="primary" disabled={!done} onClick={()=>{toggle(false);setIdx(idx+1)}}>{idx+1===items.length?t("Done","完成"):t("Next","下一题")}</button>
  </div>
 </>
}

function Offer({user,zh,run,busy,onSet,paymentReturn}){
 const t=translate(zh)
 const [plan,update]=useState(null),[retry,setRetry]=useState(0),[allowed,allow]=useState(false)
 useEffect(()=>{
  let gone=false,timer
  async function refresh(count){
   try{
    const current=await accountRequest("billing",{userId:user.id})
    if(gone)return
    update(current)
    if((current.state==="pending"||paymentReturn==="success")&&!current.active&&count<4)
      timer=setTimeout(()=>refresh(count+1),3000*(count+1))
   }catch{if(!gone)update({unreachable:true})}
  }
  refresh(0)
  return()=>{gone=true;clearTimeout(timer)}
 },[user.id,retry])
 const refreshButton=<button className="textbtn" disabled={busy} onClick={()=>{update(null);setRetry(retry+1)}}>{t("Check status","查看状态")}</button>
 const price=priceText(plan?.price)
 const date=plan?.endsAt&&new Date(plan.endsAt).toLocaleDateString(zh?"zh-CN":"en-US",{year:"numeric",month:"short",day:"numeric"})
 const pending=plan?.state==="pending"||(paymentReturn==="success"&&retry===0&&plan?.state==="none")
 return <section className="account-card">
  <div className="between"><strong>Orbit Plus</strong>
   {plan?.mode==="test"&&<strong className="sandbox">{t("Test mode","测试模式")}</strong>}</div>
  {!plan?<p role="status">{t("Checking your pass…","正在查询通行证…")}</p>:
   plan.active?<><p>{t("Active until ","有效期至 ")}{date}</p>
    <button className="primary fill" disabled={busy} onClick={()=>run(async()=>{
     const data=await accountRequest("challenges",{userId:user.id,zh,includeCourses:true})
     onSet(data.sets)
    })}>{t("Today’s five challenges","今日五题")}</button></>:
   !plan.enabled||!price?<><p>{plan.unreachable?t("Couldn’t check your pass.","暂时无法查询通行证。"):t("Sales haven’t opened yet. All core lessons are free.","暂未开放购买。基础课程全部免费。")}</p>{refreshButton}</>:
   pending?<><p>{t("Waiting for payment confirmation. Please don’t pay again.","正在等待支付确认，请勿重复付款。")}</p>{refreshButton}</>:
   <>
    {paymentReturn==="cancel"&&<p role="status">{t("Checkout closed. No new pass was activated.","结账已取消，未开通新通行证。")}</p>}
    {plan.state==="payment_required"&&<p>{t("Payment did not complete.","支付未完成。")}</p>}
    <p>{t("Five daily challenges per course, with hints and worked solutions. All five courses included.","涵盖五门课，每门课每天五道挑战题，含提示和解法。")}</p>
    <div className="pass-price"><b>{price}</b> {t("for 30 days","／30 天")}</div>
    <small>{t("One payment. No automatic renewal.","一次付费，不自动续费。")}</small>
    <label className="adult-box"><input type="checkbox" checked={allowed} onChange={e=>allow(e.target.checked)}/>{t("I’m the adult paying for this pass.","我是负责付款的成年人。")}</label>
    <button className="primary fill" disabled={!allowed||busy} onClick={()=>run(async()=>{
     const result=await accountRequest("checkout",{userId:user.id,adult:true,...plan.price})
     window.location.assign(checkoutURL(result.url))
    })}>{plan.mode==="test"?t("Open test checkout","打开测试结账"):t("Pay with Stripe","前往 Stripe 支付")}<ExternalLink/></button>
   </>}
 </section>
}

export function AccountDialog({space,swap,zh,close,initialNotice}){
 const t=translate(zh),dialog=useRef()
 const [paymentReturn]=useState(billingResult),[failedSave,setFailedSave]=useState(false)
 const [view,setView]=useState(space.name?"profile":"login"),[busy,working]=useState(false)
 const [error,warn]=useState(initialNotice?t("Account unavailable. Reload to try again.","账号暂不可用，请刷新重试。"):"")
 const [keyInfo,keySet]=useState(null),[set,showSet]=useState(null)
 const create=view==="register",recover=view==="recover"
 useEffect(()=>{
  const el=dialog.current
  el.showModal()
  if(paymentReturn){
   const url=new URL(location.href)
   url.searchParams.delete("billing")
   history.replaceState(null,"",url)
  }
  return()=>el.close()
 },[])
 function change(view){warn("");setView(view)}
 async function run(fn){
  if(busy)return
  working(true);warn("")
  try{await fn()}catch(e){warn(message(e.code||(cloud?"unavailable":"storage"),zh,cloud))}
  finally{working(false)}
 }
 function submit(e){
  e.preventDefault()
  const form=new FormData(e.currentTarget)
  const input={username:form.get("username"),password:form.get("password")}
  if(create)input.adult=form.has("adult")
  if(recover)input.recoveryKey=form.get("key")
  if((create||recover)&&input.password!==form.get("repeat")){warn(message("mismatch",zh,cloud));return}
  run(async()=>{
   if(!cloud)return swap(await deviceLogin(input,create))
   authenticating=true
   try{
    const result=await accountRequest(view,input)
    if(result.recoveryKey){keySet(result);change("key");return}
    await swap(await loadProfile(result))
   }catch(e){authenticating=false;throw e}
  })
 }
 async function signOut(){
  if(!failedSave){
   try{await space.flush?.()}
   catch{
    setFailedSave(true)
    warn(t("Some changes couldn’t be saved. Select Sign out again to discard them.","有些进度未能保存。再次退出将放弃这些更改。"))
    return
   }
  }
  if(cloud)await accountRequest("logout",{userId:space.user.id})
  await swap(await guest().catch(()=>({id:"guest",temporary:true})))
 }
 const title=space.name?space.name:recover?t("Reset password","重置密码"):create?(cloud?t("Create a family account","创建家庭账号"):t("Create a profile","创建本机档案")):
  cloud?t("Family sign in","家庭账号登录"):t("Sign in on this device","在本机登录")
 const lock=busy||!!keyInfo
 const localName=t("Profile name","档案名称"),accountName=t("Username","用户名")
 const secret=cloud?t("Password","密码"):t("Local passphrase","本机口令")
 return <dialog className="account-dialog" ref={dialog} aria-label={t("Account","账号")} onCancel={e=>{e.preventDefault();if(!lock)close()}}
  onClick={e=>{if(!lock&&e.target===dialog.current)close()}}>
  <div className="account-sheet">
   {!lock&&<button className="icon account-close" aria-label={t("Close","关闭")} onClick={close}><X/></button>}
   {set?<ChooseSet sets={set} zh={zh} back={()=>showSet(null)}/>:keyInfo?<><ShieldCheck size={32}/>
    <h2>{t("Save your recovery key","保存恢复密钥")}</h2>
    <p>{t("Keep this key somewhere safe. You’ll need it if you forget your password. It’s shown only once.","忘记密码时需要使用此密钥，请妥善保存。仅显示一次。")}</p>
    <code tabIndex={0}>{keyInfo.recoveryKey}</code>
    <button className="primary" disabled={busy} onClick={()=>run(async()=>swap(await loadProfile(keyInfo)))}>{t("I saved it","我已保存")}</button>
   </>:<>
    <div className="account-kicker"><LockKeyhole size={16}/>{cloud?t("Family account","家庭账号"):t("This browser only","仅限本浏览器")}</div>
    <h2>{title}</h2>
    {space.name?<><p>{space.temporary?t("Local storage is unavailable. Your work in this session won’t be saved.","本机存储不可用，本次学习进度无法保存。"):t("Progress and materials stay in this browser. Sign out on shared devices.","进度和资料保存在此浏览器中。使用共享设备后请退出。")}</p>
      {cloud&&<Offer user={space.user} {...{zh,run,busy,paymentReturn}} onSet={showSet}/>}
      {!cloud&&hosting&&<a href={hosting} rel="noopener noreferrer">{t("Family account","家庭账号")}</a>}
      <button className="soft" disabled={busy} onClick={()=>run(signOut)}><LogOut/>{t("Sign out","退出登录")}</button>
    </>:<>
     <p>{cloud?t("An adult manages the account and payments. Study files stay on this device.","账号与付款由成年人管理，学习资料留在本机。"):
      t("Keep your progress separate from guests. This profile stays in this browser.","与访客分开保存学习进度。本机档案仅在此浏览器中可用。")}</p>
     <form key={view} onSubmit={submit}>
      <label>{cloud?accountName:localName}<input name="username" required autoCapitalize="none" spellCheck="false" maxLength={32} autoComplete={cloud?"username":"off"}/></label>
      {recover&&<label>{t("Recovery key","恢复密钥")}<input type="text" name="key" required autoComplete="off" autoCapitalize="none" spellCheck="false"/></label>}
      <label>{recover?t("New password","新密码"):secret}
       <input required type="password" name="password" maxLength={128} autoComplete={create||recover?"new-password":"current-password"}/></label>
      {(create||recover)&&<>
       <small>{cloud?t("At least 15 characters. Use a nickname for the username.","密码至少 15 个字符。建议使用昵称作为用户名。"):t("At least 12 characters. Use a new phrase. Clearing browser data or forgetting it means losing this profile.","请使用至少 12 个字符的新口令。清除浏览器数据或忘记口令后将无法恢复。")}</small>
       <label>{cloud?t("Confirm password","确认密码"):t("Confirm passphrase","确认口令")}<input type="password" name="repeat" maxLength={128} required autoComplete="new-password"/></label>
      </>}
      {cloud&&create&&<label className="adult-box"><input type="checkbox" required name="adult"/>{t("I’m an adult managing this family account.","我是管理此家庭账号的成年人。")}</label>}
      <button type="submit" className="primary fill" disabled={busy}>{busy?t("Please wait…","请稍候…"):recover?t("Reset password","重置密码"):create?cloud?t("Create account","创建账号"):t("Create profile","创建档案"):t("Sign in","登录")}</button>
     </form>
     <div className="account-links">
      <button className="textbtn" disabled={busy} onClick={()=>change(create||recover?"login":"register")}>{create||recover?t("Back to sign in","返回登录"):cloud?t("Create account","创建账号"):t("Create profile","创建档案")}</button>
      {cloud&&!recover&&!create&&<button className="textbtn" disabled={busy} onClick={()=>change("recover")}>{t("Forgot password?","忘记密码？")}</button>}
      {!cloud&&hosting&&<a href={hosting} rel="noopener noreferrer">{t("Family account","家庭账号")}</a>}
     </div>
    </>}
   </>}
   {error&&<p className="account-error" role="alert">{error}</p>}
  </div>
 </dialog>
}
