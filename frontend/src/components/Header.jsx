import Logo from './Logo'

function Icon({ path }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={path} />
    </svg>
  )
}

export default function Header({ unread, onOpen, home, theme, onToggleTheme }) {
  return (
    <header className={onOpen
      ? 'flex min-h-20 flex-wrap gap-y-2 items-center justify-between border-b border-highlight/15 bg-surface px-2 sm:px-6 lg:pl-8'
      : 'site-header'}>

      <div className="flex items-center gap-1 max-[360px]:gap-0 max-sm:[&_a>span]:text-xl max-[360px]:[&_a>span]:text-lg">
        {onOpen && <button type="button" aria-label="Abrir menu" aria-haspopup="dialog"
          onClick={onOpen}
          className="grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-highlight/10 focus-visible:outline-brand lg:hidden">
          <Icon path="M3 6h18M3 12h18M3 18h18" />
        </button>}
        <a href="#inicio" aria-label="VITANEX — Página inicial" className="inline-flex min-h-11 items-center">
          <Logo />
        </a>
      </div>
      {home && (
        <nav aria-label="Institucional" className="hidden gap-9 text-sm font-medium md:flex">
          <a href="#desafios">Desafios</a>
          <a href="#solucao">Nossa solução</a>
        </nav>
      )}
      <div className="flex items-center gap-0 min-[360px]:gap-2 sm:gap-5 max-lg:[&>button]:min-h-11 max-lg:[&>button]:min-w-11">
        <button type="button" role="switch" aria-label="Modo escuro"
          aria-checked={theme === 'dark'} onClick={onToggleTheme}
          className="flex min-h-11 cursor-pointer items-center gap-1 rounded-full bg-canvas p-1 text-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
          <span className={`rounded-full p-1 ${theme === 'light' ? 'bg-brand/10 text-brand' : ''}`}>
            <Icon path="M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1" />
          </span>
          <span className={`rounded-full p-1 ${theme === 'dark' ? 'bg-vital-violet/30 text-highlight' : ''}`}>
            <Icon path="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z" />
          </span>
        </button>
        {onOpen && <a href="#/notificacoes" aria-label={`Notificações, ${unread} não lidas`}
          className="relative grid size-11 place-items-center rounded-full hover:bg-brand/10 focus-visible:outline-brand">
          <Icon path="M5 10a7 7 0 0 1 14 0c0 4 2 5 2 7H3c0-2 2-3 2-7ZM10 20q2 3 4 0" />
          {unread > 0 && <span className="absolute top-0 right-0 min-w-5 rounded-full bg-brand px-1 text-center text-xs leading-5 font-bold text-canvas">{unread}</span>}
        </a>}
        {onOpen ? <a href="#inicio" aria-label="Voltar à página inicial"
          className="grid size-11 place-items-center rounded-full border border-brand/40 bg-brand/10 text-brand">
          <Icon path="M3 10 12 3l9 7v11h-6v-7H9v7H3Z" />
        </a> : (
          <a className="site-access" href="#/meu-painel">Acessar<span className="hidden sm:inline"> plataforma</span> <span aria-hidden="true">↗</span></a>
        )}
      </div>
    </header>
  )
}
