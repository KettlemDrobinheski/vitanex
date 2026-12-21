# VITANEX · Interface do cidadão

React, Vite e Tailwind CSS. Consulte a [instalação do projeto](../README.md#desenvolvimento) e o [guia de entrega](../ENTREGA.md).

- A partir da raiz, `npm run dev` inicia a API e o front-end. Para iniciar apenas o Vite, use `npm run frontend`.
- A API local atende em 127.0.0.1 na porta 3000. Deixe VITE_API_URL vazia para o proxy de desenvolvimento encaminhar /api.
- As rotas usam hash. Os itens de menu e páginas ficam em `src/routes.js`. As fontes dos guias estão em `src/services/guides.js`. O calendário combina dados em `src/services/planner.js`.
- Execute `node frontend/planner.test.js`, `npm --prefix frontend run lint` e `npm run build`.
- Para publicar na raiz do domínio, configure a origem pública HTTPS em `frontend/.env.production.local` usando o modelo `.env.example` e gere novamente o build. Envie somente o conteúdo de `frontend/dist`.
- Variáveis VITE_ são públicas. Nunca inclua senhas, chaves de banco ou tokens.
