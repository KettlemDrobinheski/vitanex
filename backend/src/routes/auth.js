const { randomBytes } = require('node:crypto')
const getPool = require('../database/pool')
const { fail } = require('./resources')
const { encode, matches, throttle, cookie, current, issue, sessionKey } = require('../services/session')

function fields(data, keys) {
  if (!data || typeof data !== 'object' || Array.isArray(data) ||
      Object.keys(data).length !== keys.length ||
      !keys.every(k => typeof data[k] === 'string')) fail(400)
}

function username(value) {
  const name = value.trim().toLowerCase()
  if (!/^[a-z0-9_]{3,32}$/.test(name)) fail(400)
  return name
}

function text(value) {
  const clean = value.trim()
  if (clean.length < 2 || clean.length > 100 || !/^[\p{L}\p{M} .'-]+$/u.test(clean)) fail(400)
  return clean
}

function password(value, confirmation = value) {
  if (value.length < 10 || value.length > 128 || !value.trim() || value !== confirmation) fail(400)
  return value
}

async function transaction(work) {
  const client = await getPool().connect()
  try {
    await client.query('BEGIN')
    const result = await work(client)
    await client.query('COMMIT')
    return result
  } catch (error) {
    await client.query('ROLLBACK')
    throw error
  } finally {
    client.release()
  }
}

async function createAccount(req, data, temporary) {
  fields(data, temporary ? [] : ['nome', 'usuario', 'municipio', 'senha', 'confirmacao'])
  const user = temporary ? 'visitante_' + randomBytes(8).toString('hex') : username(data.usuario)
  const name = temporary ? 'Visitante' : text(data.nome)
  const city = temporary ? 'Vila Exemplo' : text(data.municipio)
  if (!temporary) password(data.senha, data.confirmacao)
  await throttle('criacao:' + req.socket.remoteAddress, 30)
  const secret = temporary ? null : await encode(data.senha)
  return transaction(async client => {
    const { rows } = await client.query(`
      INSERT INTO perfis (nome, usuario, municipio, senha_hash, temporario)
      VALUES ($1, $2, $3, $4, $5) RETURNING id, temporario
    `, [name, user, city, secret, temporary])
    const profile = rows[0]
    // Serviços de clínica geral e radiologia do seed 02.
    await client.query(`
      INSERT INTO agendamentos (perfil_id, servico_id, tipo, inicio, status)
      VALUES ($1, 1, 'consulta', now() + interval '3 days', 'agendado'),
             ($1, 4, 'exame', now() + interval '6 days', 'agendado'),
             ($1, 1, 'consulta', now() - interval '2 weeks', 'realizado')
    `, [profile.id])
    await client.query("INSERT INTO notificacoes (perfil_id, mensagem) VALUES ($1, 'Sua agenda demonstrativa está disponível.')", [profile.id])
    return issue(client, req, profile)
  })
}

async function login(req, data) {
  fields(data, ['usuario', 'senha'])
  const user = username(data.usuario)
  password(data.senha)
  const bucket = await throttle('login:' + user)
  const { rows } = await getPool().query(`
    SELECT id, senha_hash FROM perfis
    WHERE usuario = $1 AND tipo = 'cidadao' AND NOT temporario
  `, [user])
  if (!await matches(data.senha, rows[0]?.senha_hash)) fail(401)
  return transaction(async client => {
    const result = await client.query('SELECT id FROM perfis WHERE id=$1 AND senha_hash=$2 AND usuario=$3 FOR UPDATE',
      [rows[0].id, rows[0].senha_hash, user])
    if (!result.rowCount) fail(401)
    await client.query('DELETE FROM tentativas_login WHERE chave = $1', [bucket])
    return issue(client, req, rows[0])
  })
}

async function changePassword(req, data, profile) {
  fields(data, ['atual', 'senha', 'confirmacao'])
  if (profile.temporario) fail(403)
  password(data.atual)
  password(data.senha, data.confirmacao)
  if (data.atual === data.senha) fail(400)
  const bucket = await throttle('troca:' + profile.id)
  const { rows } = await getPool().query('SELECT senha_hash FROM perfis WHERE id=$1', [profile.id])
  if (!await matches(data.atual, rows[0].senha_hash)) fail(401)
  const secret = await encode(data.senha)
  return transaction(async client => {
    const result = await client.query(`
      UPDATE perfis SET senha_hash=$1 WHERE id=$2 AND senha_hash=$3
      AND EXISTS (SELECT FROM sessoes WHERE resumo=$4 AND perfil_id=$2 AND expira_em > now())
    `, [secret, profile.id, rows[0].senha_hash, sessionKey(req)])
    if (!result.rowCount) fail(401)
    await client.query('DELETE FROM tentativas_login WHERE chave=$1', [bucket])
    await client.query('DELETE FROM sessoes WHERE perfil_id=$1', [profile.id])
    return issue(client, req, profile)
  })
}

const paths = new Map([
  ['/api/cadastro', 'POST'], ['/api/login', 'POST'], ['/api/demonstracao', 'POST'],
  ['/api/sair', 'POST'], ['/api/perfil', 'PATCH'], ['/api/perfil/senha', 'PATCH'],
])

async function auth(req, res, path, body) {
  if (req.method !== paths.get(path)) fail(405)
  if (req.url.includes('?')) fail(400)
  const data = await body(req)
  if (path === '/api/sair') {
    fields(data, [])
    await getPool().query('DELETE FROM sessoes WHERE resumo=$1', [sessionKey(req)])
    cookie(res, '', 0)
    return { ok: true }
  }
  let session
  if (path === '/api/perfil') {
    const profile = await current(req)
    fields(data, ['nome', 'usuario', 'municipio'])
    await getPool().query(`
      UPDATE perfis SET nome=$1, usuario=$2, municipio=$3 WHERE id=$4 AND tipo='cidadao'
    `, [text(data.nome), username(data.usuario), text(data.municipio), profile.id])
    return { ok: true }
  } else if (path === '/api/perfil/senha') {
    session = await changePassword(req, data, await current(req))
  } else if (path === '/api/login') {
    session = await login(req, data)
  } else {
    session = await createAccount(req, data, path === '/api/demonstracao')
  }
  cookie(res, session.token, session.seconds)
  return { ok: true }
}

module.exports = { paths, auth }
