const getPool = require('../database/pool')
const id = value => Number.isInteger(value) && value > 0 && value <= 2147483647

const resources = new Set(['unidades', 'especialidades', 'servicos', 'medicamentos', 'estoque', 'conteudos'])

function fail(status) {
  throw Object.assign(new Error(), { status })
}

async function readCatalog(table, item) {
  if (!resources.has(table)) fail(404)
  const { rows } = item
    ? await getPool().query(`SELECT * FROM ${table} WHERE id = $1`, [item])
    : await getPool().query(`SELECT * FROM ${table} ORDER BY id`)
  if (item && !rows.length) fail(404)
  return item ? rows[0] : rows
}

module.exports = { resources, readCatalog, fail, id }
