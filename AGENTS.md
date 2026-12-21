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
- Node.js somente nas ferramentas locais de desenvolvimento, testes e build.
- Git e GitHub.

Nenhuma tecnologia ou dependência adicional poderá ser introduzida sem autorização explícita.

Manter a aplicação estática, com dados demonstrativos locais e referências educativas por links.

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

A desenvolvedora aprova dependências e executa manualmente o versionamento. A Tech Lead valida as etapas. A categoria da entrega é exclusivamente Front-end.

## 8. Verificação de entrega

Execute `npm test`, `npm run lint`, `npm run build` e `git diff --check`. Confira o roteiro de [homologação](docs/HOMOLOGACAO.md) e publique somente o conteúdo de dist conforme [ENTREGA.md](ENTREGA.md). A entrega oficial requer confirmação da responsável.
