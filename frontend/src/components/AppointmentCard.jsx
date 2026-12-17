import Button from './Button'
import Card from './Card'

const labels = { agendado: 'Agendado', confirmado: 'Confirmado', cancelado: 'Cancelado', realizado: 'Realizado' }
const date = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'medium', timeZone: 'America/Sao_Paulo' })
const time = new Intl.DateTimeFormat('pt-BR', { timeStyle: 'short', timeZone: 'America/Sao_Paulo' })

export default function AppointmentCard({ item, change, pending }) {
  const start = new Date(item.inicio)
  const when = date.format(start) + ' às ' + time.format(start)

  function request(cancel) {
    const question = cancel ? 'Cancelar o agendamento' : 'Confirmar presença'
    if (!window.confirm(`${question} para ${item.especialidade} em ${when}, na unidade ${item.unidade}?`)) return
    const action = cancel ? 'cancelar' : 'confirmar'
    change(`/agendamentos/${item.id}/${action}`, cancel ? 'Agendamento cancelado. Registro mantido no histórico.' : 'Presença confirmada.')
  }

  return (
    <Card className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold tracking-widest text-highlight uppercase">{item.tipo}</span>
        <span className={`rounded-full px-3 py-1 text-sm font-semibold ${
          item.status === 'cancelado' ? 'bg-error/10 text-feedback' :
          item.status === 'agendado' ? 'bg-highlight/10 text-highlight' : 'bg-brand/10 text-brand'
        }`}>{labels[item.status]}</span>
      </div>
      <div>
        <h3 className="text-2xl font-bold">{item.especialidade}</h3>
        <p className="text-ink/80">{item.unidade} · {item.municipio}</p>
      </div>
      <time className="font-semibold" dateTime={item.inicio}>{when}</time>
      {item.futuro && (
        <>
          <p className="text-sm leading-relaxed text-ink/80">
            {item.tipo === 'exame'
              ? 'Exemplo de orientação: consulte a unidade sobre o preparo do exame.'
              : 'Exemplo de orientação: chegue 15 minutos antes do horário.'}
          </p>
          <div className="mt-auto flex flex-wrap gap-3">
            {item.status === 'agendado' && (
              <Button disabled={pending} onClick={() => request(false)}>Confirmar presença</Button>
            )}
            <Button variant="outline" disabled={pending} onClick={() => request(true)}>Cancelar</Button>
          </div>
        </>
      )}
    </Card>
  )
}
