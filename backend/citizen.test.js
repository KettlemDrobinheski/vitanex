const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const http = require('node:http')
const handler = require('./src/handler')
const getPool = require('./src/database/pool')

const server = http.createServer(handler)
before(() => new Promise(resolve => server.listen(0, '127.0.0.1', resolve)))
after(async () => {
  server.close()
  if (process.env.TEST_DATABASE_URL) await getPool().end()
})

async function request(status, path = '', data) {
  const method = data === undefined ? 'GET' : 'PATCH'
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/cidadao' + path, {
    method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  })
  assert.equal(response.status, status, method + ' ' + path + ' retornou ' + response.status)
  return response.json()
}

test('rejeita tentativa de escolher o perfil ou alterar campos arbitrários', async () => {
  await request(400, '?perfil_id=2')
  await request(400, '/agendamentos/1/confirmar', { perfil_id: 2 })
  await request(400, '/agendamentos/1/cancelar', { status: 'realizado' })
  await request(400, '/notificacoes/0/ler', {})
  await request(405, '/agendamentos/1/cancelar')
  await request(404, '/agendamentos/1/remover', {})
})

test('portal demonstrativo, transições e notificações', { skip: !process.env.TEST_DATABASE_URL }, async t => {
  process.env.DATABASE_URL = process.env.TEST_DATABASE_URL
  const pool = getPool()
  const client = await pool.connect()
  try {
    // As requisições desta suíte compartilham uma transação real, revertida ao final.
    await client.query('BEGIN')
    t.mock.method(pool, 'query', client.query.bind(client))
    const initial = await request(200)
    assert.ok(initial.nome)
    const other = await client.query('SELECT id FROM agendamentos WHERE perfil_id = 2 LIMIT 1')
    const otherId = other.rows[0].id
    assert.ok(!initial.agendamentos.some(a => a.id === otherId))
    await request(404, '/agendamentos/' + otherId + '/cancelar', {})
    await request(404, '/agendamentos/' + otherId + '/confirmar', {})
    const foreign = await client.query("INSERT INTO notificacoes (perfil_id,mensagem) VALUES (2,'Teste fictício') RETURNING id")
    const foreignId = foreign.rows[0].id
    await request(404, '/notificacoes/' + foreignId + '/ler', {})

    const past = initial.agendamentos.find(a => !a.futuro && a.status === 'realizado')
    await request(409, '/agendamentos/' + past.id + '/cancelar', {})
    await request(409, '/agendamentos/' + past.id + '/confirmar', {})
    for (const type of ['consulta', 'exame']) {
      const next = initial.agendamentos.find(a => a.tipo === type && a.futuro)
      assert.ok(next, 'O seed de teste precisa de atendimento futuro do tipo ' + type)
      await client.query("UPDATE agendamentos SET status='agendado' WHERE id=$1", [next.id])
      const path = '/agendamentos/' + next.id
      await request(200, path + '/confirmar', {})
      await request(409, path + '/confirmar', {})
      const confirmed = await request(200)
      assert.equal(confirmed.agendamentos.find(a => a.id === next.id).status, 'confirmado')
      await request(200, path + '/cancelar', {})
      await request(409, path + '/cancelar', {})
      await request(409, path + '/confirmar', {})
      const history = await request(200)
      const cancelled = history.agendamentos.find(a => a.id === next.id)
      assert.equal(cancelled.status, 'cancelado')
      assert.equal(cancelled.futuro, false)
    }
    const result = await request(200)
    assert.equal(result.notificacoes.length, initial.notificacoes.length + 4)
    assert.ok(!result.notificacoes.some(n => n.id === foreignId))
    const notice = result.notificacoes[0]
    assert.equal(notice.lida, false)
    await request(200, '/notificacoes/' + notice.id + '/ler', {})
    assert.equal((await request(200)).notificacoes[0].lida, true)
  } finally {
    await client.query('ROLLBACK')
    client.release()
  }
})
