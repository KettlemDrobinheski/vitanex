import { useState } from 'react'
import Input from './Input'
import Button from './Button'
import { api, sessionChanged } from '../services/api'

const labels = {
  cadastro: 'Criar conta demonstrativa',
  login: 'Entrar',
  perfil: 'Salvar alterações',
  senha: 'Alterar senha',
}

export default function AccountForm({ mode, profile, refresh }) {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [busy, setBusy] = useState(false)
  const registration = mode === 'cadastro'
  const editing = mode === 'perfil'
  const passwordChange = mode === 'senha'
  const login = mode === 'login'

  function fillExample(form) {
    const suffix = crypto.getRandomValues(new Uint32Array(1))[0].toString(36)
    const password = crypto.getRandomValues(new Uint32Array(4)).join('-')
    form.elements.nome.value = 'Lia Exemplo'
    form.elements.usuario.value = 'lia_' + suffix
    form.elements.municipio.value = 'Vila Aurora'
    form.elements.senha.value = password
    form.elements.confirmacao.value = password
    setError('')
    setSuccess('Dados fictícios preenchidos. Para entrar novamente, escolha uma senha de demonstração que você consiga lembrar.')
  }

  async function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(new FormData(form))
    setSuccess('')
    setError('')
    if ((editing || registration) && [values.nome, values.municipio].some(value =>
      value.trim().length < 2 || !/^[\p{L}\p{M} .'-]+$/u.test(value))) {
      setError('Use nomes fictícios com pelo menos duas letras, sem números.')
      return
    }
    if (!editing && (values.senha.length < 10 || values.senha.length > 128)) return setError('A senha deve ter de 10 a 128 caracteres.')
    if (!editing && !values.senha.trim()) return setError('Escolha uma senha válida.')
    if ((registration || passwordChange) && values.senha !== values.confirmacao) {
      return setError('As senhas não coincidem.')
    }
    if (passwordChange && values.atual === values.senha) return setError('Escolha uma senha diferente da atual.')
    setBusy(true)
    try {
      const path = passwordChange ? '/perfil/senha' : '/' + mode
      await api(path, profile ? 'PATCH' : 'POST', values)
      if (!profile) {
        sessionChanged()
        window.location.replace('#/meu-painel')
      } else {
        if (passwordChange) {
          form.reset()
          sessionChanged()
        }
        setSuccess(passwordChange ? 'Senha alterada. As outras sessões foram encerradas.' : 'Perfil atualizado.')
        refresh()
      }
    } catch (err) {
      if (editing && err.status === 401) window.location.replace('#/login')
      setError(login && err.status === 401 ? 'Usuário ou senha incorretos.' : err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <form onSubmit={submit} className="grid min-w-0 gap-5">
      {registration && (
        <Button variant="outline" onClick={event => fillExample(event.currentTarget.form)} disabled={busy}>
          Preencher com dados fictícios
        </Button>
      )}
      {(registration || editing) && (
        <Input name="nome" label="Nome fictício" required minLength={2} maxLength={100}
          defaultValue={profile?.nome} autoComplete="off" />
      )}
      {!passwordChange && (
        <Input name="usuario" label="Nome de usuário fictício" required pattern="[A-Za-z0-9_]{3,32}"
          hint="De 3 a 32 letras sem acento, números ou sublinhado." autoCapitalize="none"
          defaultValue={profile?.usuario} autoComplete={login ? 'username' : 'off'} />
      )}
      {(registration || editing) && (
        <Input name="municipio" label="Município fictício" required minLength={2} maxLength={100}
          defaultValue={profile?.municipio} autoComplete="off" />
      )}
      {passwordChange && (
        <Input name="atual" label="Senha atual" type="password" required autoComplete="current-password" />
      )}
      {!editing && (
        <Input name="senha" type="password" required minLength={10} maxLength={128}
          label={passwordChange ? 'Nova senha demonstrativa' : 'Senha de demonstração'}
          autoComplete={login ? 'current-password' : 'new-password'}
          hint={login ? undefined : 'De 10 a 128 caracteres. Não reutilize uma senha real.'} />
      )}
      {(registration || passwordChange) && (
        <Input name="confirmacao" label="Confirmar senha" type="password" required
          minLength={10} maxLength={128} autoComplete="new-password" />
      )}
      {error && <p className="text-feedback" role="alert">{error}</p>}
      {success && <p className="text-brand" role="status">{success}</p>}
      <Button type="submit" disabled={busy}>{busy ? 'Aguarde…' : labels[mode]}</Button>
    </form>
  )
}
