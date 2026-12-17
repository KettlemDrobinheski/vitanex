import { useEffect, useState } from 'react'
import { api } from '../services/api'
import Button from './Button'
import Card from './Card'

const icons = {
  Feliz: '😊', Tranquilo: '😌', Animado: '🤩', Neutro: '😐',
  Triste: '😢', Ansioso: '😟', Cansado: '😴', Irritado: '😠',
}
const pad = number => String(number).padStart(2, '0')
const display = day => day.split('-').reverse().join('/')
const monthLabel = new Intl.DateTimeFormat('pt-BR', { month: 'long', year: 'numeric' })

function Calendar({ today, day, select, records }) {
  const [year, month] = day.split('-').map(Number)
  const start = new Date(year, month - 1, 1)
  const length = new Date(year, month, 0).getDate()
  const prefix = day.slice(0, 8)
  function move(step) {
    const next = new Date(year, month - 1 + step, 1)
    select(next.getFullYear() + '-' + pad(next.getMonth() + 1) + '-01')
  }

  return (
    <div className="min-w-0 space-y-4">
      <div className="flex items-center justify-between gap-1">
        <Button variant="outline" className="px-3" aria-label="Mês anterior" disabled={prefix === '1000-01-'} onClick={() => move(-1)}>‹</Button>
        <h3 aria-live="polite" className="text-center font-bold capitalize">{monthLabel.format(start)}</h3>
        <Button variant="outline" className="px-3" aria-label="Próximo mês" disabled={prefix === today.slice(0, 8)} onClick={() => move(1)}>›</Button>
      </div>
      <div className="grid grid-cols-7 gap-0.5 text-center text-xs sm:gap-1 sm:text-sm">
        {['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(d => <span key={d} className="pb-2">{d}</span>)}
        {Array.from({ length }, (_, index) => {
          const date = prefix + pad(index + 1)
          const emotion = records.get(date)
          return (
            <button key={date} type="button" style={index ? undefined : { gridColumnStart: start.getDay() + 1 }}
              disabled={date > today} aria-pressed={date === day} aria-current={date === today ? 'date' : undefined}
              aria-label={display(date) + (emotion ? ', ' + emotion : '')} onClick={() => select(date)}
              className="grid min-h-12 cursor-pointer place-content-center rounded-lg bg-canvas font-semibold enabled:hover:ring-1 enabled:hover:ring-brand focus-visible:outline-brand disabled:opacity-40 aria-pressed:bg-brand aria-pressed:text-canvas motion-safe:transition-colors">
              {index + 1}
              {emotion && <span aria-hidden="true" className="text-base">{icons[emotion]}</span>}
            </button>
          )
        })}
      </div>
      <p className="text-sm">O destaque indica o dia selecionado. Cada rosto corresponde à emoção indicada na legenda de opções.</p>
      <Button variant="outline" onClick={() => select(today)}>Hoje</Button>
    </div>
  )
}

export default function EmotionDiary() {
  const [data, setData] = useState(null)
  const [day, setDay] = useState('')
  const [choice, setChoice] = useState('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    let active = true
    api('/cidadao/diario').then(result => {
      if (!active) return
      setData(result)
      setDay(previous => previous || result.hoje)
    }).catch(() => { if (active) setData(false) })
    return () => { active = false }
  }, [revision])

  if (data === null) return <p role="status">Abrindo o diário…</p>
  if (!data) return <Button onClick={() => { setData(null); setRevision(revision + 1) }}>Diário indisponível · Tentar novamente</Button>
  const records = new Map(data.registros.map(r => [r.dia, r.emocao]))
  const saved = records.get(day)
  function select(date) {
    setDay(date)
    setChoice('')
    setMessage('')
  }

  async function save(remove) {
    if (pending || (remove && !window.confirm('Excluir a emoção fictícia de ' + display(day) + '?'))) return
    setPending(true)
    try {
      await api('/cidadao/diario/' + day, remove ? 'DELETE' : saved ? 'PATCH' : 'POST', remove ? {} : { emocao: choice })
      setMessage(remove ? 'Registro excluído.' : 'Emoção fictícia salva.')
    } catch (error) {
      if (error.status === 401) return window.location.replace('#/login')
      setMessage(error.status === 409 ? 'Já existe um registro. Confira a emoção salva.' : 'Não foi possível confirmar a alteração. Confira o diário.')
    } finally {
      setChoice('')
      setData(null)
      setRevision(value => value + 1)
      setPending(false)
    }
  }

  return (
    <Card>
      <h2 className="text-2xl font-bold">Diário emocional</h2>
      <p className="mt-2">Use apenas emoções simuladas. Escolha uma por dia, até hoje, no horário de Brasília. O diário não interpreta seus registros.</p>
      <fieldset disabled={pending} className="mt-6 grid min-w-0 gap-6 xl:grid-cols-2">
        <Calendar day={day} today={data.hoje} select={select} records={records} />
        <div className="min-w-0 space-y-4">
          <h3 className="font-bold" aria-live="polite">{display(day)} · {saved || 'Sem registro'}</h3>
          <fieldset className="grid min-w-0 grid-cols-2 gap-2">
            <legend className="mb-3">Escolha uma emoção fictícia</legend>
            {data.emocoes.map(name => (
              <button key={name} type="button" aria-pressed={(choice || saved) === name}
                className="flex min-h-12 cursor-pointer flex-wrap items-center justify-center gap-1 rounded-xl border border-highlight/40 p-2 text-sm font-semibold hover:border-brand focus-visible:outline-brand aria-pressed:bg-brand aria-pressed:text-canvas motion-safe:transition-colors"
                onClick={() => { setChoice(name); setMessage('') }}>
                <span aria-hidden="true" className="text-xl">{icons[name]}</span>{name}
              </button>
            ))}
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <Button disabled={!choice || choice === saved} onClick={() => save(false)}>{saved ? 'Atualizar emoção' : 'Salvar emoção'}</Button>
            {saved && <Button variant="outline" onClick={() => save(true)}>Excluir registro</Button>}
          </div>
          <p role="status" className="text-brand">{message}</p>
        </div>
      </fieldset>
      <details className="mt-4">
        <summary className="cursor-pointer py-3 font-bold">Meu histórico ({records.size})</summary>
        {!records.size && <p>Nenhuma emoção registrada.</p>}
        <ul className="max-h-64 overflow-auto">
          {data.registros.map(r => <li key={r.dia}>
            <button disabled={pending} className="min-h-11 cursor-pointer text-brand underline" onClick={() => select(r.dia)}>
              {display(r.dia)} · {r.emocao}
            </button>
          </li>)}
        </ul>
      </details>
    </Card>
  )
}
