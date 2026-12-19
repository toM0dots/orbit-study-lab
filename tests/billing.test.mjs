import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import Stripe from 'stripe'
import {createBilling} from '../server/billing.mjs'

const origin='https://example.test'
const user={id:'acct_1',username:'family'}
const second={id:'acct_2',username:'second'}
const env={STRIPE_SECRET_KEY:'sk_test_fake',STRIPE_PRICE_ID:'price_plus',STRIPE_WEBHOOK_SECRET:'whsec_fixture'}
const now=Math.floor(Date.now()/1000)
function signed(type,id,customer='cus_1',live=false,timestamp=undefined) {
  const payload=JSON.stringify({id,type,object:'event',livemode:live,
    data:{object:{customer,charge:'ch_1',status:'paid',metadata:{orbit_account:second.id}}}})
  return [Buffer.from(payload),Stripe.webhooks.generateTestHeaderString({
    payload,secret:env.STRIPE_WEBHOOK_SECRET,timestamp
  })]
}
function fixture(t) {
  const db=new DatabaseSync(':memory:')
  t.after(()=>db.close())
  const m={customers:[],sessions:[],requests:[],queries:0,disputes:[]}
  m.price={id:'price_plus',active:true,type:'one_time',unit_amount:1990,currency:'cny',livemode:false}
  m.stripe={
    prices:{retrieve:async()=>m.price},
    customers:{create:async(data,options)=>{
      const customer={id:'cus_'+(m.customers.length+1),livemode:false,...data,options}
      m.customers.push(customer)
      return customer
    }},
    charges:{retrieve:async()=>m.sessions[0].payment_intent.latest_charge},
    disputes:{list:async()=>({data:m.disputes})},
    checkout:{sessions:{
      create:async(data,{idempotencyKey})=>{
        m.requests.push({data,idempotencyKey})
        const found=m.sessions.find(s=>s.idempotencyKey===idempotencyKey)
        if(found)return found
        const id='cs_'+(m.sessions.length+1)
        const session={...data,id,status:'open',livemode:false,idempotencyKey,url:'https://checkout.stripe.com/c/pay/'+id,
          amount_total:m.price.unit_amount,payment_status:'unpaid',
          line_items:{has_more:false,data:[{quantity:1,price:{id:m.price.id},currency:'cny',amount_total:m.price.unit_amount}]}}
        m.sessions.push(session)
        if(m.disconnect)throw Error('Response lost')
        return session
      },
      retrieve:async(id,{expand})=>{
        m.queries++
        if(m.offline)throw Error('Offline')
        assert.ok(expand.includes('payment_intent.latest_charge'))
        assert.ok(expand.includes('line_items'))
        return m.sessions.find(s=>s.id===id)
      }
    }}
  }
  m.db=db
  m.billing=createBilling(db,{origin,env,stripe:m.stripe})
  m.pay=(created=now)=>{
    const s=m.sessions[0]
    const charge={id:'ch_1',created,customer:s.customer,payment_intent:'pi_1',currency:'cny',status:'succeeded',
      paid:true,captured:true,livemode:false,amount:1990,amount_captured:1990,disputed:false,refunded:false,amount_refunded:0}
    const pi={id:'pi_1',customer:s.customer,livemode:false,status:'succeeded',metadata:{...s.metadata},
      currency:'cny',amount:1990,amount_received:1990,latest_charge:charge}
    Object.assign(s,{status:'complete',payment_status:'paid',payment_intent:pi,url:null})
    return charge
  }
  return m
}
test('Payments require trusted origin, Stripe test config, explicit opt-in and HTTPS for live mode',async t=>{
  const {db,stripe}=fixture(t)
  const live={...env,STRIPE_SECRET_KEY:'sk_live_fake'}
  for(const [config,url] of [[{},origin],[{...env,STRIPE_WEBHOOK_SECRET:''},origin],
    [live,origin],[{...live,STRIPE_ALLOW_LIVE:'true'},'http://localhost:5000'],[env,'http://example.test']]){
    const b=createBilling(db,{env:config,origin:url,stripe})
    assert.equal((await b.status(user)).enabled,false)
    await assert.rejects(b.checkout(user),{status:503,code:'billing_unavailable'})
  }
  const testServer=createBilling(db,{env,origin:'http://localhost:5000',stripe})
  const view=await testServer.status(null)
  assert.equal(view.mode,'test')
  assert.deepEqual(view.price,{amount:1990,currency:'cny',interval:'30_days'})
  assert.equal(view.active,false)
  assert.equal(view.canManage,false)
  assert.doesNotMatch(JSON.stringify(view),/sk_test_|whsec_/)
})
test('Only the configured fixed one-time CNY price is offered',async t=>{
  const m=fixture(t),original=m.price
  for(const extra of [{active:false},{unit_amount:null},{livemode:true},{type:'recurring'},
    {recurring:{interval:'month'}},{currency:'usd'},{unit_amount:2990},{custom_unit_amount:{}}]){
    m.price={...original,...extra}
    await assert.rejects(m.billing.checkout(user),{code:'billing_unavailable'})
  }
  assert.equal(m.customers.length,0)
  m.price={...original,unit_amount:2990}
  const custom=createBilling(m.db,{env:{...env,ORBIT_PRICE_FEN:'2990'},origin,stripe:m.stripe})
  assert.equal((await custom.status(user)).price.amount,2990)
})
test('Checkout binds one authenticated customer, purchase and fixed amount with dynamic payment methods',async t=>{
  const m=fixture(t),b=m.billing
  await assert.rejects(b.checkout(null),{status:401})
  const [one,two]=await Promise.all([b.checkout(user),b.checkout(user)])
  assert.deepEqual(one,two)
  assert.equal(m.sessions.length,1)
  assert.equal(m.customers.length,1)
  const call=m.requests[0].data
  assert.equal(call.customer,'cus_1')
  assert.equal(call.mode,'payment')
  assert.equal(call.currency,'cny')
  assert.equal(call.payment_method_types,undefined)
  assert.equal(call.adaptive_pricing.enabled,false)
  assert.equal(call.client_reference_id,user.id)
  assert.deepEqual(call.line_items,[{price:env.STRIPE_PRICE_ID,quantity:1}])
  assert.equal(call.success_url,origin+'/?billing=success')
  assert.equal(call.cancel_url,origin+'/?billing=cancel')
  assert.equal((await b.status(user)).active,false)
  await b.checkout(second)
  assert.equal(m.sessions[1].customer,'cus_2')
})
test('Lost responses, concurrent tabs and server restarts reuse one attempt until it expires',async t=>{
  const m=fixture(t)
  m.disconnect=true
  await assert.rejects(m.billing.checkout(user),{code:'billing_unavailable'})
  m.disconnect=false
  const b=createBilling(m.db,{env,origin,stripe:m.stripe})
  await b.checkout(user)
  assert.equal(m.sessions.length,1)
  assert.equal(m.requests[0].idempotencyKey,m.requests[1].idempotencyKey)
  m.sessions[0].status='expired'
  await b.checkout(user)
  assert.equal(m.sessions.length,2)
  assert.notEqual(m.sessions[0].idempotencyKey,m.sessions[1].idempotencyKey)
})
test('A pending wallet payment blocks new purchases. Paid passes end 30 days after the original charge.',async t=>{
  const m=fixture(t),b=m.billing
  await b.checkout(user)
  m.sessions[0].status='complete'
  await assert.rejects(b.checkout(user),{code:'checkout_pending'})
  const charge=m.pay(now-700)
  const result=await b.status(user)
  assert.equal(result.active,true)
  assert.equal(result.endsAt,new Date((now-700+30*86400)*1000).toISOString())
  assert.equal((await b.status(second)).active,false)
  await assert.rejects(b.checkout(user),{code:'already_active'})
  charge.created=now-31*86400
  assert.equal((await b.status(user)).active,false)
  await b.checkout(user)
  assert.equal(m.sessions.length,2)
})
test('No mismatched ownership, amounts, currency, line items, unpaid or unverified charge can grant access',async t=>{
  const m=fixture(t),b=m.billing
  await b.checkout(user)
  m.pay()
  const paid=m.sessions[0]
  for(const mutate of [
    s=>s.customer='cus_wrong',s=>s.client_reference_id='unknown',s=>s.metadata.orbit_account=second.id,
    s=>s.livemode=true,s=>s.mode='subscription',s=>s.currency='usd',s=>s.amount_total=1,
    s=>s.line_items.data[0].quantity=2,s=>s.line_items.data[0].price.id='price_other',
    s=>s.line_items.has_more=true,s=>s.line_items.data.push({}),
    s=>s.payment_intent.amount_received=1,s=>s.payment_intent.customer='cus_2',
    s=>s.payment_intent.latest_charge.customer='cus_2',s=>s.payment_intent.latest_charge.paid=false,
    s=>s.payment_intent.latest_charge.captured=false,s=>s.payment_intent.latest_charge.amount_captured=19]){
    m.sessions[0]=structuredClone(paid)
    mutate(m.sessions[0])
    await assert.rejects(b.status(user),{code:'billing_unavailable'})
  }
  m.sessions[0]=paid
  paid.payment_status='unpaid'
  assert.equal((await b.status(user)).active,false)
  paid.payment_intent.status='processing'
  await assert.rejects(b.checkout(user),{code:'checkout_pending'})
  paid.payment_intent.status='requires_payment_method'
  assert.equal((await b.status(user)).state,'payment_required')
  m.offline=true
  await assert.rejects(b.status(user),{code:'billing_unavailable'})
})
test('Changing, archiving or removing a price does not revoke a paid pass',async t=>{
  const m=fixture(t)
  await m.billing.checkout(user)
  m.pay()
  const prev=await m.billing.status(user)
  for(const next of [{...m.price,active:false},{...m.price,id:'price_new',unit_amount:2990},null]){
    m.price=next
    const updated=createBilling(m.db,{origin,stripe:m.stripe,
      env:{...env,STRIPE_PRICE_ID:next?.id,ORBIT_PRICE_FEN:String(next?.unit_amount)}})
    const status=await updated.status(user)
    assert.equal(status.active,true)
    assert.equal(status.endsAt,prev.endsAt)
    if(next?.active)await assert.rejects(updated.checkout(user),{code:'already_active'})
  }
})
test('Stripe SDK verifies exact bytes, signature age and mode. Unknown customers cannot claim another account.',async t=>{
  const m=fixture(t),b=m.billing
  await b.checkout(user)
  const [raw,header]=signed('checkout.session.completed','evt_1')
  await assert.rejects(b.webhook(Buffer.concat([raw,Buffer.from(' ')]),header),{status:400})
  await assert.rejects(b.webhook(raw,undefined),{status:400})
  await assert.rejects(b.webhook(...signed('payment_intent.succeeded','evt_1','cus_1',false,100)),{status:400})
  await b.webhook(...signed('checkout.session.completed','evt_unknown','cus_other'))
  await b.webhook(...signed('checkout.session.completed','evt_live','cus_1',true))
  assert.equal(m.queries,0)
  await b.webhook(raw,header)
  assert.equal((await b.status(user)).active,false)
  assert.equal((await b.status(second)).active,false)
})
test('Reconcile refunds and dispute changes despite duplicate events, retries and late success events',async t=>{
  const m=fixture(t),b=m.billing
  await b.checkout(user)
  const charge=m.pay()
  const paid=signed('checkout.session.async_payment_succeeded','evt_paid')
  m.offline=true
  await assert.rejects(b.webhook(...paid),{status:503})
  m.offline=false
  const state=()=>m.db.prepare('SELECT state FROM orbit_pass WHERE owner=?').get(user.id).state
  const initial=m.queries
  await Promise.all([b.webhook(...paid),b.webhook(...paid)])
  assert.equal(m.queries,initial+1)
  assert.equal(state(),'active')
  charge.disputed=true
  m.disputes=[{charge:'ch_1',status:'under_review'}]
  await b.webhook(...signed('charge.dispute.created','evt_dispute',null))
  assert.equal(state(),'payment_required')
  m.disputes[0].status='won'
  await b.webhook(...signed('charge.dispute.closed','evt_won',null))
  assert.equal(state(),'active')
  charge.amount_refunded=200
  await b.webhook(...signed('charge.refunded','evt_refund'))
  assert.equal(state(),'payment_required')
  charge.refunded=true
  charge.amount_refunded=1990
  await b.webhook(...signed('checkout.session.completed','evt_late'))
  await b.webhook(...paid)
  assert.equal(state(),'payment_required')
  assert.equal((await b.status(user)).active,false)
})
