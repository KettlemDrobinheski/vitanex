import { currentDay, validDay, loadWallet } from './vaccination.js'

export const names = ['Lia Exemplo', 'Alex Demo', 'Ari Modelo', 'Noa Teste', 'Bia Exemplo', 'Dani Demo']
export const kinds = ['Consulta', 'Exame', 'Vacinação', 'Retorno', 'Medicamento', 'Lembrete pessoal']
export const stages = {
  infantil: ['0 a 9 anos', 'saude-infantil', 'Leve a caderneta às consultas de puericultura.'],
  adolescentes: ['10 a 19 anos', 'saude-do-adolescente', 'Converse com a UBS sobre vacinação e bem-estar emocional.'],
  adultos: ['20 a 59 anos', 'doencas-cronicas', 'Combine com a equipe quando acompanhar sua pressão arterial.'],
  idosos: ['60 anos ou mais', 'saude-da-pessoa-idosa', 'Revise a lista de medicamentos e os cuidados para prevenir quedas.'],
}

// Uma aba e uma sessão. Não use nomes de usuário como identidade permanente.
export function plannerKey(data) {
  return 'vitanex:agenda:' + data.usuario + ':' + data.expira_em
}

export function clearPlan(data) {
  try {
    if (data) sessionStorage.removeItem(plannerKey(data))
  } catch {
    // O bloqueio de armazenamento não deve impedir o encerramento da sessão.
  }
}

export function readPlan(key) {
  try {
    const raw = sessionStorage.getItem(key)
    if (!raw) return { people: [{ id: 'self', name: 'Eu', stage: '' }], events: [] }
    const plan = JSON.parse(raw)
    if (plan.people[0].id !== 'self' || !plan.people.every(p =>
      typeof p.id === 'string' && (p.id === 'self' || names.includes(p.name)) &&
      (Object.hasOwn(stages, p.stage) || (p.id === 'self' && p.stage === '')))) return null
    if (!plan.events.every(e => typeof e.id === 'string' && validDay(e.date) &&
      kinds.includes(e.kind) && typeof e.done === 'boolean' && plan.people.some(p => p.id === e.owner))) return null
    return plan
  } catch {
    return null
  }
}

export function familyEvents(plan) {
  return plan.events.map(e => ({ ...e, name: plan.people.find(p => p.id === e.owner).name }))
}

const day = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' })
const hour = new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', timeStyle: 'short' })

export function calendar(data, plan) {
  const visits = data.agendamentos.map(a => ({
    id: 'visit-' + a.id, name: 'Eu', kind: a.tipo + ' · ' + a.especialidade,
    date: day.format(new Date(a.inicio)), time: hour.format(new Date(a.inicio)),
    done: !a.futuro, status: a.status, href: '#/consultas-e-exames',
  }))
  const vaccines = [...Object.keys(stages), 'gestantes'].flatMap(category => {
    const wallet = loadWallet('vitanex:' + category + ':v1:' + data.usuario, category === 'gestantes')
    return (wallet?.profiles || []).flatMap(p => (p.reminders || []).map(r => ({
      ...r, id: category + ':' + p.id + ':' + r.id, name: p.name,
      kind: 'Vacinação · ' + r.vaccine, href: '#/central-de-vacinacao/' + category,
    })))
  })
  return [...familyEvents(plan), ...visits, ...vaccines].sort(byDate)
}

export function byDate(a, b) {
  return a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || '')
}

export function splitEvents(events, today = currentDay()) {
  return {
    future: events.filter(e => !e.done && e.date >= today),
    past: events.filter(e => e.done || e.date < today).reverse(),
  }
}
