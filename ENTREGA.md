# VITANEX · Guia de entrega

**21/12/2026 · Hackathon Tech Girls**
O ambiente local usa o banco PostgreSQL vitanex. Ainda faltam a configuração e a validação dos ambientes públicos. Nenhuma URL ilustrativa abaixo representa um serviço publicado.

## Início da publicação · 21/12/2026

A Tech Lead aprovou a homologação local e autorizou o início da publicação. A conferência partiu do commit `0063800`. Acesso externo, deploy e validação pública continuam pendentes.

| Destino | Evidência disponível | O que falta |
| --- | --- | --- |
| Neon | O banco conectado é local. Uma transação somente leitura encontrou as 17 tabelas esperadas, 21 chaves estrangeiras validadas, a visão posicoes_fila e a função iniciar_filas. Foram reconhecidas as quatro unidades e os dois medicamentos de exemplo. | Identificar e acessar projeto, branch e base de produção. Conferir estrutura e procedência dos dados antes de qualquer escrita. |
| Vercel | Ponto de entrada Node carregado e arquivo de reescritas presente. O arquivo local `dist/vercel-0063800.zip` tem a raiz da API, sem .env, testes, SQL ou node_modules. | Acesso ao projeto e configuração privada da conexão Neon e das origens HTTPS. Validar a URL pública. |
| HostGator | Build isolado em `dist/frontend-local-0063800/` com cinco arquivos, sem origem externa configurada. | Obter a origem pública da API e o domínio do site. Gerar o build definitivo, publicar na pasta correta e testar no navegador. |

Os dois artefatos em dist são locais, ignorados pelo Git. **Não envie o build local ao domínio separado.** O pacote da API pertence à Vercel. Nenhum dos dois comprova uma publicação.

A configuração de desenvolvimento foi preservada. Não cole senhas, tokens ou URIs com credenciais em mensagens. Use os painéis dos provedores ou uma conexão autorizada. Não use a credencial de migração na aplicação. Não copie a base local, visitantes, sessões, senhas ou diários para produção. Os scripts de exemplo são a fonte de dados fictícios para uma base nova e exclusiva.

## Arquitetura e limites

A interface estática React usa hash. O Vite encaminha /api em desenvolvimento. No build destinado à HostGator, a origem da API é incorporada ao JavaScript. A função Node da Vercel recebe as requisições em backend/api/index.js, aplica CORS e validações e usa o pool pg com SQL parametrizado. O IBGE é consultado pelo servidor somente com a UF.

O servidor associa cada sessão ao perfil em PostgreSQL. As senhas usam scrypt com salt individual. O cookie HttpOnly identifica a sessão, e o banco guarda seu resumo. Conta e visitante expiram em oito horas e 30 minutos, respectivamente. A troca de senha revoga as demais sessões. As operações de agenda são transacionais. O portal não acessa prontuários ou o sistema oficial de regulação.

| Componente | Origem e verificação |
| --- | --- |
| Painel, filas, agenda, alertas e diário | API e banco. Consulte a [lista de rotas](README.md#api-atual). |
| Guias e campanhas | Conteúdo editorial com links e datas. Revise prazos antes de apresentar campanhas como vigentes. |
| Carteiras e lembretes de vacinação | Armazenamento local por navegador e nome de usuário. Somente dados fictícios. |
| Família e lembretes manuais | Armazenamento de sessão na aba. Seis aliases, sem relatos clínicos. Um registro por pessoa, tipo e dia. |
| Calendário integrado | Reúne a agenda da API, lembretes manuais e das carteiras em ordem de data. Apenas as fontes de origem alteram consultas e vacinas. |

O navegador pode reter histórico e dados locais. Exclua as carteiras fictícias no próprio navegador antes de compartilhar o dispositivo ou renomear a conta. A troca do nome de usuário muda o espaço de armazenamento. Não use senhas reais. A demonstração não deve receber dados reais de menores ou informações clínicas.

## Publicação manual

### 1. Neon PostgreSQL

1. Confirme o projeto, a branch e o ambiente de destino. Se houver dados, faça backup antes de qualquer alteração. Para um ambiente novo, use uma base exclusiva chamada vitanex. O script 03 verifica esse nome.
2. Use a conexão direta do proprietário para preparar a estrutura. Siga o [procedimento do banco](backend/README.md#execução-local) com o host do Neon, SSL e o usuário proprietário correspondente. Execute 01 e 02 apenas em base nova, configure vitanex_app sem privilégios administrativos e aplique os scripts 03 a 07 uma vez. Não use o usuário proprietário na API.
3. Confira o resultado das consultas abaixo com a conta da aplicação. A base preparada possui 17 tabelas públicas do projeto, a visão posicoes_fila e a função iniciar_filas. Se as vagas futuras acabarem, revise a agenda fictícia antes da apresentação. Não reaplique o seed.
4. Em Connect, selecione a base vitanex e o papel da aplicação. Use na Vercel a URI com TLS e pool de conexões. Confira qual variável a integração do Neon preencheu e a qual projeto ela pertence. Não copie o valor para documentação, terminal compartilhado ou front-end. [Conexões do Neon](https://neon.com/docs/connect/connect-from-any-app).

```sql
SELECT current_database(), current_user;
SELECT count(*) FROM information_schema.tables
 WHERE table_schema = 'public' AND table_type = 'BASE TABLE';
SELECT to_regclass('public.posicoes_fila'), to_regprocedure('public.iniciar_filas(integer)');
SELECT count(*) AS chaves_estrangeiras,
       count(*) FILTER (WHERE NOT convalidated) AS pendentes
FROM pg_constraint WHERE contype = 'f' AND connamespace = 'public'::regnamespace;
SELECT count(*) FROM vagas WHERE inicio > now();
SELECT count(*) AS unidades_demo FROM unidades
WHERE nome IN ('UBS Aurora', 'CAPS Horizonte', 'UPA Estrela', 'Hospital Demo');
SELECT count(*) AS medicamentos_demo FROM medicamentos
WHERE nome IN ('Medicamento fictício A', 'Medicamento fictício B');
```

### 2. Vercel

1. Importe o repositório e selecione a pasta backend como Root Directory. Use Node.js compatível com 22.23, sem preset de frontend. A função está em api/index.js. O arquivo vercel.json reescreve /api/:path* para a função. Não execute o servidor de desenvolvimento na Vercel.
2. Em Production, configure DATABASE_URL e CORS_ORIGINS. A segunda variável recebe a origem HTTPS exata do domínio HostGator, sem caminho nem barra final. Inclua www separadamente somente se servir o site nessa origem. A API usa cookies com credenciais e exige uma origem permitida. Não use asterisco.
3. Faça deploy e verifique GET /api/health e GET /api/unidades. Exija HTTP 200 e banco online. Um 404 pede revisão da raiz, do caminho e da reescrita. Um 503 pede revisão da conexão, da disponibilidade e do TLS. Revise os logs sem divulgar segredos.
4. Verifique as [funções Node](https://vercel.com/docs/functions/runtimes/node-js) e a [configuração do projeto](https://vercel.com/docs/projects/project-configuration). A implementação local não comprova o comportamento do roteamento na infraestrutura da Vercel.

### 3. HostGator

1. Configure HTTPS no domínio. Crie frontend/.env.production.local com VITE_API_URL igual à origem HTTPS pública da API, por exemplo `https://api.example.org`. Substitua o exemplo pela origem real. Não acrescente /api. Essa variável é pública. Veja [variáveis do Vite](https://vite.dev/guide/env-and-mode).
2. Execute `npm run build` na raiz após definir a URL real. O build local sem essa variável usa /api na mesma origem e não está pronto para hospedar em domínio separado.
3. Faça backup da publicação anterior. Pelo [Gerenciador de arquivos do cPanel](https://suporte.hostgator.com.br/hc/pt-br/articles/30813145737235-Como-enviar-um-arquivo-para-o-cPanel), envie apenas o conteúdo de frontend/dist para a raiz do domínio escolhido, normalmente public_html no domínio principal. Não envie o projeto, .env, dependências ou arquivos SQL.
4. Confira index.html e assets/ na raiz, abra o site em janela privada e recarregue uma rota por hash. [Publicação do Vite](https://vite.dev/guide/static-deploy).

Para preparar o ZIP do cPanel pela raiz do projeto depois da validação da API, defina a origem HTTPS pública em `frontend/.env.production.local` conforme indicado acima. O comando abaixo usa uma pasta nova, confere a presença da origem compilada e empacota o conteúdo sem incluir a pasta interna. Revise o domínio informado antes de executar. Use apenas URLs públicas.

```powershell
$api = (Read-Host 'Origem HTTPS pública da API Vercel').TrimEnd('/')
if ($api -notmatch '^https://[a-zA-Z0-9.-]+$') { throw 'Origem HTTPS inválida' }
if ((Invoke-RestMethod "$api/api/health").database -ne 'online') { throw 'Banco indisponível' }
$nome = 'hostgator-' + (Get-Date -Format 'yyyyMMdd-HHmmss')
npm.cmd --prefix frontend run build -- --outDir "../dist/$nome"
if ($LASTEXITCODE -ne 0) { throw 'Falha no build' }
$origem = Select-String -SimpleMatch -Quiet -Path "dist/$nome/assets/*.js" -Pattern $api
if (-not $origem) { throw 'Confira VITE_API_URL antes de publicar' }
Compress-Archive -Path "dist/$nome/*" -DestinationPath "dist/$nome.zip"
```

### 4. Validação pública

Use origens reais no lugar dos exemplos. Os comandos abaixo não enviam dados de acesso.

```powershell
$api = 'https://api.example.org'
$site = 'https://portal.example.org'
Invoke-RestMethod "$api/api/health"
(Invoke-WebRequest -UseBasicParsing $site).StatusCode
$preflight = Invoke-WebRequest -UseBasicParsing -Method Options -Uri "$api/api/demonstracao" -Headers @{
  Origin = $site
  'Access-Control-Request-Method' = 'POST'
  'Access-Control-Request-Headers' = 'content-type'
}
$preflight.StatusCode
$preflight.Headers['Access-Control-Allow-Origin']
$preflight.Headers['Access-Control-Allow-Credentials']
```

Espere database online, site 200, preflight 204, origem idêntica ao site e credenciais true. Pelo navegador, faça uma demonstração real. Confira POST /api/demonstracao e GET /api/cidadao com 200, recarregue e teste sair. O acesso privado após a saída deve retornar 401. Se o navegador bloquear o cookie entre sites, confira HTTPS, cookies e CORS. Prefira um subdomínio da mesma base para a API quando disponível. Não desative a proteção de sessão. Teste também em um celular. Em caso de regressão, restaure a versão anterior dos arquivos estáticos e da função compatível.

## Evidências locais

- 21/12/2026, API e PostgreSQL em loopback. Saúde online, 17 tabelas, 204 horários futuros no momento da consulta e nenhuma chave estrangeira pendente de validação. O catálogo de SC retornou 295 municípios pelo Node.
- Quatro testes de planejamento e sete testes da API aprovados, incluindo PostgreSQL, sessão, autorização por perfil, CORS, cadastros, conflitos de agenda, filas, notificações e diário. A suíte do cidadão reverte a transação de teste. Visitantes criados no navegador são fictícios e seguem o ciclo normal da demonstração.
- Edge headless com sessão real. Foram verificadas 34 rotas autenticadas em 320, 390, 768, 1024 e 1366 px nos dois temas. A checagem automatizada observou rota, título, alertas e largura da página. Cadastro e login também abriram. Não houve auditoria integral com leitor de tela ou testes físicos em todos os navegadores.
- No fluxo interativo, verificamos confirmação, cancelamento, duas liberações da fila, notificação lida, diário, filtros vazios e limpeza. O bloqueio temporário da requisição de medicamentos permitiu verificar erro e nova tentativa. Também foram verificados família, cinco carteiras, retorno à Central de ISTs e foco do teclado. Em 21/12, uma dose e um lembrete fictícios por carteira foram exibidos no histórico e na agenda correspondente. O diário manteve a emoção após recarga. A campanha [Agosto Dourado](https://www.gov.br/saude/pt-br/assuntos/saude-de-a-a-z/c/calendario/saude/agosto) abriu o guia infantil nos testes.
- O ponto de entrada da Vercel foi exercitado em um servidor local temporário com regras de produção. Foram verificados CORS, atributos do cookie, revogação no logout e recusa de reutilização. A reescrita da plataforma e o aceite de cookies entre os domínios reais ainda precisam de teste.
- Contraste amostrado de texto principal, turquesa e destaque sobre a superfície dos cards no tema escuro de 15,26, 9,18 e 8,65 para 1. No tema claro de 19,15, 6,47 e 7,10 para 1. As medições não abrangem todos os estados, gradientes ou componentes.
- As referências de educação e campanhas estão em frontend/src/services/guides.js, nas páginas SexualHealth e Campaigns e em VaccinationSources. A disponibilidade dos links não equivale à revisão clínica. Informações educativas não substituem atendimento.

## Apresentação sugerida

1. **Abertura** — Uma consulta cancelada pode deixar um horário ocioso enquanto outra pessoa aguarda atendimento. Como dar visibilidade a esse processo?
2. **Diferencial** — Mostre uma fila individual. A primeira liberação altera a posição. A segunda cria um agendamento e uma notificação. Explique que a simulação segue critérios demonstrativos e não define prioridade clínica.
3. **Continuidade** — Mostre o calendário integrado, a carteira e os guias em linguagem acessível. Explique o que fica no banco e o que fica no dispositivo.
4. **Encerramento** — O projeto atende a população, usa dados fictícios e não tem vínculo oficial com o SUS. Informe o estado real da publicação.

## Vídeo demonstrativo · 1min35s

[Assistir ao vídeo local](docs/VITANEX-demo.mp4) · MP4 em 1366 × 768, 19 telas com legendas, sem áudio. As capturas usam um visitante fictício da aplicação local. A sequência resume as interações e pode servir de base para uma narração.

| Tempo | Tela e fala sugerida |
| --- | --- |
| 0–10 s | Página inicial e desafio. “O VITANEX reúne a agenda e a prevenção em um portal para o cidadão.” |
| 10–15 s | Mostre os indicadores e a jornada do visitante. |
| 15–35 s | Explique a fila. Duas liberações sucessivas mudam a posição, geram o agendamento e a notificação. |
| 35–50 s | Mostre consultas, unidades e estoques demonstrativos. |
| 50–65 s | Explique os lembretes por familiar, a faixa fictícia e o calendário integrado. |
| 65–90 s | Mostre vacinação, prevenção de ISTs, biblioteca de saúde mental, inclusão e campanhas. |
| 90–95 s | Reforce que a demonstração é independente e utiliza registros fictícios. |

## Checklist da responsável

- [ ] Conferir as alterações, aprovar, executar Git manualmente e verificar git status.
- [ ] Confirmar permissões no Neon, HTTPS, CORS e variáveis das duas hospedagens.
- [ ] Fazer deploy da API, gerar o build com a origem definitiva e publicar na HostGator.
- [ ] Repetir a validação pública, confirmação, filas, filtros, navegação pelo teclado e recarga.
- [ ] Revisar o MP4, conferir formato e duração exigidos pelo evento e disponibilizar o link autorizado.
- [ ] Validar links do GitHub, site e vídeo em janela privada. Conferir regras e prazo do evento.
- [ ] Enviar a inscrição até 21/12/2026 às 23h59 e guardar o comprovante.
