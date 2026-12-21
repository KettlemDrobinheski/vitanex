import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useCitizen from './hooks/useCitizen'
import Button from './components/Button'
import Card from './components/Card'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import { getCurrentRoute } from './routes'

const themeKey = 'vitanex-theme'

function readTheme() {
  try {
    return localStorage.getItem(themeKey) === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [theme, setTheme] = useState(readTheme)

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(nextTheme)
    try {
      localStorage.setItem(themeKey, nextTheme)
    } catch {
      // Com o armazenamento bloqueado, o tema vale apenas nesta sessão.
    }
  }

  const [route, setRoute] = useState(getCurrentRoute)
  useEffect(() => {
    // Retoma a Central após o login ou a demonstração mantendo o destino só em memória.
    let pendingCentral = null
    let previous = getCurrentRoute()
    function update() {
      const next = getCurrentRoute()
      if (next.hash === '#/login' && previous.area === 'citizen' &&
          previous.hash.startsWith('#/saude-sexual-e-ists')) {
        pendingCentral = previous.hash
      } else if (pendingCentral && next.hash === '#/meu-painel') {
        const destination = pendingCentral
        pendingCentral = null
        window.location.replace(destination)
        return
      } else if (next.hash !== '#inicio' && next.hash !== '#/login') {
        pendingCentral = null
      }
      previous = next
      setRoute(next)
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  return <Layout key={route.area} route={route} theme={theme} toggleTheme={toggleTheme} />
}

function Layout({ route, theme, toggleTheme }) {
  const { hash, label, Page } = route
  const menu = useRef(null)

  function closeMenu() {
    menu.current?.close()
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    desktop.addEventListener('change', closeMenu)
    return () => desktop.removeEventListener('change', closeMenu)
  }, [])

  useEffect(() => {
    menu.current?.close()
  }, [hash])

  useEffect(() => {
    document.title = `${label} | VITANEX`
  }, [label])

  const citizen = route.area === 'citizen'
  const portal = useCitizen(citizen)
  const ready = Boolean(portal.data)
  const unread = portal.data?.notificacoes.filter(item => !item.lida).length ?? 0
  const home = route.area === 'home'

  useLayoutEffect(() => {
    const section = document.getElementById(hash.slice(1))
    if (home && section?.matches('.landing section')) {
      section.focus({ preventScroll: true })
      section.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
      if (hash && (!citizen || (ready && document.activeElement === document.body))) {
        document.querySelector('main')?.focus({ preventScroll: true })
      }
    }
  }, [hash, home, citizen, ready])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    document.querySelector('main')?.animate(
      [{ opacity: 0.8, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }],
      { duration: 220, easing: 'ease-out' },
    )
  }, [route.area])

  if (citizen && (!portal.data || portal.error)) {
    return (
      <main className="mx-auto max-w-xl px-5 py-20 text-ink">
        {portal.error ? (
          <Card>
            <p role="alert" className="mb-4">Não foi possível carregar seus dados.</p>
            <Button onClick={portal.refresh}>Tentar novamente</Button>
            <a className="block py-4 text-brand" href="#inicio">Voltar ao início</a>
          </Card>
        ) : <p role="status">Carregando seus dados…</p>}
      </main>
    )
  }

  return (
    <div lang="pt-BR" className="flex min-h-dvh flex-col bg-canvas text-ink">
      {citizen && <a href="#conteudo" onClick={event => {
        event.preventDefault()
        document.getElementById('conteudo')?.focus()
      }} className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-4">Pular para o conteúdo</a>}
      <Header unread={unread} theme={theme} onToggleTheme={toggleTheme} home={home}
        onOpen={citizen ? () => menu.current.showModal() : undefined} />
      {citizen ? (
        <div className="flex flex-1">
          <aside className="hidden w-72 shrink-0 border-r border-highlight/15 bg-surface lg:block">
            <Sidebar onLogout={portal.logout} selected={hash} />
          </aside>
          <dialog ref={menu} aria-label="Menu lateral"
            className="m-0 h-dvh max-h-none w-72 max-w-full bg-surface text-ink backdrop:bg-midnight/80">
            <Sidebar onLogout={portal.logout} selected={hash} onClose={closeMenu} />
          </dialog>
          <main id="conteudo" tabIndex={-1} className="min-w-0 flex-1 p-5 sm:p-10 xl:p-14">
            <h1 aria-live="polite" className="mb-7 text-3xl font-bold tracking-tight sm:text-4xl">
              {label}
            </h1>
            {route.portal ? (
              <div className="mx-auto max-w-6xl">
                {portal.message && <p role="status" className="mb-4 rounded-xl bg-brand/10 p-4 font-medium">{portal.message}</p>}
                <Page key={hash} {...portal} serviceId={route.serviceId} slug={route.slug} />
              </div>
            ) : (
              <Card className="relative isolate overflow-hidden bg-linear-to-br from-surface to-vital-violet/15">
                <svg aria-hidden="true" viewBox="0 0 440 240" fill="none"
                  className="absolute inset-y-0 right-0 -z-10 h-full w-1/2 opacity-15 xl:opacity-70"
                  preserveAspectRatio="none">
                  {Array.from({ length: 16 }, (_, i) => (
                    <path key={i} stroke={i < 8 ? 'var(--brand)' : 'var(--highlight)'}
                      d={`M0 ${200 + i * 4} C160 ${190 - i * 13} 240 ${-80 + i * 24} 460 ${100 - i * 6}`} />
                  ))}
                </svg>
                <p className="text-xs font-semibold tracking-widest text-brand uppercase">Demonstração</p>
                <Page />
              </Card>
            )}
          </main>
        </div>
      ) : <Page mode={route.mode} />}
    </div>
  )
}
