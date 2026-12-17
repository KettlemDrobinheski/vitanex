import { useEffect, useState } from 'react'
import { api } from '../services/api'
import Button from './Button'
import Card from './Card'
import Input from './Input'

export function Select({ label, value, options, onChange, empty = 'Todos' }) {
  return (
    <label className="grid min-w-0 gap-2 font-medium">
      {label}
      <select value={value} onChange={event => onChange(event.target.value)}
        className="min-h-12 w-full min-w-0 rounded-xl border border-highlight/60 bg-canvas px-3 focus-visible:outline-brand">
        <option value="">{empty}</option>
        {[...new Set(options)].sort((a, b) => a.localeCompare(b, 'pt-BR')).map(name =>
          <option key={name}>{name}</option>)}
      </select>
    </label>
  )
}

export default function Catalog({ path, children }) {
  const [items, setItems] = useState(null)
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 12000)
    let active = true
    api(path, 'GET', undefined, controller.signal)
      .then(rows => { if (active) setItems(Array.isArray(rows) ? rows : false) })
      .catch(() => { if (active) setItems(false) })
      .finally(() => clearTimeout(timer))
    return () => {
      active = false
      clearTimeout(timer)
      controller.abort()
    }
  }, [path, attempt])

  if (items === null) return <p role="status">Carregando informações…</p>
  if (!items) return (
    <div role="alert" className="space-y-3">
      <p>Não foi possível carregar esta consulta.</p>
      <Button onClick={() => { setItems(null); setAttempt(attempt + 1) }}>Tentar novamente</Button>
    </div>
  )
  return children(items)
}

export function Search({ label, query, onChange, clear, count, children }) {
  return (
    <Card className="space-y-5 bg-linear-to-br from-brand/5 to-vital-violet/10">
      <Input type="search" label={label} value={query} onChange={event => onChange(event.target.value)} />
      {children}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="font-semibold">{count ? count + (count === 1 ? ' resultado' : ' resultados') : 'Nenhum resultado. Tente outro nome ou limpe os filtros.'}</p>
        <Button variant="outline" onClick={clear}>Limpar filtros</Button>
      </div>
    </Card>
  )
}

export function CatalogTitle({ medicine, children }) {
  return (
    <h2 className="flex items-center gap-3 text-xl font-bold">
      <svg aria-hidden="true" className="size-10 shrink-0 rounded-xl bg-brand/10 p-2 text-brand"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d={medicine ? 'M4 12 12 4a5.66 5.66 0 0 1 8 8l-8 8a5.66 5.66 0 0 1-8-8ZM8 8l8 8' :
          'M4 21V3h16v18M2 21h20M12 6v6m-3-3h6m-5 12v-5h4v5'} />
      </svg>
      {children}
    </h2>
  )
}
