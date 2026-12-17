let pool

function getPool() {
  if (!process.env.DATABASE_URL) throw Object.assign(new Error(), { status: 503 })
  if (!pool) {
    const { Pool } = require('pg')
    pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 4,
      idleTimeoutMillis: 10000,
      connectionTimeoutMillis: 5000,
      query_timeout: 10000,
    })
    pool.on('error', () => console.error('Conexão ociosa interrompida'))
  }
  return pool
}

module.exports = getPool
