import { useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'
import { currentDay, validDay } from '../services/vaccination'
import { names, stages, kinds, plannerKey, readPlan, calendar, familyEvents, byDate, splitEvents } from '../services/planner'

const link = 'inline-block py-3 font-semibold text-brand underline underline-offset-4'

function Choice({ title, children, ...props }) {
  return (
    <label className="grid min-w-0 gap-2">
      {title}
      <select className="min-h-12 w-full min-w-0 rounded-xl border border-highlight/60 bg-canvas px-3" {...props}>
        {children}
      </select>
    </label>
  )
}

function StageOptions() {
  return Object.entries(stages).map(([id, [name]]) => <option key={id} value={id}>{name}</option>)
}

function Journey({ stage }) {
  if (!stage) return <p>Escolha uma faixa etária fictícia no calendário para ver seu guia.</p>
  const [age, slug, advice] = stages[stage]
  return (
    <div>
      <p>{advice}</p>
      <div className="flex flex-wrap gap-x-5">
        <a className={link} href={'#/' + slug}>Guia · {age}</a>
        <a className={link} href={'#/central-de-vacinacao/' + stage}>Carteira de vacinação</a>
      </div>
    </div>
  )
}

function List({ items, update }) {
  if (!items.length) return <p>Nenhum compromisso nesta lista.</p>
  return (
    <ul className="divide-y divide-highlight/20">
      {items.map(e => (
        <li key={e.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
          <div>
            <p className="font-semibold text-highlight">
              <time dateTime={e.date}>{e.date.split('-').reverse().join('/')}</time> {e.time} · {e.name}
            </p>
            <p>{e.kind} · {e.status || (e.done ? 'Concluído' : e.date < currentDay() ? 'Data passada' : 'Lembrete')}</p>
          </div>
          {e.href ? <a className={link} href={e.href}>{e.time ? 'Ver agenda' : 'Ver carteira'}</a> :
            update && <div className="flex flex-wrap gap-2">
              <Button variant="outline" onClick={() => update(e)}>{e.done ? 'Reabrir' : 'Concluir'}</Button>
              <Button variant="outline" onClick={() => update(e, true)}>Excluir</Button>
            </div>}
        </li>
      ))}
    </ul>
  )
}

export function Overview({ data }) {
  const plan = readPlan(plannerKey(data))
  return (
    <Card className="space-y-3">
      <h2 className="text-2xl font-bold">Sua jornada de saúde</h2>
      {plan && <>
        <Journey stage={plan.people[0].stage} />
        <List items={splitEvents(calendar(data, plan)).future.slice(0, 3)} />
      </>}
      <nav aria-label="Atalhos de cuidado" className="flex flex-wrap gap-x-5">
        <a className={link} href="#/calendario">Calendário de saúde</a>
        <a className={link} href="#/saude-da-familia">Minha família</a>
        <a className={link} href="#/campanhas">Campanhas</a>
      </nav>
    </Card>
  )
}

export default function Planner({ data, slug }) {
  const family = slug === 'saude-da-familia'
  const key = plannerKey(data)
  const [plan, setPlan] = useState(() => readPlan(key))
  const [selected, setSelected] = useState('')
  const [message, setMessage] = useState('')
  if (!plan) return <Card role="alert">Não foi possível abrir a agenda desta sessão. Verifique o armazenamento do navegador.</Card>
  const { people, events } = plan
  const person = people.find(p => p.id === selected)
  const visible = family ? familyEvents(plan).filter(e => !selected || e.owner === selected).sort(byDate) : calendar(data, plan)
  const { future, past } = splitEvents(visible)

  function save(next, text) {
    try {
      sessionStorage.setItem(key, JSON.stringify(next))
      setPlan(next)
      setMessage(text)
      return true
    } catch {
      setMessage('Não foi possível salvar. Verifique o espaço e as permissões do navegador.')
      return false
    }
  }

  function profile(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = fields.get('name')
    const stage = fields.get('stage')
    if (!names.includes(name) || !Object.hasOwn(stages, stage)) return
    if (people.some(p => p.name === name && p.id !== selected)) return setMessage('Esse nome já está em uso.')
    const entry = { id: selected || crypto.randomUUID(), name, stage }
    const next = person ? people.map(p => p === person ? entry : p) : [...people, entry]
    if (save({ people: next, events }, 'Perfil salvo.')) setSelected(entry.id)
  }

  function remove() {
    if (!person || person.id === 'self' || !window.confirm('Excluir o perfil e seus lembretes locais?')) return
    if (save({ people: people.filter(p => p !== person), events: events.filter(e => e.owner !== selected) },
      'Perfil excluído.')) setSelected('')
  }

  function add(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const date = fields.get('date')
    const kind = fields.get('kind')
    const owner = selected || 'self'
    if (!validDay(date) || !kinds.includes(kind)) return setMessage('Confira o tipo e a data.')
    if (events.some(e => e.owner === owner && e.kind === kind && e.date === date))
      return setMessage('Este lembrete já existe para a mesma pessoa e data.')
    const entry = { id: crypto.randomUUID(), date, kind, owner, done: false }
    save({ people, events: [...events, entry] }, 'Lembrete salvo.')
  }

  function update(item, deleting = false) {
    if (deleting && !window.confirm('Excluir este lembrete?')) return
    const next = deleting ? events.filter(e => e.id !== item.id) :
      events.map(e => e.id === item.id ? { ...e, done: !e.done } : e)
    save({ people, events: next }, deleting ? 'Lembrete excluído.' : 'Lembrete atualizado.')
  }

  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Card className="space-y-4">
        <h2 className="text-2xl font-bold">{family ? 'Calendário familiar' : 'Sua jornada de saúde'}</h2>
        <p>Use apenas exemplos fictícios. Perfis e lembretes manuais ficam nesta aba durante a sessão. Sobrevivem à atualização da página. Não geram alertas externos nem alteram agendamentos ou carteiras.</p>
        {family ? <>
          <Choice title="Acompanhar familiar" value={selected} onChange={e => { setSelected(e.target.value); setMessage('') }}>
            <option value="">Todos · adicionar familiar</option>
            {people.slice(1).map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </Choice>
          {!person && <p>Selecione um familiar para editar, registrar lembretes e consultar seu histórico individual. Há seis nomes fictícios disponíveis.</p>}
          <form key={selected} onSubmit={profile} className="grid items-end gap-4 md:grid-cols-2">
            <Choice title="Nome fictício" name="name" defaultValue={person?.name || names.find(n => !people.some(p => p.name === n))}>
              {names.map(n => <option key={n}>{n}</option>)}
            </Choice>
            <Choice title="Faixa etária fictícia" name="stage" defaultValue={person?.stage}><StageOptions /></Choice>
            <Button type="submit" disabled={!person && people.length > names.length}>{person ? 'Salvar perfil' : 'Adicionar familiar'}</Button>
            {person && <Button variant="outline" onClick={remove}>Excluir perfil</Button>}
          </form>
          {person && <Journey stage={person.stage} />}
        </> : <>
          <Choice title="Minha faixa etária fictícia" value={people[0].stage}
            onChange={e => save({ people: [{ ...people[0], stage: e.target.value }, ...people.slice(1)], events }, 'Jornada atualizada.')}>
            <option value="">Não informar</option>
            <StageOptions />
          </Choice>
          <Journey stage={people[0].stage} />
          <p>A agenda do portal usa o horário de Brasília. Os lembretes das carteiras locais mantêm os nomes de cada carteira. Perfis com nomes iguais não são vinculados automaticamente.</p>
        </>}
        <a className={link} href={family ? '#/calendario' : '#/saude-da-familia'}>{family ? 'Ver calendário integrado' : 'Organizar a família'} →</a>
      </Card>
      {(!family || person) && <Card>
        <h2 className="mb-4 text-xl font-bold">Novo lembrete · {person?.name || 'Eu'}</h2>
        <form className="grid items-end gap-4 md:grid-cols-2" onSubmit={add}>
          <Choice title="Tipo de cuidado" name="kind">{kinds.map(k => <option key={k}>{k}</option>)}</Choice>
          <Input type="date" label="Data" name="date" defaultValue={currentDay()} required />
          <Button type="submit">Salvar lembrete</Button>
        </form>
      </Card>}
      <p role="status" className="font-semibold text-brand">{message}</p>
      <Card><h2 className="mb-3 text-xl font-bold">Próximos compromissos</h2><List items={future} update={update} /></Card>
      <Card><h2 className="mb-3 text-xl font-bold">Histórico e datas passadas</h2><List items={past} update={update} /></Card>
    </div>
  )
}
