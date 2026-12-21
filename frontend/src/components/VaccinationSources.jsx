import Card from './Card'
import { currentDay } from '../services/vaccination'

const ministry = 'https://www.gov.br/saude/pt-br'
const archive = ministry + '/vacinacao/arquivos/calendario-nacional-de-vacinacao-'
const sources = [
  ['Crianças', archive + 'crianca/view', ['crianca']],
  ['Adolescentes e jovens (PDF)', archive + 'adolescentes-jovens/%40%40download/file', ['adolescente', 'adulto']],
  ['Adultos', archive + 'adulto/view', ['adulto']],
  ['Gestantes', archive + 'gestante/view', ['gestante']],
  ['Pessoas idosas', archive + 'idoso/view', ['idoso']],
  ['Instrução normativa de 2026 (PDF)', 'https://www.gov.br/saude/pt-br/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf'],
  ['Calendário técnico da gestante (PDF)', 'https://www.gov.br/saude/pt-br/composicao/svsa/pni/calendario-tecnico/calendario-tecnico-nacional-de-vacinacao-gestante/%40%40download/file', ['gestante']],
  ['Transição das vacinas pneumocócicas', 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/julho/vacina-pneumo-20-esta-disponivel-no-sus-para-criancas-de-ate-5-anos-e-grupos-especiais/', ['crianca', 'adulto', 'idoso']],
]

const campaigns = [
  {
    title: 'Resgate da vacinação contra o HPV',
    audience: 'Pessoas de 15 a 19 anos que não receberam a vacina na idade recomendada ou não têm registro vacinal.',
    end: '2026-12-31',
    url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/julho/jovens-de-15-a-19-anos-podem-se-vacinar-contra-o-hpv-ate-dezembro',
  },
  {
    title: 'Multivacinação nacional de 2026',
    audience: 'Crianças e adolescentes menores de 15 anos. A mobilização para atualizar a caderneta teve Dia D em 22 de agosto.',
    end: '2026-09-01',
    url: 'https://www.gov.br/saude/pt-br/assuntos/noticias/2026/setembro/campanha-nacional-de-multivacinacao-encerra-nesta-terca-feira-1o-com-mais-de-8-milhoes-de-doses-aplicadas',
  },
  {
    title: 'Conheça o Programa Nacional de Imunizações',
    audience: 'Para toda a população. Consulte informações sobre vacinação de rotina e ações do Ministério da Saúde.',
    url: 'https://www.gov.br/saude/pt-br/vacinacao',
  },
]

const link = 'inline-block py-3 font-semibold text-brand underline underline-offset-4 hover:text-ink focus-visible:outline-brand'

function Consultation() {
  return <p className="text-sm">Fontes consultadas em <time dateTime="2026-12-20">20/12/2026</time></p>
}

export function VaccinationCampaigns() {
  const today = currentDay()
  return (
    <section className="space-y-4" aria-labelledby="campaigns-title">
      <h2 id="campaigns-title" className="text-2xl font-bold">Campanhas de vacinação</h2>
      <Consultation />
      <p>As datas seguem os prazos nacionais publicados. Confirme a programação e a disponibilidade na sua unidade de saúde.</p>
      <div className="grid gap-4 xl:grid-cols-3">
        {campaigns.map(({ title, audience, end, url }) => (
          <Card key={title} className="flex flex-col gap-3">
            <p className="font-semibold text-highlight">{!end ? 'Informação educativa' : today > end ? 'Encerrada' : 'Vigente'}</p>
            <h3 className="text-xl font-bold">{title}</h3>
            <p>{audience}</p>
            {end && <p>Prazo final · <time dateTime={end}>{end.split('-').reverse().join('/')}</time></p>}
            <a className={link + ' mt-auto'} href={url} aria-label={'Ministério da Saúde · ' + title}>Ministério da Saúde ↗</a>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default function VaccinationSources({ category }) {
  return (
    <Card className="space-y-2">
      <h2 className="text-2xl font-bold">Fontes do Ministério da Saúde</h2>
      <Consultation />
      <ul className="grid gap-x-5 md:grid-cols-2">
        {sources.filter(([, , categories]) => !category || !categories || categories.includes(category))
          .map(([title, url]) => <li key={url}><a className={link} href={url}>{title}</a></li>)}
      </ul>
      {!category && <p>Use apenas perfis fictícios. A demonstração não substitui a caderneta oficial nem a avaliação profissional.</p>}
    </Card>
  )
}
