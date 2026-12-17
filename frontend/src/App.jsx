import { useEffect, useRef, useState } from 'react'
import Card from './components/Card'
import Header from './components/Header'
import Sidebar from './components/Sidebar'

export default function App() {
  const [selected, setSelected] = useState('Meu painel')
  const menu = useRef(null)

  function closeMenu() {
    menu.current.close()
  }

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)')
    desktop.addEventListener('change', closeMenu)
    return () => desktop.removeEventListener('change', closeMenu)
  }, [])

  function selectItem(label) {
    setSelected(label)
    closeMenu()
  }

  return (
    <div lang="pt-BR" className="flex min-h-dvh flex-col bg-midnight text-pure-white">
      <Header onOpen={() => menu.current.showModal()} />
      <div className="flex flex-1">
        <aside className="hidden w-72 shrink-0 border-r border-lavender/15 bg-deep-blue lg:block">
          <Sidebar selected={selected} onSelect={setSelected} />
        </aside>
        <dialog ref={menu} aria-label="Menu lateral"
          className="m-0 h-dvh max-h-none w-72 max-w-full bg-deep-blue text-pure-white backdrop:bg-midnight/80">
          <Sidebar selected={selected} onSelect={selectItem} onClose={closeMenu} />
        </dialog>
        <main className="min-w-0 flex-1 p-5 sm:p-10 xl:p-14">
          <h1 aria-live="polite" className="mb-7 text-3xl font-bold tracking-tight sm:text-4xl">
            {selected}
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
            <h2 className="my-4 text-3xl font-bold sm:text-4xl">
              Tecnologia que conecta.<br />
              <span className="text-lavender">Saúde que acolhe.</span>
            </h2>
            <p className="max-w-sm text-pure-white/80">
              Selecione uma opção do menu para visualizar o título da seção.
            </p>
          </Card>
        </main>
      </div>
    </div>
  )
}
