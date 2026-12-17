import { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'

const formatter = options => new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', ...options })
const date = formatter({ day: '2-digit', month: 'short', weekday: 'short' })
const hour = formatter({ hour: '2-digit', minute: '2-digit' })
const full = formatter({ dateStyle: 'long', timeStyle: 'short' })

function Choices({ title, choices, selected, select }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-3 text-lg font-bold">{title}</legend>
      <div className="flex flex-wrap gap-2">
        {choices.map(([value, label]) => (
          <Button key={value} aria-pressed={value === selected}
            variant={value === selected ? 'primary' : 'outline'} onClick={() => select(value)}>
            {label}
          </Button>
        ))}
      </div>
    </fieldset>
  )
}

function Calendar({ service, pending, change }) {
  const [day, setDay] = useState('')
  const [slot, setSlot] = useState(null)
  const days = new Map()
  for (const item of service.vagas) {
    const label = date.format(new Date(item.inicio))
    if (!days.has(label)) days.set(label, [])
    days.get(label).push(item)
  }
  const times = days.get(day) || []
  const chosen = times.find(v => v.id === slot)
  const waiting = !days.size
  async function submit() {
    const action = waiting ? 'fila' : 'vagas/' + chosen.id
    const success = await change('/servicos/' + service.id + '/' + action,
      waiting ? 'Entrada na fila registrada.' : 'Agendamento demonstrativo realizado.')
    if (success) window.location.hash = waiting ? '#/filas-de-espera' : '#/consultas-e-exames'
  }

  if (!service.autorizado) return <p role="status">É necessário um encaminhamento fictício autorizado.</p>
  if (service.reservado) return <a className="font-bold text-brand underline" href="#/consultas-e-exames">Já existe uma reserva online para este serviço. Ver agenda →</a>
  if (service.aguardando) return <a className="font-bold text-brand underline" href="#/filas-de-espera">Você já está na fila. Acompanhar posição →</a>
  return (
    <div className="space-y-5">
      {service.exige && <p className="text-brand">✓ Encaminhamento fictício autorizado</p>}
      {waiting ? <p role="status">Sem horários disponíveis para você nesta unidade. Ao entrar na fila, você poderá receber uma vaga automaticamente.</p> : (
        <>
          <p className="text-sm">Calendário de vagas · Horário de Brasília</p>
          <Choices title="Datas disponíveis" choices={[...days.keys()].map(d => [d, d])}
            selected={day} select={value => { setDay(value); setSlot(null) }} />
          {!!times.length && <Choices title="Horários" selected={slot} select={setSlot}
            choices={times.map(v => [v.id, hour.format(new Date(v.inicio))])} />}
        </>
      )}
      {(chosen || waiting) && (
        <div className="space-y-3 rounded-2xl bg-brand/10 p-4">
          <p aria-live="polite">{service.especialidade} · {service.unidade}
            {chosen && ' · ' + full.format(new Date(chosen.inicio))}</p>
          <Button disabled={pending} onClick={submit}>{waiting ? 'Entrar na fila' : 'Confirmar agendamento'}</Button>
        </div>
      )}
    </div>
  )
}

export default function NewAppointment({ data, pending, change, serviceId }) {
  const initial = data.servicos.find(service => service.id === serviceId)
  const [type, setType] = useState(initial?.tipo ?? '')
  const [name, setName] = useState(initial?.especialidade ?? '')
  const [unit, setUnit] = useState(initial?.id ?? null)
  const options = data.servicos.filter(s => s.tipo === type)
  const names = [...new Set(options.map(s => s.especialidade))]
  const units = options.filter(s => s.especialidade === name)
  const service = units.find(s => s.id === unit)
  return (
    <Card className="space-y-6">
      <p>Agendamento fictício, sem vínculo com o SUS. Nenhum atendimento real será marcado.</p>
      <Choices title="Tipo de atendimento" choices={[['consulta', 'Consulta'], ['exame', 'Exame']]}
        selected={type} select={value => { setType(value); setName(''); setUnit(null) }} />
      {type && <Choices title={type === 'exame' ? 'Exame' : 'Especialidade'}
        choices={names.map(n => [n, n])} selected={name} select={value => { setName(value); setUnit(null) }} />}
      {name && <Choices title="Unidade de saúde" choices={units.map(s => [s.id, s.unidade])} selected={unit} select={setUnit} />}
      {service && <Calendar key={unit} service={service} pending={pending} change={change} />}
    </Card>
  )
}
