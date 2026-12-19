import {randomUUID} from 'node:crypto'
import Stripe from 'stripe'

const day=86400000
const empty={active:false,state:'none',endsAt:null}
const unavailable={...empty,state:'unavailable',enabled:false,mode:null,price:null,canManage:false}
const relevant=new Set([
  'checkout.session.completed','checkout.session.async_payment_succeeded',
  'checkout.session.async_payment_failed','checkout.session.expired',
  'payment_intent.succeeded','payment_intent.payment_failed','payment_intent.canceled',
  'charge.refunded','charge.dispute.created','charge.dispute.updated','charge.dispute.closed'
])
class BillingError extends Error {
  constructor(status,code) {super(code);this.status=status;this.code=code}
}
function fail(status=503,code='billing_unavailable'){throw new BillingError(status,code)}
const ref=value=>typeof value==='string'?value:value?.id

// A single non-renewing pass per account. No user-provided URLs, amounts,
// customer IDs or transaction IDs are accepted by these methods.
export function createBilling(db,{env=process.env,origin,stripe}={}) {
  const {STRIPE_SECRET_KEY:key,STRIPE_WEBHOOK_SECRET:secret,STRIPE_PRICE_ID:priceId}=env
  const amount=Number(env.ORBIT_PRICE_FEN ?? '1990')
  const live=/^(s|r)k_live_.+/.test(key)
  const mode=live?'live':'test'
  let base
  try { base=new URL(origin) } catch {}
  const local=base?.protocol==='http:' && ['127.0.0.1','localhost','[::1]'].includes(base.hostname)
  const portal=async()=>fail(409,'no_portal')
  if (!base || base.username || base.password || base.pathname!=='/' || base.search || base.hash ||
      !(base.protocol==='https:' || (!live && local)) ||
      !(live ? env.STRIPE_ALLOW_LIVE==='true' : /^(s|r)k_test_.+/.test(key)) ||
      !/^whsec_.+/.test(secret)) {
    return {status:async()=>({...unavailable}),checkout:async()=>fail(),portal,webhook:async()=>fail()}
  }
  const api=stripe ?? new Stripe(key,{timeout:8000,maxNetworkRetries:1})
  const back=action=>base.origin+'/?billing='+action
  db.exec(`
    CREATE TABLE IF NOT EXISTS orbit_pass (
      mode TEXT NOT NULL, owner TEXT NOT NULL, customer_key TEXT NOT NULL, customer TEXT,
      attempt TEXT NOT NULL, price TEXT NOT NULL, fen INTEGER NOT NULL, checkout TEXT,
      state TEXT, ends_at TEXT, checked_at INTEGER,
      PRIMARY KEY(mode,owner), UNIQUE(mode,customer), UNIQUE(mode,checkout)
    );
    CREATE TABLE IF NOT EXISTS orbit_billing_events (
      mode TEXT NOT NULL, event_id TEXT NOT NULL, processed_at INTEGER NOT NULL,
      PRIMARY KEY(mode,event_id)
    );
  `)
  const account=owner=>db.prepare('SELECT * FROM orbit_pass WHERE mode=? AND owner=?').get(mode,owner)
  // Serialize tabs. Persistent Stripe idempotency keys cover interrupted
  // requests, restarts and retries by another process sharing this database.
  const pending=new Map()
  async function run(owner,work) {
    const previous=pending.get(owner)
    const operation=(previous ?? Promise.resolve()).catch(()=>{}).then(work)
    pending.set(owner,operation)
    try {return await operation}
    catch(error) {if(error instanceof BillingError)throw error;fail()}
    finally {if(pending.get(owner)===operation)pending.delete(owner)}
  }
  let cachedUntil=0
  async function offer() {
    if (!/^price_[A-Za-z0-9_]+$/.test(priceId) || !Number.isSafeInteger(amount) || amount<=0) return null
    if (cachedUntil<=Date.now()) {
      let p
      try {p=await api.prices.retrieve(priceId)} catch {return null}
      if (p.id!==priceId || p.livemode!==live || !p.active || p.type!=='one_time' ||
          p.recurring || p.transform_quantity || p.custom_unit_amount ||
          p.currency!=='cny' || p.unit_amount!==amount || Number(p.unit_amount_decimal ?? amount)!==amount) return null
      cachedUntil=Date.now()+60000
    }
    return {amount,currency:'cny',interval:'30_days'}
  }
  async function ensureCustomer(owner) {
    db.prepare('INSERT OR IGNORE INTO orbit_pass(mode,owner,customer_key,attempt,price,fen) VALUES(?,?,?,?,?,?)')
      .run(mode,owner,randomUUID(),randomUUID(),priceId,amount)
    const row=account(owner)
    if(row.customer)return row
    const customer=await api.customers.create({metadata:{orbit_account:owner}},{idempotencyKey:row.customer_key})
    if (!customer.id || customer.livemode!==live)fail()
    db.prepare('UPDATE orbit_pass SET customer=? WHERE mode=? AND owner=? AND customer IS NULL')
      .run(customer.id,mode,owner)
    return account(owner)
  }
  function matches(s,row) {
    return s.mode==='payment' && s.livemode===live && ref(s.customer)===row.customer &&
      s.client_reference_id===row.owner && s.metadata?.orbit_attempt===row.attempt &&
      s.metadata?.orbit_account===row.owner && s.metadata?.orbit_price===row.price &&
      s.amount_total===row.fen && s.currency==='cny'
  }
  // Check the paid offer captured at checkout. Changing or retiring the
  // current Stripe price never alters the term of an existing pass.
  async function inspect(row,s) {
    const item=s.line_items?.data?.[0]
    if (!matches(s,row) || s.id!==row.checkout || s.line_items?.has_more ||
        s.line_items?.data?.length!==1 || item.quantity!==1 || ref(item.price)!==row.price ||
        item.currency!=='cny' || item.amount_total!==row.fen)fail()
    if(s.status==='expired')return empty
    if(s.status==='open')return empty
    const pi=s.payment_intent
    if(!pi)return {...empty,state:'pending'}
    if (s.status!=='complete' || pi.livemode!==live || ref(pi.customer)!==row.customer ||
        pi.metadata?.orbit_account!==row.owner || pi.metadata?.orbit_attempt!==row.attempt ||
        pi.currency!=='cny' || pi.amount!==row.fen)fail()
    if(['canceled','requires_payment_method'].includes(pi.status))return {...empty,state:'payment_required'}
    if(s.payment_status!=='paid' || pi.status!=='succeeded')return {...empty,state:'pending'}
    const charge=pi.latest_charge
    if(pi.amount_received!==row.fen || !charge?.id || ref(charge.payment_intent)!==pi.id ||
        charge.livemode!==live || ref(charge.customer)!==row.customer ||
        charge.status!=='succeeded' || !charge.paid || !charge.captured ||
        charge.currency!=='cny' || charge.amount!==row.fen || charge.amount_captured!==row.fen ||
        !Number.isSafeInteger(charge.created) || charge.created*1000>Date.now()+300000)fail()
    if(charge.refunded || charge.amount_refunded!==0)return {...empty,state:'payment_required'}
    if(charge.disputed!==false) {
      const disputes=await api.disputes.list({charge:charge.id,limit:100})
      if(!disputes.data.length || disputes.has_more ||
          disputes.data.some(d=>ref(d.charge)!==charge.id || !['won','warning_closed'].includes(d.status)))
        return {...empty,state:'payment_required'}
    }
    const end=charge.created*1000+30*day
    return end>Date.now()?{active:true,state:'active',endsAt:new Date(end).toISOString()}:empty
  }
  // A signed event is a prompt to refresh. A redirect or a stale event is
  // never evidence of payment. Each verification reads current Stripe data.
  async function reconcile(row) {
    if(!row?.checkout)return {access:empty}
    const session=await api.checkout.sessions.retrieve(row.checkout,{expand:['line_items','payment_intent.latest_charge']})
    const access=await inspect(row,session)
    db.prepare('UPDATE orbit_pass SET state=?,ends_at=?,checked_at=? WHERE mode=? AND owner=? AND attempt=?')
      .run(access.state,access.endsAt,Date.now(),mode,row.owner,row.attempt)
    return {access,session}
  }
  function status(user) {
    return run(user?.id ?? null,async()=>{
      const {access}=await reconcile(user?.id && account(user.id))
      const price=await offer()
      if(!price && access.state==='none')return {...unavailable}
      return {enabled:!!price,mode,price,...access,canManage:false}
    })
  }
  function hosted(session) {
    const url=new URL(session.url)
    if(url.origin!=='https://checkout.stripe.com' || url.username || url.password)fail()
    return {url:url.href}
  }
  async function checkout(user) {
    if(!user?.id)fail(401,'authentication_required')
    const owner=user.id
    return run(owner,async()=>{
      if(!await offer())fail()
      let row=await ensureCustomer(owner)
      const {access,session}=await reconcile(row)
      if(access.active)fail(409,'already_active')
      if(access.state==='pending')fail(409,'checkout_pending')
      if(session?.status==='open') {
        if(row.price!==priceId || row.fen!==amount)fail(409,'checkout_pending')
        return hosted(session)
      }
      if(session) {
        // Do not allow two simultaneous requests to start separate attempts.
        db.prepare(`UPDATE orbit_pass SET checkout=NULL,attempt=?,price=?,fen=?,state=NULL,ends_at=NULL
          WHERE mode=? AND owner=? AND attempt=?`).run(randomUUID(),priceId,amount,mode,owner,row.attempt)
        row=account(owner)
      }
      if(row.checkout || row.price!==priceId || row.fen!==amount)fail(409,'checkout_pending')
      const metadata={orbit_account:owner,orbit_price:row.price,orbit_attempt:row.attempt}
      const created=await api.checkout.sessions.create({
        mode:'payment',customer:row.customer,client_reference_id:owner,
        line_items:[{price:row.price,quantity:1}],currency:'cny',adaptive_pricing:{enabled:false},
        metadata,payment_intent_data:{metadata},
        success_url:back('success'),cancel_url:back('cancel')
      },{idempotencyKey:row.attempt})
      if (!created.id || !matches(created,row))fail()
      db.prepare('UPDATE orbit_pass SET checkout=? WHERE mode=? AND owner=? AND attempt=?')
        .run(created.id,mode,owner,row.attempt)
      return hosted(created)
    })
  }
  async function webhook(raw,signature) {
    let event
    try {event=Stripe.webhooks.constructEvent(raw,signature,secret)}
    catch {fail(400,'invalid_signature')}
    if(event.livemode!==live || !relevant.has(event.type))return {received:true}
    let customer=ref(event.data.object.customer)
    if(event.type.startsWith('charge.dispute.')) {
      let charge
      try {charge=await api.charges.retrieve(ref(event.data.object.charge))} catch {fail()}
      if(charge.livemode!==live)fail()
      customer=ref(charge.customer)
    }
    const owner=customer && db.prepare('SELECT owner FROM orbit_pass WHERE mode=? AND customer=?')
      .get(mode,customer)?.owner
    if(!owner)return {received:true}
    return run(owner,async()=>{
      if(!db.prepare('SELECT 1 FROM orbit_billing_events WHERE mode=? AND event_id=?').get(mode,event.id)) {
        await reconcile(account(owner))
        const now=Date.now()
        db.prepare('INSERT OR IGNORE INTO orbit_billing_events VALUES(?,?,?)').run(mode,event.id,now)
        db.prepare('DELETE FROM orbit_billing_events WHERE processed_at<?').run(now-31*day)
      }
      return {received:true}
    })
  }
  return {status,checkout,portal,webhook}
}
