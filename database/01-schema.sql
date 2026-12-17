BEGIN;

CREATE TABLE perfis (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome varchar(100) NOT NULL CHECK (btrim(nome) <> ''),
  tipo text NOT NULL CHECK (tipo IN ('cidadao','administrador'))
);

CREATE TABLE unidades (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome varchar(100) NOT NULL CHECK (btrim(nome) <> ''),
  municipio varchar(100) NOT NULL CHECK (btrim(municipio) <> ''),
  tipo text NOT NULL CHECK (tipo IN ('UBS','CAPS','UPA','Hospital')),
  UNIQUE (nome, municipio)
);

CREATE TABLE especialidades (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome varchar(100) UNIQUE NOT NULL CHECK (btrim(nome) <> '')
);

CREATE TABLE servicos (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  unidade_id integer NOT NULL REFERENCES unidades,
  especialidade_id integer NOT NULL REFERENCES especialidades,
  UNIQUE (unidade_id, especialidade_id)
);

CREATE TABLE medicamentos (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  nome varchar(100) UNIQUE NOT NULL CHECK (btrim(nome) <> '')
);

CREATE TABLE estoque (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  unidade_id integer NOT NULL REFERENCES unidades,
  medicamento_id integer NOT NULL REFERENCES medicamentos,
  quantidade integer NOT NULL CHECK (quantidade >= 0),
  UNIQUE (unidade_id, medicamento_id)
);

CREATE TABLE agendamentos (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  perfil_id integer NOT NULL REFERENCES perfis,
  servico_id integer NOT NULL REFERENCES servicos,
  tipo text NOT NULL CHECK (tipo IN ('consulta','exame')),
  inicio timestamptz NOT NULL,
  status text NOT NULL DEFAULT 'agendado'
    CHECK (status IN ('agendado','confirmado','cancelado','realizado'))
);
CREATE UNIQUE INDEX horario_ativo ON agendamentos (perfil_id,inicio) WHERE status <> 'cancelado';

CREATE TABLE filas (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  perfil_id integer NOT NULL REFERENCES perfis,
  servico_id integer NOT NULL REFERENCES servicos,
  entrada timestamptz NOT NULL DEFAULT now(),
  status text NOT NULL DEFAULT 'aguardando' CHECK (status IN ('aguardando','atendido','cancelado'))
);
CREATE UNIQUE INDEX fila_ativa ON filas (perfil_id,servico_id) WHERE status = 'aguardando';

CREATE TABLE movimentacoes (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  fila_id integer NOT NULL REFERENCES filas,
  descricao varchar(250) NOT NULL,
  criado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE notificacoes (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  perfil_id integer NOT NULL REFERENCES perfis,
  mensagem varchar(250) NOT NULL,
  lida boolean NOT NULL DEFAULT false,
  criado_em timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE diario (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  perfil_id integer NOT NULL REFERENCES perfis,
  emocao varchar(50) NOT NULL,
  dia date NOT NULL,
  UNIQUE (perfil_id,dia)
);

CREATE TABLE conteudos (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  categoria text NOT NULL CHECK (categoria IN ('saude-mental','diversidade')),
  titulo varchar(120) NOT NULL,
  texto text NOT NULL
);

COMMIT;
