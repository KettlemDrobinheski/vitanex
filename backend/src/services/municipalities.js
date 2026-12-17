const { fail } = require('../routes/resources')

const states = new Set('AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' '))

module.exports = async function municipalities(state) {
  if (!states.has(state)) fail(400)
  try {
    const response = await fetch('https://servicodados.ibge.gov.br/api/v1/localidades/estados/' + state + '/municipios', {
      signal: AbortSignal.timeout(4500), redirect: 'error',
    })
    if (!response.ok) fail(503)
    const cities = await response.json()
    if (!Array.isArray(cities) || !cities.length ||
        cities.some(city => !Number.isInteger(city?.id) || typeof city.nome !== 'string' || !city.nome.trim())) fail(503)
    return cities.map(({ id, nome }) => ({ id, nome })).sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
  } catch {
    fail(503)
  }
}
