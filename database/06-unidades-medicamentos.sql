BEGIN;
DO $check$
BEGIN
  IF current_database() <> 'vitanex' THEN RAISE EXCEPTION 'Banco incorreto'; END IF;
END $check$;

-- Exemplo de estoque baixo na segunda cidade fictícia.
INSERT INTO estoque (unidade_id, medicamento_id, quantidade)
SELECT u.id, m.id, 3 FROM unidades u CROSS JOIN medicamentos m
WHERE u.id=4 AND u.nome='Hospital Demo' AND m.id=1 AND m.nome='Medicamento fictício A'
ON CONFLICT (unidade_id, medicamento_id) DO NOTHING;
COMMIT;
