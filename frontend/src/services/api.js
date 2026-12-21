const base = (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '') + '/api'

export async function api(path, method = 'GET', data, signal) {
  let response
  try {
    response = await fetch(base + path, {
      method,
      credentials: 'include',
      headers: data ? { 'Content-Type': 'application/json' } : {},
      body: data ? JSON.stringify(data) : undefined,
      signal: signal || AbortSignal.timeout(15000),
    })
  } catch {
    throw new Error('Não foi possível conectar ao VITANEX. Tente novamente.')
  }
  const result = await response.json().catch(() => null)
  if (!response.ok || !result) {
    const error = new Error(result?.error || 'Serviço indisponível. Tente novamente.')
    error.status = response.status
    throw error
  }
  return result
}

export function sessionChanged() {
  if ('BroadcastChannel' in window) {
    const channel = new BroadcastChannel('vitanex-session')
    channel.postMessage('changed')
    channel.close()
  }
}
