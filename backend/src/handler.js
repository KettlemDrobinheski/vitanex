const { timingSafeEqual } = require('node:crypto')
const getPool = require('./database/pool')
const { resources, statement, fail, id } = require('./routes/resources')

const messages = {
  400: 'Dados inválidos',
  401: 'Autorização necessária',
  403: 'Origem não permitida',
  404: 'Recurso não encontrado',
  405: 'Método não permitido',
  409: 'Registro duplicado ou vínculo inválido',
  413: 'Corpo muito grande',
  415: 'Envie application/json',
  500: 'Erro interno',
  503: 'Serviço indisponível',
}

function authorize(req) {
  const token = process.env.API_TOKEN
  if (!token || token.length < 32) fail(503)
  const expected = Buffer.from('Bearer ' + token)
  const received = Buffer.from(req.headers.authorization || '')
  if (received.length !== expected.length || !timingSafeEqual(received, expected)) fail(401)
}

function cors(req, res) {
  const origin = req.headers.origin
  res.setHeader('Vary', 'Origin')
  if (!origin) return
  const allowed = (process.env.CORS_ORIGINS ?? 'http://localhost:5173').split(',').map(s => s.trim())
  if (!allowed.includes(origin) || origin === 'null') fail(403)
  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE, OPTIONS')
}

async function body(req) {
  if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json') fail(415)
  const limit = 8192
  if (Number(req.headers['content-length']) > limit) fail(413)
  if (req.body !== undefined) {
    if (Buffer.byteLength(JSON.stringify(req.body)) > limit) fail(413)
    return req.body
  }
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > limit) fail(413)
    chunks.push(chunk)
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString())
  } catch {
    fail(400)
  }
}

function errorStatus(error) {
  if (Object.hasOwn(messages, error.status)) return error.status
  if (['23503', '23505'].includes(error.code)) return 409
  if (['23514', '23502', '22001', '22021'].includes(error.code)) return 400
  if (/^(08|28|3D|53|57|E|MODULE_NOT_FOUND)/.test(error.code) || error.message === 'Query read timeout') return 503
  return 500
}

module.exports = async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  const send = (status, data) => {
    res.statusCode = status
    res.end(JSON.stringify(data))
  }

  try {
    cors(req, res)
    const { method } = req
    if (method === 'OPTIONS') return send(204)
    const path = req.url.split('?')[0]
    if (method === 'GET' && path === '/') return send(200, { project: 'VITANEX', status: 'online' })
    if (method === 'GET' && path === '/api/health') {
      await getPool().query('SELECT 1')
      return send(200, { database: 'online' })
    }

    const match = /^\/api\/([a-z]+)(?:\/([^/]+))?\/?$/.exec(path)
    if (!match || !resources.has(match[1])) fail(404)
    const [, table, raw] = match
    const item = raw === undefined ? null : Number(raw)
    if (raw && (!/^[1-9]\d*$/.test(raw) || !id(item))) fail(400)
    const resource = resources.get(table)
    const methods = ['GET', 'OPTIONS']
    if (resource.fields) methods.push(...(item ? ['PATCH', 'DELETE'] : ['POST']))
    if (!methods.includes(method)) {
      res.setHeader('Allow', methods.join(', '))
      fail(405)
    }
    if (resource.private || method !== 'GET') authorize(req)
    const data = ['POST', 'PATCH'].includes(method) ? await body(req) : null
    const query = statement(table, method, item, data)
    const { rows } = await getPool().query(...query)
    if (item && !rows.length) fail(404)
    if (method === 'DELETE') return send(204)
    if (method === 'POST') {
      res.setHeader('Location', path.replace(/\/$/, '') + '/' + rows[0].id)
      return send(201, rows[0])
    }
    return send(200, item ? rows[0] : rows)
  } catch (error) {
    const status = errorStatus(error)
    if (status === 401) res.setHeader('WWW-Authenticate', 'Bearer')
    send(status, { error: messages[status] })
  }
}
