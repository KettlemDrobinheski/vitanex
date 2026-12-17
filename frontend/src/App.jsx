import { useEffect, useRef, useState } from 'react'
import Card from './components/Card'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import { getCurrentRoute } from './routes'

export default function App() {
  const [route, setRoute] = useState(getCurrentRoute)
  const { hash, label, Page } = route
  const menu = useRef(null)

  function closeMenu() {
    menu.current.close()
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    desktop.addEventListener('change', closeMenu)
    return () => desktop.removeEventListener('change', closeMenu)
  }, [])

  useEffect(() => {
    function handleHashChange() {
      closeMenu()
      setRoute(getCurrentRoute())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  useEffect(() => {
    document.title = `${label} | VITANEX`
  }, [label])

  return (
    <div lang="pt-BR" className="flex min-h-dvh flex-col bg-midnight text-pure-white">
      <Header onOpen={() => menu.current.showModal()} />
      <div className="flex flex-1">
        <aside className="hidden w-72 shrink-0 border-r border-lavender/15 bg-deep-blue lg:block">
          <Sidebar selected={hash} />
        </aside>
        <dialog ref={menu} aria-label="Menu lateral"
          className="m-0 h-dvh max-h-none w-72 max-w-full bg-deep-blue text-pure-white backdrop:bg-midnight/80">
          <Sidebar selected={hash} onClose={closeMenu} />
        </dialog>
        <main className="min-w-0 flex-1 p-5 sm:p-10 xl:p-14">
          <h1 aria-live="polite" className="mb-7 text-3xl font-bold tracking-tight sm:text-4xl">
            {label}
          </h1>
          <Card className="relative isolate overflow-hidden bg-linear-to-br from-deep-blue to-vital-violet/15">
            <svg aria-hidden="true" viewBox="0 0 440 240" fill="none"
              className="absolute inset-y-0 right-0 -z-10 h-full w-1/2 opacity-15 xl:opacity-70"
              preserveAspectRatio="none">
              {Array.from({ length: 16 }, (_, i) => (
                <path key={i} stroke={i < 8 ? 'var(--color-cyan-life)' : 'var(--color-lavender)'}
                  d={`M0 ${200 + i * 4} C160 ${190 - i * 13} 240 ${-80 + i * 24} 460 ${100 - i * 6}`} />
              ))}
            </svg>
            <p className="text-xs font-semibold tracking-widest text-cyan-life uppercase">Demonstração</p>
            <Page />
          </Card>
        </main>
      </div>
    </div>
  )
}