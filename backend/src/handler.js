const municipalities = require('./services/municipalities')
const getPool = require('./database/pool')
const { resources, readCatalog, fail, id } = require('./routes/resources')

const { paths, auth } = require('./routes/auth')
const citizen = require('./routes/citizen')

const messages = {
  400: 'Dados inválidos',
  401: 'Sessão inválida ou credenciais incorretas',
  403: 'Acesso não permitido',
  429: 'Muitas tentativas. Aguarde dez minutos e tente novamente.',
  404: 'Recurso não encontrado',
  405: 'Método não permitido',
  409: 'Agendamento indisponível para esta operação',
  413: 'Corpo muito grande',
  415: 'Envie application/json',
  500: 'Erro interno',
  503: 'Serviço indisponível',
}

function cors(req, res) {
  const origin = req.headers.origin
  res.setHeader('Vary', 'Origin')
  if (!origin) return
  const production = process.env.VERCEL === '1' || process.env.NODE_ENV === 'production'
  const fallback = production ? '' : 'http://localhost:5173'
  const allowed = (process.env.CORS_ORIGINS ?? fallback).split(',').map(s => s.trim())
  if (!allowed.includes(origin) || origin === 'null' || (production && !origin.startsWith('https://'))) fail(403)
  res.setHeader('Access-Control-Allow-Origin', origin)
  res.setHeader('Access-Control-Allow-Credentials', 'true')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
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

    if (path.startsWith('/api/municipios/')) {
      res.setHeader('Allow', 'GET, OPTIONS')
      if (method !== 'GET') fail(405)
      return send(200, await municipalities(path.slice('/api/municipios/'.length)))
    }

    if (paths.has(path)) {
      return send(path === '/api/cadastro' ? 201 : 200, await auth(req, res, path, body))
    }
    if (path === '/api/cidadao' || path.startsWith('/api/cidadao/')) {
      return send(200, await citizen(req, res, path, body))
    }

    const match = /^\/api\/([a-z]+)(?:\/([^/]+))?\/?$/.exec(path)
    if (!match || !resources.has(match[1])) fail(404)
    const [, table, raw] = match
    const item = raw === undefined ? null : Number(raw)
    if (raw && (!/^[1-9]\d*$/.test(raw) || !id(item))) fail(400)
    res.setHeader('Allow', 'GET, OPTIONS')
    if (method !== 'GET') fail(405)
    return send(200, await readCatalog(table, item))
  } catch (error) {
    const status = errorStatus(error)
    if (status === 409 && req.url.startsWith('/api/cidadao/diario/')) {
      return send(status, { error: 'Já existe uma emoção para esse dia.' })
    }
    send(status, { error: error.constraint === 'perfis_usuario_key' ? 'Nome de usuário indisponível.' : messages[status] })
  }
}
