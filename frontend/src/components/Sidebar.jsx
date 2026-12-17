import Logo from './Logo'

const groups = [
  {
    title: 'Principal',
    items: [
      ['Meu painel', 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'],
      ['Consultas e exames', 'M3 5h18v16H3zM7 3v4m10-4v4M3 10h18m-12 5 2 2 4-4'],
      ['Filas de espera', 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2'],
      ['Unidades de saúde', 'M4 21V3h16v18M2 21h20M12 6v6m-3-3h6m-5 12v-5h4v5'],
      ['Medicamentos', 'M4 12 12 4a5.66 5.66 0 0 1 8 8l-8 8a5.66 5.66 0 0 1-8-8ZM8 8l8 8'],
    ],
  },
  {
    title: 'Cuidado e inclusão',
    items: [
      ['Saúde mental', 'M12 21 4 13C-2 7 6 0 12 6c6-6 14 1 8 7ZM6 12h3l2-3 2 6 2-3h3'],
      ['Diversidade e inclusão', 'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 21a7 6 0 0 1 14 0M17 5a4 4 0 0 1 0 7m1 4q4 1 4 5'],
    ],
  },
]

export default function Sidebar({ selected, onSelect, onClose }) {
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
            {items.map(([label, path]) => (
              <li key={label}>
                <button type="button" aria-pressed={selected === label} onClick={() => onSelect(label)}
                  className="flex min-h-12 w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2 text-left text-sm font-medium text-pure-white/85 transition-colors hover:bg-lavender/10 hover:text-pure-white focus-visible:outline-cyan-life aria-pressed:bg-cyan-life/10 aria-pressed:text-cyan-life aria-pressed:inset-ring aria-pressed:inset-ring-cyan-life/30">
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 shrink-0"
                    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={path} />
                  </svg>
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </nav>
  )
}
