import VaccinationReminders from './VaccinationReminders'
import { useState } from 'react'
import { vaccinationHistory, entriesFor, periods, ageLabel, currentDay, loadWallet, monthsOld, summary, validDay } from '../services/vaccination'
import Button from './Button'
import Card from './Card'
import Input from './Input'

const display = day => day.split('-').reverse().join('/')

function ProfileForm({ profile, profiles, today, minMonths, maxMonths, person, pregnancy, onSave, cancel }) {
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = fields.get('name').trim().replace(/\s+/g, ' ')
    const birth = fields.get('birth')
    const period = fields.get('period')
    if (name.length < 2 || !/^[\p{L}][\p{L} .'-]*$/u.test(name)) return setError('Digite um nome fictício com pelo menos duas letras.')
    if (profiles.some(p => p.id !== profile?.id && p.name.toLowerCase() === name.toLowerCase() && (pregnancy || p.birth === birth)))
      return setError('Já existe um perfil com esses dados.')
    if (pregnancy && !periods.includes(period)) return setError('Selecione um período fictício.')
    if (!pregnancy && (!validDay(birth) || monthsOld(birth, today) < minMonths || monthsOld(birth, today) >= maxMonths))
      return setError(!Number.isFinite(maxMonths) ? 'Use uma data fictícia para uma pessoa de 60 anos ou mais.' :
        `Informe um nascimento fictício para a faixa de ${minMonths / 12} a ${maxMonths / 12 - 1} anos.`)
    if (!pregnancy && profile && Object.values(profile.records).some(date => date < birth))
      return setError('Há doses registradas antes dessa data. Confira os registros ou o nascimento.')
    if (!pregnancy && profile?.reminders?.some(item => item.date < birth))
      return setError('Confira os lembretes anteriores ao novo nascimento.')
    onSave({ ...profile, id: profile?.id ?? crypto.randomUUID(), name, ...(pregnancy ? { period } : { birth }), records: profile?.records ?? {} })
  }

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl bg-canvas p-4">
      <h3 className="font-bold">{profile ? 'Editar perfil' : 'Cadastrar ' + person + ' (perfil fictício)'}</h3>
      <div className="grid gap-4 md:grid-cols-2">
        <Input label="Nome fictício" name="name" placeholder="Ex. Lua Exemplo" defaultValue={profile?.name} required maxLength={50} />
        {pregnancy ? (
          <label className="grid min-w-0 gap-2 font-medium">Período fictício
            <select className="min-h-12 w-full min-w-0 rounded-xl border border-highlight/60 bg-surface px-2"
              name="period" required defaultValue={profile?.period ?? ''}>
              <option value="">Selecione</option>
              {periods.map(period => <option key={period}>{period}</option>)}
            </select>
          </label>
        ) : <Input label="Nascimento fictício" name="birth" type="date" defaultValue={profile?.birth} max={today} required />}
      </div>
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" required className="size-5 shrink-0 accent-brand" />
        Confirmo que usei apenas dados inventados.
      </label>
      {error && <p role="alert">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Salvar perfil</Button>
        {cancel && <Button variant="outline" onClick={cancel}>Cancelar</Button>}
      </div>
    </form>
  )
}

function Indicators({ groups, profile, today }) {
  const months = monthsOld(profile.birth, today)
  const { expected, registered, next } = summary(groups, profile, today)
  const counters = [
    ['Previstas até a idade', expected], ['Registradas no total', Object.keys(profile.records).length],
    ['Sem registro até a idade', expected - registered], ['Próximas doses', next.length],
  ]
  return (
    <section aria-live="polite" className="space-y-4">
      <h3 className="text-xl font-bold">{profile.name} · {ageLabel(months)}</h3>
      <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {counters.map(([label, number]) => (
          <div key={label} className="flex min-w-0 flex-col-reverse justify-end rounded-2xl bg-canvas/80 p-3">
            <dt className="text-sm">{label}</dt>
            <dd className="font-heading text-3xl font-bold text-highlight">{number}</dd>
          </div>
        ))}
      </dl>
      <label className="block font-semibold">
        {registered} de {expected} doses de rotina registradas até a idade
        <progress className="mt-2 block w-full accent-brand" value={registered} max={expected || 1} />
      </label>
      <div className="rounded-2xl bg-brand/10 p-4">
        {next.length ? <>
          <h4 className="font-bold text-brand">Próxima referência · {next[0].age}</h4>
          <ul>{next.map(item => <li key={item.id}>{item.name} · {item.dose}</li>)}</ul>
        </> : <p>Não há próximas doses de rotina para mostrar neste calendário.</p>}
      </div>
      <p className="text-sm">O progresso considera as linhas de rotina até a idade atual. As próximas doses são as da próxima referência futura sem registro. Indicações condicionais entram apenas no total registrado. Repetições anuais e esquemas de recuperação não são calculados. Ausência de registro não confirma atraso vacinal.</p>
    </section>
  )
}

function HistoryIndicators({ groups, profile, today }) {
  const items = groups.flatMap(group => group.doses)
  const filled = items.filter(item => entriesFor(item, profile.records).length)
  const counts = [
    ['Aplicações registradas', Object.keys(profile.records).length],
    ['Vacinas com registro', new Set(filled.map(item => item.name)).size],
    ['Itens sem registro', items.length - filled.length],
    ['Seções com registro', groups.filter(group => group.doses.some(item => filled.includes(item))).length],
  ]
  return (
    <section aria-live="polite" className="space-y-3">
      <h3 className="text-xl font-bold">{profile.name} · {profile.period ?? ageLabel(monthsOld(profile.birth, today))}</h3>
      <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {counts.map(([title, count]) => (
          <div key={title} className="flex flex-col-reverse rounded-2xl bg-canvas/80 p-3">
            <dt className="text-sm">{title}</dt>
            <dd className="text-3xl font-bold text-highlight">{count}</dd>
          </div>
        ))}
      </dl>
      {profile.period && <p className="rounded-xl bg-brand/10 p-4">
        {profile.period === periods[0] ? 'Marcos do calendário · dTpa a partir da 20ª semana e VSR a partir da 28ª.' :
          profile.period === periods[1] ? 'Marco da 20ª semana · dTpa. Próximo marco · VSR a partir da 28ª semana.' :
            'Marcos do calendário nesta fase · dTpa desde a 20ª semana e VSR desde a 28ª.'}
      </p>}
      <p className="text-sm">Os itens sem registro incluem opções condicionais e de outras fases do calendário. Não são doses obrigatórias para todos. A ausência de registro não confirma atraso vacinal. A carteira não calcula esquemas individuais ou novas datas de reforço.</p>
    </section>
  )
}

function Application({ item, profile, save, today, recordId }) {
  const [editing, setEditing] = useState(false)
  const [error, setError] = useState('')
  const date = profile.records[recordId]
  const label = item.name + ' · ' + item.dose + (date ? ' · ' + display(date) : '')
  function submit(event) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('date')
    if (!validDay(value) || (profile.birth && value < profile.birth) || value > today)
      return setError('Confira a data fictícia de aplicação. Não use datas futuras.')
    const id = recordId ?? (item.repeat ? item.id + ':' + crypto.randomUUID() : item.id)
    if (save(id, value, item)) setEditing(false)
    else setError('Confira se a vacina já foi registrada nessa data e se há espaço no navegador.')
  }

  return editing ? (
    <form onSubmit={submit} className="grid min-w-0 gap-3">
      <Input label={'Aplicação fictícia · ' + label} name="date" type="date" min={profile.birth} max={today} defaultValue={date} required error={error} />
      <div className="flex flex-wrap gap-2">
        <Button type="submit">Salvar dose</Button>
        <Button variant="outline" onClick={() => setEditing(false)}>Cancelar</Button>
      </div>
    </form>
  ) : (
    <div className="flex flex-wrap items-center gap-3">
      <span className={'mr-auto font-semibold ' + (date ? 'text-brand' : 'text-ink/75')}>
        {date ? <time dateTime={date}>✓ Registrada em {display(date)}</time> : (item.repeat && entriesFor(item, profile.records).length ? 'Nova aplicação' : 'Sem registro')}
      </span>
      <Button variant="outline" aria-label={(date ? 'Editar ' : 'Registrar ') + label}
        onClick={() => { setError(''); setEditing(true) }}>{date ? 'Editar' : 'Registrar dose'}</Button>
      {date && <Button variant="outline" aria-label={'Remover ' + label}
        onClick={() => { if (window.confirm('Remover o registro de ' + label + '?')) save(recordId, null) }}>Remover</Button>}
    </div>

  )
}

function History({ groups, profile, today, save }) {
  const rows = vaccinationHistory(groups, profile.records)
  return (
    <Card role="region" aria-labelledby="history-title">
      <h2 id="history-title" className="text-2xl font-bold">Histórico vacinal</h2>
      <p className="mt-2 text-sm text-ink/80">
        {rows.length ? 'Aplicações autodeclaradas, da mais recente à mais antiga.' : 'Este perfil ainda não tem aplicações registradas.'}
      </p>
      <ol className="mt-2 max-h-96 divide-y divide-highlight/20 overflow-y-auto">
        {rows.map(({ id, item, age, date }) => (
          <li key={id} className="space-y-2 px-1 py-4">
            <h3 className="font-bold">{item.name} · {item.dose}</h3>
            <p className="text-sm text-highlight">{age}</p>
            <Application key={date} recordId={id} item={item} profile={profile} today={today} save={save} />
          </li>
        ))}
      </ol>
    </Card>
  )
}

function Dose({ item, profile, today, save }) {
  const ids = profile ? entriesFor(item, profile.records) : []
  return (
    <li className="space-y-3 border-t border-highlight/15 py-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-lg font-bold">{item.name}</h3>
        <span className="rounded-xl bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">{item.dose}</span>
      </div>
      <p>{item.description}</p>
      {item.note && <p className="rounded-xl bg-highlight/10 p-3 text-sm">{item.note}</p>}
      {profile && ids.map(id => (
        <Application key={id + profile.records[id]} recordId={id} item={item} profile={profile} today={today} save={save} />
      ))}
      {profile && (!ids.length || item.repeat) &&
        <Application item={item} profile={profile} today={today} save={save} />}
    </li>
  )
}

export default function VaccinationWallet({ groups: calendar, storageKey, minMonths = 0, maxMonths, person = 'criança', category = 'infantil', tracking = 'age' }) {
  const pregnancy = tracking === 'pregnancy'
  const [wallet, setWallet] = useState(() => loadWallet(storageKey, pregnancy))
  const [mode, setMode] = useState('')
  const [message, setMessage] = useState('')
  const today = currentDay()
  const profiles = wallet?.profiles ?? []
  const active = profiles.find(p => p.id === wallet?.selected) ?? profiles[0]

  const groups = typeof calendar === 'function'
    ? calendar(active, active ? monthsOld(active.birth, today) : null)
    : calendar

  function persist(list, selected, notice) {
    const next = { profiles: list, selected }
    try {
      if (list.length) localStorage.setItem(storageKey, JSON.stringify(next))
      else localStorage.removeItem(storageKey)
    } catch {
      setMessage('Não foi possível salvar. Verifique o armazenamento deste navegador.')
      return false
    }
    setWallet(next)
    setMode('')
    setMessage(notice)
    return true
  }

  function remove() {
    if (!window.confirm('Excluir ' + active.name + ', seus registros e lembretes?')) return
    const rest = profiles.filter(p => p.id !== active.id)
    persist(rest, rest[0]?.id ?? '', 'Perfil excluído.')
  }

  function update(profile, notice) {
    const list = profiles.some(p => p.id === profile.id)
      ? profiles.map(p => p.id === profile.id ? profile : p)
      : [...profiles, profile]
    return persist(list, profile.id, notice)
  }

  function record(id, date, item) {
    if (date && vaccinationHistory(groups, active.records).some(entry =>
      entry.id !== id && entry.item.name === item.name && entry.date === date)) {
      setMessage('Já existe uma aplicação desta vacina nessa data.')
      return false
    }
    const records = { ...active.records }
    if (date) records[id] = date
    else delete records[id]
    return update({ ...active, records }, date ? 'Dose salva.' : 'Registro removido.')
  }

  return (
    <>
      <Card className="space-y-5 bg-linear-to-br from-brand/10 to-vital-violet/10">
        <h2 className="text-2xl font-bold">Carteira digital de vacinação {category}</h2>
        <p>Use somente nomes e datas inventados. Nunca informe dados reais de menores. Os registros são demonstrativos, autodeclarados e ficam neste navegador. A carteira não substitui a caderneta oficial de vacinação nem a avaliação profissional.</p>
        {!wallet ? (
          <Button onClick={() => { if (window.confirm('Apagar os dados locais desta carteira?')) persist([], '', 'Dados removidos.') }}>
            Carteira indisponível · Limpar dados locais
          </Button>
        ) : !active || mode ? (
          <ProfileForm pregnancy={pregnancy} today={today} person={person} minMonths={minMonths} maxMonths={maxMonths} profiles={profiles}
            profile={mode === 'edit' ? active : null} cancel={active ? () => setMode('') : null}
            onSave={profile => update(profile, 'Perfil salvo.')} />
        ) : (
          <>
            <label className="grid gap-2 font-semibold">Perfil {person === 'criança' ? category : person}
              <select className="min-h-12 w-full min-w-0 rounded-xl border border-highlight/60 bg-canvas px-3 focus-visible:outline-brand"
                value={active.id} onChange={event => persist(profiles, event.target.value, '')}>
                {profiles.map(p => <option key={p.id} value={p.id}>{p.name} · {p.period ?? display(p.birth)}</option>)}
              </select>
            </label>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => setMode('new')}>Adicionar {person}</Button>
              <Button variant="outline" onClick={() => setMode('edit')}>Editar perfil</Button>
              <Button variant="outline" onClick={remove}>Excluir perfil</Button>
            </div>
            {tracking === 'age' ? <Indicators groups={groups} profile={active} today={today} /> :
              <HistoryIndicators groups={groups} profile={active} today={today} />}
          </>
        )}
        <p role="status">{message}</p>
      </Card>
      {active && !mode && <VaccinationReminders key={'reminders-' + active.id} profile={active} groups={groups} today={today} update={update} />}
      {active && !mode && <History key={'history-' + active.id} groups={groups} profile={active} today={today} save={record} />}
      <h2 className="text-2xl font-bold">{tracking === 'age' ? 'Calendário por idade' : 'Calendário de vacinação'}</h2>
      <p>Abra uma seção para consultar as vacinas do calendário nacional de 2026. Para dúvidas sobre o esquema ou condições especiais, procure a unidade de saúde.</p>
      <div key={mode || active?.id} className="space-y-3">
        {groups.map(({ age, doses }) => (
          <details key={age} className="group rounded-2xl border border-highlight/25 bg-surface">
            <summary className="flex min-h-14 flex-wrap cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 hover:bg-brand/5 focus-visible:outline-brand">
              <span className="font-heading text-xl font-bold">{age}</span>
              <span className="ml-auto text-sm">{doses.length} {doses.length === 1 ? 'dose' : 'doses'}</span>
              <span aria-hidden="true" className="text-2xl text-brand group-open:rotate-45 motion-safe:transition-transform">+</span>
            </summary>
            <ul className="px-5">
              {doses.map(item => <Dose key={item.id} item={item} profile={mode ? null : active} today={today} save={record} />)}
            </ul>
          </details>
        ))}
      </div>
    </>
  )
}
