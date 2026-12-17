import Logo from './Logo'

function Icon({ path }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  )
}

export default function Header({ onOpen }) {
  return (
    <header className="flex min-h-20 flex-wrap gap-y-2 items-center justify-between border-b border-lavender/15 bg-deep-blue px-2 sm:px-6 lg:pl-8">
      <div className="flex items-center gap-1 max-[360px]:gap-0 max-sm:[&>span]:text-xl max-[360px]:[&>span]:text-lg">
        <button type="button" aria-label="Abrir menu" aria-haspopup="dialog"
          onClick={onOpen}
          className="grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-lavender/10 focus-visible:outline-cyan-life lg:hidden">
          <Icon path="M3 6h18M3 12h18M3 18h18" />
        </button>
        <Logo />
      </div>
      <div className="flex items-center gap-0 min-[360px]:gap-2 sm:gap-5 max-lg:[&>button]:min-h-11 max-lg:[&>button]:min-w-11">
        <button disabled aria-label="Tema claro ou escuro (em breve)"
          className="flex items-center gap-2 rounded-full bg-midnight p-1 pl-2 text-pure-white/70">
          <Icon path="M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
          <span className="rounded-full bg-vital-violet/30 p-1 text-lavender">
            <Icon path="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
          </span>
        </button>
        <button disabled aria-label="Notificações (em breve)" className="grid place-items-center p-1">
          <Icon path="M5 10a7 7 0 0 1 14 0c0 4 2 5 2 7H3c0-2 2-3 2-7ZM10 20q2 3 4 0" />
        </button>
        <button disabled aria-label="Perfil demonstrativo (em breve)"
          className="rounded-full border border-cyan-life/40 bg-cyan-life/10 p-2 text-cyan-life">
          <Icon path="M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 6 0 0 1 16 0" />
        </button>
      </div>
    </header>
  )
}
