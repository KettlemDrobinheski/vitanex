import Logo from './Logo'
import { groups } from '../routes'

export default function Sidebar({ selected, onClose, onLogout }) {
  return (
    <nav aria-label="Menu VITANEX" className="px-4">
      {onClose && (
        <div className="flex h-20 items-center justify-between border-b border-highlight/15 pl-3">
          <Logo />
          <button type="button" aria-label="Fechar menu" onClick={onClose}
            className="grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-highlight/10 focus-visible:outline-brand">
            <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      )}
      {groups.map(({ title, items }) => (
        <section key={title} className="border-b border-highlight/15 py-6 last:border-0">
          <h2 className="mb-3 px-4 text-xs font-bold tracking-widest text-highlight uppercase">{title}</h2>
          <ul className="space-y-1">
            {items.map(({ hash, label, path }) => (
              <li key={hash}>
                <a href={hash} aria-current={selected === hash ? 'page' : undefined} onClick={onClose}
                  className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2 text-left text-sm font-medium text-ink/85 motion-safe:transition-colors hover:bg-highlight/10 hover:text-ink focus-visible:outline-brand aria-[current=page]:bg-brand/10 aria-[current=page]:text-brand aria-[current=page]:inset-ring aria-[current=page]:inset-ring-brand/30">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0"
                    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={path} />
                  </svg>
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <button type="button" onClick={onLogout}
        className="mb-5 min-h-12 w-full cursor-pointer rounded-xl border border-highlight/40 font-semibold text-highlight hover:bg-highlight/10 focus-visible:outline-brand">
        Sair
      </button>
    </nav>
  )
}
