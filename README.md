# VITANEX · Hackathon Tech Girls 2026

**Tecnologia que conecta. Saúde que acolhe.**

Protótipo da categoria Front-end, sem vínculo ou integração oficial com o SUS. As vagas, unidades, estoques e registros pessoais são fictícios. Use somente nomes, datas, emoções e senhas inventados. O conteúdo educativo não substitui atendimento profissional.

## Executar

Use Node.js 22.13 ou superior da linha 22 e npm para as ferramentas de desenvolvimento. Na raiz do repositório, execute

```sh
npm ci --prefix frontend
npm run dev
```

Abra o endereço local indicado pelo Vite. Escolha **Experimentar demonstração** ou crie uma conta fictícia. Na fila de psicologia, simule duas liberações e confira a consulta no painel. Em **Meu perfil → Reiniciar demonstração**, confirme para substituir o visitante e limpar apenas seus registros. O novo painel começa com os quatro indicadores em zero.

## Funcionamento

- React, Tailwind CSS e Vite. As rotas usam hash. Os arquivos da aplicação são estáticos.
- O navegador calcula a agenda, os horários em Brasília, as posições na fila e as notificações. As simulações são individuais, sem comunicação entre dispositivos.
- O localStorage guarda a conta demonstrativa, agenda, diário, carteiras e tema na origem atual. A sessão é compartilhada pelas abas dessa origem. O visitante dura 30 minutos e a sessão cadastrada dura oito horas. Ao sair de uma conta cadastrada, seus dados ficam disponíveis para novo acesso local.
- O login é uma simulação. O navegador usa Web Crypto para comparar senhas de demonstração com sal individual. Qualquer pessoa com acesso ao armazenamento pode ler ou alterar os dados locais. Limpar os dados do site apaga todos os perfis dessa origem. Não há recuperação remota.
- Os municípios vêm de uma [cópia estática do IBGE](https://servicodados.ibge.gov.br/api/v1/localidades/municipios). As fontes Inter e Space Grotesk e suas licenças ficam em `frontend/public/fonts`. Links educativos externos dependem de internet apenas quando abertos.

## Conferência e entrega

```sh
npm test
npm run lint
npm run build
npm run preview
```

O build recria `dist/` na raiz. Use o endereço do preview ou uma hospedagem HTTPS. Abrir o HTML por duplo clique não é suportado. Nenhuma variável de ambiente é necessária.

Consulte [publicação](ENTREGA.md), [roteiro da apresentação](docs/APRESENTACAO.md), [vídeo](docs/VITANEX-demo.mp4) e [roadmap](ROADMAP.md).
