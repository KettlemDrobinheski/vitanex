# Conferência individual do VITANEX

Base de 21/12/2026 no commit `1daa97a`. Esta matriz acompanha as 189 caixas do [roadmap oficial](../ROADMAP.md) na mesma ordem. Os identificadores de grupo abaixo servem apenas para contagem. A confirmação de um guia educativo indica presença do conteúdo e acesso à página no MVP. Não equivale a revisão clínica.

As verificações utilizam o [relatório local](../ENTREGA.md#evidências-locais), os arquivos da versão e as suítes `frontend/planner.test.js`, `backend/api.test.js` e `backend/citizen.test.js`. As páginas, componentes e serviços da interface ficam em `frontend/src`. A API fica em `backend/src` e os scripts em `database`.

## Critério para o bloco histórico

A versão `123f598` já agrupava as etapas iniciais. Para contar as 27 linhas sem número, a base e as verificações iniciais de build e lint ficam em 01, a interface em 02, a API e seu teste inicial em 03, o painel e as consultas em 05, filas em 06, unidades e medicamentos em 07 e conteúdos educativos em 08. Somam-se a 08 os oito itens numerados. Atribuir as linhas é uma convenção desta auditoria. O total do bloco é literal.

A etapa 04 não tem caixa exclusiva nesse bloco. Seus seis critérios históricos em `8d3c1a7:ROADMAP.md` foram conferidos separadamente e ficam fora da soma oficial.

| Critério histórico da etapa 04 | Evidência |
| --- | --- |
| Landing page institucional. | Landing.jsx e abertura do MP4 |
| Apresentação do problema. | Seção de desafios |
| Apresentação da solução. | Cinco pilares e reaproveitamento |
| Remoção do perfil administrativo. | Rotas e menu exclusivos do cidadão |
| Implementação do acesso direto à plataforma. | Demonstração real com sessão individual |
| Validação da navegação entre a página inicial e o portal do cidadão. | Entrada, painel e saída verificados no Edge |

A versão histórica também citava a integração da logo oficial na etapa 02. O arquivo aprovado não consta do repositório. A marca tipográfica provisória em Logo.jsx atende à autorização do MVP. O item antigo ficou fora da lista vigente e não foi certificado como integração da arte oficial. As versões históricas continuam disponíveis pelo Git.

## Tarefas da versão vigente

Nos itens 09.2, os componentes indicados ficam em SexualHealth.jsx. Os guias de 09.3 a 09.8 e 09.10 usam Guide.jsx e services/guides.js. Em 09.9 e 10, os registros manuais ficam na sessão da aba, os lembretes vacinais vêm das carteiras e os atendimentos vêm da API. Campanhas estão em Campaigns.jsx.

| Grupo | Descrição do roadmap | Resultado | Evidência ou limite |
| --- | --- | --- | --- |
| 01 | Planejamento e definição do projeto. | Concluída | README.md · objetivo e público |
| 01 | Definição da arquitetura tecnológica. | Concluída | README.md · arquitetura e API |
| 01 | Configuração do ambiente de desenvolvimento. | Concluída | dev.js · dois serviços locais |
| 01 | Configuração do React e Vite. | Concluída | frontend/vite.config.js · plugin React |
| 01 | Configuração do Tailwind CSS. | Concluída | frontend/vite.config.js · plugin Tailwind |
| 02 | Identidade visual. | Concluída | index.css · cores e tipografia |
| 02 | Componentes reutilizáveis. | Concluída | Button, Card, Logo e Input |
| 02 | Estrutura de navegação. | Concluída | routes.js · navegação por hash |
| 02 | Sidebar e Header. | Concluída | Sidebar e Header em App.jsx |
| 02 | Responsividade inicial. | Concluída | index.css · verificação de larguras |
| 02 | Tema claro e escuro. | Concluída | App.jsx · tema persistido |
| 03 | Estruturação do back-end. | Concluída | backend/src/server.js |
| 03 | Desenvolvimento da API REST. | Concluída | backend/src/handler.js |
| 03 | Configuração do PostgreSQL e Neon. | Pendente | pool.js · PostgreSQL local online, Neon sem evidência |
| 03 | Modelagem do banco de dados. | Concluída | 01-schema.sql · 17 tabelas após as migrações |
| 03 | Dados demonstrativos. | Concluída | 02-seed.sql e cenários individuais |
| 03 | Configuração de CORS. | Concluída | handler.js e api.test.js · origens permitidas |
| 03 | Validações da API. | Concluída | api.test.js e citizen.test.js |
| 05 | Painel do cidadão. | Concluída | Dashboard.jsx · indicadores |
| 05 | Consultas e exames. | Concluída | Appointments.jsx · agenda e histórico |
| 06 | Filas de espera. | Concluída | WaitingQueue.jsx · posição e movimentações |
| 07 | Unidades de saúde. | Concluída | HealthUnits.jsx · filtros |
| 07 | Medicamentos. | Concluída | Medications.jsx · estoque fictício |
| 08 | Conteúdos educativos. | Concluída | MentalHealth.jsx · biblioteca |
| 03 | Testes iniciais do back-end. | Concluída | api.test.js · suíte com PostgreSQL |
| 01 | Validação inicial do build. | Concluída | npm run build · 58 módulos |
| 01 | Validação inicial do ESLint. | Concluída | ESLint do front-end · saída 0 |
| 08 | 08.1 — Interface acolhedora. | Concluída | MentalHealth.jsx · página e temas |
| 08 | 08.2 — Orientações sobre acompanhamento psicológico. | Concluída | MentalHealth.jsx · orientação psicológica |
| 08 | 08.3 — Rede de Atenção Psicossocial. | Concluída | MentalHealth.jsx · RAPS e CAPS |
| 08 | 08.4 — Jornada de acesso aos serviços. | Concluída | MentalHealth.jsx · navegação para unidade, agenda e fila |
| 08 | 08.5 — Biblioteca de conteúdos informativos. | Concluída | MentalHealth.jsx · busca, tema e fontes |
| 08 | 08.6 — Diário emocional demonstrativo. | Concluída | EmotionDiary.jsx e diary.js · gravação após recarga |
| 08 | 08.7 — Calendário emocional demonstrativo. | Concluída | EmotionDiary.jsx · mês, dia e histórico |
| 08 | 08.8 — Canais oficiais de apoio. | Concluída | MentalHealth.jsx · contatos de apoio |
| 09.1 | Criar página dedicada à vacinação. | Concluída | Vaccination.jsx · cinco cards |
| 09.1 | Vacinação infantil. | Concluída | ChildVaccination.jsx |
| 09.1 | Vacinação de adolescentes. | Concluída | AdolescentVaccination.jsx |
| 09.1 | Vacinação de adultos. | Concluída | VaccinationSchedules.jsx · jovens e adultos |
| 09.1 | Vacinação de gestantes. | Concluída | VaccinationSchedules.jsx · período gestacional |
| 09.1 | Vacinação de idosos. | Concluída | VaccinationSchedules.jsx · 60 anos ou mais |
| 09.1 | Calendário nacional de vacinação. | Concluída | VaccinationSources.jsx · referências de 2026 |
| 09.1 | Histórico vacinal demonstrativo. | Concluída | VaccinationWallet.jsx · History |
| 09.1 | Registro de doses recebidas e pendentes. | Concluída | VaccinationWallet.jsx · registro e ausência de registro |
| 09.1 | Lembretes de vacinação. | Concluída | VaccinationReminders.jsx · cinco lembretes na agenda |
| 09.1 | Campanhas de vacinação. | Concluída | VaccinationSources.jsx · VaccinationCampaigns |
| 09.1 | Referências oficiais do Ministério da Saúde. | Concluída | VaccinationSources.jsx · links e data |
| 09.2 | Criar página dedicada à saúde sexual. | Concluída | SexualHealth · sete cards |
| 09.2 | HIV e AIDS. | Concluída | HivAids |
| 09.2 | Sífilis. | Concluída | Syphilis |
| 09.2 | HPV. | Concluída | Hpv |
| 09.2 | Gonorreia. | Concluída | Gonorrhea |
| 09.2 | Clamídia. | Concluída | Chlamydia |
| 09.2 | Herpes genital. | Concluída | GenitalHerpes |
| 09.2 | Hepatites virais. | Concluída | ViralHepatitis |
| 09.2 | Prevenção combinada. | Concluída | CombinedPrevention |
| 09.2 | PrEP. | Concluída | PreventionAndTesting · acompanhamento |
| 09.2 | PEP. | Concluída | Exposure · atendimento urgente |
| 09.2 | Orientações sobre testagem. | Concluída | PreventionAndTesting · testes e janela imunológica |
| 09.2 | Centros de Testagem e Aconselhamento. | Concluída | PreventionAndTesting · CTA |
| 09.2 | Serviços públicos especializados. | Concluída | PreventionAndTesting · SAE e rede oficial |
| 09.2 | Combate ao preconceito. | Concluída | CombinedPrevention · acolhimento |
| 09.2 | Privacidade de informações sensíveis. | Concluída | PreventionAndTesting · sigilo, sem formulário de resultados |
| 09.3 | Criar página de saúde infantil. | Concluída | saude-infantil |
| 09.3 | Cuidados com recém-nascidos. | Concluída | Primeiros dias |
| 09.3 | Triagem neonatal. | Concluída | Triagem neonatal |
| 09.3 | Desenvolvimento infantil. | Concluída | Desenvolvimento e brincadeiras |
| 09.3 | Puericultura. | Concluída | Puericultura |
| 09.3 | Vacinação infantil. | Concluída | Link infantil |
| 09.3 | Saúde bucal infantil. | Concluída | Escovação e primeiro dente |
| 09.3 | Alimentação e prevenção. | Concluída | Aleitamento e introdução alimentar |
| 09.4 | Criar página de saúde do adolescente. | Concluída | saude-do-adolescente |
| 09.4 | Saúde física e emocional. | Concluída | Corpo e emoções |
| 09.4 | Educação sexual. | Concluída | Consentimento e prevenção |
| 09.4 | Prevenção de ISTs. | Concluída | Preservativos e link de ISTs |
| 09.4 | Vacinação. | Concluída | Link adolescentes |
| 09.4 | Prevenção ao bullying. | Concluída | Bullying, inclusive na internet |
| 09.4 | Serviços e canais de apoio. | Concluída | Escola, UBS e Disque 100 |
| 09.5 | Criar página de saúde da mulher. | Concluída | saude-da-mulher |
| 09.5 | Saúde ginecológica. | Concluída | Saúde menstrual e ginecológica |
| 09.5 | Saúde menstrual. | Concluída | Ciclo e higiene |
| 09.5 | Planejamento familiar. | Concluída | Planejamento reprodutivo |
| 09.5 | Pré-natal. | Concluída | Pré-natal e puerpério |
| 09.5 | Puerpério. | Concluída | Recuperação após o parto |
| 09.5 | Exames preventivos. | Concluída | Rastreamento |
| 09.5 | Menopausa. | Concluída | Climatério |
| 09.5 | Prevenção de doenças. | Concluída | Prevenção de ISTs e rastreamento |
| 09.5 | Canais de apoio contra a violência. | Concluída | Ligue 180 e emergência |
| 09.6 | Criar página de saúde do homem. | Concluída | saude-do-homem |
| 09.6 | Saúde preventiva. | Concluída | Rotina e exames |
| 09.6 | Saúde sexual. | Concluída | Saúde sexual |
| 09.6 | Saúde mental. | Concluída | Saúde mental e prevenção |
| 09.6 | Exames preventivos. | Concluída | Decisão compartilhada sobre exames |
| 09.6 | Prevenção de doenças crônicas. | Concluída | Pressão e diabetes |
| 09.6 | Campanhas de conscientização. | Concluída | Novembro Azul |
| 09.7 | Criar página de saúde da pessoa idosa. | Concluída | saude-da-pessoa-idosa |
| 09.7 | Vacinação. | Concluída | Link idosos |
| 09.7 | Prevenção de quedas. | Concluída | Mobilidade e prevenção de quedas |
| 09.7 | Acompanhamento de doenças crônicas. | Concluída | Medicamentos e condições crônicas |
| 09.7 | Organização de medicamentos. | Concluída | Lista e horários |
| 09.7 | Saúde mental. | Concluída | Convívio e apoio |
| 09.7 | Mobilidade e qualidade de vida. | Concluída | Equilíbrio e atividades |
| 09.7 | Serviços especializados. | Concluída | UBS e reabilitação |
| 09.8 | Criar página dedicada às doenças crônicas. | Concluída | doencas-cronicas |
| 09.8 | Diabetes. | Concluída | Diabetes |
| 09.8 | Hipertensão. | Concluída | Hipertensão |
| 09.8 | Doenças cardiovasculares. | Concluída | Coração e circulação |
| 09.8 | Doenças respiratórias. | Concluída | Doenças respiratórias |
| 09.8 | Orientações preventivas. | Concluída | Atividade física e prevenção |
| 09.8 | Organização do acompanhamento profissional. | Concluída | Prepare o retorno |
| 09.8 | Organização de consultas e exames. | Concluída | Links de agenda e calendário |
| 09.9 | Perfis demonstrativos de dependentes. | Concluída | Planner.jsx · cadastro, edição e exclusão |
| 09.9 | Acompanhamento individual dos familiares. | Concluída | Filtro por identificador do familiar |
| 09.9 | Histórico de cuidados. | Concluída | splitEvents · concluídos e datas passadas |
| 09.9 | Calendário familiar. | Concluída | familyEvents · lista de todos ou de um perfil |
| 09.9 | Lembretes de consultas. | Concluída | Consulta no formulário de cuidado |
| 09.9 | Lembretes de vacinação. | Concluída | Vacinação no formulário de cuidado |
| 09.10 | Saúde da população LGBTQIA+. | Concluída | Atendimento e nome social |
| 09.10 | Saúde das pessoas com deficiência. | Concluída | Comunicação acessível e reabilitação |
| 09.10 | Saúde das populações vulneráveis. | Concluída | Consultório na Rua |
| 09.10 | Atendimento humanizado. | Concluída | Escuta e autonomia |
| 09.10 | Direitos dos usuários do SUS. | Concluída | Direitos e privacidade |
| 09.10 | Combate ao preconceito e à discriminação. | Concluída | OuvSUS |
| 09.10 | Ampliação da acessibilidade digital. | Concluída | App.jsx · pular para o conteúdo. index.css · foco |
| 10.1 | Personalização por faixa etária. | Concluída | Planner.jsx · StageOptions |
| 10.1 | Informações preventivas conforme o perfil. | Concluída | planner.js · stages |
| 10.1 | Integração dos módulos de saúde. | Concluída | Journey · guia e carteira |
| 10.1 | Organização dos cuidados individuais. | Concluída | Agenda pessoal na sessão |
| 10.2 | Consultas. | Concluída | calendar · agendamentos de consulta |
| 10.2 | Exames. | Concluída | calendar · agendamentos de exame |
| 10.2 | Vacinas. | Concluída | calendar · lembretes das cinco carteiras |
| 10.2 | Retornos. | Concluída | kinds · Retorno |
| 10.2 | Medicamentos. | Concluída | kinds · Medicamento |
| 10.2 | Lembretes pessoais. | Concluída | kinds · Lembrete pessoal |
| 10.3 | Estrutura inicial do painel. | Concluída | Dashboard.jsx · indicadores |
| 10.3 | Integração dos novos módulos. | Concluída | Overview · atalhos |
| 10.3 | Próximos compromissos. | Concluída | splitEvents · compromissos futuros |
| 10.3 | Lembretes preventivos integrados. | Concluída | List · lembretes na agenda do painel |
| 10.3 | Informações personalizadas. | Concluída | Journey · orientação por faixa |
| 10.4 | Campanhas de vacinação. | Concluída | VaccinationCampaigns |
| 10.4 | Janeiro Branco. | Concluída | Janeiro Branco |
| 10.4 | Setembro Amarelo. | Concluída | Setembro Amarelo |
| 10.4 | Outubro Rosa. | Concluída | Outubro Rosa |
| 10.4 | Novembro Azul. | Concluída | Novembro Azul |
| 10.4 | Dezembro Vermelho. | Concluída | Dezembro Vermelho |
| 10.4 | Demais campanhas relevantes. | Concluída | Agosto Dourado e guia infantil |
| 10.5 | Estrutura inicial de navegação. | Concluída | App.jsx · layout |
| 10.5 | Estrutura inicial de rotas. | Concluída | routes.js · getCurrentRoute |
| 10.5 | Menu lateral. | Concluída | Sidebar.jsx |
| 10.5 | Navegação mobile. | Concluída | Header.jsx e diálogo móvel |
| 10.5 | Integração inicial do front-end com back-end. | Concluída | services/api.js · credenciais da sessão |
| 10.5 | Identidade visual. | Concluída | index.css e Logo.jsx |
| 10.5 | Atualização da navegação. | Concluída | routes.js · grupos de cuidados |
| 10.5 | Cadastro das novas rotas. | Concluída | routes.js · rotas estáticas e agendamento |
| 10.5 | Integração dos novos módulos com a API. | Concluída | planner.js · dados do cidadão e registros locais |
| 10.5 | Revisão da consistência visual geral. | Concluída | Card, cores e temas compartilhados |
| 11 | Configuração inicial de segurança da API. | Concluída | session.js · scrypt e cookies |
| 11 | Configuração de CORS. | Concluída | api.test.js · CORS local e HTTPS |
| 11 | Validações iniciais do back-end. | Concluída | handler.js · validação de corpo e erros |
| 11 | Testes iniciais da API. | Concluída | api.test.js · contratos REST |
| 11 | Validação inicial do ESLint. | Concluída | ESLint da interface |
| 11 | Validação inicial do build. | Concluída | Vite · build |
| 11 | Implementação inicial de responsividade. | Concluída | Larguras emuladas |
| 11 | Testes unitários finais. | Concluída | planner.test.js · quatro testes |
| 11 | Testes de integração finais. | Concluída | Sete testes do back-end sem exclusões |
| 11 | Validação de todos os endpoints. | Concluída | api.test.js e citizen.test.js · rotas da API e conferência local |
| 11 | Validação final do banco de dados. | Concluída | 17 tabelas e integridade local |
| 11 | Validação de formulários. | Concluída | Cadastro, login, filtros e lembretes |
| 11 | Revisão de proteção de dados. | Concluída | Sessões, senhas e isolamento |
| 11 | Revisão de informações sensíveis. | Concluída | Revisão de ambiente e artefatos |
| 11 | Testes de acessibilidade. | Concluída | Teclado e contraste por amostragem |
| 11 | Testes finais de responsividade. | Concluída | 34 rotas em cinco larguras |
| 11 | Revisão dos temas claro e escuro. | Concluída | Claro e escuro nas rotas |
| 11 | Correção de bugs. | Concluída | Retorno após login e ajustes de CORS e URL |
| 11 | Validação final do ESLint. | Concluída | ESLint · código 0 |
| 11 | Build final de produção. | Concluída | Build de produção local · código 0 |
| 12 | Validar banco de dados de produção no Neon. | Pendente | Sem conexão Neon verificada |
| 12 | Publicar back-end na Vercel. | Pendente | Sem deploy autorizado |
| 12 | Publicar front-end na HostGator. | Pendente | Sem deploy autorizado |
| 12 | Configurar variáveis de ambiente de produção. | Pendente | Origens e credenciais externas pendentes |
| 12 | Validar integração em produção. | Pendente | Sem teste ponta a ponta público |
| 12 | Atualizar README.md. | Concluída | README.md e guias de instalação |
| 12 | Atualizar ROADMAP.md. | Concluída | ROADMAP.md · listas e evidências |
| 12 | Atualizar AGENTS.md. | Concluída | AGENTS.md · regras de entrega |
| 12 | Finalizar documentação técnica. | Concluída | ENTREGA.md · publicação e checklist |
| 12 | Preparar apresentação. | Concluída | APRESENTACAO.md · apresentação oral completa |
| 12 | Preparar vídeo demonstrativo. | Concluída | VITANEX-demo.mp4 · 95 segundos e 19 cenas |
| 12 | Executar testes em produção. | Pendente | Sem ambiente público homologado |
| 12 | Realizar entrega oficial. | Pendente | Sem comprovante de envio |
