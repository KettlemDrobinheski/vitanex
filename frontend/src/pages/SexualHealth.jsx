import Card from '../components/Card'

const ministry = 'https://www.gov.br/aids/pt-br/assuntos/'
const resources = {
  overview: ['Infecções sexualmente transmissíveis', ministry + 'ist'],
  prevention: ['Prevenção combinada', ministry + 'prevencao-combinada'],
  hiv: ['HIV e AIDS', ministry + 'hiv-aids'],
  pepFaq: ['PEP · Atendimento de urgência', 'https://www.gov.br/aids/pt-br/acesso-a-informacao/perguntas-frequentes/pep'],
  selfTest: ['Autoteste de HIV', ministry + 'hiv-aids/autoteste-de-hiv'],
  windowPeriod: ['Janela imunológica · Guia de testes rápidos (PDF)', ministry + 'GuiaPrticoparaExecuodeTestesRpidos_atualizadomaro2025.pdf#page=23'],
  network: ['Serviços de saúde por estado', 'https://www.gov.br/aids/pt-br/acesso-a-informacao/servicos-de-saude'],
  cta: ['Centros de Testagem e Aconselhamento', 'https://www.gov.br/aids/pt-br/central-de-conteudo/publicacoes/2017/diretrizes-para-organizacao-do-cta-no-ambito-da-prevencao-combinada-e-nas-redes-de-atencao-a-saude'],
  testing: ['Diagnóstico do HIV', ministry + 'hiv-aids/diagnostico'],
  care: ['Tratamento do HIV', ministry + 'hiv-aids/tratamento'],
  prep: ['PrEP · Antes da exposição', ministry + 'prevencao-combinada/prep-profilaxia-pre-exposicao'],
  pep: ['PEP · Após a exposição', ministry + 'prevencao-combinada/pep-profilaxia-pos-exposicao-ao-hiv'],
  syphilis: ['Sífilis', ministry + 'ist/sifilis'],
  hpv: ['HPV', ministry + 'ist/hpv'],
  bacterial: ['Gonorreia e clamídia', ministry + 'ist/gonorreia-e-clamidia'],
  diagnosis: ['Diagnóstico de ISTs', ministry + 'ist/diagnostico'],
  tests: ['Testes de clamídia e gonorreia no SUS', ministry + 'noticias/2023/julho/testes-para-deteccao-de-clamidia-e-gonorreia-sao-ofertados-no-sus'],
  herpes: ['Herpes genital e outras causas de feridas', ministry + 'ist/ulceras-genitais'],
  simplex: ['Herpes simples', 'https://bvsms.saude.gov.br/herpes-simples/'],
  condoms: ['Preservativos internos e externos', ministry + 'prevencao-combinada/usar-preservativos-externos-internos-e-gel-lubrificante'],
  hepatitis: ['Hepatites virais', ministry + 'hepatites-virais'],
  hepA: ['Hepatite A', ministry + 'hepatites-virais/hepatite-a'],
  hepB: ['Hepatite B', ministry + 'hepatites-virais/hepatite-b'],
  hepC: ['Hepatite C', ministry + 'hepatites-virais/hepatite-c'],
  hepD: ['Hepatite D', ministry + 'hepatites-virais/hepatite-d'],
  hepE: ['Hepatite E', ministry + 'hepatites-virais/hepatite-e'],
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

const preventionSources = ['network', 'cta', 'prep', 'pep', 'pepFaq', 'testing', 'diagnosis', 'windowPeriod', 'selfTest']

function PreventionAndTesting() {
  return (
    <div className={grid}>
      <Info title="PrEP · Profilaxia pré-exposição">
        <p>Para pessoas sem HIV, a PrEP reduz a chance de adquirir o vírus. Ela envolve o uso de medicamentos antes de possíveis exposições, com acompanhamento profissional.</p>
        <PreventionTopic title="Como começar pelo SUS?">
          <p>A PrEP é gratuita pelo SUS. Pergunte na Unidade Básica de Saúde (UBS) qual serviço oferece PrEP na sua região. A equipe conversa com você sobre a indicação, realiza a testagem para HIV e orienta sobre o uso.</p>
        </PreventionTopic>
        <PreventionTopic title="Por que preciso voltar ao serviço?">
          <p>Nas consultas regulares, a equipe repete a testagem para HIV, avalia outros exames e possíveis efeitos indesejados e ajuda a esclarecer dúvidas sobre a prevenção.</p>
        </PreventionTopic>
        <PreventionTopic title="A PrEP protege contra outras ISTs?">
          <p>Ela previne apenas o HIV. Preservativos, vacinas e testagem complementam a prevenção. Se já houve uma possível exposição ao HIV, busque avaliação urgente para PEP.</p>
        </PreventionTopic>
        <a className={link} href={resources.prep[1]}>Conhecer a PrEP no SUS ↗</a>
      </Info>
      <Info title="Testagem de HIV e outras ISTs">
        <p>Procure uma UBS ou um Centro de Testagem e Aconselhamento (CTA) para testagem gratuita e sigilosa de HIV, sífilis e hepatites B e C, mesmo sem sintomas.</p>
        <PreventionTopic title="CTA, atendimento especializado e privacidade">
          <p>O CTA oferece aconselhamento e testagem. Peça uma conversa reservada. A equipe pode orientar sobre o encaminhamento a um Serviço de Assistência Especializada (SAE) para acompanhamento do HIV, conforme a rede local.</p>
          <p>Você merece atendimento sem preconceito. Respeite o sigilo de outras pessoas e não compartilhe exames aqui. Em dispositivos compartilhados, encerre a sessão e lembre que o navegador pode guardar as páginas visitadas.</p>
          <a className={link} href={resources.network[1]} referrerPolicy="no-referrer">Consultar serviços oficiais por estado ↗</a>
        </PreventionTopic>
        <PreventionTopic title="Teste rápido ou laboratorial?">
          <p>O teste rápido de HIV pode dar resultado em cerca de 30 minutos. Nos exames laboratoriais, a amostra segue para análise e o prazo varia. A equipe orienta quais exames fazer conforme a infecção investigada e o momento da exposição.</p>
        </PreventionTopic>
        <PreventionTopic title="O que é janela imunológica?">
          <p>É o tempo entre a infecção e a produção de anticorpos em quantidade detectável pelo teste. Esse intervalo varia. Um resultado não reagente nesse período pode não excluir uma infecção recente. Procure orientação agora sobre quando repetir o exame.</p>
        </PreventionTopic>
        <PreventionTopic title="Como confirmar um resultado?">
          <p>Se o autoteste de HIV for reagente, procure uma unidade de saúde para confirmar o resultado com outros testes. Para cada IST, a equipe interpreta os resultados e orienta sobre exames complementares e acompanhamento.</p>
        </PreventionTopic>
        <a className={link} href="#/unidades-de-saude">Ver unidades de saúde fictícias →</a>
        <p className="text-sm">O catálogo é demonstrativo. Esta seção não solicita nem salva resultados de exames.</p>
      </Info>
    </div>
  )
}

function Exposure() {
  return (
    <aside aria-labelledby="pep-title" className="space-y-2 rounded-3xl border border-brand/30 bg-brand/10 p-5 sm:p-7">
      <h2 id="pep-title" className="text-xl font-bold">PEP · Possível exposição ao HIV é uma urgência</h2>
      <p><strong>Procure atendimento agora</strong> em uma UPA 24 horas ou hospital de referência do SUS. Não espere sintomas, resultados de testes ou agendamento.</p>
      <p>A profilaxia pós-exposição (PEP) reduz o risco de adquirir HIV após uma possível exposição. Quando indicada, deve começar o quanto antes, no máximo em <strong>72 horas após a exposição</strong>.</p>
      <p>A equipe avalia a indicação e acompanha você com consultas e exames. Mesmo se já passaram 72 horas, procure atendimento para testagem e outros cuidados.</p>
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
            ['HPV', 'hpv', 'Vacinação, prevenção e rastreamento'],
            ['Gonorreia', 'gonorreia', 'Sinais, diagnóstico e tratamento pelo SUS'],
            ['Clamídia', 'clamidia', 'Testagem e cuidados mesmo sem sintomas'],
            ['Herpes genital', 'herpes-genital', 'Sinais, recorrências e cuidados'],
            ['Hepatites virais', 'hepatites-virais', 'Tipos, transmissão, vacinação e testes'],
          ].map(([title, path, subtitle], index) => (
            <li key={title} className={index >= 2 && index <= 4 ? 'xl:col-span-2' : 'xl:col-span-3'}>
              <a href={home + '/' + path} className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                <Card className="h-full space-y-2 motion-safe:transition-colors group-hover:border-brand">
                  <h3 className="text-2xl font-bold">{title}</h3>
                  <p>{subtitle}</p>
                  <span className="inline-block font-semibold text-brand">Ler orientações →</span>
                </Card>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <PreventionAndTesting />
      <CombinedPrevention />
      <Sources topics={['overview', 'prevention', 'condoms', 'syphilis', 'hepatitis', ...preventionSources]} />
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
      </div>
      <PreventionAndTesting />
      <Info title="Acompanhamento e tratamento">
        <p>Com o diagnóstico confirmado, o SUS oferece acompanhamento e tratamento gratuito com antirretrovirais. Esses medicamentos controlam a multiplicação do vírus. A equipe acompanha a resposta ao tratamento com consultas e exames.</p>
      </Info>
      <Sources topics={['hiv', 'care', 'prevention', ...preventionSources]} />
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

export function Hpv() {
  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Back />
      <Info title="Como o HPV é transmitido?">
        <p>O papilomavírus humano (HPV) pode passar de uma pessoa para outra pelo contato íntimo com pele ou mucosas infectadas, inclusive no sexo oral e no contato genital sem penetração.</p>
      </Info>
      <div className={grid}>
        <Info title="Sinais que podem aparecer">
          <p>É comum não perceber a infecção. Podem surgir verrugas nos genitais ou ao redor do ânus, às vezes com coceira. Se notar uma alteração, procure uma Unidade Básica de Saúde (UBS) para avaliação.</p>
        </Info>
        <Info title="Qual é a relação com o câncer?">
          <p>Quando a infecção por certos tipos de HPV persiste, pode causar lesões que evoluem para câncer, por exemplo no colo do útero ou no ânus. As verrugas geralmente são causadas por outros tipos do vírus.</p>
        </Info>
        <Info title="Vacinação e prevenção">
          <p>A vacina protege contra vários tipos de HPV. Consulte na UBS quem pode receber a vacina gratuitamente pelo SUS. Preservativos reduzem o risco de transmissão, mas deixam algumas áreas da pele descobertas.</p>
          <a className={link} href="#/central-de-vacinacao">Consultar a Central de Vacinação →</a>
        </Info>
        <Info title="Acompanhamento preventivo">
          <p>Se você tem colo do útero, converse com a equipe de saúde sobre quando fazer os exames de rastreamento, mesmo após a vacinação. Eles ajudam a identificar alterações antes que apareçam sintomas.</p>
        </Info>
      </div>
      <Sources topics={['hpv', 'overview']} />
    </div>
  )
}

function BacterialInfection({ children }) {
  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Back />
      <div className={grid}>
        {children}
        <Info title="Prevenção e cuidado com as parcerias">
          <p>Use preservativo interno ou externo nas relações sexuais. Em caso de diagnóstico, é importante que as parcerias também procurem avaliação e tratamento, mesmo sem sintomas. Isso ajuda a evitar uma nova infecção.</p>
        </Info>
        <Info title="Onde buscar testagem?">
          <p>Após uma possível exposição ou se notar sintomas, procure uma Unidade Básica de Saúde (UBS). A equipe pode avaliar seu caso e orientar sobre a coleta para exames laboratoriais. O SUS oferece testes moleculares para gonorreia e clamídia conforme indicação profissional.</p>
        </Info>
      </div>
      <Sources topics={['bacterial', 'diagnosis', 'tests', 'overview']} />
    </div>
  )
}

export function Gonorrhea() {
  return (
    <BacterialInfection>
      <Info title="Transmissão e possíveis sinais">
        <p>A gonorreia é uma infecção bacteriana que pode ser transmitida no sexo oral, vaginal ou anal. Pode atingir os genitais e a garganta e passar despercebida.</p>
        <p>Alguns sinais possíveis são ardor ao urinar, corrimento vaginal ou pelo pênis e dor na parte baixa da barriga.</p>
      </Info>
      <Info title="Diagnóstico e tratamento pelo SUS">
        <p>Outras infecções podem causar sintomas semelhantes. No SUS, a equipe de saúde avalia os sinais, solicita exames quando necessário e orienta o tratamento com o antibiótico adequado. Evite a automedicação.</p>
      </Info>
    </BacterialInfection>
  )
}

export function Chlamydia() {
  return (
    <BacterialInfection>
      <Info title="É possível ter clamídia sem perceber?">
        <p>Sim. A bactéria pode ser transmitida em relações vaginais, anais ou orais mesmo quando a pessoa não apresenta sintomas. Quando aparecem, os sinais podem incluir corrimento, dor ao urinar ou durante a relação sexual.</p>
      </Info>
      <Info title="Por que buscar acompanhamento?">
        <p>Sem tratamento, a infecção pode causar doença inflamatória pélvica, dificultar uma futura gravidez e aumentar o risco de gestação fora do útero.</p>
        <p>O SUS oferece diagnóstico e tratamento gratuitos. Converse com a equipe sobre os resultados dos exames e a necessidade de retorno.</p>
      </Info>
    </BacterialInfection>
  )
}

function PreventionTopic({ title, children }) {
  return (
    <details className="border-t border-highlight/20">
      <summary className="cursor-pointer rounded-lg py-4 font-semibold text-brand hover:underline focus-visible:outline-2 focus-visible:outline-brand">
        {title}
      </summary>
      <div className="space-y-2 pb-4">{children}</div>
    </details>
  )
}

function CombinedPrevention() {
  return (
    <Card>
      <h2 className="text-2xl font-bold">Prevenção combinada</h2>
      <p className="my-4">Você pode combinar diferentes formas de proteção. Abra os temas para conhecer as opções e conversar com a equipe de saúde sobre o que faz sentido para você.</p>
      <PreventionTopic title="Preservativo interno ou externo?">
        <p>O externo cobre o pênis. O interno fica dentro da vagina, com o anel externo para fora. Use um novo a cada relação, desde o início. Escolha apenas um por vez, pois o atrito entre os dois pode causar rompimento.</p>
        <p>As unidades de saúde do SUS distribuem preservativos gratuitamente.</p>
      </PreventionTopic>
      <PreventionTopic title="Quais vacinas ajudam na prevenção?">
        <p>Há vacinas contra HPV e hepatite B. Leve sua caderneta à UBS para verificar as doses indicadas e conversar sobre a vacinação contra hepatite A quando aplicável.</p>
        <a className={link} href="#/central-de-vacinacao">Consultar a Central de Vacinação →</a>
      </PreventionTopic>
      <PreventionTopic title="Como apoiar alguém sem julgamentos?">
        <p>Escute sem pressionar por detalhes. Respeite a privacidade da pessoa e ofereça companhia para buscar atendimento se ela quiser. Toda pessoa merece cuidado sem discriminação, independentemente de identidade de gênero, orientação sexual ou diagnóstico.</p>
      </PreventionTopic>
    </Card>
  )
}

export function GenitalHerpes() {
  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Back />
      <Info title="Como ocorre a transmissão?">
        <p>O vírus do herpes simples pode passar pelo contato direto da pele ou das mucosas durante o sexo oral, vaginal ou anal. A transmissão pode ocorrer mesmo sem feridas visíveis.</p>
      </Info>
      <div className={grid}>
        <Info title="O que pode aparecer?">
          <p>Muitas pessoas nunca percebem sintomas. Outras podem sentir coceira ou queimação e notar pequenas bolhas dolorosas que se abrem e formam feridas. Também pode haver febre ou ardor ao urinar.</p>
        </Info>
        <Info title="Uma nova crise significa uma nova infecção?">
          <p>Não necessariamente. O vírus pode ficar inativo e voltar a causar sintomas. Uma crise não comprova infidelidade nem permite saber quando ocorreu a transmissão. Converse com suas parcerias sem atribuir culpa.</p>
        </Info>
        <Info title="Como reduzir o risco">
          <p>Preservativos ajudam a reduzir o risco, mas algumas áreas da pele ficam descobertas. Evite relações sexuais enquanto houver lesões, até a cicatrização. Lave as mãos após tocar a região.</p>
        </Info>
        <Info title="Acompanhamento pelo SUS">
          <p>Procure uma UBS se surgirem feridas ou se as crises voltarem. Outras infecções podem causar lesões parecidas. A equipe avalia a causa e pode indicar tratamento antiviral para aliviar os sintomas e controlar as recorrências.</p>
          <p>Durante a gestação, informe a equipe do pré-natal sobre lesões ou episódios anteriores.</p>
        </Info>
      </div>
      <Sources topics={['herpes', 'simplex', 'diagnosis', 'condoms']} />
    </div>
  )
}

export function ViralHepatitis() {
  return (
    <div className="space-y-5 leading-relaxed wrap-anywhere">
      <Back />
      <Info title="Cinco vírus, diferentes formas de transmissão">
        <p>As hepatites virais causam inflamação no fígado e podem passar despercebidas. As formas de prevenção variam conforme o vírus.</p>
      </Info>
      <div className={grid}>
        <Info title="Hepatites A e E">
          <p>Ambas podem ser transmitidas pela ingestão de água ou alimentos contaminados por fezes. A hepatite A também pode passar pelo contato oral com a região anal.</p>
          <p>Lave as mãos com água e sabão, consuma água potável e higienize os alimentos.</p>
        </Info>
        <Info title="Hepatites B e D">
          <p>A hepatite B pode passar pelo contato com sangue, por relações sexuais sem proteção e da pessoa gestante para o bebê, especialmente no parto.</p>
          <p>O vírus D só causa infecção na presença do vírus B. Pode ser adquirido ao mesmo tempo ou depois, por vias semelhantes.</p>
        </Info>
        <Info title="Hepatite C">
          <p>A principal via é o contato com sangue contaminado. A transmissão sexual também é possível, embora menos frequente. Não há vacina contra a hepatite C.</p>
          <p>Para reduzir o risco de hepatites B, C e D, use preservativo e evite compartilhar agulhas, seringas, lâminas ou alicates.</p>
        </Info>
        <Info title="Vacinação pelo SUS">
          <p>A vacina contra a hepatite B também previne a hepatite D ao evitar a infecção pelo vírus B. A vacina contra a hepatite A faz parte do calendário infantil e também tem indicações especiais. Confira sua caderneta com a equipe da UBS.</p>
          <a className={link} href="#/central-de-vacinacao">Consultar a Central de Vacinação →</a>
        </Info>
      </div>
      <Info title="Testagem e acompanhamento">
        <p>Procure uma Unidade Básica de Saúde (UBS) para saber sobre os testes rápidos gratuitos de hepatites B e C, mesmo sem sintomas. Se o resultado for reagente, a equipe orienta os exames complementares, o acompanhamento e o tratamento pelo SUS conforme o tipo de hepatite.</p>
      </Info>
      <Sources topics={['hepatitis', 'hepA', 'hepB', 'hepC', 'hepD', 'hepE']} />
    </div>
  )
}
