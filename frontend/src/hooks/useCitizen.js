import { clearPlan } from '../services/planner'
import { useEffect, useState } from 'react'
import { api, sessionChanged } from '../services/api'

export default function useCitizen(active) {
  const [data, setData] = useState(null)
  const [error, setError] = useState(false)
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const [revision, setRevision] = useState(0)

  function refresh() {
    setError(false)
    setRevision(value => value + 1)
  }

  useEffect(() => {
    if (!active) return
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 12000)
    let current = true
    async function load() {
      try {
        const result = await api('/cidadao', 'GET', undefined, controller.signal)
        // Uma API antiga sem sessão não deve exibir o perfil compartilhado.
        if (!Array.isArray(result.filas) || !Array.isArray(result.servicos)) throw new Error()
        if (!result.usuario || !Number.isFinite(Date.parse(result.expira_em))) throw new Error()
        if (current) {
          setData(result)
          setError(false)
        }
      } catch (err) {
        if (!current) return
        if (err.status === 401) window.location.replace('#/login')
        else setError(true)
      } finally {
        clearTimeout(timer)
        if (current) setPending(false)
      }
    }
    load()
    return () => {
      current = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [active, revision])

  useEffect(() => {
    if (!active) return
    const reload = () => {
      clearPlan(data)
      window.location.reload()
    }
    const channel = 'BroadcastChannel' in window ? new BroadcastChannel('vitanex-session') : null
    if (channel) channel.onmessage = reload
    const timer = data && setTimeout(() => {
      clearPlan(data)
      window.location.replace('#/login')
    },
      Math.max(0, Date.parse(data.expira_em) - Date.now()))
    return () => {
      channel?.close()
      clearTimeout(timer)
    }
  }, [active, data])

  useEffect(() => {
    if (!active || pending || !data) return
    const timer = setInterval(() => {
      if (!document.hidden) refresh()
    }, 30000)
    return () => clearInterval(timer)
  }, [active, pending, data])

  async function change(path, success) {
    if (pending) return
    setPending(true)
    setMessage('')
    try {
      await api('/cidadao' + path, 'PATCH', {})
      setMessage(success)
      refresh()
      return true
    } catch (err) {
      if (err.status === 401) return window.location.replace('#/login')
      setMessage(err.status === 409 ? 'A situação mudou ou o horário passou. Confira a lista atualizada.'
        : 'Não foi possível confirmar a operação. Verifique a situação antes de tentar de novo.')
    }
    refresh()
  }

  async function logout() {
    try {
      await api('/sair', 'POST', {})
      clearPlan(data)
      sessionChanged()
      window.location.replace('#inicio')
    } catch {
      window.alert('Não foi possível encerrar a sessão. Tente novamente.')
    }
  }

  return { data, error, pending, message, refresh, change, logout }
}
