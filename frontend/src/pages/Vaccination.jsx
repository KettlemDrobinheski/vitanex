import VaccinationSources, { VaccinationCampaigns } from '../components/VaccinationSources'
import Card from '../components/Card'

const categories = [
  {
    title: 'Vacinação infantil',
    href: '#/central-de-vacinacao/infantil',
    icon: 'M5 10a7 7 0 0 1 14 0 2 2 0 0 1 0 4 7.2 7.2 0 0 1-14 0 2 2 0 0 1 0-4ZM12 3c-4 4 2 6 2 3M9 11h.01M15 11h.01M10 15q2 2 4 0',
  },
  {
    title: 'Vacinação de adolescentes',
    href: '#/central-de-vacinacao/adolescentes',
    icon: 'M8 7V5a4 4 0 0 1 8 0v2M5 10a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM8 21v-6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v6M10 9h4',
  },
  {
    title: 'Vacinação de jovens e adultos',
    href: '#/central-de-vacinacao/adultos',
    icon: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0M9 14l3 3 3-3',
  },
  {
    title: 'Vacinação de gestantes',
    href: '#/central-de-vacinacao/gestantes',
    icon: 'M13 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6 22v-8a4 4 0 0 1 8-1c6 1 6 9 0 9H6m3-7q1 4 6 4',
  },
  {
    title: 'Vacinação de idosos',
    href: '#/central-de-vacinacao/idosos',
    icon: 'M3 11l2-6q7-4 14 0l2 6M2 11h7v3a3.5 3.5 0 0 1-7 0ZM15 11h7v3a3.5 3.5 0 0 1-7 0ZM9 13q3-2 6 0M9 20q3 2 6 0',
  },
]

export default function Vaccination() {
  return (
    <section aria-labelledby="vaccination-title" className="space-y-6">
      <div className="flex flex-wrap items-center gap-5 rounded-3xl border border-brand/20 bg-linear-to-br from-brand/10 via-surface to-vital-violet/15 p-6 sm:p-8">
        <svg aria-hidden="true" className="size-14 text-brand" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
          <path d="M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5Z" />
          <path d="m8 12 3 3 5-6" />
        </svg>
        <div className="min-w-0 flex-1 basis-64">
          <h2 id="vaccination-title" className="text-2xl font-bold">Vacinação em cada fase da vida</h2>
          <p className="mt-2 text-ink/80">Escolha uma categoria para consultar o calendário e abrir a carteira demonstrativa.</p>
        </div>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
        {categories.map(({ title, icon, href }, index) => (
          <li key={title} className="min-w-0 sm:last:col-span-2 xl:col-span-2 xl:nth-last-2:col-span-3 xl:last:col-span-3">
            <Card className="relative flex h-full flex-wrap items-center gap-4">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"
                className={'size-14 shrink-0 rounded-2xl p-3 ' + (index % 2 ? 'bg-highlight/10 text-highlight' : 'bg-brand/10 text-brand')}>
                <path d={icon} />
              </svg>
              <h3 className="min-w-0 flex-1 basis-36 text-xl font-bold leading-snug">
                <a href={href} className="after:absolute after:inset-0 after:rounded-3xl hover:text-brand hover:after:ring-1 hover:after:ring-brand focus-visible:after:ring-2 focus-visible:after:ring-brand">
                  {title}
                  <span className="mt-2 block text-sm font-semibold text-brand">Ver calendário →</span>
                </a>
              </h3>
            </Card>
          </li>
        ))}
      </ul>
      <VaccinationCampaigns />
      <VaccinationSources />
    </section>
  )
}
