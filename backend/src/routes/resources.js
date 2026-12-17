const id = value => Number.isInteger(value) && value > 0 && value <= 2147483647
const text = value => typeof value === 'string' && value.trim() && value.length <= 100 && !/[\x00-\x1f]/.test(value)
const oneOf = (...values) => value => values.includes(value)
const quantity = value => value === 0 || id(value)

const resources = new Map([
  ['perfis', { private: true }],
  ['unidades', { fields: { nome: text, municipio: text, tipo: oneOf('UBS', 'CAPS', 'UPA', 'Hospital') } }],
  ['especialidades', { fields: { nome: text } }],
  ['servicos', { fields: { unidade_id: id, especialidade_id: id } }],
  ['medicamentos', { fields: { nome: text } }],
  ['estoque', { fields: { unidade_id: id, medicamento_id: id, quantidade: quantity } }],
  ['agendamentos', { private: true }],
  ['filas', { private: true }],
  ['movimentacoes', { private: true }],
  ['notificacoes', { private: true }],
  ['diario', { private: true }],
  ['conteudos', {}],
])

function fail(status) {
  throw Object.assign(new Error(), { status })
}

function validate(fields, data, partial) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) fail(400)
  const keys = Object.keys(data)
  if (!keys.length || (!partial && keys.length !== Object.keys(fields).length)) fail(400)
  for (const key of keys) {
    if (!Object.hasOwn(fields, key) || !fields[key](data[key])) fail(400)
    if (typeof data[key] === 'string') data[key] = data[key].trim()
  }
  return keys
}

// A tabela vem do Map e as colunas passam pela lista fechada acima.
function statement(table, method, item, data) {
  const resource = resources.get(table)
  if (!resource) fail(404)
  if (method === 'GET') {
    return item
      ? [`SELECT * FROM ${table} WHERE id = $1`, [item]]
      : [`SELECT * FROM ${table} ORDER BY id`, []]
  }
  if (method === 'DELETE') return [`DELETE FROM ${table} WHERE id = $1 RETURNING id`, [item]]
  const keys = validate(resource.fields, data, method === 'PATCH')
  const values = keys.map(key => data[key])
  const params = keys.map((_, index) => '$' + (index + 1))
  if (method === 'POST') {
    return [`INSERT INTO ${table} (${keys}) VALUES (${params}) RETURNING *`, values]
  }
  const assignments = keys.map((key, i) => key + ' = ' + params[i])
  return [`UPDATE ${table} SET ${assignments} WHERE id = $${keys.length + 1} RETURNING *`, [...values, item]]
}

module.exports = { resources, statement, fail, id }
