const { createHash, randomBytes, scrypt, timingSafeEqual } = require('node:crypto')
const { promisify } = require('node:util')
const getPool = require('../database/pool')
const { fail } = require('../routes/resources')

const derive = promisify(scrypt)
const hash = value => createHash('sha256').update(value).digest('hex')
const secure = process.env.VERCEL === '1' || process.env.NODE_ENV === 'production'
const cookieName = secure ? '__Host-vitanex' : 'vitanex'
const fallbackSalt = randomBytes(16).toString('hex')

async function key(password, salt) {
  return derive(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 })
}

async function encode(password) {
  const salt = randomBytes(16).toString('hex')
  return 'scrypt:' + salt + ':' + (await key(password, salt)).toString('hex')
}

async function matches(password, stored) {
  const [, salt, expected] = stored?.split(':') ?? []
  const actual = await key(password, salt || fallbackSalt)
  return Boolean(expected) && timingSafeEqual(actual, Buffer.from(expected, 'hex'))
}

// O contador é compartilhado pelas instâncias da API e não guarda o usuário em claro.
async function throttle(bucket, max = 5) {
  const digest = hash(bucket)
  const { rows } = await getPool().query(`
    INSERT INTO tentativas_login (chave, total, ate)
    VALUES ($1, 1, now() + interval '10 minutes')
    ON CONFLICT (chave) DO UPDATE SET
      total = CASE WHEN tentativas_login.ate <= now() THEN 1 ELSE tentativas_login.total + 1 END,
      ate = CASE WHEN tentativas_login.ate <= now() THEN excluded.ate ELSE tentativas_login.ate END
    RETURNING total
  `, [digest])
  if (rows[0].total > max) fail(429)
  return digest
}

function cookie(res, token, seconds) {
  const policy = secure ? 'Secure; SameSite=None; Partitioned' : 'SameSite=Lax'
  res.setHeader('Set-Cookie', `${cookieName}=${token}; Path=/; HttpOnly; Max-Age=${seconds}; ${policy}`)
}

function sessionKey(req) {
  const pair = req.headers.cookie?.split(';').map(v => v.trim()).find(v => v.startsWith(cookieName + '='))
  const token = pair?.slice(cookieName.length + 1)
  return /^[0-9a-f]{64}$/.test(token) ? hash(token) : null
}

async function current(req) {
  const digest = sessionKey(req)
  if (!digest) fail(401)
  const { rows } = await getPool().query(`
    SELECT p.id, p.nome, p.usuario, p.municipio, p.temporario, s.expira_em
    FROM sessoes s JOIN perfis p ON p.id = s.perfil_id
    WHERE s.resumo = $1 AND s.expira_em > now() AND p.tipo = 'cidadao'
  `, [digest])
  if (!rows.length) fail(401)
  return rows[0]
}

async function issue(client, req, profile) {
  const token = randomBytes(32).toString('hex')
  const seconds = profile.temporario ? 1800 : 28800
  await client.query('DELETE FROM sessoes WHERE resumo = $1 OR expira_em <= now()', [sessionKey(req)])
  await client.query('DELETE FROM tentativas_login WHERE ate <= now()')
  await client.query(`
    INSERT INTO sessoes (resumo, perfil_id, expira_em)
    VALUES ($1, $2, now() + $3 * interval '1 second')
  `, [hash(token), profile.id, seconds])
  return { token, seconds }
}

module.exports = { encode, matches, throttle, cookie, current, issue, sessionKey }
