-- Aplicar uma vez, após 04-autenticacao.sql.
BEGIN;
DO $check$
BEGIN
  IF current_database() <> 'vitanex' THEN RAISE EXCEPTION 'Banco incorreto'; END IF;
END $check$;

-- Cada serviço já representa uma combinação de unidade e especialidade.
CREATE TABLE agenda_servicos (
  servico_id integer PRIMARY KEY REFERENCES servicos,
  tipo text NOT NULL CHECK (tipo IN ('consulta','exame')),
  exige boolean NOT NULL,
  individual boolean NOT NULL DEFAULT false
);
INSERT INTO agenda_servicos VALUES
  (1,'consulta',false,false), (2,'consulta',true,true),
  (3,'consulta',false,false), (4,'exame',true,false);

CREATE TABLE autorizacoes (
  perfil_id integer REFERENCES perfis,
  servico_id integer REFERENCES agenda_servicos,
  PRIMARY KEY (perfil_id,servico_id)
);
CREATE TABLE vagas (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  servico_id integer NOT NULL REFERENCES agenda_servicos,
  inicio timestamptz NOT NULL,
  cenario_id integer REFERENCES perfis,
  UNIQUE NULLS NOT DISTINCT (servico_id,inicio,cenario_id),
  UNIQUE (id,servico_id,inicio)
);
ALTER TABLE filas ADD COLUMN cenario_id integer REFERENCES perfis;
CREATE INDEX ordem_fila ON filas(servico_id,cenario_id,entrada,id) WHERE status='aguardando';
ALTER TABLE movimentacoes ADD COLUMN posicao integer CHECK (posicao > 0);
CREATE INDEX historico_fila ON movimentacoes(fila_id,id);
ALTER TABLE agendamentos
  ADD COLUMN vaga_id integer,
  ADD COLUMN fila_id integer UNIQUE REFERENCES filas,
  ADD COLUMN origem_id integer UNIQUE REFERENCES agendamentos,
  ADD FOREIGN KEY (vaga_id,servico_id,inicio) REFERENCES vagas(id,servico_id,inicio);
CREATE UNIQUE INDEX vaga_ocupada ON agendamentos(vaga_id) WHERE status <> 'cancelado';

CREATE VIEW posicoes_fila AS
  SELECT f.*, (row_number() OVER (
    PARTITION BY servico_id,cenario_id ORDER BY entrada,id
  ))::integer AS posicao
  FROM filas f WHERE status='aguardando';

-- Agenda fictícia de quatro semanas, horários de Brasília.
INSERT INTO vagas(servico_id,inicio)
SELECT servico_id, ((current_timestamp AT TIME ZONE 'America/Sao_Paulo')::date
       + dia + make_time(hora,0,0)) AT TIME ZONE 'America/Sao_Paulo'
FROM agenda_servicos CROSS JOIN generate_series(1,28) dia
CROSS JOIN (VALUES (9),(11),(14),(16)) horas(hora)
WHERE servico_id IN (1,4);

-- Cenário reservado a cada conta, com uma pessoa fictícia à frente.
CREATE FUNCTION iniciar_filas(cid integer) RETURNS void LANGUAGE plpgsql AS $seed$
DECLARE anterior integer;
BEGIN
  INSERT INTO perfis(nome) VALUES ('Participante fictício') RETURNING id INTO anterior;
  INSERT INTO autorizacoes VALUES (cid,2),(cid,4),(anterior,2);
  WITH novas AS (
    INSERT INTO filas(perfil_id,servico_id,cenario_id,entrada)
    VALUES (anterior,2,cid,now() - interval '1 second'), (cid,2,cid,now())
    RETURNING id,perfil_id
  )
  INSERT INTO movimentacoes(fila_id,descricao,posicao)
  SELECT id,'Entrada na fila',CASE WHEN perfil_id=cid THEN 2 ELSE 1 END FROM novas;
END $seed$;
REVOKE ALL ON FUNCTION iniciar_filas(integer) FROM PUBLIC;
DO $existing$
DECLARE cid integer;
BEGIN
  FOR cid IN SELECT id FROM perfis WHERE usuario IS NOT NULL AND tipo='cidadao'
  LOOP PERFORM iniciar_filas(cid); END LOOP;
END $existing$;

GRANT SELECT ON agenda_servicos,autorizacoes,vagas,posicoes_fila TO vitanex_app;
GRANT INSERT (servico_id,inicio,cenario_id) ON vagas TO vitanex_app;
GRANT INSERT (perfil_id,servico_id) ON autorizacoes TO vitanex_app;
GRANT INSERT (perfil_id,servico_id,cenario_id,entrada), UPDATE (status) ON filas TO vitanex_app;
GRANT INSERT (fila_id,descricao,posicao) ON movimentacoes TO vitanex_app;
GRANT INSERT (vaga_id,fila_id,origem_id) ON agendamentos TO vitanex_app;
GRANT EXECUTE ON FUNCTION iniciar_filas(integer) TO vitanex_app;
COMMIT;
