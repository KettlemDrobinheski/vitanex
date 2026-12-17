import Card from '../components/Card'
import AccountForm from '../components/AccountForm'

export default function Access({ mode }) {
  const login = mode === 'login'
  return (
    <main tabIndex={-1} className="mx-auto my-auto w-full max-w-xl px-4 py-10">
      <Card>
        <p className="eyebrow">Portal do cidadão</p>
        <h1 className="my-4 text-3xl font-bold">{login ? 'Entrar' : 'Criar conta demonstrativa'}</h1>
        <p className="mb-6 text-ink/85">Não use informações pessoais nem senhas reais. Utilize apenas dados fictícios e uma senha exclusiva para esta demonstração.</p>
        <AccountForm key={mode} mode={mode} />
        <a className="mt-4 inline-block py-3 font-semibold text-highlight hover:underline"
          href={login ? '#/cadastro' : '#/login'}>
          {login ? 'Criar conta demonstrativa' : 'Já tenho uma conta • Entrar'}
        </a>
      </Card>
    </main>
  )
}
