import { useState } from 'react'
import { validDay } from '../services/vaccination'
import Card from './Card'
import Button from './Button'
import Input from './Input'

function status(item, today) {
  if (item.done) return 'Concluído'
  if (item.date < today) return 'Vencido'
  return item.date === today ? 'Hoje' : 'Futuro'
}

export default function VaccinationReminders({ profile, groups, today, update }) {
  const [draft, setDraft] = useState(null)
  const [error, setError] = useState('')
  const reminders = profile.reminders ?? []
  const options = new Set(groups.flatMap(group => group.doses.map(item => item.name)))
  if (draft?.vaccine) options.add(draft.vaccine)
  const ordered = [...reminders].sort((a, b) => Number(a.done) - Number(b.done) || a.date.localeCompare(b.date))

  function edit(item) {
    setError('')
    setDraft(item)
  }

  function save(event) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const vaccine = fields.get('vaccine')
    const date = fields.get('reminderDate')
    if (!options.has(vaccine) || !validDay(date) || (profile.birth && date < profile.birth)) {
      return setError('Confira a vacina e a data do lembrete.')
    }
    if (reminders.some(item => item.id !== draft.id && item.date === date && item.vaccine === vaccine)) {
      return setError('Já há um lembrete para essa vacina nessa data.')
    }
    const item = { ...draft, id: draft.id ?? crypto.randomUUID(), vaccine, date }
    const next = reminders.filter(old => old.id !== item.id)
    if (update({ ...profile, reminders: [...next, item] }, 'Lembrete salvo.')) edit(null)
  }

  function remove(item) {
    if (!window.confirm('Excluir o lembrete de ' + item.vaccine + '?')) return
    update({ ...profile, reminders: reminders.filter(other => other.id !== item.id) }, 'Lembrete excluído.')
  }

  function toggle(item) {
    const next = reminders.map(other => other.id === item.id ? { ...item, done: !item.done } : other)
    update({ ...profile, reminders: next }, item.done ? 'Lembrete reaberto.' : 'Lembrete concluído.')
  }

  return (
    <Card role="region" aria-labelledby="reminder-title" className="space-y-4">
      <h2 id="reminder-title" className="text-2xl font-bold">Lembretes de vacinação</h2>
      <p>As datas são escolhidas por você e aparecem apenas nesta carteira. Um lembrete vencido não confirma atraso vacinal. Concluir um lembrete não registra uma dose.</p>
      {draft ? (
        <form onSubmit={save} className="space-y-4 rounded-2xl bg-canvas p-4">
          <h3 className="font-bold">{draft.id ? 'Editar lembrete' : 'Novo lembrete'}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid min-w-0 gap-2 font-medium">Vacina
              <select name="vaccine" required defaultValue={draft.vaccine ?? ''}
                className="min-h-12 w-full min-w-0 rounded-xl border border-highlight/60 bg-surface px-2 focus-visible:outline-brand">
                <option value="">Selecione a vacina</option>
                {[...options].sort((a, b) => a.localeCompare(b, 'pt-BR')).map(name => <option key={name}>{name}</option>)}
              </select>
            </label>
            <Input type="date" label="Data do lembrete" name="reminderDate" min={profile.birth} defaultValue={draft.date} required />
          </div>
          {error && <p role="alert">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <Button type="submit">Salvar lembrete</Button>
            <Button variant="outline" onClick={() => edit(null)}>Cancelar</Button>
          </div>
        </form>
      ) : <Button onClick={() => edit({ done: false })}>Novo lembrete</Button>}
      {!ordered.length && <p className="text-sm">Nenhum lembrete cadastrado neste perfil.</p>}
      <ul className="divide-y divide-highlight/20">
        {ordered.map(item => {
          const date = item.date.split('-').reverse().join('/')
          const label = item.vaccine + ' em ' + date
          const action = item.done ? 'Reabrir' : 'Concluir'
          return (
            <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
              <div>
                <h3 className="font-bold">{item.vaccine}</h3>
                <time dateTime={item.date}>{date}</time>
                <span className="ml-2 font-semibold text-highlight">{status(item, today)}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button disabled={!!draft} aria-label={action + ' ' + label} onClick={() => toggle(item)}>{action}</Button>
                <Button disabled={!!draft} variant="outline" aria-label={'Editar lembrete de ' + label} onClick={() => edit(item)}>Editar</Button>
                <Button disabled={!!draft} variant="outline" aria-label={'Excluir lembrete de ' + label} onClick={() => remove(item)}>Excluir</Button>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
