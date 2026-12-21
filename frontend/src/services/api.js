import artigos from './artigos.json' with { type: 'json' }
import municipios from './municipios.json' with { type: 'json' }
import { currentDay, validDay } from './vaccination.js'

const key = 'vitanex:demo:v1'
const categories = ['infantil', 'adolescentes', 'adultos', 'gestantes', 'idosos']
const emotions = ['Feliz', 'Tranquilo', 'Animado', 'Neutro', 'Triste', 'Ansioso', 'Cansado', 'Irritado']
const services = [
  ['UBS Aurora', 'Vila Exemplo', 'UBS', 'Clínica geral', 'consulta', false],
  ['CAPS Horizonte', 'Vila Exemplo', 'CAPS', 'Psicologia', 'consulta', true],
  ['UPA Estrela', 'Cidade Modelo', 'UPA', 'Clínica geral', 'consulta', false],
  ['Hospital Demo', 'Cidade Modelo', 'Hospital', 'Radiologia', 'exame', true],
].map(([unidade, municipio, unidadeTipo, especialidade, tipo, exige], i) =>
  ({ id: i + 1, unidade, municipio, unidadeTipo, especialidade, tipo, exige, autorizado: true }))

function stock(index, situacao) {
  const { unidade, municipio } = services[index]
  return { unidade, municipio, situacao }
}

const catalogs = {
  '/unidades': services.map(s => ({ id: s.id, nome: s.unidade, tipo: s.unidadeTipo, municipio: s.municipio, servicos: [s] })),
  '/medicamentos': [
    { id: 1, nome: 'Medicamento fictício A', locais: [stock(0, 'Disponível'), stock(3, 'Estoque baixo')] },
    { id: 2, nome: 'Medicamento fictício B', locais: [stock(0, 'Indisponível')] },
  ],
  '/conteudos': artigos.map((article, id) => ({ ...article, id, categoria: 'saude-mental' })),
}

function fail(status = 409, message = 'Confira os dados e tente novamente.') {
  throw Object.assign(new Error(message), { status })
}

const now = () => new Date().toISOString()

// Verificação local apenas para a simulação. Não constitui autenticação real.
async function verifier(password, salt) {
  const bytes = new TextEncoder()
  const material = await crypto.subtle.importKey('raw', bytes.encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2', salt: bytes.encode(salt), iterations: 600000, hash: 'SHA-256',
  }, material, 256)
  return btoa(String.fromCharCode(...new Uint8Array(bits)))
}

function queue(service, posicao) {
  const entrada = now()
  return { ...service, id: crypto.randomUUID(), servico: service.id, individual: true,
    entrada, posicao, status: 'aguardando', eventos: [{ data: entrada, descricao: 'Entrada na fila', posicao }] }
}

function notify(profile, mensagem) {
  profile.notificacoes.unshift({ id: crypto.randomUUID(), mensagem, criado_em: now(), lida: false })
}

function slots(profile) {
  const occupied = new Set(profile.agendamentos.filter(a => a.futuro).map(a => a.inicio))
  const start = Date.parse(currentDay() + 'T00:00:00-03:00')
  const result = []
  for (let day = 1; day <= 28; day++) {
    for (const hour of [9, 11, 14, 16]) {
      const time = start + (day * 24 + hour) * 3600000
      const inicio = new Date(time).toISOString()
      if (!occupied.has(inicio)) result.push({ id: time, inicio })
    }
  }
  return result
}

function availability(profile, service) {
  return { ...service,
    reservado: profile.agendamentos.some(a => a.servico === service.id && a.futuro),
    aguardando: profile.filas.some(f => f.servico === service.id && f.posicao),
    vagas: [1, 4].includes(service.id) ? slots(profile) : [],
  }
}

function book(profile, service, slot, referral) {
  if (!slot) fail()
  const id = crypto.randomUUID()
  profile.agendamentos.push({ ...service, id, servico: service.id, inicio: slot.inicio, status: 'agendado' })
  if (referral) {
    Object.assign(referral, { status: 'atendido', agendamento: id, reaproveitada: true })
  }
  notify(profile, (referral ? 'Vaga reaproveitada' : 'Agendamento realizado') + ' · ' + service.especialidade)
}

function change(profile, path) {
  const [, , group, id, action, value] = path.split('/')
  if (group === 'servicos') {
    const service = services.find(s => s.id === Number(id))
    if (!service?.autorizado) fail()
    const info = availability(profile, service)
    if (info.reservado || info.aguardando) fail()
    if (action === 'vagas') return book(profile, service, info.vagas.find(v => v.id === Number(value)))
    if (action !== 'fila' || info.vagas.length) fail()
    profile.filas.unshift(queue(service, 1))
    return notify(profile, 'Entrada na fila registrada.')
  }
  if (group === 'filas') {
    const f = profile.filas.find(item => item.id === id)
    if (action !== 'simular' || !f?.posicao || f.posicao !== Number(value)) fail()
    f.posicao = f.posicao > 1 ? f.posicao - 1 : null
    if (!f.posicao) book(profile, services.find(s => s.id === f.servico), slots(profile)[0], f)
    f.eventos.push({ data: now(), descricao: f.posicao ? 'Posição atualizada' : 'Vaga reaproveitada', posicao: f.posicao })
    return
  }
  if (group === 'notificacoes') {
    const n = profile.notificacoes.find(item => item.id === id)
    if (!n || action !== 'ler') fail()
    n.lida = true
    return
  }
  const item = profile.agendamentos.find(a => a.id === id)
  if (group !== 'agendamentos' || !item?.futuro) fail()
  if (action === 'confirmar' && item.status === 'agendado') item.status = 'confirmado'
  else if (action === 'cancelar') item.status = 'cancelado'
  else fail()
  notify(profile, item.especialidade + ' · ' + item.status)
}

function diary(profile, path, method, data) {
  const hoje = currentDay()
  const registros = profile.registros
  if (method === 'GET') return { hoje, registros, emocoes: emotions }
  const dia = path.split('/').at(-1)
  const saved = registros.find(r => r.dia === dia)
  if (!validDay(dia) || dia > hoje || Boolean(saved) !== (method !== 'POST')) fail()
  if (method !== 'DELETE' && !emotions.includes(data.emocao)) fail()
  if (method === 'DELETE') registros.splice(registros.indexOf(saved), 1)
  else if (saved) saved.emocao = data.emocao
  else registros.push({ dia, emocao: data.emocao })
  registros.sort((a, b) => b.dia.localeCompare(a.dia))
}

function identity(accounts, data, id) {
  const usuario = data.usuario.trim().toLowerCase()
  if (!/^[a-z0-9_]{3,32}$/.test(usuario)) fail(400)
  if (accounts.some(p => p.usuario === usuario && p.id !== id)) fail(409, 'Nome de usuário já utilizado neste navegador.')
  return { usuario, nome: data.nome.trim(), municipio: data.municipio.trim() }
}

function save(state, previous) {
  localStorage.setItem(key, JSON.stringify(state))
  if (previous?.temporario && previous.id !== state.active) {
    localStorage.removeItem('vitanex:agenda:' + previous.id)
    for (const category of categories) localStorage.removeItem('vitanex:' + category + ':v1:' + previous.id)
  }
}

async function local(path, method, data) {
  if (Object.hasOwn(catalogs, path)) return catalogs[path]
  if (path.startsWith('/municipios/')) return municipios[path.slice(12)].map((nome, id) => ({ nome, id }))
  const state = JSON.parse(localStorage.getItem(key)) || { accounts: [] }
  const active = state.accounts.find(p => p.id === state.active)
  if (['/cadastro', '/demonstracao', '/login', '/sair'].includes(path)) {
    state.accounts = state.accounts.filter(p => !p.temporario)
    let next
    if (path === '/login') {
      next = state.accounts.find(p => p.usuario === data.usuario.trim().toLowerCase())
      if (!next || await verifier(data.senha, next.salt) !== next.hash) fail(401)
    } else if (path !== '/sair') {
      const id = crypto.randomUUID()
      const temporario = path === '/demonstracao'
      const fields = temporario ? { nome: 'Visitante', usuario: 'visitante_' + id.slice(0, 8), municipio: 'Vila Exemplo' }
        : identity(state.accounts, data)
      next = { ...fields, id, temporario, agendamentos: [], notificacoes: [], registros: [], filas: [queue(services[1], 2)] }
      if (!temporario) {
        next.salt = crypto.randomUUID()
        next.hash = await verifier(data.senha, next.salt)
      }
      state.accounts.push(next)
    }
    state.active = next?.id
    state.expires = next && new Date(Date.now() + (next.temporario ? 30 : 480) * 60000).toISOString()
    return save(state, active)
  }
  if (!active || Date.parse(state.expires) <= Date.now()) fail(401)
  for (const a of active.agendamentos) a.futuro = a.status !== 'cancelado' && a.inicio > now()
  if (path === '/cidadao') {
    const { id, nome, usuario, municipio, temporario, agendamentos, notificacoes, filas } = active
    agendamentos.sort((a, b) => Number(b.futuro) - Number(a.futuro) ||
      a.inicio.localeCompare(b.inicio) * (a.futuro ? 1 : -1))
    return { id, nome, usuario, municipio, temporario, agendamentos, notificacoes, filas,
      expira_em: state.expires, servicos: services.map(s => availability(active, s)) }
  }
  if (path === '/perfil') Object.assign(active, identity(state.accounts, data, active.id))
  else if (path === '/perfil/senha') {
    if (active.temporario || await verifier(data.atual, active.salt) !== active.hash) fail(400, 'Confira a senha atual.')
    active.salt = crypto.randomUUID()
    active.hash = await verifier(data.senha, active.salt)
  } else if (path.startsWith('/cidadao/diario')) {
    const result = diary(active, path, method, data)
    if (result) return result
  } else change(active, path)
  save(state)
}

export async function api(path, method = 'GET', data = {}) {
  try {
    return await local(path, method, data)
  } catch (error) {
    if (error.status) throw error
    throw new Error('Não foi possível acessar a demonstração. Use HTTPS ou localhost e confira o armazenamento do navegador.', { cause: error })
  }
}

export function sessionChanged() {
  if ('BroadcastChannel' in window) {
    const channel = new BroadcastChannel('vitanex-session')
    channel.postMessage('changed')
    channel.close()
  }
}
