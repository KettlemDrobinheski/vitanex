import { Overview } from './Planner'
import AppointmentCard from '../components/AppointmentCard'
import Notifications from './Notifications'

export default function Dashboard({ data, change, pending }) {
  const upcoming = data.agendamentos.filter(item => item.futuro)
  const indicators = [
    ['Consultas agendadas', upcoming.filter(item => item.tipo === 'consulta').length],
    ['Exames agendados', upcoming.filter(item => item.tipo === 'exame').length],
    ['A confirmar', upcoming.filter(item => item.status === 'agendado').length],
    ['Não lidas', data.notificacoes.filter(item => !item.lida).length],
  ]
  return (
    <div className="space-y-8">
      <section className="rounded-3xl border border-brand/20 bg-linear-to-br from-brand/10 via-surface to-vital-violet/15 p-5 sm:p-8">
        <p className="text-xs font-semibold tracking-widest text-brand uppercase">Perfil demonstrativo</p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight">Olá, {data.nome}!</h2>
        <a href="#/novo-agendamento" className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-brand px-4 font-semibold text-canvas hover:bg-ink">+ Novo agendamento</a>
        <dl className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
          {indicators.map(([label, value]) => (
            <div key={label} className="flex flex-col-reverse justify-end rounded-2xl bg-canvas/65 p-3 sm:p-5">
              <dt className="text-sm font-medium wrap-anywhere">{label}</dt>
              <dd className="font-heading text-4xl font-bold text-highlight">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <Overview data={data} />
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl font-bold">Próximos atendimentos</h2>
          <a href="#/consultas-e-exames" className="py-3 font-semibold text-brand hover:underline">Ver agenda e histórico →</a>
        </div>
        {!upcoming.length && <p>Nenhum atendimento agendado.</p>}
        <div className="grid gap-5 md:grid-cols-2">
          {upcoming.slice(0, 2).map(item => (
            <AppointmentCard key={item.id} item={item} change={change} pending={pending} />
          ))}
        </div>
      </section>
      <Notifications data={data} change={change} pending={pending} recent />
    </div>
  )
}
