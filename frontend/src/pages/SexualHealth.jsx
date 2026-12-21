import Card from '../components/Card'

const ministry = 'https://www.gov.br/aids/pt-br/assuntos/'
const resources = {
  overview: ['Infecções sexualmente transmissíveis', ministry + 'ist'],
  prevention: ['Prevenção combinada', ministry + 'prevencao-combinada'],
  hiv: ['HIV e AIDS', ministry + 'hiv-aids'],
  testing: ['Diagnóstico do HIV', ministry + 'hiv-aids/diagnostico'],
  care: ['Tratamento do HIV', ministry + 'hiv-aids/tratamento'],
  prep: ['PrEP · Antes da exposição', ministry + 'prevencao-combinada/prep-profilaxia-pre-exposicao'],
  pep: ['PEP · Após a exposição', ministry + 'prevencao-combinada/pep-profilaxia-pos-exposicao-ao-hiv'],
  syphilis: ['Sífilis', ministry + 'ist/sifilis'],
  congenital: ['Sífilis congênita', 'https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/sifilis/congenita'],
}

const home = '#/saude-sexual-e-ists'
const link = 'inline-block py-3 font-semibold text-brand underline underline-offset-4 hover:text-ink focus-visible:outline-brand'
const grid = 'grid gap-4 md:grid-cols-2'

function Sources({ topics }) {
  return (
    <Card>
      <h2 className="text-xl font-bold">Fontes do Ministério da Saúde</h2>
      <p className="mt-2 text-sm">Consulta em <time dateTime="2026-12-20">20/12/2026</time></p>
      <ul className="mt-2 grid gap-x-4 md:grid-cols-2">
        {topics.map(key => (
          <li key={key}><a className={link} href={resources[key][1]}>{resources[key][0]} ↗</a></li>
        ))}
      </ul>
      <p className="mt-3 border-t border-highlight/20 pt-4 text-sm">Conteúdo educativo. O VITANEX é uma demonstração independente, sem vínculo oficial com o SUS. Procure uma equipe de saúde para avaliação individual.</p>
    </Card>
  )
}

function Exposure() {
  return (
    <aside aria-labelledby="pep-title" className="space-y-2 rounded-3xl border border-brand/30 bg-brand/10 p-5 sm:p-7">
      <h2 id="pep-title" className="text-xl font-bold">Houve uma possível exposição ao HIV?</h2>
      <p>Procure agora um serviço de urgência do SUS para avaliar a profilaxia pós-exposição (PEP). Quando indicada, ela deve começar o quanto antes, em até <strong>72 horas</strong> após a exposição. Mesmo depois desse prazo, procure orientação e testagem.</p>
      <a className={link} href={resources.pep[1]}>Orientações oficiais sobre PEP ↗</a>
    </aside>
  )
}

function Info({ title, children }) {
  return (
    <Card className="space-y-3">
      <h2 className="text-xl font-bold text-highlight">{title}</h2>
      {children}
    </Card>
  )
}

function Back() {
  return <a href={home} className={link}>← Voltar à Central de Saúde Sexual e ISTs</a>
}

export default function SexualHealth() {
  return (
    <div className="space-y-6 leading-relaxed wrap-anywhere">
      <section className="space-y-3 rounded-3xl border border-brand/20 bg-linear-to-br from-brand/10 via-surface to-vital-violet/15 p-6 sm:p-8">
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">Saúde sexual, com respeito e sem julgamentos</h2>
        <p>Você pode tirar dúvidas sobre infecções sexualmente transmissíveis (ISTs) sem contar sua história aqui. Todas as pessoas têm direito a acolhimento, privacidade e cuidado.</p>
      </section>
      <Exposure />
      <section aria-labelledby="topics-title">
        <h2 id="topics-title" className="mb-4 text-2xl font-bold">Conheça as infecções</h2>
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-6">
          {[
            ['HIV e AIDS', 'hiv-e-aids', 'Transmissão, testagem e acompanhamento'],
            ['Sífilis', 'sifilis', 'Sinais, cuidados e prevenção na gestação'],
            ['HPV'], ['Gonorreia'], ['Clamídia'], ['Herpes genital'], ['Hepatites virais'],
          ].map(([title, path, subtitle]) => (
            <li key={title} className={path ? 'xl:col-span-3' : 'xl:col-span-2'}>
              {path ? (
                <a href={home + '/' + path} className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                  <Card className="h-full space-y-2 motion-safe:transition-colors group-hover:border-brand">
                    <h3 className="text-2xl font-bold">{title}</h3>
                    <p>{subtitle}</p>
                    <span className="inline-block font-semibold text-brand">Ler orientações →</span>
                  </Card>
                </a>
              ) : (
                <Card className="h-full">
                  <h3 className="text-lg font-bold">{title}</h3>
                  <p className="text-sm text-ink/75">Conteúdo em preparação</p>
                </Card>
              )}
            </li>
          ))}
        </ul>
      </section>
      <div className={grid}>
        <Info title="Prevenção no dia a dia">
          <p>Preservativos internos ou externos ajudam a reduzir o risco de ISTs nas relações sexuais. Use um de cada vez. A equipe da unidade de saúde pode orientar sobre outras formas de prevenção, como vacinação contra HPV e hepatite B.</p>
        </Info>
        <Info title="Testagem gratuita pelo SUS">
          <p>Mesmo sem sintomas, é possível ter uma IST. Procure uma Unidade Básica de Saúde (UBS) ou um Centro de Testagem e Aconselhamento (CTA) e pergunte pelos testes de HIV e sífilis. A equipe orienta sobre o momento do teste e se é preciso repeti-lo.</p>
        </Info>
      </div>
      <Sources topics={['overview', 'prevention', 'testing', 'syphilis']} />
    </div>
  )
}

export function HivAids() {
  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Back />
      <Exposure />
      <Info title="Qual é a diferença entre HIV e AIDS?">
        <p>HIV é o vírus que afeta as defesas do organismo. A AIDS é a fase avançada da infecção, quando essas defesas estão muito comprometidas. É possível viver com HIV sem desenvolver AIDS. O tratamento ajuda a preservar a saúde.</p>
      </Info>
      <div className={grid}>
        <Info title="Como o HIV pode ser transmitido">
          <p>A transmissão pode ocorrer em relações sexuais sem proteção, pelo contato com sangue contaminado ao compartilhar agulhas ou seringas e durante a gestação, o parto ou a amamentação.</p>
          <p>Preservativos, materiais de injeção de uso individual e acompanhamento pré-natal fazem parte da prevenção.</p>
        </Info>
        <Info title="Conviver não transmite HIV">
          <p>Abraços, beijos, o uso do mesmo banheiro e o compartilhamento de copos ou talheres não transmitem o vírus.</p>
          <p>Respeite a privacidade de quem vive com HIV. Não divulgue o diagnóstico de outra pessoa nem a exclua da convivência.</p>
        </Info>
        <Info title="PrEP · Antes da exposição">
          <p>A profilaxia pré-exposição é uma estratégia para pessoas sem HIV que podem estar expostas ao vírus. O serviço de saúde avalia a indicação e acompanha o uso. A PrEP não protege contra outras ISTs.</p>
          <a className={link} href={resources.prep[1]}>Conhecer a PrEP no SUS ↗</a>
        </Info>
        <Info title="Teste e acompanhamento">
          <p>O SUS oferece testes gratuitos em unidades de saúde e nos Centros de Testagem e Aconselhamento (CTA). Uma infecção recente pode ainda não aparecer no teste. Pergunte à equipe quando repetir o exame.</p>
          <p>Com o diagnóstico confirmado, o SUS oferece acompanhamento e tratamento gratuito com antirretrovirais. Esses medicamentos controlam a multiplicação do vírus. A equipe acompanha a resposta ao tratamento com consultas e exames.</p>
        </Info>
      </div>
      <Sources topics={['hiv', 'testing', 'care', 'prevention', 'prep', 'pep']} />
    </div>
  )
}

export function Syphilis() {
  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Back />
      <Info title="A sífilis tem cura e pode passar despercebida">
        <p>É uma infecção causada pela bactéria <i>Treponema pallidum</i>. Pode ser transmitida no contato com lesões durante relações vaginais, anais ou orais e também durante a gestação ou o parto.</p>
      </Info>
      <div className={grid}>
        <Info title="Quais sinais podem aparecer?">
          <p>Pode surgir uma ferida geralmente indolor na boca, nos genitais ou no ânus. Em outra fase, podem aparecer manchas no corpo, inclusive nas palmas das mãos e nas plantas dos pés.</p>
          <p>Há períodos sem sintomas. Mesmo que a ferida desapareça, a infecção pode continuar. Só uma avaliação com testagem pode esclarecer a situação.</p>
        </Info>
        <Info title="Prevenção e testagem">
          <p>O uso de preservativo reduz o risco de transmissão. Algumas lesões podem ficar fora da área coberta. Converse com suas parcerias sobre testagem e cuidado.</p>
          <p>Procure uma UBS para fazer o teste rápido gratuito, inclusive se houve possível exposição sem sintomas. A equipe interpreta o resultado e orienta sobre exames complementares.</p>
        </Info>
        <Info title="Tratamento pelo SUS">
          <p>O SUS oferece tratamento gratuito. A equipe de saúde avalia a fase da infecção, define o tratamento e acompanha a resposta com exames. As parcerias sexuais também precisam de avaliação para prevenir a reinfecção.</p>
        </Info>
        <Info title="Gestação e sífilis congênita">
          <p>A infecção pode passar para o bebê e causar complicações. A testagem é indicada no início do pré-natal, no terceiro trimestre e no parto.</p>
          <p>Em caso de teste reagente na gestação, procure a equipe de saúde imediatamente. O tratamento adequado ajuda a prevenir a sífilis congênita. O bebê exposto precisa de avaliação e acompanhamento mesmo sem sinais aparentes.</p>
        </Info>
      </div>
      <Sources topics={['syphilis', 'congenital', 'prevention']} />
    </div>
  )
}
