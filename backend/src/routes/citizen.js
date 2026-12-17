const getPool = require('../database/pool')
const { fail, id } = require('./resources')

const { current } = require('../services/session')

async function summary(profile) {
  const { rows } = await getPool().query(`
    SELECT p.nome,
      COALESCE((
        SELECT json_agg(a ORDER BY a.inicio, a.id) FROM (
          SELECT ag.id, ag.tipo, ag.inicio, ag.status, e.nome AS especialidade,
                 u.nome AS unidade, u.municipio,
                 ag.inicio > now() AND ag.status IN ('agendado','confirmado') AS futuro
          FROM agendamentos ag
          JOIN servicos s ON s.id = ag.servico_id
          JOIN especialidades e ON e.id = s.especialidade_id
          JOIN unidades u ON u.id = s.unidade_id
          WHERE ag.perfil_id = p.id
        ) a
      ), '[]') AS agendamentos,
      COALESCE((
        SELECT json_agg(n ORDER BY n.criado_em DESC, n.id DESC) FROM (
          SELECT id, mensagem, lida, criado_em FROM notificacoes WHERE perfil_id = p.id
        ) n
      ), '[]') AS notificacoes
    FROM perfis p WHERE p.id = $1 AND p.tipo = 'cidadao'
  `, [profile.id])
  if (!rows.length) fail(404)
  const { usuario, municipio, temporario, expira_em } = profile
  return { ...rows[0], usuario, municipio, temporario, expira_em }
}

async function changeAppointment(profileId, item, action) {
  const status = action === 'confirmar' ? 'confirmado' : 'cancelado'
  // Uma instrução atômica garante que só a transição vencedora gere uma notificação.
  const { rows } = await getPool().query(`
    WITH alterado AS (
      UPDATE agendamentos a SET status = $3
      FROM perfis p
      WHERE a.id = $1 AND a.perfil_id = $2 AND p.id = a.perfil_id AND p.tipo = 'cidadao'
        AND a.inicio > clock_timestamp()
        AND (a.status = 'agendado' OR (a.status = 'confirmado' AND $3 = 'cancelado'))
      RETURNING a.perfil_id, a.tipo, a.inicio, a.status
    ), aviso AS (
      INSERT INTO notificacoes (perfil_id, mensagem)
      SELECT perfil_id, CASE WHEN status = 'confirmado' THEN 'Presença confirmada' ELSE 'Cancelamento registrado' END
             || ' · ' || tipo || ' de ' || to_char(inicio AT TIME ZONE 'America/Sao_Paulo', 'DD/MM/YYYY "às" HH24:MI')
      FROM alterado RETURNING id
    )
    SELECT EXISTS (SELECT FROM aviso) AS atualizado,
           EXISTS (SELECT FROM agendamentos WHERE id = $1 AND perfil_id = $2) AS proprio
  `, [item, profileId, status])
  if (!rows[0].proprio) fail(404)
  if (!rows[0].atualizado) fail(409)
  return { status }
}

async function readNotification(profileId, item) {
  const { rowCount } = await getPool().query(`
    UPDATE notificacoes n SET lida = true FROM perfis p
    WHERE n.id = $1 AND n.perfil_id = $2 AND p.id = n.perfil_id AND p.tipo = 'cidadao'
  `, [item, profileId])
  if (!rowCount) fail(404)
  return { lida: true }
}

module.exports = async function citizen(req, res, path, body) {
  if (req.url.includes('?')) fail(400)
  if (path === '/api/cidadao') {
    res.setHeader('Allow', 'GET, OPTIONS')
    if (req.method !== 'GET') fail(405)
    return summary(await current(req))
  }
  const appointment = /^\/api\/cidadao\/agendamentos\/([^/]+)\/(confirmar|cancelar)$/.exec(path)
  const notice = /^\/api\/cidadao\/notificacoes\/([^/]+)\/ler$/.exec(path)
  if (!appointment && !notice) fail(404)
  res.setHeader('Allow', 'PATCH, OPTIONS')
  if (req.method !== 'PATCH') fail(405)
  const raw = (appointment || notice)[1]
  if (!/^[1-9]\d*$/.test(raw) || !id(Number(raw))) fail(400)
  const data = await body(req)
  if (!data || typeof data !== 'object' || Array.isArray(data) || Object.keys(data).length) fail(400)
  const profile = await current(req)
  return appointment ? changeAppointment(profile.id, Number(raw), appointment[2]) : readNotification(profile.id, Number(raw))
}
