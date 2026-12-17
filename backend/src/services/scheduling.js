const transaction = require('../database/transaction')
const { fail } = require('../routes/resources')

// A mesma regra de disponibilidade alimenta a tela e a gravação.
const availability = `
  SELECT s.id, e.nome AS especialidade, u.nome AS unidade, c.tipo, c.exige,
    NOT c.exige OR EXISTS (SELECT FROM autorizacoes WHERE perfil_id=$1 AND servico_id=s.id) AS autorizado,
    EXISTS (SELECT FROM agendamentos WHERE perfil_id=$1 AND servico_id=s.id
      AND vaga_id IS NOT NULL AND inicio>now() AND status IN ('agendado','confirmado')) AS reservado,
    EXISTS (SELECT FROM filas WHERE perfil_id=$1 AND servico_id=s.id AND status='aguardando') AS aguardando,
    COALESCE((
      SELECT json_agg(json_build_object('id',v.id,'inicio',v.inicio) ORDER BY v.inicio)
      FROM vagas v WHERE v.servico_id=s.id AND v.inicio > clock_timestamp()
        AND (v.cenario_id IS NULL OR v.cenario_id=$1)
        AND NOT EXISTS (SELECT FROM agendamentos a WHERE a.status <> 'cancelado'
          AND (a.vaga_id=v.id OR (a.perfil_id=$1 AND a.inicio=v.inicio)))
    ),'[]') AS vagas
  FROM agenda_servicos c JOIN servicos s ON s.id=c.servico_id
  JOIN especialidades e ON e.id=s.especialidade_id JOIN unidades u ON u.id=s.unidade_id
`

const queues = `
  SELECT f.id, f.entrada, f.status, e.nome AS especialidade, u.nome AS unidade,
    c.tipo, p.posicao, f.cenario_id=$1 AS individual, a.id AS agendamento,
    a.origem_id IS NOT NULL AS reaproveitada,
    (SELECT json_agg(json_build_object('data',m.criado_em,'descricao',m.descricao,
      'posicao',m.posicao) ORDER BY m.id) FROM movimentacoes m WHERE m.fila_id=f.id) AS eventos
  FROM filas f JOIN servicos s ON s.id=f.servico_id
  JOIN agenda_servicos c ON c.servico_id=s.id
  JOIN especialidades e ON e.id=s.especialidade_id JOIN unidades u ON u.id=s.unidade_id
  LEFT JOIN posicoes_fila p ON p.id=f.id
  LEFT JOIN agendamentos a ON a.fila_id=f.id
  WHERE f.perfil_id=$1
`

// Serializa apenas as escritas da agenda demonstrativa, inclusive entre instâncias da API.
function schedule(work) {
  return transaction(async client => {
    await client.query('SELECT pg_advisory_xact_lock(605, 1)')
    return work(client)
  })
}

async function reserve(client, citizen, slot, queue = null, origin = null) {
  const { rowCount } = await client.query(`
    INSERT INTO agendamentos(perfil_id,servico_id,tipo,inicio,vaga_id,fila_id,origem_id)
    SELECT $1,v.servico_id,c.tipo,v.inicio,v.id,$3,$4
    FROM vagas v JOIN agenda_servicos c USING(servico_id)
    WHERE v.id=$2 AND v.inicio>clock_timestamp()
  `, [citizen, slot, queue, origin])
  if (!rowCount) fail(409)
  await client.query(`
    INSERT INTO notificacoes(perfil_id,mensagem)
    SELECT $1,$3::text || e.nome || ' · ' ||
      to_char(v.inicio AT TIME ZONE 'America/Sao_Paulo','DD/MM/YYYY "às" HH24:MI')
    FROM vagas v JOIN servicos s ON s.id=v.servico_id
    JOIN especialidades e ON e.id=s.especialidade_id WHERE v.id=$2
  `, [citizen, slot, origin ? 'Vaga reaproveitada · ' : 'Agendamento realizado · '])
  return { status: 'agendado' }
}

async function requestService(client, citizen, service, slot) {
  const { rows: [item] } = await client.query(availability + ' WHERE s.id=$2', [citizen, service])
  if (!item) fail(404)
  if (!item.autorizado) fail(403)
  if (item.aguardando || item.reservado) fail(409)
  if (slot) {
    if (!item.vagas.some(v => v.id === slot)) fail(409)
    return reserve(client, citizen, slot)
  }
  if (item.vagas.length) fail(409)
  const { rows: [entry] } = await client.query(`
    INSERT INTO filas(perfil_id,servico_id,cenario_id,entrada)
    SELECT $1,$2,CASE WHEN individual THEN $1::integer END,clock_timestamp()
    FROM agenda_servicos WHERE servico_id=$2 RETURNING id
  `, [citizen, service])
  await client.query(`
    INSERT INTO movimentacoes(fila_id,descricao,posicao)
    SELECT id,'Entrada na fila',posicao FROM posicoes_fila WHERE id=$1
  `, [entry.id])
  await client.query("INSERT INTO notificacoes(perfil_id,mensagem) VALUES ($1,'Entrada na fila registrada.')", [citizen])
  return { status: 'aguardando' }
}

async function reuse(client, origin) {
  // Horários do seed anterior à agenda online também podem ser liberados.
  await client.query(`
    INSERT INTO vagas(servico_id,inicio)
    SELECT servico_id,inicio FROM agendamentos WHERE id=$1 AND vaga_id IS NULL AND status='cancelado'
    ON CONFLICT DO NOTHING
  `, [origin])
  const { rows: [winner] } = await client.query(`
    SELECT p.id,p.perfil_id,p.posicao,v.id AS vaga
    FROM agendamentos a JOIN agenda_servicos c ON c.servico_id=a.servico_id AND c.tipo=a.tipo
    JOIN vagas v ON v.servico_id=a.servico_id AND v.inicio=a.inicio
      AND (v.id=a.vaga_id OR (a.vaga_id IS NULL AND v.cenario_id IS NULL))
    JOIN posicoes_fila p ON p.servico_id=v.servico_id AND p.cenario_id IS NOT DISTINCT FROM v.cenario_id
    WHERE a.id=$1 AND a.status='cancelado' AND v.inicio>clock_timestamp() AND p.perfil_id<>a.perfil_id
      AND (NOT c.exige OR EXISTS (SELECT FROM autorizacoes WHERE perfil_id=p.perfil_id AND servico_id=p.servico_id))
      AND NOT EXISTS (SELECT FROM agendamentos b WHERE b.origem_id=a.id OR
        (b.status<>'cancelado' AND (b.vaga_id=v.id OR (b.perfil_id=p.perfil_id AND (b.inicio=v.inicio OR
          (b.servico_id=v.servico_id AND b.vaga_id IS NOT NULL AND b.inicio>now()))))))
    ORDER BY p.posicao LIMIT 1
  `, [origin])
  if (!winner) return
  await reserve(client, winner.perfil_id, winner.vaga, winner.id, origin)
  await client.query(`
    INSERT INTO movimentacoes(fila_id,descricao,posicao)
    SELECT p.id,'Posição atualizada',p.posicao-1 FROM posicoes_fila p JOIN filas f
      ON f.servico_id=p.servico_id AND f.cenario_id IS NOT DISTINCT FROM p.cenario_id
    WHERE f.id=$1 AND p.posicao>$2
  `, [winner.id, winner.posicao])
  await client.query("UPDATE filas SET status='atendido' WHERE id=$1", [winner.id])
  await client.query(`
    INSERT INTO movimentacoes(fila_id,descricao) VALUES
      ($1,'Vaga disponível'),($1,'Vaga cancelada reaproveitada'),($1,'Agendamento realizado')
  `, [winner.id])
}

// Apenas a fila privada do cenário inicial aceita o cancelamento fictício.
// A posição esperada impede dois cliques de avançarem duas vezes.
async function simulate(client, citizen, queue, expected) {
  const { rows: [entry] } = await client.query(`
    SELECT f.servico_id,p.posicao FROM filas f LEFT JOIN posicoes_fila p ON p.id=f.id
    WHERE f.id=$1 AND f.perfil_id=$2 AND f.cenario_id=$2
  `, [queue, citizen])
  if (!entry) fail(404)
  if (entry.posicao !== expected) fail(409)
  const { rows: [source] } = await client.query(`
    WITH donor AS (INSERT INTO perfis(nome) VALUES ('Doador fictício') RETURNING id),
    slot AS (
      INSERT INTO vagas(servico_id,inicio,cenario_id)
      SELECT $1,t,$2 FROM generate_series(
        date_trunc('hour',now()) + interval '2 days', now() + interval '30 days',interval '1 hour'
      ) t WHERE extract(hour FROM t AT TIME ZONE 'America/Sao_Paulo') BETWEEN 8 AND 16
        AND NOT EXISTS (SELECT FROM vagas WHERE cenario_id=$2 AND inicio=t)
        AND NOT EXISTS (SELECT FROM agendamentos WHERE perfil_id=$2 AND inicio=t AND status<>'cancelado')
      ORDER BY t LIMIT 1 RETURNING *
    )
    INSERT INTO agendamentos(perfil_id,servico_id,tipo,inicio,vaga_id,status)
    SELECT donor.id,slot.servico_id,'consulta',slot.inicio,slot.id,'cancelado' FROM slot,donor RETURNING id
  `, [entry.servico_id, citizen])
  if (!source) fail(409)
  await reuse(client, source.id)
  return { status: 'processado' }
}

module.exports = { availability, queues, schedule, requestService, simulate, reuse }
