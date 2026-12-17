import Logo from '../components/Logo'
import HeartArt from '../components/HeartArt'
import '../styles/institutional.css'

const challenges = [
  ['Tempo de espera', 'Filas longas persistem enquanto consultas canceladas podem deixar horários vagos.'],
  ['Informação dispersa', 'Encontrar um serviço público e saber em que ponto está um encaminhamento pode ser difícil.'],
  ['Barreiras no cuidado', 'A falta de apoio em saúde mental, o preconceito e as barreiras de acessibilidade afastam pessoas dos serviços.'],
]

const pillars = [
  ['Acesso à saúde', 'Localizar unidades, especialidades e medicamentos no município.'],
  ['Organização dos atendimentos', 'Reunir consultas, exames, confirmações e cancelamentos.'],
  ['Transparência', 'Acompanhar a posição na fila e o histórico de cada encaminhamento.'],
  ['Saúde mental', 'Encontrar uma rede de apoio e registrar emoções em um diário.'],
  ['Diversidade e inclusão', 'Conhecer direitos e caminhos para um atendimento acessível, sem discriminação.'],
]

function Profile({ admin = false }) {
  return (
    <a className="profile" href={admin ? '#/administrador' : '#/meu-painel'}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="32" height="32" fill="none"
        stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        <path d={admin
          ? 'M12 2 3 6v6q1 6 9 10 8-4 9-10V6ZM8 12l3 3 5-6'
          : 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21a9 7 0 0 1 18 0Z'} />
      </svg>
      <span>
        <strong>{admin ? 'Administrador' : 'Cidadão'}</strong>
        {admin ? 'Conheça o ambiente de gestão.' : 'Explore o portal do cidadão.'}
      </span>
      <span aria-hidden="true" className="arrow">↗</span>
    </a>
  )
}

export default function Landing() {
  return (
    <>
      <main className="landing" tabIndex={-1}>
        <section className="intro">
          <div>
            <p className="eyebrow">Saúde pública digital</p>
            <h1>Tecnologia que conecta. <span>Saúde que acolhe.</span></h1>
            <p className="intro-copy">O VITANEX aproxima quem precisa de cuidado dos serviços de saúde, da busca por uma unidade ao acompanhamento da fila de espera.</p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a className="primary-link" href="#perfis">Explorar demonstração <span aria-hidden="true">→</span></a>
              <a href="#solucao" className="more">Como funciona <span aria-hidden="true">↓</span></a>
            </div>
          </div>
          <HeartArt />
        </section>

        <section id="desafios" tabIndex={-1}>
          <p className="eyebrow">O desafio</p>
          <h2>O que dificulta o acesso à saúde?</h2>
          <div className="challenges">
            {challenges.map(([title, copy]) => (
              <article key={title}><h3>{title}</h3><p>{copy}</p></article>
            ))}
          </div>
        </section>

        <section id="solucao" tabIndex={-1}>
          <p className="eyebrow">Nossa solução</p>
          <h2>Cinco pilares para conectar o cuidado</h2>
          <div className="bento">
            <article className="feature">
              <p className="eyebrow">Nosso diferencial</p>
              <h3>Uma vaga cancelada pode virar uma nova consulta.</h3>
              <p>A proposta é identificar o horário liberado e oferecer a vaga a quem aguarda pelo mesmo atendimento, respeitando a ordem da fila.</p>
            </article>
            {pillars.map(([title, copy], index) => (
              <article key={title}>
                <span aria-hidden="true">0{index + 1}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="perfis" tabIndex={-1}>
          <p className="eyebrow">Demonstração</p>
          <h2>Escolha um perfil</h2>
          <p>Os dois perfis são fictícios. A escolha serve apenas para explorar a interface.</p>
          <div className="profiles"><Profile /><Profile admin /></div>
        </section>
      </main>
      <footer className="site-footer">
        <Logo />
        <p>Projeto demonstrativo independente, sem vínculo oficial com o SUS.<br />
          1º Hackathon Tech Girls 2026 · Dados exclusivamente fictícios.</p>
        <a href="#inicio">Voltar ao início ↑</a>
      </footer>
    </>
  )
}
