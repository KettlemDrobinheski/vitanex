const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const http = require('node:http')
const handler = require('./src/handler')
const getPool = require('./src/database/pool')

const { randomBytes, createHash } = require('node:crypto')
const server = http.createServer(handler)
before(() => new Promise(resolve => server.listen(0, '127.0.0.1', resolve)))
after(async () => {
  server.close()
  if (process.env.TEST_DATABASE_URL) await getPool().end()
})

let cookie = ''
async function request(status, path = '', data, method = data === undefined ? 'GET' : 'PATCH') {
  const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/cidadao' + path, {
    method, headers: { Cookie: cookie, 'Content-Type': 'application/json' }, body: JSON.stringify(data),
  })
  assert.equal(response.status, status, method + ' ' + path + ' retornou ' + response.status)
  return response.json()
}

test('rejeita tentativa de escolher o perfil ou alterar campos arbitrários', async () => {
  await request(401)
  await request(401, '/diario')
  await request(401, '/diario/2026-01-01', { emocao: 'Feliz' }, 'POST')
  await request(401, '/agendamentos/1/confirmar', {})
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
    // Isola também as transações internas de cadastro e login por savepoint.
    t.mock.method(pool, 'connect', async () => ({
      release() {},
      query(sql, params) {
        const commands = { BEGIN: 'SAVEPOINT account', COMMIT: 'RELEASE SAVEPOINT account', ROLLBACK: 'ROLLBACK TO SAVEPOINT account' }
        return client.query(commands[sql] || sql, params)
      },
    }))
    async function account(path, body, status = 200) {
      const response = await fetch('http://127.0.0.1:' + server.address().port + '/api/' + path, {
        method: path.startsWith('perfil') ? 'PATCH' : 'POST',
        headers: { Cookie: cookie, 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      assert.equal(response.status, status, path + ' retornou ' + response.status)
      const header = response.headers.get('set-cookie')
      if (header) {
        assert.ok(header.includes('HttpOnly'))
        cookie = header.split(';')[0]
      }
    }

    async function emptyProfile() {
      const data = await request(200)
      assert.deepEqual(data.agendamentos, [])
      assert.deepEqual(data.notificacoes, [])
      return data
    }

    async function withTestAppointments() {
      const { usuario } = await emptyProfile()
      const { rows: [profile] } = await client.query('SELECT id FROM perfis WHERE usuario=$1', [usuario])
      // Serviços de clínica geral e radiologia do seed 02.
      await client.query(`
        INSERT INTO agendamentos (perfil_id, servico_id, tipo, inicio, status)
        VALUES ($1, 1, 'consulta', now() + interval '3 days', 'agendado'),
               ($1, 4, 'exame', now() + interval '6 days', 'agendado'),
               ($1, 1, 'consulta', now() - interval '2 weeks', 'realizado')
      `, [profile.id])
      await client.query("INSERT INTO notificacoes (perfil_id, mensagem) VALUES ($1, 'Sua agenda demonstrativa está disponível.')", [profile.id])
      return request(200)
    }

    const suffix = randomBytes(8).toString('hex')
    const senha = randomBytes(20).toString('hex')
    const a = { nome: 'Lia Exemplo', usuario: 'a_' + suffix, municipio: 'Vila Fictícia', senha, confirmacao: senha }
    const b = { ...a, usuario: 'b_' + suffix }
    await account('cadastro', { ...a, confirmacao: 'invalida' }, 400)
    await account('cadastro', { ...a, usuario: 'xyz@abc' }, 400)
    await account('cadastro', { ...a, tipo: 'administrador' }, 400)
    await account('cadastro', a, 201)
    const first = await withTestAppointments()
    assert.equal(first.usuario, a.usuario)
    assert.ok(!('senha_hash' in first))
    await account('cadastro', { ...a, usuario: a.usuario.toUpperCase() }, 409)
    cookie = ''
    await account('cadastro', b, 201)
    const second = await emptyProfile()
    const hashes = await client.query('SELECT senha_hash FROM perfis WHERE usuario IN ($1,$2)', [a.usuario, b.usuario])
    assert.equal(hashes.rowCount, 2)
    assert.ok(hashes.rows.every(r => r.senha_hash.startsWith('scrypt:') && !r.senha_hash.includes(senha)))
    assert.ok(hashes.rows[0].senha_hash.split(':')[1] !== hashes.rows[1].senha_hash.split(':')[1])
    const foreignId = first.notificacoes[0].id
    const otherId = first.agendamentos.find(item => item.futuro).id
    assert.ok(!second.agendamentos.some(item => item.id === otherId))
    await request(404, '/agendamentos/' + otherId + '/cancelar', {})
    await request(404, '/agendamentos/' + otherId + '/confirmar', {})
    await request(404, '/notificacoes/' + foreignId + '/ler', {})
    const previous = cookie
    await account('sair', {})
    cookie = previous
    await request(401)
    await account('login', { usuario: a.usuario, senha: senha + 'x' }, 401)
    await account('login', { usuario: a.usuario, senha })
    const former = cookie
    const edit = { nome: 'Lua Fictícia', usuario: 'lua_' + suffix, municipio: 'Vila Nova' }
    await account('perfil', edit)
    const edited = await request(200)
    for (const key of Object.keys(edit)) assert.equal(edited[key], edit[key])
    const fresh = randomBytes(20).toString('hex')
    await account('perfil/senha', { atual: fresh, senha: fresh + 'x', confirmacao: fresh + 'x' }, 401)
    await account('perfil/senha', { atual: senha, senha: fresh, confirmacao: fresh })
    await request(200)
    cookie = former
    await request(401)
    await account('login', { usuario: edit.usuario, senha }, 401)
    await account('login', { usuario: edit.usuario, senha: fresh })
    const digest = createHash('sha256').update(cookie.split('=')[1]).digest('hex')
    const expired = await client.query('DELETE FROM sessoes WHERE resumo=$1 RETURNING perfil_id', [digest])
    await client.query("INSERT INTO sessoes VALUES ($1,$2,now()-interval '1 minute')", [digest, expired.rows[0].perfil_id])
    await request(401)
    for (let i = 0; i < 5; i++) await account('login', { usuario: b.usuario, senha: fresh }, 401)
    await account('login', { usuario: b.usuario, senha: fresh }, 429)
    await account('demonstracao', {})
    const guestSession = cookie
    const guest = await withTestAppointments()
    cookie = ''
    await account('demonstracao', {})
    const initial = await withTestAppointments()
    assert.ok(initial.temporario && guest.temporario)
    assert.notEqual(initial.usuario, guest.usuario)
    await request(404, '/notificacoes/' + guest.notificacoes[0].id + '/ler', {})
    assert.ok(initial.nome)
    const past = initial.agendamentos.find(a => !a.futuro && a.status === 'realizado')
    await request(409, '/agendamentos/' + past.id + '/cancelar', {})
    await request(409, '/agendamentos/' + past.id + '/confirmar', {})
    for (const type of ['consulta', 'exame']) {
      const next = initial.agendamentos.find(a => a.tipo === type && a.futuro)
      assert.ok(next, 'O seed de teste precisa de atendimento futuro do tipo ' + type)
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

    const initialSession = cookie
    const diary = await request(200, '/diario')
    const day = '/diario/' + diary.hoje
    assert.equal(diary.emocoes.length, 8)
    await request(400, '/diario/2025-02-29', { emocao: 'Feliz' }, 'POST')
    await request(400, '/diario/9999-12-31', { emocao: 'Feliz' }, 'POST')
    await request(400, day, { emocao: 'Texto livre' }, 'POST')
    await request(400, day, { emocao: 'Feliz', perfil_id: 1 }, 'POST')
    await request(400, '/diario?perfil_id=1')
    await request(200, day, { emocao: 'Feliz' }, 'POST')
    await request(409, day, { emocao: 'Triste' }, 'POST')
    cookie = guestSession
    assert.deepEqual((await request(200, '/diario')).registros, [])
    await request(404, day, { emocao: 'Cansado' })
    await request(404, day, {}, 'DELETE')
    await request(200, day, { emocao: 'Animado' }, 'POST')
    cookie = initialSession
    assert.deepEqual((await request(200, '/diario')).registros, [{ dia: diary.hoje, emocao: 'Feliz' }])
    await request(200, day, { emocao: 'Tranquilo' })
    assert.equal((await request(200, '/diario')).registros[0].emocao, 'Tranquilo')
    await request(200, day, {}, 'DELETE')
    assert.deepEqual((await request(200, '/diario')).registros, [])
    cookie = guestSession
    assert.equal((await request(200, '/diario')).registros[0].emocao, 'Animado')
    cookie = initialSession

    const own = result.filas[0]
    assert.equal(own.posicao, 2)
    await request(404, '/filas/' + guest.filas[0].id + '/simular/2', {})
    const simulate = '/filas/' + own.id + '/simular/'
    await request(409, simulate + 1, {})
    await request(200, simulate + 2, {})
    await request(409, simulate + 2, {})
    assert.equal((await request(200)).filas[0].posicao, 1)
    await request(200, simulate + 1, {})
    const moved = await request(200)
    assert.ok(moved.filas[0].reaproveitada)
    assert.equal(moved.filas[0].eventos.length, 5)
    assert.ok(moved.agendamentos.some(a => a.id === moved.filas[0].agendamento && a.futuro))
    assert.ok(moved.notificacoes.some(n => n.mensagem.includes('reaproveitada')))
    await request(409, simulate + 1, {})

    const [clinic,,unit,exam] = moved.servicos
    assert.ok(exam.exige && exam.autorizado)
    const slot = clinic.vagas[0]
    const booking = '/servicos/1/vagas/' + slot.id
    await request(409, '/servicos/1/fila', {})
    await request(409, '/servicos/4/vagas/' + slot.id, {})
    await request(400, booking, { perfil_id: 1 })
    await request(200, booking, {})
    await request(409, booking, {})
    await request(409, '/servicos/1/vagas/' + clinic.vagas[1].id, {})
    const freeExam = exam.vagas.find(v => v.inicio !== slot.inicio)
    await request(200, '/servicos/4/vagas/' + freeExam.id, {})
    assert.equal(unit.vagas.length, 0)
    await request(200, '/servicos/3/fila', {})
    await request(409, '/servicos/3/fila', {})
    const waiting = (await request(200)).filas.find(f => f.unidade === unit.unidade)
    assert.ok(waiting.posicao > 0)
    cookie = guestSession
    await request(409, booking, {})
    assert.equal((await request(200)).filas[0].posicao, 2)

    // Monta uma espera para testar a liberação sem esgotar a agenda compartilhada.
    const { rows: [person] } = await client.query('SELECT id FROM perfis WHERE usuario=$1', [guest.usuario])
    await client.query('INSERT INTO filas(perfil_id,servico_id) VALUES ($1,1)', [person.id])
    const next = guest.agendamentos.find(a => a.tipo === 'consulta' && a.futuro)
    await request(200, '/agendamentos/' + next.id + '/cancelar', {})
    assert.equal((await request(200)).filas.find(f => !f.individual).status, 'aguardando')
    const { rows: [other] } = await client.query('SELECT id FROM perfis WHERE usuario=$1', [initial.usuario])
    const { rows: [original] } = await client.query('SELECT id FROM agendamentos WHERE perfil_id=$1 AND vaga_id=$2', [other.id,slot.id])
    const { schedule, reuse, requestService } = require('./src/services/scheduling')
    await assert.rejects(schedule(c => requestService(c, 1, 4, freeExam.id)), { status: 403 })
    await assert.rejects(schedule(async c => {
      await c.query("UPDATE agendamentos SET status='cancelado' WHERE id=$1", [original.id])
      await reuse(c, original.id)
      throw Error('rollback')
    }), /rollback/)
    assert.equal((await request(200)).filas.find(f => !f.individual).status, 'aguardando')
    cookie = initialSession
    await request(200, '/agendamentos/' + original.id + '/cancelar', {})
    cookie = guestSession
    const awarded = await request(200)
    assert.ok(awarded.filas.find(f => !f.individual).reaproveitada)
    assert.ok(awarded.agendamentos.some(a => a.inicio === slot.inicio && a.futuro))
    await account('demonstracao', {})
    const restarted = await emptyProfile()
    assert.notEqual(restarted.usuario, guest.usuario)
    cookie = guestSession
    await request(401)
    cookie = initialSession
    assert.ok((await request(200)).agendamentos.some(a => a.id === original.id))
  } finally {
    await client.query('ROLLBACK')
    client.release()
  }
})
