import AccountForm from '../components/AccountForm'
import Card from '../components/Card'

export default function Profile({ data, refresh }) {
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
