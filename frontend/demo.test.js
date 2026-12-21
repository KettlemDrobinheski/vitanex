import { test, beforeEach } from 'node:test'
import assert from 'node:assert/strict'
import { api } from './src/services/api.js'
import { currentDay } from './src/services/vaccination.js'

const store = new Map()
beforeEach(() => {
  store.clear()
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
    getItem: k => store.get(k) ?? null,
    setItem: (k, v) => store.set(k, v),
    removeItem: k => store.delete(k),
  } })
})

const visit = () => api('/demonstracao', 'POST')
const panel = () => api('/cidadao')
const change = path => api('/cidadao/' + path, 'PATCH')
const example = { usuario: 'teste', nome: 'Lia Exemplo', municipio: 'Vila Exemplo', senha: 'exemplo-teste-123' }

test('agenda começa vazia, evita conflitos, atualiza indicadores e mantém histórico', async () => {
  await visit()
  const initial = await panel()
  assert.deepEqual(initial.agendamentos, [])
  assert.deepEqual(initial.notificacoes, [])
  const slot = initial.servicos[0].vagas[0].id
  await change('servicos/1/vagas/' + slot)
  await assert.rejects(change('servicos/4/vagas/' + slot), { status: 409 })
  await change('servicos/4/vagas/' + initial.servicos[3].vagas[1].id)
  const data = await panel()
  assert.deepEqual(data.agendamentos.map(a => a.tipo), ['consulta', 'exame'])
  const path = 'agendamentos/' + data.agendamentos[0].id
  await change(path + '/confirmar')
  await assert.rejects(change(path + '/confirmar'), { status: 409 })
  await change(path + '/cancelar')
  await assert.rejects(change(path + '/cancelar'), { status: 409 })
  const after = await panel()
  assert.equal(after.agendamentos.filter(a => a.futuro).length, 1)
  assert.equal(after.notificacoes.length, 4)
  await change('notificacoes/' + after.notificacoes[0].id + '/ler')
  assert.ok((await panel()).notificacoes[0].lida)
})

test('fila avança, converte uma única vaga e pode ser reiniciada', async () => {
  await visit()
  const data = await panel()
  const path = 'filas/' + data.filas[0].id + '/simular/'
  await change(path + 2)
  await assert.rejects(change(path + 2), { status: 409 })
  await change(path + 1)
  const result = await panel()
  assert.equal(result.agendamentos[0].id, result.filas[0].agendamento)
  assert.ok(result.filas[0].reaproveitada)
  await visit()
  assert.equal((await panel()).agendamentos.length, 0)
  await assert.rejects(change(path + 1), { status: 409 })
})

test('redefinição limpa só o visitante e preserva a conta local após edição e login', async () => {
  await api('/cadastro', 'POST', example)
  await assert.rejects(api('/cadastro', 'POST', example), { status: 409 })
  const { id } = await panel()
  assert.ok(!JSON.stringify([...store.values()]).includes(example.senha))
  await change('servicos/3/fila')
  await api('/perfil', 'PATCH', { ...example, usuario: 'lia' })
  await api('/perfil/senha', 'PATCH', { atual: example.senha, senha: example.senha + 'x' })
  await api('/sair', 'POST')
  await assert.rejects(panel(), { status: 401 })
  await visit()
  const guest = await panel()
  for (const prefix of ['vitanex:agenda:', 'vitanex:infantil:v1:']) {
    store.set(prefix + id, 'conta')
    store.set(prefix + guest.id, 'visitante')
  }
  await visit()
  assert.equal((await panel()).notificacoes.length, 0)
  for (const prefix of ['vitanex:agenda:', 'vitanex:infantil:v1:']) {
    assert.equal(store.get(prefix + id), 'conta')
    assert.ok(!store.has(prefix + guest.id))
  }
  await assert.rejects(api('/login', 'POST', { usuario: 'lia', senha: example.senha }), { status: 401 })
  await api('/login', 'POST', { usuario: 'lia', senha: example.senha + 'x' })
  assert.equal((await panel()).id, id)
  assert.equal((await panel()).filas.length, 2)
})

test('catálogos e diário funcionam com dados locais', async () => {
  await visit()
  assert.equal((await api('/unidades')).length, 4)
  assert.equal((await api('/medicamentos')).length, 2)
  assert.equal((await api('/conteudos')).length, 8)
  assert.ok((await api('/municipios/SP')).some(c => c.nome === 'São Paulo'))
  const path = '/cidadao/diario'
  const entry = path + '/' + currentDay()
  await api(entry, 'POST', { emocao: 'Feliz' })
  await api(entry, 'PATCH', { emocao: 'Neutro' })
  assert.equal((await api(path)).registros[0].emocao, 'Neutro')
  await api(entry, 'DELETE')
  assert.deepEqual((await api(path)).registros, [])
})
