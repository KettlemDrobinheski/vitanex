import { useState } from 'react'
import Card from '../components/Card'
import Catalog, { Search, Select } from '../components/Catalog'
import EmotionDiary from '../components/EmotionDiary'
import { matches } from '../services/matches'

const link = 'inline-block py-3 font-semibold text-brand underline underline-offset-4 hover:text-ink'
const mental = 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-mental'
const network = 'https://www.gov.br/saude/pt-br/composicao/saes/desmad/raps/caps'

function Library() {
  const [query, setQuery] = useState('')
  const [topic, setTopic] = useState('')
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Biblioteca de saúde mental</h2>
      <p>Estes textos informativos não substituem acompanhamento profissional.</p>
      <Catalog path="/conteudos">{items => {
        const articles = items.filter(item => item.categoria === 'saude-mental' && item.fonte)
        const results = articles.filter(a => (!topic || topic === a.titulo) && matches(a.titulo + ' ' + a.texto, query))
        return (
          <>
            <Search label="Pesquisar na biblioteca" query={query} onChange={setQuery} count={results.length}
              clear={() => { setQuery(''); setTopic('') }}>
              <Select label="Tema" options={articles.map(a => a.titulo)} value={topic} onChange={setTopic} />
            </Search>
            <div className="grid gap-4 md:grid-cols-2">
              {results.map(article => (
                <Card key={article.id} className="flex flex-col">
                  <h3 className="text-xl font-bold text-highlight">{article.titulo}</h3>
                  <p className="my-3 grow leading-relaxed">{article.texto}</p>
                  {article.titulo === 'Qualidade do sono' && (
                    <a className={link} href="https://taubate.sp.gov.br/wp-content/uploads/2020/07/NAPEcomVOC%C3%8A-Material-06-Higiene-do-sono.pdf">Higiene do sono · Prefeitura de Taubaté (PDF)</a>
                  )}
                  <a className={link} href={article.fonte} target="_blank" rel="noopener noreferrer"
                    aria-label={'Fonte oficial sobre ' + article.titulo + ' (nova aba)'}>Ler na fonte oficial ↗</a>
                </Card>
              ))}
            </div>
          </>
        )
      }}</Catalog>
    </section>
  )
}

function Support() {
  return (
    <section aria-label="Canais de apoio" className="grid gap-4 md:grid-cols-2">
      <Card>
        <h2 className="text-xl font-bold">Para conversar</h2>
        <p><strong>CVV · </strong><a className={link} href="tel:+55188?oai_link_source=model_response_hotline">188</a></p>
        <p>O Centro de Valorização da Vida oferece escuta gratuita e sigilosa, 24 horas por telefone. É um canal de apoio emocional.</p>
        <a className={link} href="https://www.cvv.org.br/?oai_link_source=model_response_hotline">https://www.cvv.org.br/</a>
      </Card>
      <Card className="border-highlight/60">
        <h2 className="text-xl font-bold">Em caso de risco imediato</h2>
        <p><strong>SAMU · </strong><a className={link} href="tel:192">192</a></p>
        <p>Procure atendimento de emergência agora. Ligue para o SAMU ou vá a uma UPA ou pronto-socorro. Não espere pelo diário, pelo CVV ou por uma vaga na plataforma.</p>
        <a className={link} href="https://www.gov.br/saude/pt-br/composicao/saes/samu-192/samu-192/">Conheça o SAMU</a>
      </Card>
    </section>
  )
}

function Care({ psychology }) {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-bold">Onde buscar apoio pelo SUS</h2>
      <p>A Rede de Atenção Psicossocial (RAPS) conecta serviços de saúde e apoio na comunidade. Os caminhos podem variar conforme o município e o serviço.</p>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="text-xl font-bold text-highlight">Começar pela UBS</h3>
          <p className="mt-3">Na Unidade Básica de Saúde, peça acolhimento e pergunte sobre acompanhamento psicológico. A equipe pode acompanhar você ou articular o cuidado com outro serviço da rede.</p>
          <a href={mental} className={link}>Saúde mental no SUS</a>
        </Card>
        <Card>
          <h3 className="text-xl font-bold text-highlight">Procurar um CAPS</h3>
          <p className="mt-3">Os Centros de Atenção Psicossocial acolhem pessoas em sofrimento intenso. É possível ir diretamente ao CAPS para o primeiro acolhimento, sem precisar agendar antes.</p>
          <a href={network} className={link}>Entenda os CAPS e a rede</a>
        </Card>
      </div>
      <details className="rounded-2xl bg-surface p-5">
        <summary className="cursor-pointer py-3 font-bold">Como a psicologia e a psiquiatria podem ajudar?</summary>
        <p>O acompanhamento psicológico oferece um espaço de escuta para compreender sentimentos e construir maneiras de lidar com dificuldades. Profissionais de psicologia podem realizar psicoterapia. A psiquiatria é uma especialidade médica que avalia a saúde mental e pode incluir medicamentos no cuidado. As equipes podem trabalhar juntas.</p>
        <a href="https://www.saude.rj.gov.br/viver-melhor/noticias/2019/02/psiquiatra-x-psicologo-qual-a-diferenca" className={link}>Secretaria de Saúde do Rio de Janeiro</a>
      </details>
      <nav aria-label="Jornada demonstrativa" className="rounded-2xl bg-brand/10 p-5">
        <h3 className="font-bold">Experimente o percurso fictício</h3>
        <p className="mt-1 text-sm">Estas etapas simulam um encaminhamento. Não são requisitos para procurar um CAPS real e não geram atendimento no SUS.</p>
        <ol className="mt-2 flex flex-wrap gap-x-6">
          <li><a className={link} href="#/unidades-de-saude">1 · Consultar unidades</a></li>
          <li><a className={link} href={psychology ? '#/novo-agendamento/' + psychology.id : '#/novo-agendamento'}>2 · Ver agenda de psicologia</a></li>
          <li><a className={link} href="#/filas-de-espera">3 · Acompanhar encaminhamentos e filas</a></li>
        </ol>
      </nav>
    </section>
  )
}

export default function MentalHealth({ data }) {
  return (
    <div className="space-y-8 leading-relaxed wrap-anywhere">
      <section className="rounded-3xl border border-brand/20 bg-linear-to-br from-brand/10 via-surface to-vital-violet/20 p-6 sm:p-9">
        <h2 className="max-w-xl text-3xl leading-tight font-bold sm:text-4xl">Cuidar da mente também é <span className="text-highlight">cuidar da vida</span></h2>
        <p className="mt-4 max-w-xl">Você pode começar com uma conversa. Aqui há espaço para conhecer caminhos de apoio, explorar o diário e ler no seu ritmo.</p>
      </section>
      <Support />
      <EmotionDiary />
      <Care psychology={data.servicos.find(s => s.especialidade === 'Psicologia')} />
      <Library />
    </div>
  )
}
