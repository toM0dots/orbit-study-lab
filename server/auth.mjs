import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual } from "node:crypto"

const SESSION_SECONDS = 8 * 60 * 60
const ATTEMPT_WINDOW = 10 * 60 * 1000
const TOKEN = /^[A-Za-z0-9_-]{43}$/
const secret = () => randomBytes(32).toString("base64url")
const digest = value => createHash("sha256").update(value).digest()

function fail(status, code) {
  throw Object.assign(new Error(code), {status, code})
}

// OWASP's 64 MiB scrypt profile. Reject overload instead of queueing an
// unbounded number of expensive jobs or holding a SQLite lock while hashing.
const scryptV1 = {N: 2 ** 16, r: 8, p: 2, maxmem: 80 * 1024 * 1024}
let inFlight = 0
async function passwordHash(password, salt) {
  if (inFlight >= 2) fail(429, "rate_limited")
  inFlight++
  try {
    return await new Promise((resolve, reject) => {
      scrypt(password, salt, 32, scryptV1, (error, hash) => error ? reject(error) : resolve(hash))
    })
  } finally {
    inFlight--
  }
}

function parseInput(data) {
  const username = typeof data?.username === "string" ? data.username.trim() : ""
  if (!/^[A-Za-z0-9_-]{3,32}$/.test(username)) fail(400, "invalid_username")
  if (typeof data.password !== "string" || !data.password.isWellFormed()) fail(400, "invalid_password")
  const password = data.password.normalize("NFC")
  const length = Array.from(password).length
  if (length < 15 || length > 128) fail(400, "invalid_password")
  return {username, password}
}

export function createAuth(db, {secure = true, now = Date.now} = {}) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS auth_users (
      id TEXT PRIMARY KEY,
      username TEXT NOT NULL COLLATE NOCASE UNIQUE,
      salt BLOB NOT NULL,
      scrypt_v1 BLOB NOT NULL,
      recovery_hash BLOB NOT NULL
    ) STRICT;
    CREATE TABLE IF NOT EXISTS auth_sessions (
      token_hash BLOB PRIMARY KEY,
      user_id TEXT NOT NULL REFERENCES auth_users(id) ON DELETE CASCADE,
      expires INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS auth_session_user ON auth_sessions(user_id);
    CREATE INDEX IF NOT EXISTS auth_session_expiry ON auth_sessions(expires);
    CREATE TABLE IF NOT EXISTS auth_limits (
      bucket BLOB PRIMARY KEY,
      attempts INTEGER NOT NULL,
      expires INTEGER NOT NULL
    ) STRICT;
    CREATE INDEX IF NOT EXISTS auth_limit_expiry ON auth_limits(expires);
  `)
  const dummySalt = randomBytes(16)
  const dummyHash = randomBytes(32)
  const cookieName = secure ? "__Host-orbit" : "orbit-local"
  const cookie = (value, seconds) =>
    `${cookieName}=${value}; Max-Age=${seconds}; Path=/; HttpOnly; SameSite=Lax${secure ? "; Secure" : ""}`

  function readToken(header) {
    if (typeof header !== "string") return
    const prefix = cookieName + "="
    const items = header.split(";").map(part => part.trim()).filter(part => part.startsWith(prefix))
    if (items.length !== 1) return
    const value = items[0].slice(prefix.length)
    if (TOKEN.test(value)) return digest(value)
  }

  // All operations within the transaction are synchronous.
  function write(fn) {
    db.exec("BEGIN IMMEDIATE")
    try {
      const result = fn()
      db.exec("COMMIT")
      return result
    } catch (error) {
      db.exec("ROLLBACK")
      throw error
    }
  }

  const increment = db.prepare(`
    INSERT INTO auth_limits(bucket, attempts, expires) VALUES (?, 1, ?)
    ON CONFLICT(bucket) DO UPDATE SET attempts = attempts + 1
    RETURNING attempts
  `)
  const clearLimit = db.prepare("DELETE FROM auth_limits WHERE bucket=?")
  const accountBucket = (action, username) => digest(action + ":name:" + username.toLowerCase())

  function checkAttempt(action, input, ip) {
    const time = now()
    db.prepare("DELETE FROM auth_limits WHERE expires<=?").run(time)
    const expires = time + ATTEMPT_WINDOW
    const ipBucket = digest(action + ":ip:" + (ip || "unknown"))
    const ipLimit = action === "login" ? 60 : 15
    if (increment.get(ipBucket, expires).attempts > ipLimit) fail(429, "rate_limited")
    const parsed = parseInput(input)
    const bucket = accountBucket(action, parsed.username)
    const limit = action === "login" ? 10 : 5
    if (increment.get(bucket, expires).attempts > limit) fail(429, "rate_limited")
    return parsed
  }

  function issue(user, action) {
    const token = secret()
    const time = now()
    db.prepare("DELETE FROM auth_sessions WHERE expires<=?").run(time)
    db.prepare(`DELETE FROM auth_sessions WHERE user_id=? AND rowid NOT IN (
      SELECT rowid FROM auth_sessions WHERE user_id=? ORDER BY rowid DESC LIMIT 4
    )`).run(user.id, user.id)
    db.prepare("INSERT INTO auth_sessions(token_hash,user_id,expires) VALUES(?,?,?)")
      .run(digest(token), user.id, time + SESSION_SECONDS * 1000)
    clearLimit.run(accountBucket(action, user.username))
    return {user: {id: user.id, username: user.username}, cookie: cookie(token, SESSION_SECONDS)}
  }

  async function register(input, ip) {
    const {username, password} = checkAttempt("register", input, ip)
    const id = randomUUID()
    const salt = randomBytes(16)
    const hash = await passwordHash(password, salt)
    const recoveryKey = secret()
    return write(() => {
      const added = db.prepare(`INSERT INTO auth_users(id,username,salt,scrypt_v1,recovery_hash)
        VALUES(?,?,?,?,?) ON CONFLICT(username) DO NOTHING`)
        .run(id, username, salt, hash, digest(recoveryKey))
      if (!added.changes) fail(409, "username_taken")
      return {...issue({id, username}, "register"), recoveryKey}
    })
  }

  async function login(input, ip) {
    const {username, password} = checkAttempt("login", input, ip)
    const user = db.prepare("SELECT id, username, salt, scrypt_v1 FROM auth_users WHERE username=?").get(username)
    // Unknown names do the same expensive work and get the same failure.
    const hash = await passwordHash(password, user?.salt ?? dummySalt)
    if (!timingSafeEqual(hash, user?.scrypt_v1 ?? dummyHash) || !user) fail(401, "invalid_credentials")
    return write(() => {
      // A concurrent password reset may have completed during scrypt.
      if (!db.prepare("SELECT 1 FROM auth_users WHERE id=? AND salt=?").get(user.id, user.salt)) {
        fail(401, "invalid_credentials")
      }
      return issue(user, "login")
    })
  }

  async function recover(input, ip) {
    const {username, password} = checkAttempt("recover", input, ip)
    const key = typeof input.recoveryKey === "string" ? input.recoveryKey.trim() : ""
    if (!TOKEN.test(key)) fail(401, "invalid_recovery")
    const user = db.prepare("SELECT id, username, recovery_hash FROM auth_users WHERE username=?").get(username)
    if (!timingSafeEqual(digest(key), user?.recovery_hash ?? dummyHash) || !user) fail(401, "invalid_recovery")
    const salt = randomBytes(16)
    const hash = await passwordHash(password, salt)
    const recoveryKey = secret()
    return write(() => {
      const reset = db.prepare(`UPDATE auth_users SET salt=?, scrypt_v1=?, recovery_hash=?
        WHERE id=? AND recovery_hash=?`).run(salt, hash, digest(recoveryKey), user.id, user.recovery_hash)
      if (!reset.changes) fail(401, "invalid_recovery")
      db.prepare("DELETE FROM auth_sessions WHERE user_id=?").run(user.id)
      clearLimit.run(accountBucket("login", user.username))
      return {...issue(user, "recover"), recoveryKey}
    })
  }

  function session(header) {
    const hash = readToken(header)
    if (!hash) return null
    const user = db.prepare(`SELECT id, username FROM auth_users
      JOIN auth_sessions ON user_id=id WHERE token_hash=? AND expires>?`).get(hash, now())
    return user ? {...user} : null
  }

  function logout(header) {
    const hash = readToken(header)
    if (hash) db.prepare("DELETE FROM auth_sessions WHERE token_hash=?").run(hash)
    return cookie("", 0)
  }

  return {register, login, recover, session, logout}
}
