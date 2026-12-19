import test from "node:test"
import assert from "node:assert/strict"
import { DatabaseSync } from "node:sqlite"
import { createAuth } from "../server/auth.mjs"

const input = {username: "Family_17", password: "A test passphrase with spaces"}
const ip = "192.0.2.17"
const pair = result => result.cookie.split(";")[0]

function fixture(t, secure = true) {
  const db = new DatabaseSync(":memory:")
  t.after(() => db.close())
  let clock = 1_700_000_000_000
  const options = {secure, now: () => clock}
  return {db, options, auth: createAuth(db, options), advance: ms => { clock += ms }}
}

test("Opaque sessions expire server-side, survive restart and can be revoked independently", async t => {
  const {db, options, auth, advance} = fixture(t)
  const one = await auth.register(input, ip)
  assert.equal(one.user.username, input.username)
  assert.deepEqual(Object.keys(one.user).sort(), ["id", "username"])
  assert.match(one.cookie, /^__Host-orbit=[\w-]{43}; Max-Age=28800; Path=\/; HttpOnly; SameSite=Lax; Secure$/)
  assert.match(one.recoveryKey, /^[\w-]{43}$/)
  const account = db.prepare("SELECT * FROM auth_users").get()
  assert.equal(account.salt.length, 16)
  assert.equal(account.scrypt_v1.length, 32)
  assert.equal(account.recovery_hash.length, 32)
  assert.notEqual(Buffer.from(account.recovery_hash).toString("base64url"), one.recoveryKey)
  const saved = db.prepare("SELECT token_hash FROM auth_sessions").get()
  assert.notEqual(Buffer.from(saved.token_hash).toString("base64url"), pair(one).split("=")[1])
  assert.equal(auth.session(), null)
  assert.equal(auth.session("other=" + pair(one)), null)
  assert.equal(auth.session(pair(one) + "; " + pair(one)), null)
  assert.equal(auth.session(pair(one) + "x"), null)
  const restarted = createAuth(db, options)
  assert.deepEqual(restarted.session("other=abc; " + pair(one)), one.user)
  const two = await auth.login({...input, username: "family_17"}, ip)
  assert.deepEqual(one.user, two.user)
  assert.notEqual(pair(one), pair(two))
  assert.equal(two.recoveryKey, undefined)
  assert.match(auth.logout(pair(one)), /^__Host-orbit=; Max-Age=0;/)
  assert.equal(auth.session(pair(one)), null)
  assert.deepEqual(auth.session(pair(two)), one.user)
  advance(8 * 60 * 60 * 1000)
  assert.equal(auth.session(pair(two)), null)
})

test("Registration and login validate names and full-length Unicode passwords", async t => {
  const {auth} = fixture(t, false)
  for (const username of [" a ", "john@example.org", "X".repeat(33), "漢字名", 123]) {
    await assert.rejects(auth.register({...input, username}, ip), {status: 400, code: "invalid_username"})
  }
  for (const password of [null, "🙂".repeat(14), "a".repeat(129), "\uD800".repeat(17)]) {
    await assert.rejects(auth.register({...input, password}, ip), {status: 400, code: "invalid_password"})
  }
  const account = {...input, password: "🙂".repeat(15)}
  const first = await auth.register(account, ip)
  assert.match(first.cookie, /^orbit-local=/)
  assert.doesNotMatch(first.cookie, /; Secure/)
  await assert.rejects(auth.register({...input, username: "FAMILY_17"}, ip), {status: 409, code: "username_taken"})
  for (const username of [input.username, "unknown"]) {
    await assert.rejects(auth.login({...input, username}, ip), {status: 401, code: "invalid_credentials"})
  }
  assert.deepEqual((await auth.login(account, ip)).user, first.user)
})

test("One recovery attempt wins and revokes every pre-reset session, including racing logins", async t => {
  const {auth} = fixture(t)
  const old = await auth.register(input, ip)
  const old2 = await auth.login(input, ip)
  const update = {...input, password: "A replacement passphrase", recoveryKey: old.recoveryKey}
  await assert.rejects(auth.recover({...update, recoveryKey: "x".repeat(43)}, ip), {code: "invalid_recovery"})
  assert.deepEqual(auth.session(pair(old)), old.user)
  const results = await Promise.allSettled([auth.recover(update, ip), auth.recover(update, ip)])
  const wins = results.filter(r => r.status === "fulfilled")
  assert.equal(wins.length, 1)
  assert.equal(results.find(r => r.status === "rejected").reason.code, "invalid_recovery")
  const next = wins[0].value
  assert.notEqual(next.recoveryKey, old.recoveryKey)
  assert.deepEqual(auth.session(pair(next)), old.user)
  assert.equal(auth.session(pair(old)), null)
  assert.equal(auth.session(pair(old2)), null)
  await assert.rejects(auth.recover(update, ip), {code: "invalid_recovery"})
  await assert.rejects(auth.login(input, ip), {code: "invalid_credentials"})
  const [login, reset] = await Promise.allSettled([
    auth.login(update, ip),
    auth.recover({...input, recoveryKey: next.recoveryKey}, ip)
  ])
  assert.equal(reset.status, "fulfilled")
  if (login.status === "fulfilled") assert.equal(auth.session(pair(login.value)), null)
  else assert.equal(login.reason.code, "invalid_credentials")
  assert.deepEqual(auth.session(pair(reset.value)), old.user)
})

test("Per-IP and per-account limits persist across restarts, expire and separate operations", async t => {
  const {db, auth, advance, options} = fixture(t)
  for (let i = 0; i < 5; i++) {
    await assert.rejects(auth.recover(input, "192.0.2." + i), {code: "invalid_recovery"})
  }
  const restarted = createAuth(db, options)
  await assert.rejects(restarted.recover({...input, username: "family_17"}, ip), {status: 429, code: "rate_limited"})
  for (const method of ["register", "login"]) {
    const cap = method === "register" ? 15 : 60
    for (let i = 0; i < cap; i++) {
      await assert.rejects(restarted[method]({}, ip), {code: "invalid_username"})
    }
    await assert.rejects(restarted[method](input, ip), {status: 429, code: "rate_limited"})
  }
  advance(10 * 60 * 1000)
  await assert.rejects(restarted.recover(input, ip), {code: "invalid_recovery"})
  assert.equal((await restarted.register(input, ip)).user.username, input.username)
})
