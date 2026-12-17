# VITANEX • API da Etapa 03

## Execução local

Use Node.js 22.23 ou compatível, npm e PostgreSQL (testado com 18). Os comandos abaixo partem da raiz, em PowerShell. Em um clone novo, restaure os pacotes já aprovados com `npm ci --prefix backend` e `npm ci --prefix frontend`. Não há dependências na raiz.

Use um banco vazio e exclusivo para demonstração. Ajuste a versão e o usuário local se necessário. A senha é solicitada pelo PostgreSQL.

```powershell
$bin = 'C:\Program Files\PostgreSQL\18\bin'
& "$bin\createdb.exe" -h 127.0.0.1 -U postgres vitanex
& "$bin\psql.exe" -X -h 127.0.0.1 -U postgres -d vitanex -v ON_ERROR_STOP=1 -f database/01-schema.sql -f database/02-seed.sql
```

Execute cada script uma única vez na ordem indicada. O seed espera sequências novas. Cada arquivo usa uma transação. As escritas HTTP são instruções únicas e atômicas.

Copie `backend/.env.example` para `backend/.env` se ainda não existir. Não envie esse arquivo ao GitHub. Use somente dados fictícios.

| Variável | Valor |
|---|---|
| DATABASE_URL | URI PostgreSQL do banco da aplicação, no formato postgresql://USUARIO:SENHA@127.0.0.1:5432/vitanex. Codifique caracteres reservados na URI. |
| API_TOKEN | Segredo aleatório com pelo menos 32 caracteres, exclusivo do servidor. Gere localmente com `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. |
| CORS_ORIGINS | Origens exatas separadas por vírgula, com protocolo e sem barra final. Localmente use http://localhost:5173. |
| PORT | Porta local da API, padrão 3000. |

Na raiz, execute `npm run dev`. Encerre antes outros servidores do mesmo projeto. Os comandos individuais são `npm run frontend`, `npm run backend` e `npm run build`. O teste de disponibilidade do banco é `Invoke-RestMethod http://127.0.0.1:3000/api/health`.

## Contrato HTTP

O prefixo é `/api`. Todas as coleções aceitam GET na coleção (lista ordenada por id) e GET em `/{recurso}/{id}` (objeto). IDs são inteiros positivos. GET / confirma o processo local e GET /api/health consulta o banco. OPTIONS atende ao preflight CORS.

| Recurso | Leitura | Escrita e campos |
|---|---|---|
| unidades | Pública | nome, municipio, tipo (UBS, CAPS, UPA ou Hospital) |
| especialidades | Pública | nome |
| servicos | Pública | unidade_id, especialidade_id |
| medicamentos | Pública | nome |
| estoque | Pública | unidade_id, medicamento_id, quantidade inteira não negativa |
| conteudos | Pública | Somente leitura |
| perfis, agendamentos, filas, movimentacoes, notificacoes, diario | Restrita | Somente leitura |

Para os cinco recursos editáveis, POST na coleção exige todos os campos. PATCH no item exige pelo menos um campo. DELETE no item remove um registro sem vínculos impeditivos. Nomes e municípios aceitam até 100 caracteres. Campos desconhecidos e IDs no corpo são recusados. Use JSON UTF-8 com até 8192 bytes.

Toda escrita e leitura restrita exige `Authorization: Bearer <API_TOKEN>`. O token técnico permite acesso a todos os registros fictícios. Use-o somente em ferramentas locais ou servidor confiável. Nunca o coloque no navegador, em variáveis VITE_ ou no código. CORS controla origens de navegador e não autentica usuários. Os fluxos de perfis, agendamentos e filas serão tratados nas etapas correspondentes.

## Exemplos

Em um banco recém-populado, `GET /api/unidades/1` retorna HTTP 200.

```json
{"id":1,"nome":"UBS Aurora","municipio":"Vila Exemplo","tipo":"UBS"}
```

Exemplo de escrita com token técnico e cabeçalho Content-Type application/json.

```http
POST /api/medicamentos
Authorization: Bearer <API_TOKEN>
Content-Type: application/json

{"nome":"Medicamento fictício C"}
```

Resposta de exemplo com HTTP 201 e Location /api/medicamentos/3.

```json
{"id":3,"nome":"Medicamento fictício C"}
```

Com os mesmos cabeçalhos, `PATCH /api/medicamentos/3` com `{"nome":"Demo C"}` retorna HTTP 200 e `{"id":3,"nome":"Demo C"}`. DELETE no mesmo endereço retorna 204 sem corpo. Use o id efetivamente recebido.

Um PATCH em estoque com quantidade negativa retorna 400 e `{"error":"Dados inválidos"}`. Outros códigos incluem 401 para token ausente ou incorreto, 403 para origem recusada, 404 para recurso ausente, 405 para método indisponível, 409 para conflito de unicidade ou vínculo, 413 para corpo grande, 415 para formato incorreto, 500 para erro interno e 503 para serviço ou configuração indisponível.

## Testes

`npm --prefix backend test` verifica as validações HTTP. Para executar também o CRUD, defina TEST_DATABASE_URL no ambiente do terminal apontando exclusivamente para uma segunda base descartável com schema e seed. A suíte cria, altera e remove registros de teste. Sem a variável, o teste de integração é pulado.

## Preparação para publicação

Use a pasta backend como raiz do projeto Vercel. A entrada api/index.js usa o mesmo handler local sem abrir porta. A configuração vercel.json direciona os caminhos da API à função. Configure DATABASE_URL com a conexão agrupada do Neon via integração da Vercel e TLS com verificação de certificado (sslmode=verify-full). Use credenciais de migração separadas para aplicar os arquivos SQL em ordem. Para a aplicação, conceda somente leitura nas tabelas necessárias, escritas nos cinco cadastros editáveis e uso das sequências correspondentes.

Defina API_TOKEN e CORS_ORIGINS no ambiente da função. Informe a origem HTTPS real do site na HostGator. Não publique o .env. O build do front-end fica em frontend/dist. Antes da publicação final, valide a reescrita de rotas, GET /api/health e preflight a partir da origem hospedada. Nenhum provisionamento é feito pelos scripts locais.
