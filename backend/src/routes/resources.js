const getPool = require('../database/pool')
const id = value => Number.isInteger(value) && value > 0 && value <= 2147483647

const resources = new Set(['unidades', 'especialidades', 'servicos', 'medicamentos', 'estoque', 'conteudos'])

function fail(status) {
  throw Object.assign(new Error(), { status })
}

const catalogs = {
  unidades: `
    SELECT u.*, COALESCE((
      SELECT json_agg(json_build_object('id',s.id,'especialidade',e.nome,
        'tipo',a.tipo,'exige',a.exige) ORDER BY e.nome)
      FROM servicos s JOIN especialidades e ON e.id=s.especialidade_id
      LEFT JOIN agenda_servicos a ON a.servico_id=s.id WHERE s.unidade_id=u.id
    ), '[]') AS servicos FROM unidades u`,
  medicamentos: `
    SELECT m.*, COALESCE((
      SELECT json_agg(json_build_object('unidade',u.nome,'municipio',u.municipio,
        'situacao',CASE WHEN e.quantidade=0 THEN 'Indisponível'
          WHEN e.quantidade<=5 THEN 'Estoque baixo' ELSE 'Disponível' END) ORDER BY u.nome)
      FROM estoque e JOIN unidades u ON u.id=e.unidade_id WHERE e.medicamento_id=m.id
    ), '[]') AS locais FROM medicamentos m`,
}

async function readCatalog(table, item) {
  if (!resources.has(table)) fail(404)
  const sql = catalogs[table] ?? 'SELECT * FROM ' + table
  const { rows } = await getPool().query(sql + (item ? ' WHERE id = $1' : ' ORDER BY id'), item ? [item] : [])
  if (item && !rows.length) fail(404)
  return item ? rows[0] : rows
}

module.exports = { resources, readCatalog, fail, id }
