export const serverMode=typeof document!=="undefined" && document.querySelector('meta[name="orbit-accounts"]')?.content==="server"

export async function accountRequest(path,data={}){
 if(!serverMode)throw Object.assign(new Error("offline"),{code:"storage"})
 const response=await fetch("/api/"+path,{
  method:"POST",headers:{"Content-Type":"application/json","X-Orbit-Request":"1"},
  credentials:"same-origin",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(25000),
  body:JSON.stringify(data)
 })
 const value=await response.json()
 if(!response.ok)throw Object.assign(new Error("request_failed"),{code:value.error})
 return value
}

export function checkoutURL(link){
 const url=new URL(link)
 if(url.origin!=="https://checkout.stripe.com"||url.username||url.password)throw Error("Bad checkout URL")
 return url.href
}
export function priceText(price){
 if(!price||!Number.isSafeInteger(price.amount)||price.amount<1||price.currency!=="cny"||price.interval!=="30_days")return null
 return "¥"+(price.amount/100).toFixed(2)
}
export function message(code,zh,remote){
 const messages={
  invalid_username:remote?["Use 3–32 letters (A–Z), numbers, _ or -.","用户名需为 3 至 32 个英文字母、数字、下划线或短横线。"]:["Use 2–32 letters, numbers, _ or -.","请使用 2 至 32 个字母、汉字、数字、下划线或短横线。"],
  invalid_password:remote?["Choose a password with 15–128 characters.","请设置 15 至 128 个字符的密码。"]:["Use a local passphrase with 12–128 characters.","请设置 12 至 128 个字符的本机口令。"],
  username_taken:["This name is already in use.","此名称已被使用。"],
  invalid_credentials:remote?["Check your username and password.","请检查用户名和密码。"]:["Check your profile name and passphrase on this browser.","请确认使用的是同一浏览器，并检查名称和口令。"],
  invalid_recovery:["Check your username and recovery key.","请检查用户名和恢复密钥。"],
  rate_limited:["Too many attempts. Please try again later.","操作过于频繁，请稍后重试。"],
  mismatch:["The two entries don’t match.","两次输入不一致。"],
  storage:["Cannot open this workspace. Check your browser’s storage settings.","无法打开学习空间，请检查浏览器的存储设置。"],
  changed_user:["Your account changed in another tab. Reload this page.","其他标签页已切换账号，请刷新此页面。"],
  authentication_required:["Sign in again to continue.","请重新登录。"],
  billing_unavailable:["Checkout is unavailable. You can still study for free.","暂时无法付款，你仍然可以免费学习。"],
  checkout_pending:["A payment is in progress. Check your pass again shortly.","支付正在处理中，请稍后查看。"],
  already_active:["This pass is already active.","通行证已生效。"],
  price_changed:["The price changed. Check the current offer before paying.","价格已变动，请刷新后再付款。"],
  subscription_required:["A current pass is required for today’s challenges.","今日挑战需要有效的通行证。"]
 }
 return (messages[code]||["Couldn’t finish. Check your connection and retry.","无法完成操作，请检查网络后重试。"])[zh?1:0]
}
