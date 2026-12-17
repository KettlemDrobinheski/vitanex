import Card from '../components/Card'
import Button from '../components/Button'

const date = new Intl.DateTimeFormat('pt-BR', {
  timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short',
})
const format = value => date.format(new Date(value))

function Referral({ item, change, pending }) {
  const events = item.eventos ?? []
  const position = item.posicao
  const initial = events[0]?.posicao || position || 1
  const progress = position ? initial - position : initial
  return (
    <Card className="space-y-4">
      <p className="text-sm font-semibold text-highlight">{item.tipo === 'consulta' ? 'Consulta' : 'Exame'} · {item.unidade}</p>
      <h2 className="text-2xl font-bold">{item.especialidade}</h2>
      <p className="text-sm">Encaminhamento em {format(item.entrada)}<br />
        Última atualização em {format(events.at(-1)?.data ?? item.entrada)}</p>
      <div className="rounded-2xl bg-brand/10 p-4">
        <p className="font-bold text-brand">{position ? 'Aguardando vaga' : item.agendamento ? 'Convertido em agendamento' : 'Encerrado'}</p>
        {position && <p className="my-2"><strong className="text-2xl">{position}ª</strong> posição · {position - 1} à frente</p>}
        <progress className="w-full accent-brand" aria-label="Avanço desde a entrada na fila" max={initial} value={progress} />
      </div>
      <h3 className="font-bold">Movimentações</h3>
      <ol className="ml-2 space-y-4 border-l border-highlight/50">
        {events.map((event, index) => (
          <li key={index} className="relative pl-5">
            <span aria-hidden="true" className="absolute top-1.5 -left-1.5 size-3 rounded-full bg-highlight" />
            {event.descricao}{event.posicao && ' · ' + event.posicao + 'ª posição'}
            <time className="block text-sm text-ink/80" dateTime={event.data}>{format(event.data)}</time>
          </li>
        ))}
      </ol>
      {item.individual && position && (
        <div className="space-y-3">
          <p className="text-sm">Nesta fila individual, simule a liberação de uma vaga por outro participante fictício. Cada vaga atende a primeira pessoa elegível.</p>
          <Button disabled={pending} onClick={() => change('/filas/' + item.id + '/simular/' + position,
            'Cancelamento fictício processado. Confira as movimentações.')}>Simular vaga cancelada</Button>
        </div>
      )}
      {item.agendamento && <a className="inline-block py-3 font-semibold text-brand underline" href="#/consultas-e-exames">Consultar agenda e histórico →</a>}
    </Card>
  )
}

export default function WaitingQueue({ data, change, pending }) {
  const queues = data.filas
  const active = queues.filter(f => f.status === 'aguardando')
  const indicators = [
    ['Encaminhamentos ativos', active.length],
    ['Aguardando vaga', active.filter(f => f.posicao).length],
    ['Vagas reaproveitadas', queues.filter(f => f.reaproveitada).length],
    ['Convertidos em agendamentos', queues.filter(f => f.agendamento).length],
  ]
  return (
    <div className="space-y-6">
      <p>Filas demonstrativas por ordem de entrada, sem previsão real de atendimento ou vínculo com o SUS. Horários de Brasília.</p>
      <dl className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {indicators.map(([label, count]) => (
          <div key={label} className="flex flex-col-reverse justify-end rounded-2xl bg-surface p-4 wrap-anywhere">
            <dt className="text-sm">{label}</dt>
            <dd className="font-heading text-3xl font-bold text-highlight">{count}</dd>
          </div>
        ))}
      </dl>
      <a href="#/novo-agendamento" className="inline-block py-3 font-bold text-brand underline">+ Novo agendamento</a>
      {!queues.length && <p>Você ainda não tem encaminhamentos.</p>}
      <div className="grid items-start gap-5 lg:grid-cols-2">
        {queues.map(item => <Referral key={item.id} item={item} change={change} pending={pending} />)}
      </div>
    </div>
  )
}
