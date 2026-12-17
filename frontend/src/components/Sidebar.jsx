import Logo from './Logo'
import { groups } from '../routes'

export default function Sidebar({ selected, onClose }) {
  return (
    <nav aria-label="Menu VITANEX" className="px-4">
      {onClose && (
        <div className="flex h-20 items-center justify-between border-b border-lavender/15 pl-3">
          <Logo />
          <button type="button" aria-label="Fechar menu" onClick={onClose}
            className="grid size-11 cursor-pointer place-items-center rounded-xl hover:bg-lavender/10 focus-visible:outline-cyan-life">
            <svg aria-hidden="true" className="size-6" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>
      )}
      {groups.map(({ title, items }) => (
        <section key={title} className="border-b border-lavender/15 py-6 last:border-0">
          <h2 className="mb-3 px-4 text-xs font-bold tracking-widest text-lavender uppercase">{title}</h2>
          <ul className="space-y-1">
            {items.map(({ hash, label, path }) => (
              <li key={hash}>
                <a href={hash} aria-current={selected === hash ? 'page' : undefined} onClick={onClose}
                  className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2 text-left text-sm font-medium text-pure-white/85 transition-colors hover:bg-lavender/10 hover:text-pure-white focus-visible:outline-cyan-life aria-[current=page]:bg-cyan-life/10 aria-[current=page]:text-cyan-life aria-[current=page]:inset-ring aria-[current=page]:inset-ring-cyan-life/30">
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
    </nav>
  )
}