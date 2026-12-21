# Publicação estática na HostGator

1. Na raiz, execute `npm ci --prefix frontend`, `npm test`, `npm run lint` e `npm run build`.
2. Execute `npm run preview` e confira o [roteiro de validação](docs/HOMOLOGACAO.md).
3. Confira a pasta pública do domínio no painel da HostGator e preserve uma cópia da publicação anterior. Envie o **conteúdo** de `dist/`, mantendo `index.html`, `assets/` e `fonts/` no mesmo nível. Não envie o repositório ou dados do navegador.
4. Habilite HTTPS e confira a página em uma janela nova. As rotas com hash dispensam regras de reescrita. Teste a atualização direta de `#/meu-painel` após entrar.
5. Repita o roteiro público antes da entrega. A publicação e a inscrição final dependem da responsável.

O protótipo funciona com arquivos estáticos. Os dados de cada navegador são independentes. O vídeo e o roteiro de apresentação estão em `docs/` e não integram o pacote do site.
