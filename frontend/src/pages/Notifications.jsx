import Card from '../components/Card'
import Button from '../components/Button'

const dateTime = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short', timeStyle: 'short', timeZone: 'America/Sao_Paulo',
})

export default function Notifications({ data, change, pending, recent = false }) {
  const notices = recent ? data.notificacoes.slice(0, 3) : data.notificacoes
  return (
    <Card>
      {recent && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold">Notificações recentes</h2>
          <a className="py-3 font-semibold text-brand hover:underline" href="#/notificacoes">Ver todas →</a>
        </div>
      )}
      {!notices.length && <p>Você ainda não tem notificações.</p>}
      <ul className="divide-y divide-highlight/20">
        {notices.map(item => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <p className="mb-1 text-sm">
                <strong className={item.lida ? 'text-ink/70' : 'text-brand'}>{item.lida ? 'Lida' : 'Não lida'}</strong>
                {' · '}<time dateTime={item.criado_em}>{dateTime.format(new Date(item.criado_em))}</time>
              </p>
              <p>{item.mensagem}</p>
            </div>
            {!item.lida && (
              <Button variant="outline" disabled={pending}
                onClick={() => change('/notificacoes/' + item.id + '/ler', 'Notificação marcada como lida.')}>
                Marcar como lida
              </Button>
            )}
          </li>
        ))}
      </ul>
    </Card>
  )
}
