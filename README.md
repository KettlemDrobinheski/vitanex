# VITANEX

**Tecnologia que conecta. Saúde que acolhe.**

## Sobre o projeto

O VITANEX é uma plataforma digital de acesso, orientação, acompanhamento e transparência da saúde pública brasileira. O projeto foi desenvolvido para o 1º Hackathon Tech Girls de 2026 e atende exclusivamente à população brasileira.

Na página inicial, selecione **Acessar plataforma** para abrir o portal sem cadastro. A demonstração utiliza um único cidadão fictício compartilhado. As confirmações, os cancelamentos e a leitura de notificações persistem entre visitas. O acesso demonstrativo não autentica pessoas reais.

## Portal do cidadão

- Painel com indicadores, próximos atendimentos e notificações recentes.
- Consultas e exames com filtros por tipo e situação e horários de Brasília.
- Histórico de atendimentos e cancelamentos, do mais recente ao mais antigo.
- Confirmação de presença em horários futuros agendados e cancelamento de horários futuros agendados ou confirmados.
- Notificações de confirmação e cancelamento com indicação de leitura.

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

## Funcionalidades previstas

- Acompanhamento de filas de espera.
- Reaproveitamento automatizado e demonstrativo de vagas canceladas.
- Unidades de saúde e medicamentos.
- Saúde mental.
- Diversidade e inclusão.
- Indicadores públicos e transparência para a população.

## Desenvolvimento

O desenvolvimento segue o ROADMAP.md e o AGENTS.md. Somente a responsável pelo projeto altera o roadmap.

Em um clone novo, restaure as dependências aprovadas com `npm ci --prefix frontend` e `npm ci --prefix backend`. Use Node.js 22.23 ou compatível e PostgreSQL. Em um banco demonstrativo vazio chamado `vitanex`, aplique os scripts de `database/` na ordem 01, 02 e 03. Antes do terceiro script, o proprietário deve provisionar o usuário local `vitanex_app` sem privilégios administrativos, com conexão ao banco, uso do schema public e leitura das tabelas necessárias. Não reaplique os dois primeiros scripts em uma base já populada.

Copie `backend/.env.example` para `backend/.env` somente se o arquivo local não existir. Preencha DATABASE_URL localmente. Configure PORT e CORS_ORIGINS conforme o ambiente. Não compartilhe o arquivo. A interface dispensa token técnico. Se a API estiver em outra origem, configure apenas a URL pública em VITE_API_URL, sem barra final.

Na raiz, execute `npm run dev` e abra http://localhost:5173. O endpoint http://127.0.0.1:3000/api/health verifica a conexão. Use `npm run build` e `npm --prefix frontend run lint` para validar a interface. Execute `npm --prefix backend test` com TEST_DATABASE_URL apontando para uma base de teste preparada com dados recentes. Sem essa variável, os testes de integração são pulados.

### API atual

Este contrato substitui as instruções antigas de escrita dos catálogos no guia do back-end. Os recursos unidades, especialidades, servicos, medicamentos, estoque e conteudos aceitam somente GET na coleção e por ID. Consultas genéricas aos registros de todos os perfis estão desativadas.

| Método | Rota | Resultado |
|---|---|---|
| GET | `/api/cidadao` | Nome, agenda, histórico e notificações do cidadão fictício |
| PATCH | `/api/cidadao/agendamentos/:id/confirmar` | Confirma a presença e cria uma notificação |
| PATCH | `/api/cidadao/agendamentos/:id/cancelar` | Cancela e mantém o registro no histórico |
| PATCH | `/api/cidadao/notificacoes/:id/ler` | Marca uma notificação como lida |

Envie `{}` com Content-Type application/json nos PATCH. O servidor determina o perfil, rejeita parâmetros de perfil com 400 e retorna 404 para registros de terceiros ou inexistentes. Uma transição de agendamento inválida retorna 409.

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

Em desenvolvimento.
