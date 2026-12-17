-- Executar uma vez como proprietário após a migração 03.
BEGIN;

DO $portal$
BEGIN
  IF current_database() <> 'vitanex' THEN
    RAISE EXCEPTION 'Esta migração é exclusiva de vitanex';
  END IF;
END $portal$;

-- Os perfis originais continuam sem login.
ALTER TABLE perfis
  ALTER COLUMN tipo SET DEFAULT 'cidadao',
  ADD COLUMN municipio varchar(100),
  ADD COLUMN usuario varchar(32) UNIQUE CHECK (usuario ~ '^[a-z0-9_]{3,32}$'),
  ADD COLUMN senha_hash text,
  ADD COLUMN temporario boolean NOT NULL DEFAULT false,
  ADD CONSTRAINT conta_cidada CHECK (
    (usuario IS NULL AND senha_hash IS NULL AND NOT temporario)
    OR (tipo = 'cidadao' AND usuario IS NOT NULL AND municipio IS NOT NULL
        AND temporario = (senha_hash IS NULL))
  );

CREATE TABLE sessoes (
  resumo char(64) PRIMARY KEY,
  perfil_id integer NOT NULL REFERENCES perfis(id),
  expira_em timestamptz NOT NULL
);
CREATE INDEX sessoes_perfil ON sessoes(perfil_id);
CREATE INDEX sessoes_validade ON sessoes(expira_em);

CREATE TABLE tentativas_login (
  chave char(64) PRIMARY KEY,
  total integer NOT NULL CHECK (total > 0),
  ate timestamptz NOT NULL
);
CREATE INDEX tentativas_validade ON tentativas_login(ate);

GRANT INSERT (nome, usuario, municipio, senha_hash, temporario),
      UPDATE (nome, usuario, municipio, senha_hash) ON perfis TO vitanex_app;
GRANT INSERT (perfil_id, servico_id, tipo, inicio, status) ON agendamentos TO vitanex_app;
GRANT SELECT, INSERT, DELETE ON sessoes TO vitanex_app;
GRANT SELECT, INSERT, DELETE, UPDATE (total, ate) ON tentativas_login TO vitanex_app;

COMMIT;
