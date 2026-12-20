import { entriesFor } from '../services/vaccination'
import Card from '../components/Card'
import VaccinationWallet from '../components/VaccinationWallet'

const ministry = 'https://www.gov.br/saude/pt-br'
const link = 'inline-block py-3 font-semibold text-brand underline underline-offset-4 hover:text-ink focus-visible:outline-brand'

function series(id, name, description, count, note, label) {
  return Array.from({ length: count }, (_, index) => ({
    id: id + '-' + (index + 1), name, description, note,
    dose: label || (count === 1 ? '1 dose' : (index + 1) + 'ª dose de ' + count),
  }))
}

const hepatitis = series('hb', 'Hepatite B', 'Protege contra hepatite B e, indiretamente, hepatite D.', 3,
  'Conferir as doses anteriores e completar somente o que faltar.')
const dt = 'Dupla adulto (dT)'
const protection = 'Protege contra difteria e tétano.'
const scr = 'Tríplice viral (SCR)'
const viral = 'Protege contra sarampo, caxumba e rubéola.'
const fever = 'Febre amarela'
const yellow = 'Protege contra a febre amarela, transmitida por mosquitos.'
const flu = 'Influenza trivalente'
const covid = 'Covid-19'
const severe = 'Reduz o risco de formas graves de covid-19.'
const basic = {
  age: 'Conforme a caderneta',
  doses: [...hepatitis, ...series('dt', dt, protection, 3, 'Esquema básico conforme as doses anteriores.')],
}
const booster = {
  age: 'Reforço periódico',
  doses: [{ id: 'dt-extra', name: dt, description: protection, repeat: true, dose: 'Reforço a cada 10 anos',
    note: 'Após o esquema básico completo. Em situação de risco de difteria ou tétano, a equipe pode antecipar para cinco anos. Para profissionais de saúde, parteiras tradicionais e estagiários em contato com recém-nascidos, confira a indicação de dTpa.' }],
}
const chickenpox = series('var', 'Varicela', 'Protege contra a catapora.', 2,
  'Para pessoas indígenas e trabalhadores da saúde, conforme vacinação anterior, se não tiveram a doença ou não souberem informar.')
function pneumococcal(older) {
  const groups = older ? 'Inclui também pessoas idosas acamadas ou institucionalizadas sem histórico vacinal. ' : ''
  return series('p23', 'Pneumocócica 23-valente', 'Ajuda a prevenir doenças pneumocócicas.', 2,
    'Para pessoas indígenas sem vacinação pneumocócica conjugada prévia. ' + groups +
    'Intervalo de cinco anos entre doses. Durante a transição para a pneumocócica 20-valente, confirme a indicação e o produto na unidade.')
}

const yellowHistory = series('fa', fever, yellow, 1, 'Conforme o histórico, especialmente em áreas com transmissão ativa. Para viagens, consulte o serviço com antecedência de pelo menos dez dias.')

const young = [
  { age: '20 a 24 anos · Conforme a caderneta', doses: [
    ...hepatitis, ...yellowHistory,
    ...series('scr', scr, viral, 2, 'São duas doses no total, contando as recebidas anteriormente.'),
  ] },
  { age: '24 anos · Reforço', doses: [{
    ...booster.doses[0], dose: '4º reforço de referência',
    note: 'A referência de 24 anos considera o reforço aos 14 anos. Confira a última dose na caderneta. Para profissionais da saúde, parteiras tradicionais e estagiários que atuam com recém-nascidos, o calendário indica dTpa.',
  }] },
  { age: '20 a 24 anos · Grupos específicos', doses: [
    ...series('vpc20', 'Pneumocócica 20-valente', 'Ajuda a prevenir doenças pneumocócicas invasivas.', 1,
      'Para pessoas indígenas sem vacinação pneumocócica conjugada prévia.'),
    ...chickenpox,
  ] },
]

const adults = [
  { ...basic, age: '25 a 59 anos · Conforme a caderneta' },
  { ...booster, age: '25 a 59 anos · Reforço periódico' },
  { age: '25 a 59 anos · Histórico e idade', doses: [
    ...yellowHistory,
    ...series('scr', scr, viral, 2, 'Dos 25 aos 29 anos e para trabalhadores da saúde, o esquema total é de duas doses. Dos 30 aos 59 anos, para os demais adultos, uma dose. Confira as doses anteriores.'),
  ] },
  { age: '25 a 59 anos · Grupos específicos', doses: [...pneumococcal(false), ...chickenpox] },
]

function adultCalendar(profile, months) {
  if (!profile) return [...young, ...adults]
  const [current, other] = months < 300 ? [young, adults] : [adults, young]
  // Mudanças de faixa mantêm acessíveis os registros exclusivos do calendário anterior.
  const ids = new Set(current.flatMap(group => group.doses.map(item => item.id)))
  const history = other.flatMap(group => group.doses)
    .filter(item => !ids.has(item.id) && entriesFor(item, profile.records).length)
    .map(item => ({ ...item, note: 'Registro histórico de outra faixa etária. Não indica uma nova dose.' }))
  return history.length ? [...current, { age: 'Histórico de outra faixa', doses: history }] : current
}

const pregnancy = [
  { age: 'Durante a gestação · Rotina', doses: [
    { id: 'flu', name: flu, description: 'Protege contra a gripe.', dose: '1 dose por temporada', repeat: true },
    ...series('covid', covid, severe, 1, 'O calendário técnico indica intervalo de seis meses desde a última dose. Confirme o histórico no pré-natal.', '1 dose por gestação'),
  ] },
  { age: 'A partir da 20ª semana', doses: series('dtpa', 'Tríplice bacteriana acelular (dTpa)',
    'Protege contra difteria, tétano e coqueluche. A proteção contra coqueluche também beneficia o bebê.', 1,
    'Pode completar o esquema básico ou servir como reforço, conforme o histórico.', '1 dose por gestação') },
  { age: 'A partir da 28ª semana', doses: series('vsr', 'Vírus sincicial respiratório (VSR)',
    'A transferência de anticorpos ajuda a proteger o bebê contra bronquiolite e pneumonia nos primeiros seis meses.', 1,
    null, '1 dose por gestação') },
  { age: 'Pré-natal · Conforme histórico', doses: [
    ...hepatitis,
    ...series('dt', dt, protection, 2, 'O esquema básico soma três doses contra difteria e tétano, incluindo uma dTpa a partir da 20ª semana. A quantidade de dT depende da caderneta.'),
  ] },
  { age: 'Somente em situação excepcional', doses: series('fa', fever, yellow, 1,
    'Não é de rotina na gestação. Somente se não for possível adiar, em área de risco epidemiológico ou viagem para essa área, após avaliação profissional do histórico, dos riscos e benefícios.') },
]

const seniors = [
  { age: 'A partir de 60 anos · Rotina', doses: [
    { id: 'flu', name: flu, description: 'Protege contra a gripe.', dose: '1 dose por ano, da temporada', repeat: true },
    { id: 'covid', name: covid, description: severe, dose: '1 dose a cada seis meses', repeat: true },
  ] },
  basic, booster,
  { age: 'Grupos específicos', doses: [
    ...series('scr', scr, viral, 2, 'A partir de 60 anos, somente para trabalhadores da saúde, conforme histórico.'),
    ...pneumococcal(true), ...chickenpox,
  ] },
  { age: 'Somente em situação excepcional', doses: series('fa', fever, yellow, 1,
    'Para pessoas não vacinadas em situação de alto risco, quando não for possível adiar. É necessária avaliação individual das condições de saúde, riscos e contraindicações pela equipe.') },
]

function Schedule({ data, category, slug, source, groups, title, children, ...props }) {
  const key = 'vitanex:' + slug + ':v1:' + data.usuario
  return (
    <div className="space-y-5 wrap-anywhere">
      <a className={link} href="#/central-de-vacinacao">← Voltar à Central de Vacinação</a>
      <Card className="space-y-3">
        <h2 className="text-2xl font-bold">{title}</h2>
        <p>{children}</p>
        <p>Considere as doses já recebidas. A presença de uma vacina nesta lista não significa que ela esteja indicada para todas as pessoas.</p>
      </Card>
      <VaccinationWallet key={key} storageKey={key} category={category} groups={groups} tracking="history" {...props} />
      <Card>
        <h2 className="text-xl font-bold">Fontes do Ministério da Saúde</h2>
        <p>Consulta em <time dateTime="2026-12-20">20/12/2026</time></p>
        <ul>
          {source === 'adulto' && <li><a className={link} href={ministry + '/vacinacao/arquivos/calendario-nacional-de-vacinacao-adolescentes-jovens/%40%40download/file'}>Calendário de adolescentes e jovens · 20 a 24 anos (PDF)</a></li>}
          <li><a className={link} href={ministry + '/vacinacao/arquivos/calendario-nacional-de-vacinacao-' + source + '/view'}>Calendário nacional de vacinação {source === 'adulto' ? 'de adultos · 25 a 59 anos' : category}</a></li>
          <li><a className={link} href={ministry + '/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf'}>Instrução normativa de 2026 (PDF)</a></li>
          {source === 'gestante' ?
            <li><a className={link} href={ministry + '/composicao/svsa/pni/calendario-tecnico/calendario-tecnico-nacional-de-vacinacao-gestante/%40%40download/file'}>Calendário técnico da gestante (PDF)</a></li> :
            <li><a className={link} href={ministry + '/assuntos/noticias/2026/julho/vacina-pneumo-20-esta-disponivel-no-sus-para-criancas-de-ate-5-anos-e-grupos-especiais/'}>Transição das vacinas pneumocócicas</a></li>}
        </ul>
      </Card>
    </div>
  )
}

export function AdultVaccination({ data }) {
  return (
    <Schedule data={data} title="Dos 20 aos 59 anos" slug="adultos" source="adulto" category="de jovens e adultos"
      person="jovem ou adulto" groups={adultCalendar} minMonths={240} maxMonths={720}>
      Dos 20 aos 24 anos, a carteira usa o calendário de jovens. Dos 25 aos 59, usa o de adultos. Selecione um perfil para ver a faixa correspondente.
    </Schedule>
  )
}

export function PregnancyVaccination({ data }) {
  return (
    <Schedule data={data} title="Vacinação durante a gestação" slug="gestantes" source="gestante"
      category="de gestantes" person="gestante" groups={pregnancy} tracking="pregnancy">
      Crie um perfil fictício por gestação. Atualize o período manualmente para consultar os marcos do calendário. Confirme as indicações com a equipe do pré-natal.
    </Schedule>
  )
}

export function SeniorVaccination({ data }) {
  return (
    <Schedule data={data} title="A partir de 60 anos" slug="idosos" source="idoso" category="de idosos"
      person="idoso" groups={seniors} minMonths={720}>
      As doses periódicas podem ser registradas separadamente. A equipe de saúde avalia indicações especiais e reforços conforme a caderneta.
    </Schedule>
  )
}
