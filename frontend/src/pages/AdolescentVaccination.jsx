import Card from '../components/Card'
import VaccinationWallet from '../components/VaccinationWallet'

const dengue = {
  month: 120, name: 'Dengue (DNG4)', description: 'Protege contra os quatro sorotipos do vírus da dengue.',
}

function history(id, name, count, description, note) {
  return Array.from({ length: count }, (_, index) => ({
    id: id + '-' + (index + 1), name, description, note, conditional: true,
    dose: count === 1 ? '1 dose' : (index + 1) + 'ª dose de ' + count,
  }))
}

const groups = [
  {
    age: '10 anos · até 14 anos',
    doses: [
      { ...dengue, id: 'dng1', dose: '1ª dose', note: 'Na rotina, o esquema começa aos 10 anos. A faixa de atualização vai até antes dos 15 anos.' },
      { ...dengue, id: 'dng2', dose: '2ª dose', after: 'dng1', interval: 3, until: 180,
        note: 'Intervalo mínimo de três meses após a primeira dose. O calendário orienta usar vacinas do mesmo laboratório.' },
    ],
  },
  {
    age: '11 anos · até 14 anos',
    doses: [{
      id: 'acwy', month: 132, name: 'Meningocócica ACWY', dose: '1 dose',
      description: 'Ajuda a prevenir meningite e outras doenças pelos meningococos dos grupos A, C, W e Y.',
      note: 'A idade de referência é 11 anos. O calendário permite atualização antes dos 15 anos.',
    }],
  },
  {
    age: '14 anos',
    doses: [{
      id: 'dt', month: 168, name: 'Dupla adulto (dT)', dose: '3º reforço',
      description: 'Reforça a proteção contra difteria e tétano.',
      note: 'Os 14 anos são a referência para quem seguiu o esquema infantil. A data do reforço depende da última dose. Confira o histórico na unidade de saúde.',
    }],
  },
  {
    age: '10 a 14 anos · HPV',
    doses: history('hpv', 'HPV quadrivalente (HPV4)', 1,
      'Protege contra infecções pelos tipos de HPV incluídos na vacina.',
      'Confira se a dose já foi recebida na infância. Dos 15 aos 19 anos, a estratégia de resgate para quem não recebeu a vacina depende da organização de cada estado.'),
  },
  {
    age: '10 a 19 anos · Conforme histórico',
    doses: [
      ...history('hb', 'Hepatite B', 3, 'Protege contra a hepatite B e, indiretamente, contra a hepatite D.'),
      ...history('fa', 'Febre amarela', 1, 'Previne a febre amarela, transmitida por mosquitos.',
        'A indicação depende das doses anteriores. Confirme a situação vacinal antes de viajar para áreas de circulação do vírus.'),
      ...history('scr', 'Tríplice viral (SCR)', 2, 'Protege contra sarampo, caxumba e rubéola.'),
    ],
  },
  {
    age: '10 a 19 anos · Grupos específicos',
    doses: [
      ...history('var', 'Varicela', 2, 'Ajuda a prevenir a catapora.',
        'Somente para trabalhadores da saúde e pessoas indígenas, conforme vacinação anterior, sem histórico da doença ou em caso de dúvida.'),
      ...history('vpc', 'Pneumocócica 20-valente', 1, 'Ajuda a prevenir doenças pneumocócicas invasivas.',
        'Nesta faixa, o calendário indica a dose para pessoas indígenas sem histórico de vacina pneumocócica conjugada.'),
    ],
  },
].map(group => ({
  ...group, doses: group.doses.map(dose => ({ ...dose, age: group.age })),
}))

const link = 'inline-block py-3 font-semibold text-brand underline underline-offset-4 hover:text-ink focus-visible:outline-brand'

export default function AdolescentVaccination({ data }) {
  return (
    <div className="space-y-5 wrap-anywhere">
      <a href="#/central-de-vacinacao" className={link}>← Voltar à Central de Vacinação</a>
      <Card className="space-y-3">
        <h2 className="text-2xl font-bold">Dos 10 aos 19 anos</h2>
        <p>As doses recebidas na infância contam para o histórico. As listas por histórico e grupo específico não indicam novas doses para todos.</p>
        <p>A previsão usa as idades de referência. Para dengue, a segunda dose só entra no cálculo com a primeira registrada a partir dos 10 anos e intervalo de três meses dentro da faixa de vacinação. A ferramenta não verifica a validade clínica das doses nem calcula resgates.</p>
      </Card>
      <VaccinationWallet key={data.usuario} storageKey={'vitanex:adolescentes:v1:' + data.usuario}
        minMonths={120} maxMonths={240} person="adolescente" category="de adolescentes" groups={groups} />
      <Card>
        <h2 className="text-xl font-bold">Fontes do Ministério da Saúde</h2>
        <p>Consulta em <time dateTime="2026-12-20">20/12/2026</time></p>
        <ul>
          <li><a className={link} href="https://www.gov.br/saude/pt-br/vacinacao/arquivos/calendario-nacional-de-vacinacao-adolescentes-jovens/%40%40download/file">Calendário nacional de adolescentes e jovens (PDF)</a></li>
          <li><a className={link} href="https://www.gov.br/saude/pt-br/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf">Instrução normativa de 2026 (PDF)</a></li>
        </ul>
      </Card>
    </div>
  )
}
