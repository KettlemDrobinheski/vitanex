import { useState } from 'react'
import Button from './components/Button'
import Card from './components/Card'
import Input from './components/Input'
import Logo from './components/Logo'

function App() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function showExample(value) {
    setEmail(value)
    setError('')
    setMessage('')
  }

  function validate(event) {
    event.preventDefault()
    const field = event.currentTarget.elements.email
    if (!field.validity.valid) {
      setError('Informe um e-mail válido, como ana@example.com.')
      field.focus()
      return
    }
    setMessage('Formato válido. Nenhum dado foi enviado.')
  }

  return (
    <main lang="pt-BR" className="grid min-h-screen place-items-center bg-midnight px-4 py-12 text-pure-white">
      <div className="w-full min-w-0 max-w-2xl">
        <Logo />
        <h1 className="mt-6 mb-8 text-4xl font-bold tracking-tight sm:text-5xl">
          Componentes da interface
        </h1>
        <Card>
          <h2 className="text-2xl font-semibold text-lavender">Teste de formulário</h2>
          <form noValidate onSubmit={validate} className="mt-6 space-y-6">
            <Input
              name="email"
              type="email"
              label="E-mail de demonstração (obrigatório)"
              hint="Use apenas dados fictícios."
              placeholder="ana@example.com"
              autoComplete="off"
              required
              value={email}
              onChange={event => showExample(event.target.value)}
              error={error}
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button type="submit">Validar e-mail</Button>
              <Button variant="secondary" onClick={() => showExample('ana@example.com')}>
                Usar exemplo
              </Button>
              <Button variant="outline" onClick={() => showExample('')}>Limpar</Button>
            </div>
            <p role="status" className="text-cyan-life empty:hidden">{message}</p>
          </form>
        </Card>
      </div>
    </main>
  )
}

export default App
