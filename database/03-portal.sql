-- Executar no banco demonstrativo após 01-schema e 02-seed como proprietário.
BEGIN;

DO $portal$
BEGIN
  IF current_database() <> 'vitanex' THEN
    RAISE EXCEPTION 'Este script é exclusivo do banco vitanex';
  END IF;
END $portal$;

-- O portal apenas consulta os catálogos.
REVOKE INSERT, UPDATE, DELETE ON unidades, especialidades, servicos, medicamentos, estoque FROM vitanex_app;
REVOKE USAGE ON SEQUENCE unidades_id_seq, especialidades_id_seq, servicos_id_seq,
  medicamentos_id_seq, estoque_id_seq FROM vitanex_app;

GRANT UPDATE (status) ON agendamentos TO vitanex_app;
GRANT INSERT (perfil_id, mensagem), UPDATE (lida) ON notificacoes TO vitanex_app;

-- Complementar o primeiro perfil do seed sem alterar os agendamentos existentes.
INSERT INTO agendamentos (perfil_id, servico_id, tipo, inicio, status)
SELECT p.id, exemplo.servico, exemplo.tipo,
       ((CURRENT_DATE + exemplo.dias) + exemplo.hora) AT TIME ZONE 'America/Sao_Paulo',
       exemplo.status
FROM perfis p
CROSS JOIN (VALUES
  (4, 'exame',   3, TIME '09:30', 'agendado'),
  (2, 'consulta', 10, TIME '14:00', 'confirmado'),
  (4, 'exame', -14, TIME '11:00', 'realizado'),
  (1, 'consulta', -30, TIME '08:00', 'realizado')
) AS exemplo(servico, tipo, dias, hora, status)
WHERE p.id = 1 AND p.tipo = 'cidadao'
  AND NOT EXISTS (SELECT 1 FROM agendamentos WHERE perfil_id = p.id AND tipo = 'exame');

COMMIT;
