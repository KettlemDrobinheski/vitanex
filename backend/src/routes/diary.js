const getPool = require('../database/pool')
const { current } = require('../services/session')
const { fail } = require('./resources')

const emotions = ['Feliz', 'Tranquilo', 'Animado', 'Neutro', 'Triste', 'Ansioso', 'Cansado', 'Irritado']
const brasilia = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Sao_Paulo' })

module.exports = async function diary(req, res, path, body) {
  const day = path.slice('/api/cidadao/diario/'.length)
  const list = path === '/api/cidadao/diario'
  const methods = list ? ['GET'] : ['POST', 'PATCH', 'DELETE']
  res.setHeader('Allow', [...methods, 'OPTIONS'].join(', '))
  if (!methods.includes(req.method)) fail(405)
  const { id } = await current(req)
  const today = brasilia.format(new Date())
  if (list) {
    const { rows } = await getPool().query(
      'SELECT dia::text AS dia, emocao FROM diario WHERE perfil_id=$1 ORDER BY diario.dia DESC', [id])
    return { hoje: today, emocoes: emotions, registros: rows }
  }
  if (!/^[1-9]\d{3}-\d{2}-\d{2}$/.test(day) || day > today ||
      !Number.isFinite(Date.parse(day)) || new Date(day).toISOString().slice(0, 10) !== day) fail(400)

  const data = await body(req)
  const remove = req.method === 'DELETE'
  if (!data || typeof data !== 'object' || Array.isArray(data) ||
      Object.keys(data).length !== (remove ? 0 : 1) || (!remove && !emotions.includes(data.emocao))) fail(400)

  const statements = {
    POST: 'INSERT INTO diario(perfil_id,dia,emocao) VALUES ($1,$2,$3) ON CONFLICT (perfil_id,dia) DO NOTHING',
    PATCH: 'UPDATE diario SET emocao=$3 WHERE perfil_id=$1 AND dia=$2',
    DELETE: 'DELETE FROM diario WHERE perfil_id=$1 AND dia=$2',
  }
  const { rowCount } = await getPool().query(statements[req.method], remove ? [id, day] : [id, day, data.emocao])
  if (!rowCount) fail(req.method === 'POST' ? 409 : 404)
  return { dia: day, emocao: remove ? null : data.emocao }
}
