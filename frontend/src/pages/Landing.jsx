import { useState } from 'react'
import { api, sessionChanged } from '../services/api'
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

export default function Landing() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function demo() {
    setBusy(true)
    setError('')
    try {
      await api('/demonstracao', 'POST', {})
      sessionChanged()
      window.location.hash = '#/meu-painel'
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <main className="landing" tabIndex={-1}>
        <section className="intro">
          <div>
            <p className="eyebrow">Saúde pública digital</p>
            <h1>Tecnologia que conecta. <span>Saúde que acolhe.</span></h1>
            <p className="intro-copy">O VITANEX aproxima quem precisa de cuidado dos serviços de saúde, da busca por uma unidade ao acompanhamento da fila de espera.</p>
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <a className="primary-link" href="#/cadastro">Criar conta demonstrativa <span aria-hidden="true">→</span></a>
              <a href="#/login" className="more">Entrar</a>
              <button className="more cursor-pointer text-brand" disabled={busy} onClick={demo}>
                {busy ? 'Preparando…' : 'Experimentar demonstração'}
              </button>
            </div>
            {error && <p role="alert" className="mt-3">{error}</p>}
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

        <section id="acesso" tabIndex={-1}>
          <p className="eyebrow">Demonstração</p>
          <h2>Conheça o portal do cidadão</h2>
          <p>Experimente por 30 minutos sem cadastro ou crie uma conta para voltar à sua agenda. Use apenas informações fictícias.</p>
          <div className="mt-6 flex flex-wrap gap-5">
            <a className="primary-link" href="#/cadastro">Criar conta demonstrativa</a>
            <a className="more" href="#/login">Entrar</a>
            <button className="more cursor-pointer" disabled={busy} onClick={demo}>Experimentar demonstração</button>
          </div>
          {error && <p role="alert">{error}</p>}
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
