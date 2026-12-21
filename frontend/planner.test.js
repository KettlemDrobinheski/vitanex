import { test } from 'node:test'
import assert from 'node:assert/strict'
import { calendar, plannerKey, readPlan, splitEvents } from './src/services/planner.js'
import { guides } from './src/services/guides.js'

const data = { usuario: 'demo', expira_em: '2026-12-21T22:30:00Z', agendamentos: [] }
const plan = {
  people: [{ id: 'self', name: 'Eu', stage: '' }, { id: '2', name: 'Lia Exemplo', stage: 'infantil' }],
  events: [{ id: 'a', owner: '2', date: '2026-12-21', kind: 'Vacinação', done: false }],
}

test('isola abas por conta e sessão e rejeita registros sem responsável', () => {
  const key = plannerKey(data)
  const storage = new Map([[key, JSON.stringify(plan)]])
  globalThis.sessionStorage = { getItem: k => storage.get(k) }
  try {
    assert.deepEqual(readPlan(key), plan)
    assert.equal(readPlan(plannerKey({ ...data, usuario: 'outra' })).events.length, 0)
    assert.equal(readPlan(plannerKey({ ...data, expira_em: 'outra' })).events.length, 0)
    storage.set(key, JSON.stringify({ people: plan.people.slice(0, 1), events: plan.events }))
    assert.equal(readPlan(key), null)
    storage.set(key, '{')
    assert.equal(readPlan(key), null)
  } finally {
    delete globalThis.sessionStorage
  }
})

test('combina as cinco carteiras sem associar homônimos, conserva o dia de Brasília e ignora cancelados nos próximos', () => {
  const wallet = { profiles: [{ id: 'p', name: 'Lia Exemplo', birth: '2020-01-01',
    period: 'Antes da 20ª semana', records: {}, reminders: [
      { id: 'r', vaccine: 'Exemplo', date: '2026-12-22', done: false },
    ] }] }
  globalThis.localStorage = { getItem: key => key.endsWith(':demo') ? JSON.stringify(wallet) : null }
  try {
    const appointment = { id: 1, tipo: 'consulta', especialidade: 'Exemplo', inicio: '2026-12-22T01:30:00Z', futuro: false, status: 'cancelado' }
    const entries = calendar({ ...data, agendamentos: [appointment] }, plan)
    assert.equal(entries.length, 7)
    assert.equal(new Set(entries.map(e => e.id)).size, 7)
    const { past, future } = splitEvents(entries, '2026-12-21')
    assert.equal(past[0].date, '2026-12-21')
    assert.equal(past[0].time, '22:30')
    assert.equal(future[0].owner, '2')
    assert.equal(future.length, 6)
    assert.equal(calendar({ ...data, usuario: 'outra' }, plan).length, 1)
  } finally {
    delete globalThis.localStorage
  }
})

test('concluídos e datas passadas ficam no histórico, em ordem decrescente', () => {
  const events = [{ date: '2026-12-19' }, { date: '2026-12-20' }, { date: '2026-12-21', done: true }]
  assert.deepEqual(splitEvents(events, '2026-12-20'), { future: [events[1]], past: [events[2], events[0]] })
})

test('guias têm rotas únicas e fontes governamentais HTTPS', () => {
  assert.equal(new Set(guides.map(g => g.slug)).size, 7)
  for (const g of guides) {
    assert.ok(g.sources.length && g.links.length && g.topics.length)
    for (const [, url] of g.sources) assert.equal(new URL(url).origin, 'https://www.gov.br')
  }
})
