import { useEffect, useState } from 'react'

const api = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:3000' : '')) + '/api/cidadao'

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
        const response = await fetch(api, { signal: controller.signal })
        if (!response.ok) throw new Error()
        const result = await response.json()
        if (current) {
          setData(result)
          setError(false)
        }
      } catch {
        if (current) setError(true)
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

  async function change(path, success) {
    if (pending) return
    setPending(true)
    setMessage('')
    try {
      const response = await fetch(api + path, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: '{}',
        signal: AbortSignal.timeout(12000),
      })
      if (response.status === 409) {
        setMessage('A situação mudou ou o horário passou. Confira a lista atualizada.')
      } else if (response.ok) {
        setMessage(success)
      } else {
        throw new Error()
      }
    } catch {
      setMessage('Não foi possível confirmar a operação. Verifique a situação antes de tentar de novo.')
    }
    refresh()
  }

  return { data, error, pending, message, refresh, change }
}
