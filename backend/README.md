# VITANEX • API do portal do cidadão

## Execução local

Use Node.js 22.23 ou compatível, npm e PostgreSQL (testado com 18). Os comandos abaixo partem da raiz, em PowerShell. Em um clone novo, restaure os pacotes já aprovados com `npm ci --prefix backend` e `npm ci --prefix frontend`. Não há dependências na raiz.

Use um banco vazio e exclusivo para demonstração. Ajuste a versão e o usuário local se necessário. A senha é solicitada pelo PostgreSQL.

```powershell
$bin = 'C:\Program Files\PostgreSQL\18\bin'
& "$bin\createdb.exe" -h 127.0.0.1 -U postgres vitanex
& "$bin\psql.exe" -X -h 127.0.0.1 -U postgres -d vitanex -v ON_ERROR_STOP=1 -f database/01-schema.sql -f database/02-seed.sql
```

Execute cada script uma única vez na ordem indicada. O seed espera sequências novas. Cada arquivo usa uma transação. Complete a preparação com os scripts 03, 04 e 05 conforme o [guia da raiz](../README.md). Nunca repita scripts já aplicados.

Copie `backend/.env.example` para `backend/.env` se ainda não existir. Não envie esse arquivo ao GitHub. Use somente dados fictícios.

| Variável | Valor |
|---|---|
| DATABASE_URL | URI PostgreSQL do banco da aplicação, no formato postgresql://USUARIO:SENHA@127.0.0.1:5432/vitanex. Codifique caracteres reservados na URI. |
| CORS_ORIGINS | Origens exatas separadas por vírgula, com protocolo e sem barra final. Localmente use http://localhost:5173. |
| PORT | Porta local da API, padrão 3000. |

## Contrato HTTP

Consulte a [lista de rotas](../README.md#api-atual). Os catálogos têm somente leitura. As operações pessoais exigem sessão válida em cookie HttpOnly. A identidade vem da sessão. Nenhum token técnico vai para a interface.

Após POST `/api/demonstracao` com `{}`, consulte GET `/api/cidadao` usando o mesmo cookie. Cada item de `servicos` contém unidade, especialidade, tipo, autorização e vagas. Use os IDs devolvidos. Exemplo fictício de reserva com serviço 1 e vaga 23 disponível, enviando JSON.

```http
PATCH /api/cidadao/servicos/1/vagas/23
Content-Type: application/json

{}
```

Resposta HTTP 200 com `{"status":"agendado"}`. Sem horários, use PATCH `/api/cidadao/servicos/3/fila` com `{}` para obter `{"status":"aguardando"}`. Reconsulte o resumo após cada ação. Uma sessão ausente resulta em 401, autorização insuficiente em 403, fila individual de terceiros em 404 e conflito em 409.

## Consistência da agenda

A API serializa as escritas de agenda com um bloqueio transacional no PostgreSQL. A vaga corresponde a um único serviço, unidade, tipo e horário. Cada cidadão pode ter uma reserva online futura por serviço. Os exemplos iniciais da Etapa 05 permanecem separados dessa regra. O cancelamento mantém o histórico e seleciona a primeira fila elegível por entrada e ID, excluindo quem cancelou e quem está ocupado. Sem candidato, o horário volta ao respectivo calendário. As filas individuais ficam isoladas das compartilhadas. A simulação exige a posição atual para rejeitar repetições.

## Testes

Execute `npm --prefix backend test`. Defina TEST_DATABASE_URL somente para uma base demonstrativa preparada com as cinco migrações e vagas futuras. A suíte do cidadão usa uma transação revertida ao final. Sequências podem avançar. Sem a variável, os testes de integração são pulados.

## Publicação futura

A pasta backend contém api/index.js e vercel.json. Configure DATABASE_URL no servidor com TLS e CORS_ORIGINS com a origem HTTPS exata da interface. Use credenciais de migração separadas. A publicação permanece na Etapa 12.
