import Card from '../components/Card'
import { guides } from '../services/guides'

const labels = {
  'unidades-de-saude': 'Unidades de saúde',
  'consultas-e-exames': 'Consultas e exames',
  'saude-sexual-e-ists': 'Saúde sexual e ISTs',
  'saude-mental': 'Saúde mental',
  'doencas-cronicas': 'Doenças crônicas',
  medicamentos: 'Medicamentos',
  calendario: 'Calendário de saúde',
}

export default function Guide({ slug }) {
  const guide = guides.find(item => item.slug === slug)
  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Card className="bg-linear-to-br from-brand/10 to-vital-violet/10">
        <h2 className="text-2xl font-bold">{guide.intro}</h2>
        <nav aria-label="Cuidados relacionados" className="mt-4 flex flex-wrap gap-2">
          {guide.links.map(key => (
            <a key={key} href={'#/' + (labels[key] ? key : 'central-de-vacinacao/' + key)}
              className="rounded-xl border border-brand/40 px-4 py-3 font-semibold text-brand hover:bg-brand/10">
              {labels[key] || 'Vacinação'} →
            </a>
          ))}
        </nav>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {guide.topics.map(([title, text]) => (
          <Card key={title}>
            <h2 className="mb-2 text-xl font-bold text-highlight">{title}</h2>
            <p>{text}</p>
          </Card>
        ))}
      </div>
      <Card>
        <h2 className="font-bold">Fontes oficiais · Consulta em 20/12/2026</h2>
        <ul className="flex flex-wrap gap-x-5">
          {guide.sources.map(([name, url]) => (
            <li key={url}><a className="inline-block py-3 text-brand underline" referrerPolicy="no-referrer" href={url}>{name} ↗</a></li>
          ))}
        </ul>
        <p className="text-sm">Informação educativa. A demonstração usa dados fictícios, sem vínculo com o SUS. Procure uma equipe de saúde para orientação individual.</p>
      </Card>
    </div>
  )
}
