import { useState } from 'react'
import AppointmentCard from '../components/AppointmentCard'

function Filter({ label, value, options, onChange }) {
  return (
    <label className="grid min-w-0 gap-2 text-sm font-medium">
      {label}
      <select className="min-h-12 rounded-xl border border-highlight/60 bg-surface px-3 text-base text-ink focus-visible:outline-brand"
        value={value} onChange={event => onChange(event.target.value)}>
        <option value="">Todos</option>
        {Object.entries(options).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
      </select>
    </label>
  )
}

export default function Appointments({ data, change, pending }) {
  const [history, setHistory] = useState(false)
  const [type, setType] = useState('')
  const [status, setStatus] = useState('')
  const list = data.agendamentos.filter(item =>
    item.futuro !== history && (!type || item.tipo === type) && (!status || item.status === status))
  if (history) list.reverse()

  return (
    <div className="space-y-6">
      <a href="#/novo-agendamento" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-brand px-4 font-semibold text-canvas hover:bg-ink">+ Novo agendamento</a>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Período">
        {['Próximos', 'Histórico'].map((label, i) => (
          <button key={label} type="button" aria-pressed={history === Boolean(i)}
            className="min-h-11 cursor-pointer rounded-xl px-4 font-semibold text-brand hover:underline focus-visible:outline-brand aria-pressed:bg-brand aria-pressed:text-canvas"
            onClick={() => { setHistory(Boolean(i)); setStatus('') }}>{label}</button>
        ))}
      </div>
      <div className="grid max-w-xl gap-4 sm:grid-cols-2">
        <Filter label="Tipo" value={type} onChange={setType} options={{ consulta: 'Consulta', exame: 'Exame' }} />
        <Filter label="Situação" value={status} onChange={setStatus} options={{
          agendado: 'Agendado', confirmado: 'Confirmado',
          ...(history && { realizado: 'Realizado', cancelado: 'Cancelado' }),
        }} />
      </div>
      <p role="status" className="text-sm text-ink/80">
        {list.length ? `${list.length} atendimento${list.length === 1 ? '' : 's'} · Horário de Brasília` : 'Nenhum atendimento encontrado para esses filtros.'}
      </p>
      <div className="grid gap-5 md:grid-cols-2">
        {list.map(item => <AppointmentCard key={item.id} item={item} change={change} pending={pending} />)}
      </div>
    </div>
  )
}
