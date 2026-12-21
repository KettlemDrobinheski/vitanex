# VITANEX — Regras de desenvolvimento

O público-alvo exclusivo é a população brasileira. A plataforma oferece acesso, orientação, acompanhamento e transparência na saúde pública. É proibido implementar painéis administrativos ou sistemas de gestão hospitalar.

## 1. Planejamento

- Respeitar rigorosamente as 12 etapas definidas no ROADMAP.md.
- Não acrescentar, remover, renomear ou reorganizar etapas sem autorização.
- É proibido adicionar funcionalidades fora do roadmap sem autorização explícita.
- Trabalhar uma tarefa por vez.
- Aguardar aprovação antes de avançar para a próxima etapa.

## 2. Tecnologias autorizadas

- HTML5.
- CSS3.
- JavaScript.
- React.
- Tailwind CSS.
- Vite.
- Node.js.
- SQL.
- Git e GitHub.

Nenhuma tecnologia ou dependência adicional poderá ser introduzida sem autorização explícita.

Consumir APIs externas exclusivamente pelo Node.js.

## 3. Desenvolvimento

- Manter o código simples, organizado e legível.
- Utilizar componentes reutilizáveis.
- Explicar as implementações de forma simples e objetiva.
- Revisar e testar cada tarefa antes da aprovação.
- Somente a responsável pelo projeto atualiza manualmente o ROADMAP.md. O agente nunca deve modificar esse arquivo.

## 4. Git e GitHub

- Realizar commits em inglês.
- Fornecer os comandos completos de git add, git commit e git push.
- Todos os commits aprovados deverão ser enviados ao GitHub.
- Todos os comandos `git add`, `git commit` e `git push` serão executados manualmente pela responsável pelo projeto.
- Nunca executar commits ou pushes automaticamente.
- Verificar o git status após cada push.

## 5. Segurança e privacidade

- Todos os registros pessoais e clínicos deverão ser fictícios.
- A plataforma não possui vínculo oficial com o SUS e não substitui profissionais de saúde.
- Não expor credenciais ou informações confidenciais.
- Não realizar diagnósticos ou prescrições médicas.
- Respeitar a acessibilidade, diversidade e inclusão.

## 6. Prazo e entrega

- Início: 17/12/2026.
- O prazo final de entrega é 21/12/2026, às 23h59.
- Hospedagem obrigatória: HostGator.
- Priorizar a entrega funcional dentro do prazo estabelecido.

## 7. Divisão de responsabilidades

- O Codex está autorizado a implementar o back-end em Node.js e JavaScript, APIs REST, CRUD, SQL direto em PostgreSQL, integrações e regras de negócio dentro da etapa autorizada do ROADMAP.md.
- A desenvolvedora aprova novas dependências e executa manualmente os comandos de versionamento. O Tech Lead aprova cada etapa antes do avanço.
- A arquitetura prevê front-end na HostGator, back-end na Vercel e PostgreSQL Neon integrado à Vercel, no mesmo repositório GitHub.

## 8. Verificação de entrega

- Consulte [ENTREGA.md](ENTREGA.md) para reproduzir a validação local e verificar as três hospedagens.
- Execute `node frontend/planner.test.js`, os testes de integração com TEST_DATABASE_URL de demonstração, o lint do frontend, o build e `git diff --check`. Registre falhas e testes ignorados.
- Use somente a origem pública da API em VITE_API_URL. DATABASE_URL fica no servidor. Não publique arquivos .env, cookies ou dados reais.
- Diferencie o resultado local da confirmação em produção. Registre o domínio público e as verificações apenas depois de testar a integração publicada.

## 9. Registro de homologação de 21/12/2026

A Tech Lead autorizou esta conferência e a atualização documental do roadmap. A [matriz individual](docs/HOMOLOGACAO.md) registra a base `1daa97a` e distingue o histórico das caixas vigentes. A autorização desta revisão não altera a regra geral de manutenção do roadmap.

- Nas etapas 01 a 11, 175 das 176 tarefas têm evidências locais. A confirmação do Neon segue pendente.
- Na etapa 12, estão preparados os documentos, a [apresentação oral](docs/APRESENTACAO.md) e o [vídeo demonstrativo](docs/VITANEX-demo.mp4). As sete tarefas externas continuam abertas.
- Em 21/12/2026, a Tech Lead aprovou a homologação local e autorizou a publicação em Neon, Vercel e HostGator sem contratação de serviços pagos. Não confunda autorização com acesso ou validação. O envio oficial continua sujeito à confirmação da responsável.
