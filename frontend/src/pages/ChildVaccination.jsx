import VaccinationWallet from '../components/VaccinationWallet'
import Card from '../components/Card'

const penta = ['Pentavalente', 'Protege contra difteria, tétano, coqueluche, hepatite B e infecções pela bactéria Hib.']
const vip = ['Poliomielite inativada (VIP)', 'Previne a poliomielite, também conhecida como paralisia infantil.']
const rota = ['Rotavírus humano', 'Ajuda a evitar gastroenterite por rotavírus, que pode causar diarreia e vômitos.']
const pneumo = 'Ajuda a prevenir infecções invasivas causadas pelo pneumococo.'
const vpc20 = ['Pneumocócica 20-valente', pneumo]
const menC = ['Meningocócica C', 'Protege contra infecções pelo meningococo do grupo C, como meningite.']
const covid = ['Covid-19', 'Reduz o risco de formas graves de covid-19.']
const yellow = ['Febre amarela', 'Protege contra a febre amarela, doença viral transmitida por mosquitos.']
const triple = ['Tríplice viral (SCR)', 'Protege contra sarampo, caxumba e rubéola.']
const dtp = ['DTP', 'Reforça a proteção contra difteria, tétano e coqueluche.']
const chickenpox = ['Varicela', 'Previne a catapora. A tetraviral pode ser usada se faltar a vacina monovalente.']

// Calendário infantil do Ministério da Saúde e instrução normativa de 2026.
const schedule = [
  [0, 'Ao nascer', [
    [['Hepatite B', 'Previne a hepatite B e, indiretamente, a hepatite D.'], '1 dose'],
    [['BCG', 'Protege contra formas graves de tuberculose.'], 'Dose única'],
  ]],
  [2, '2 meses', [
    [penta, '1ª dose'], [vip, '1ª dose'],
    [rota, '1ª dose', 'A primeira dose tem limite de idade de 11 meses e 29 dias.'],
    [vpc20, '1ª dose'],
  ]],
  [3, '3 meses', [[menC, '1ª dose']]],
  [4, '4 meses', [
    [penta, '2ª dose'], [vip, '2ª dose'],
    [rota, '2ª dose', 'Depende da primeira dose no prazo. O limite da segunda é 23 meses e 29 dias.'],
    [['Pneumocócica 10-valente', pneumo], '2ª dose', 'Durante a transição para a 20-valente, o calendário prevê a 10-valente nesta dose. Confirme na unidade de saúde.'],
  ]],
  [5, '5 meses', [[menC, '2ª dose']]],
  [6, '6 meses', [
    [penta, '3ª dose'], [vip, '3ª dose'],
    [['Influenza trivalente', 'Protege contra a gripe.'], '1ª dose',
      'Na primeira vacinação, são duas doses com intervalo de 30 dias. Depois, uma dose por ano até 5 anos, 11 meses e 29 dias.'],
    [covid, '1ª dose', 'O esquema básico varia conforme a vacina. A Comirnaty (Pfizer) tem três doses e a Spikevax (Moderna), duas.'],
  ]],
  [6, '6 a 8 meses', [
    [yellow, 'Dose zero · excepcional', 'Somente após avaliação da equipe de saúde, em caso de exposição inevitável a área com circulação confirmada do vírus. Essa dose não substitui as doses de rotina.', true],
  ]],
  [7, '7 meses', [[covid, '2ª dose']]],
  [9, '9 meses', [
    [covid, '3ª dose · esquema de três doses', 'Prevista no esquema com Comirnaty (Pfizer). A equipe deve conferir o produto e o histórico.', true],
    [yellow, '1 dose de rotina'],
  ]],
  [12, '12 meses', [
    [vpc20, 'Reforço'],
    [['Meningocócica ACWY', 'Protege contra doenças causadas pelos meningococos dos grupos A, C, W e Y.'], '1 dose'],
    [triple, '1ª dose'],
  ]],
  [15, '15 meses', [
    [dtp, '1º reforço'], [vip, '1º reforço'], [triple, '2ª dose'], [chickenpox, '1ª dose'],
    [['Hepatite A', 'Protege contra a infecção do fígado causada pelo vírus da hepatite A.'], '1 dose'],
  ]],
  [48, '4 anos', [
    [dtp, '2º reforço'], [vip, '2º reforço'], [chickenpox, '2ª dose'], [yellow, 'Reforço'],
  ]],
  [60, '5 anos', [
    [vpc20, '1 dose · indicação específica', 'Nesta idade, a indicação do calendário é exclusiva para crianças indígenas sem histórico de vacinação pneumocócica conjugada.', true],
  ]],
  [108, '9 anos', [
    [['HPV quadrivalente (HPV4)', 'Previne infecções pelos tipos de papilomavírus humano cobertos pela vacina.'], '1 dose'],
  ]],
]

const groups = schedule.map(([month, age, entries]) => ({
  age,
  doses: entries.map(([[name, description], dose, note, conditional]) => ({
    id: month + ':' + name, month, age, name, description, dose, note, conditional,
  })),
}))

const link = 'inline-block py-3 font-semibold text-brand underline underline-offset-4 hover:text-ink focus-visible:outline-brand'

export default function ChildVaccination({ data }) {
  return (
    <div className="space-y-5 wrap-anywhere">
      <a href="#/central-de-vacinacao" className={link}>← Voltar à Central de Vacinação</a>
      <VaccinationWallet key={data.usuario} storageKey={'vitanex:infantil:v1:' + data.usuario}
        groups={groups} maxMonths={120} />
      <Card>
        <h2 className="text-xl font-bold">Fontes do Ministério da Saúde</h2>
        <p>Consulta em <time dateTime="2026-12-18">18/12/2026</time></p>
        <ul>
          <li><a className={link} href="https://www.gov.br/saude/pt-br/vacinacao/arquivos/calendario-nacional-de-vacinacao-crianca/view">Calendário Nacional de Vacinação da Criança</a></li>
          <li><a className={link} href="https://www.gov.br/saude/pt-br/vacinacao/publicacoes/instrucao-normativa-que-instrui-o-calendario-nacional-de-vacinacao-2026.pdf">Instrução normativa de 2026 (PDF)</a></li>
        </ul>
      </Card>
    </div>
  )
}
