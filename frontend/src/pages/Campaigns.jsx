import Card from '../components/Card'
import { VaccinationCampaigns } from '../components/VaccinationSources'

const campaigns = [
  ["Janeiro Branco", "Saúde mental e cuidado emocional", "saude-mental", "https://www.gov.br/mulheres/pt-br/central-de-conteudos/noticias/2026/janeiro/janeiro-branco-incentiva-cuidados-com-a-saude-mental-e-emocional-e-chama-atencao-para-a-sobrecarga-do-cuidado-sobre-as-mulheres"],
  ["Agosto Dourado", "Promoção do aleitamento materno", "saude-infantil", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/calendario/saude/agosto"],
  ["Setembro Amarelo", "Prevenção do suicídio e acolhimento", "saude-mental", "https://www.gov.br/saude/pt-br/assuntos/noticias/2024/setembro/dia-de-prevencao-ao-suicidio-conheca-as-acoes-do-ministerio-da-saude-para-expansao-da-rede-de-apoio-a-saude-mental"],
  ["Outubro Rosa", "Conscientização sobre o câncer de mama", "saude-da-mulher", "https://www.gov.br/inca/pt-br/assuntos/campanhas/2026/outubro-rosa"],
  ["Novembro Azul", "Cuidado integral da saúde do homem", "saude-do-homem", "https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/s/saude-do-homem/novembro-azul/novembro-azul"],
  ["Dezembro Vermelho", "Prevenção, testagem e combate ao estigma do HIV", "saude-sexual-e-ists", "https://www.gov.br/aids/pt-br/assuntos/noticias/2026/dezembro/campanha-com-acoes-continuas-para-a-ampliacao-da-testagem-do-hiv"],
]

export default function Campaigns() {
  return (
    <div className="space-y-6 leading-relaxed wrap-anywhere">
      <Card>
        <h2 className="text-2xl font-bold">Prevenção durante o ano inteiro</h2>
        <p className="mt-2">Conheça as mobilizações nacionais. Confirme a programação e a oferta local com a rede de saúde do seu município. Fontes oficiais consultadas em 20 e 21/12/2026.</p>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {campaigns.map(([title, purpose, route, source]) => (
          <Card key={title} className="flex flex-col gap-2">
            <h2 className="text-xl font-bold text-highlight">{title}</h2>
            <p>{purpose}</p>
            <div className="mt-auto flex flex-wrap gap-x-5 font-semibold text-brand underline">
              <a className="py-3" href={'#/' + route} aria-label={'Guia de ' + title}>Ver guia</a>
              <a className="py-3" href={source} aria-label={'Fonte oficial de ' + title}>Fonte oficial ↗</a>
            </div>
          </Card>
        ))}
      </div>
      <VaccinationCampaigns />
    </div>
  )
}
