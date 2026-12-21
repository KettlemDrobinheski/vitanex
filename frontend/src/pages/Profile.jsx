import { useState } from 'react'
import { api, sessionChanged } from '../services/api'
import { clearPlan } from '../services/planner'
import Button from '../components/Button'
import AccountForm from '../components/AccountForm'
import Card from '../components/Card'

export default function Profile({ data, refresh }) {
  const [restarting, setRestarting] = useState(false)
  const [error, setError] = useState('')

  async function restart() {
    if (restarting || !data.temporario) return
    if (!window.confirm('Começar com um novo visitante sem agendamentos ou notificações? Você perderá o acesso aos dados desta sessão temporária.')) return
    setRestarting(true)
    setError('')
    try {
      await api('/demonstracao', 'POST', {})
    } catch {
      setError('Não foi possível reiniciar a demonstração. Tente novamente.')
      setRestarting(false)
      return
    }
    clearPlan(data)
    window.history.replaceState(null, '', '#/meu-painel')
    sessionChanged()
    window.location.reload()
  }

  return (
    <>
      <p className="mb-6 text-ink/85">Use apenas dados fictícios. Não informe dados pessoais nem senhas reais.</p>
      <div className="grid items-start gap-6 xl:grid-cols-2">
        <Card>
          <h2 className="mb-5 text-2xl font-bold text-highlight">Dados demonstrativos</h2>
          <AccountForm mode="perfil" profile={data} refresh={refresh} />
        </Card>
        <Card>
          {data.temporario ? (
            <>
              <h2 className="mb-4 text-2xl font-bold">Sessão temporária</h2>
              <p>Este perfil não tem senha. Ao sair ou após 30 minutos, você perde o acesso a estes registros.</p>
              <Button variant="outline" className="mt-5 block" disabled={restarting} onClick={restart}>
                {restarting ? 'Reiniciando…' : 'Reiniciar demonstração'}
              </Button>
              {error && <p role="alert" className="mt-3">{error}</p>}
              <a href="#/cadastro" className="mt-5 inline-block py-3 font-semibold text-brand">Criar outra conta demonstrativa →</a>
            </>
          ) : (
            <>
              <h2 className="mb-5 text-2xl font-bold text-highlight">Segurança</h2>
              <AccountForm mode="senha" profile={data} refresh={refresh} />
            </>
          )}
        </Card>
      </div>
    </>
  )
}
