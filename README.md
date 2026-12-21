# VITANEX

**Tecnologia que conecta. Saúde que acolhe.**

[Vídeo demonstrativo](docs/VITANEX-demo.mp4) · [Estado das etapas](ROADMAP.md) · [Publicação, testes e roteiro da apresentação](ENTREGA.md) · [API](backend/README.md)

**Situação em 21/12/2026** — MVP validado localmente. A publicação na HostGator e na Vercel e a conexão ao Neon ainda precisam ser verificadas.

## Sobre o projeto

O VITANEX é uma plataforma digital de acesso, orientação, acompanhamento e transparência da saúde pública brasileira. O projeto foi desenvolvido para o 1º Hackathon Tech Girls de 2026 e atende exclusivamente à população brasileira.

Na página inicial, escolha **Criar conta demonstrativa**, **Entrar** ou **Experimentar demonstração**. Cada acesso rápido cria um visitante independente. Não informe dados pessoais ou senhas reais. O preenchimento automático gera dados fictícios e uma senha aleatória. Para entrar novamente, use uma senha exclusiva da demonstração que você consiga lembrar.

A conta tem sessão de oito horas, e o visitante tem acesso por 30 minutos. O visitante não pode recuperar o acesso ao sair. A expiração corta o acesso, mas não apaga os registros fictícios. Use **Meu perfil** para editar os dados e **Sair** para invalidar a sessão. A troca de senha exige a senha atual e encerra as outras sessões.

## Portal do cidadão

- Painel com indicadores, próximos atendimentos e notificações recentes.
- Consultas e exames com filtros por tipo e situação e horários de Brasília.
- Histórico de atendimentos e cancelamentos, do mais recente ao mais antigo.
- Confirmação de presença em horários futuros agendados e cancelamento de horários futuros agendados ou confirmados.
- Notificações de confirmação e cancelamento com indicação de leitura.
- Novo agendamento de consulta ou exame, com vagas registradas no banco e encaminhamento fictício quando exigido.
- Filas pessoais com posição, histórico e reaproveitamento de vagas canceladas.

- Busca de unidades fictícias por nome, município, especialidade e tipo, com acesso à agenda existente.
- Consulta de medicamentos por nome e situação do estoque fictício por unidade.

### Saúde mental

Em **Saúde mental**, consulte os canais de apoio, a jornada de acesso ao SUS e a biblioteca com pesquisa e filtro por tema. Os links de unidades, agenda e filas levam à simulação do VITANEX. As informações educativas não substituem acompanhamento profissional.

Use somente emoções fictícias. Selecione um dia no calendário, escolha uma emoção e salve. Para editar ou excluir, selecione a data no calendário ou no histórico. O diário aceita uma opção por dia até a data atual em Brasília, sem relatos livres, avaliações ou inferências clínicas.

### Unidades e medicamentos

Em **Unidades de saúde**, use **Ver agenda e fila** para abrir o agendamento com o serviço selecionado. A sessão e as exigências de encaminhamento continuam validadas no servidor. O catálogo não oferece atendimento de emergência.

A consulta opcional de [municípios por UF do IBGE](https://servicodados.ibge.gov.br/api/v1/localidades#api-Municipios-estadosUFMunicipiosGet) fica separada das cidades fictícias. O Node.js envia somente a UF validada. A busca por nome ocorre no navegador. Em caso de falha ou demora superior a 4,5 segundos, a API retorna 503 para essa consulta e os catálogos locais continuam disponíveis.

Em **Medicamentos**, o PostgreSQL classifica cada registro de estoque. Zero indica indisponível, de 1 a 5 indica estoque baixo e a partir de 6 indica disponível. Ausência de registro significa falta de informação. Todos os dados de estoque são fictícios e independentes do SUS.

### Roteiro de demonstração

Em **Novo agendamento**, escolha Clínica geral na UBS Aurora ou Radiologia no Hospital Demo. Selecione a data e o horário de Brasília e confirme. A agenda inicial cobre quatro semanas a partir da migração. Na UPA Estrela, sem horários iniciais, escolha **Entrar na fila**.

Em **Filas de espera**, a fila de Psicologia começa com uma pessoa fictícia à frente. Use **Simular vaga cancelada** duas vezes. A primeira vaga avança sua posição. A segunda gera o agendamento e a notificação. Essa fila é exclusiva da conta. O cenário pode ser repetido com outro visitante.

A ordem de entrada é demonstrativa. Não representa regulação clínica, previsão de atendimento ou integração com o SUS.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- React
- Tailwind CSS
- Vite
- Node.js
- PostgreSQL e SQL
- API REST
- Git e GitHub

## Prevenção, família e inclusão

- A Central de Vacinação reúne cinco carteiras, calendário por faixa ou condição, histórico, lembretes e campanhas com fontes. As doses fictícias são autodeclaradas. A ausência de registro não comprova atraso.
- A Central de Saúde Sexual reúne sete guias de ISTs, prevenção combinada, PrEP, PEP, testagem e acesso à rede pública. Não informe resultados de exames.
- Os guias atendem infância, adolescência, saúde da mulher, do homem e da pessoa idosa, doenças crônicas e diversidade. A biblioteca de conteúdos fica em **Saúde mental**.
- Em **Calendário de saúde**, escolha uma faixa fictícia para personalizar o painel. Consultas e exames vêm da API. Lembretes de vacinação vêm das carteiras. Retornos, medicamentos e lembretes pessoais são registros manuais.
- Em **Saúde da família**, selecione um dos seis nomes de exemplo. Escolha um perfil para ver seu histórico e administrar os lembretes. A família não obtém acesso a outras contas.

### Onde ficam os dados

| Origem | Duração e limites |
| --- | --- |
| PostgreSQL | Perfis, sessões, agendamentos, filas, notificações, diário e catálogos fictícios. A API valida a sessão das operações privadas. |
| sessionStorage | Agenda manual, faixa e dependentes na mesma aba e sessão. Recarregar mantém os registros. Sair limpa a agenda da sessão atual. |
| localStorage | Tema e carteiras por nome de usuário. Não há sincronização entre dispositivos. Alterar o usuário muda a chave da carteira e da agenda. Exclua os exemplos das carteiras antes de compartilhar o navegador ou trocar de usuário. |

Lembretes são internos. Não há envio de mensagens, integração a prontuários ou vínculo oficial com o SUS.

## Desenvolvimento

### Início rápido em PowerShell

Na raiz do repositório, com Node.js 22.23 e PostgreSQL 15 ou superior, use os arquivos de lock existentes.

```powershell
npm ci --prefix backend
npm ci --prefix frontend
if (-not (Test-Path backend/.env)) { Copy-Item backend/.env.example backend/.env }
```

Prepare o banco e preencha o arquivo local conforme o [guia da API](backend/README.md). Depois execute os comandos abaixo em terminais separados.

```powershell
npm run dev
```

```powershell
Invoke-RestMethod http://127.0.0.1:3000/api/health
node frontend/planner.test.js
npm --prefix frontend run lint
npm run build
git diff --check
```

Abra [o portal](http://localhost:5173/). Para os testes com banco, siga a [seção de testes](backend/README.md#testes). A execução separada usa `npm run frontend` e `npm run backend`.

O desenvolvimento segue o ROADMAP.md e o AGENTS.md. Somente a responsável pelo projeto altera o roadmap.

Em um banco demonstrativo vazio chamado `vitanex`, aplique os scripts de `database/` na ordem 01, 02, 03, 04, 05, 06 e 07. Antes do terceiro script, o proprietário deve provisionar o usuário local `vitanex_app` sem privilégios administrativos, com conexão ao banco, uso do schema public e leitura das tabelas necessárias. Em bases existentes, aplique somente os scripts pendentes em ordem. Após o 04, execute database/05-filas.sql uma única vez com PostgreSQL 15 ou superior. Aplique depois database/06-unidades-medicamentos.sql para incluir o exemplo de estoque baixo no Hospital Demo. Por último, aplique database/07-saude-mental.sql para carregar os conteúdos com fontes e liberar a escrita no diário. Os perfis antigos permanecem sem login.

Copie `backend/.env.example` para `backend/.env` somente se o arquivo local não existir. Preencha DATABASE_URL localmente. Configure PORT e CORS_ORIGINS conforme o ambiente. Não compartilhe o arquivo. A interface dispensa token técnico. Se a API estiver em outra origem, configure apenas a URL pública em VITE_API_URL, sem barra final.

Na raiz, execute `npm run dev` e abra http://localhost:5173. O endpoint http://127.0.0.1:3000/api/health verifica a conexão. Use `npm run build` e `npm --prefix frontend run lint` para validar a interface. Execute `npm --prefix backend test` com TEST_DATABASE_URL apontando para uma base de teste preparada com dados recentes. Sem essa variável, os testes de integração são pulados.

### API atual

Os recursos unidades, especialidades, servicos, medicamentos, estoque e conteudos aceitam somente GET na coleção e por ID. Consultas genéricas aos registros de todos os perfis estão desativadas.

| Método | Rota | Resultado |
|---|---|---|
| GET | `/api/conteudos` | Biblioteca pública com fontes |
| GET | `/api/cidadao/diario` | Data de Brasília, opções e histórico da sessão |
| POST | `/api/cidadao/diario/:dia` | Cria uma entrada com `{"emocao":"Feliz"}` |
| PATCH | `/api/cidadao/diario/:dia` | Atualiza somente a emoção |
| DELETE | `/api/cidadao/diario/:dia` | Exclui a entrada com corpo JSON `{}` |
| GET | `/api/unidades` | Unidades com especialidades e serviços |
| GET | `/api/medicamentos` | Medicamentos e disponibilidade por unidade |
| GET | `/api/municipios/:uf` | Municípios do IBGE por sigla em maiúsculas |
| POST | `/api/cadastro` | Cria conta e sessão com nome, usuario, municipio, senha e confirmacao |
| POST | `/api/login` | Abre sessão com usuario e senha |
| POST | `/api/demonstracao` | Cria visitante e agenda individuais |
| POST | `/api/sair` | Revoga a sessão corrente |
| PATCH | `/api/perfil` | Edita nome, usuario e municipio |
| PATCH | `/api/perfil/senha` | Recebe atual, senha e confirmacao e renova a sessão |
| GET | `/api/cidadao` | Nome, agenda, histórico, notificações, serviços, horários e filas do cidadão fictício |
| PATCH | `/api/cidadao/servicos/:id/vagas/:vaga` | Reserva o horário elegível |
| PATCH | `/api/cidadao/servicos/:id/fila` | Solicita entrada quando não há horários livres |
| PATCH | `/api/cidadao/filas/:id/simular/:posicao` | Simula um cancelamento no cenário individual |
| PATCH | `/api/cidadao/agendamentos/:id/confirmar` | Confirma a presença e cria uma notificação |
| PATCH | `/api/cidadao/agendamentos/:id/cancelar` | Cancela e mantém o registro no histórico |
| PATCH | `/api/cidadao/notificacoes/:id/ler` | Marca uma notificação como lida |

Use AAAA-MM-DD para o dia. Uma criação duplicada retorna 409. Envie JSON com Content-Type application/json. Use `{}` nas ações de demonstração, saída, agendamento, fila e leitura de notificação. Inclua o cookie de sessão nas requisições privadas. A API determina a identidade no servidor, rejeita parâmetros de perfil com 400 e retorna 404 para registros de terceiros ou inexistentes. Uma transição de agendamento inválida retorna 409. Sem sessão válida as rotas privadas retornam 401. Após cinco tentativas de login sem sucesso para o mesmo usuário, novas tentativas recebem 429 até o fim da janela de dez minutos.

## Aviso

O VITANEX é um projeto demonstrativo independente, sem vínculo oficial com o SUS. Todos os registros pessoais e clínicos utilizados são fictícios.

A plataforma não realiza diagnósticos e não substitui profissionais de saúde.

## Desenvolvedora

Kettlem Drobinheski Bernardo

## Hackathon Tech Girls 2026

- Início: 17/12/2026.
- Entrega: 21/12/2026, às 23h59.
- Publicação prevista na HostGator para a interface, Vercel para a API e Neon para o PostgreSQL.

## Status

Validação local realizada em 21/12/2026. A entrega pública depende da configuração e dos testes listados em [ENTREGA.md](ENTREGA.md).
