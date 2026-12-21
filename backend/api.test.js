const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const http = require('node:http')
const handler = require('./src/handler')
const getPool = require('./src/database/pool')

const server = http.createServer(handler)
process.env.CORS_ORIGINS = 'http://localhost:5173'
before(() => new Promise(resolve => server.listen(0, '127.0.0.1', resolve)))
after(async () => {
  server.close()
  if (process.env.TEST_DATABASE_URL) await getPool().end()
})

async function request(status, method, path, data, headers = {}) {
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/' + path, {
    method,
    body: typeof data === 'string' ? data : JSON.stringify(data),
    headers: { 'Content-Type': 'application/json', ...headers },
  })
  assert.equal(response.status, status, method + ' ' + path + ' retornou ' + response.status)
  if (status !== 204) return response.json()
}

test('validação, autorização e CORS', async () => {
  await request(204, 'OPTIONS', 'unidades', undefined, { Origin: 'http://localhost:5173' })
  await request(403, 'GET', 'unidades', undefined, { Origin: 'https://example.invalid' })
  for (const path of ['perfis', 'diario', 'agendamentos', 'notificacoes', 'movimentacoes', 'filas']) {
    await request(404, 'GET', path)
    await request(404, 'GET', path + '/1')
  }
  for (const path of ['unidades', 'especialidades', 'servicos', 'medicamentos', 'estoque', 'conteudos']) {
    await request(405, 'POST', path, {})
    await request(405, 'PATCH', path + '/1', {})
    await request(405, 'DELETE', path + '/1')
  }
  await request(404, 'GET', 'inexistente')
  await request(400, 'GET', 'unidades/0')
  const confirm = 'cidadao/agendamentos/1/confirmar'
  await request(400, 'PATCH', confirm, '{')
  await request(413, 'PATCH', confirm, 'x'.repeat(9000))
  await request(415, 'PATCH', confirm, '{}', { 'Content-Type': 'text/plain' })
})

test('CORS de produção exige origem HTTPS explícita e preserva cookies', async t => {
  const { CORS_ORIGINS, VERCEL } = process.env
  t.after(() => {
    process.env.CORS_ORIGINS = CORS_ORIGINS
    if (VERCEL === undefined) delete process.env.VERCEL
    else process.env.VERCEL = VERCEL
  })
  process.env.VERCEL = '1'
  delete process.env.CORS_ORIGINS
  await request(403, 'OPTIONS', 'cidadao', undefined, { Origin: 'http://localhost:5173' })
  const origin = 'https://portal.example.org'
  process.env.CORS_ORIGINS = origin + ',http://portal.example.org'
  await request(403, 'OPTIONS', 'cidadao', undefined, { Origin: 'http://portal.example.org' })
  await request(403, 'OPTIONS', 'cidadao', undefined, { Origin: origin + '.invalid' })
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/cidadao', {
    method: 'OPTIONS', headers: { Origin: origin },
  })
  assert.equal(response.status, 204)
  assert.equal(response.headers.get('access-control-allow-origin'), origin)
  assert.equal(response.headers.get('access-control-allow-credentials'), 'true')
  assert.equal(response.headers.get('cache-control'), 'no-store')
})

test('PostgreSQL e catálogos de leitura', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
  await request(200, 'GET', 'health')
  for (const table of ['unidades', 'especialidades', 'servicos', 'medicamentos', 'estoque', 'conteudos']) {
    const rows = await request(200, 'GET', table)
    assert.ok(rows.length)
    assert.deepEqual(await request(200, 'GET', table + '/' + rows[0].id), rows[0])
  }
})

test('municípios por UF, sem envio de informações do usuário', async t => {
  const original = global.fetch
  let calls = 0
  t.mock.method(global, 'fetch', async (url, options) => {
    if (url.startsWith('http://127.0.0.1:')) return original(url, options)
    assert.equal(url, 'https://servicodados.ibge.gov.br/api/v1/localidades/estados/SC/municipios')
    assert.ok(options.signal instanceof AbortSignal)
    assert.equal(options.headers, undefined)
    calls++
    if (calls === 1) return Response.json([{ id: 2, nome: 'B', extra: true }, { id: 1, nome: 'A' }])
    if (calls === 2) return new Response('', { status: 502 })
    if (calls === 3) return Response.json([{}])
    throw new DOMException('Timeout', 'TimeoutError')
  })
  await request(400, 'GET', 'municipios/XX')
  await request(405, 'POST', 'municipios/SC', {})
  assert.deepEqual(await request(200, 'GET', 'municipios/SC?busca=local'), [{ id: 1, nome: 'A' }, { id: 2, nome: 'B' }])
  for (let i = 0; i < 3; i++) await request(503, 'GET', 'municipios/SC')
  assert.equal(calls, 4)
})

test('serviços e estoque por unidade fictícia', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
  const units = await request(200, 'GET', 'unidades')
  for (const type of ['UBS', 'CAPS', 'UPA', 'Hospital']) {
    const unit = units.find(u => u.tipo === type)
    assert.ok(unit.municipio && unit.servicos.some(s => s.especialidade && s.tipo))
  }
  const meds = await request(200, 'GET', 'medicamentos')
  const places = meds.flatMap(m => m.locais)
  assert.deepEqual(new Set(places.map(p => p.situacao)), new Set(['Disponível', 'Estoque baixo', 'Indisponível']))
  assert.ok(places.every(p => units.some(u => u.nome === p.unidade && u.municipio === p.municipio)))
})
