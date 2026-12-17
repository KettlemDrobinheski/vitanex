const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const http = require('node:http')
const { randomUUID } = require('node:crypto')
const handler = require('./src/handler')
const getPool = require('./src/database/pool')

const server = http.createServer(handler)
const token = randomUUID()
process.env.API_TOKEN = token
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
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json', ...headers },
  })
  assert.equal(response.status, status, method + ' ' + path + ' retornou ' + response.status)
  if (status !== 204) return response.json()
}

test('validação, autorização e CORS', async () => {
  await request(204, 'OPTIONS', 'unidades', undefined, { Origin: 'http://localhost:5173' })
  await request(403, 'GET', 'unidades', undefined, { Origin: 'https://example.invalid' })
  await request(401, 'GET', 'diario', undefined, { Authorization: '' })
  await request(401, 'DELETE', 'estoque/1', undefined, { Authorization: '' })
  await request(405, 'POST', 'filas', {})
  await request(404, 'GET', 'inexistente')
  await request(400, 'GET', 'unidades/0')
  await request(400, 'POST', 'medicamentos', '{')
  await request(400, 'POST', 'medicamentos', { nome: '  ' })
  await request(400, 'PATCH', 'medicamentos/1', { id: 2 })
  await request(400, 'PATCH', 'estoque/1', { quantidade: -1 })
  await request(413, 'POST', 'medicamentos', 'x'.repeat(9000))
  await request(415, 'POST', 'medicamentos', '{}', { 'Content-Type': 'text/plain' })
})

test('PostgreSQL de teste com estrutura e seed', { skip: !process.env.TEST_DATABASE_URL }, async () => {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
  await request(200, 'GET', 'health')
  for (const table of ['perfis', 'unidades', 'especialidades', 'servicos', 'medicamentos',
    'estoque', 'filas', 'movimentacoes', 'agendamentos', 'notificacoes', 'diario', 'conteudos']) {
    const rows = await request(200, 'GET', table)
    assert.ok(rows.length)
    assert.deepEqual(await request(200, 'GET', table + '/' + rows[0].id), rows[0])
  }

  const name = "Demo d'água " + randomUUID()
  const created = []
  async function create(table, data, changes) {
    const row = await request(201, 'POST', table, data)
    const path = table + '/' + row.id
    created.unshift(path)
    assert.deepEqual(await request(200, 'GET', path), row)
    assert.deepEqual(await request(200, 'PATCH', path, changes), { ...row, ...changes })
    return row.id
  }
  try {
    const unidade_id = await create('unidades', { nome: name, municipio: 'Demo', tipo: 'UBS' }, { tipo: 'UPA' })
    const medicamento_id = await create('medicamentos', { nome: name }, { nome: name + ' B' })
    const especialidade_id = await create('especialidades', { nome: name }, { nome: name + ' C' })
    await create('servicos', { unidade_id, especialidade_id }, { unidade_id })
    await create('estoque', { unidade_id, medicamento_id, quantidade: 2 }, { quantidade: 0 })
    await request(409, 'DELETE', 'unidades/' + unidade_id)
    await request(409, 'POST', 'servicos', { unidade_id, especialidade_id })
    await request(409, 'POST', 'servicos', { unidade_id, especialidade_id: 2147483647 })
  } finally {
    for (const path of created) {
      await request(204, 'DELETE', path)
      await request(404, 'GET', path)
    }
  }
})
