import Card from '../components/Card'

export default function Admin() {
  return (
    <main tabIndex={-1} className="mx-auto my-auto w-full max-w-3xl px-5 py-16">
      <Card>
        <p className="eyebrow">Perfil fictício · Administrador</p>
        <h1 className="my-5 text-3xl font-bold sm:text-5xl">Painel administrativo</h1>
        <p className="mb-8 max-w-lg leading-relaxed text-ink/80">
          Esta é uma prévia do ambiente de gestão. A seleção do perfil não autentica
          usuários nem concede permissões para consultar ou alterar registros.
        </p>
        <a className="primary-link" href="#perfis">Escolher outro perfil</a>
      </Card>
    </main>
  )
}
