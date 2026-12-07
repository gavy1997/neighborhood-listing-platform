import pg from 'pg'
import { createApp } from './app.js'
import { startOptionalSync } from './sync.js'

const { DATABASE_URL, FRONTEND_URL, ADMIN_API_KEY, RESO_API_BASE_URL, RESO_ACCESS_TOKEN } = process.env
if (!DATABASE_URL || !FRONTEND_URL) throw new Error('DATABASE_URL and FRONTEND_URL are required.')
if (RESO_API_BASE_URL && !ADMIN_API_KEY) throw new Error('Set ADMIN_API_KEY when the sync worker is enabled.')
const pool = new pg.Pool({ connectionString: DATABASE_URL, connectionTimeoutMillis: 1_500, query_timeout: 2_500 })
pool.on('error', () => console.error('An idle database connection closed unexpectedly.'))

const sync = RESO_API_BASE_URL && ADMIN_API_KEY ? startOptionalSync({
  endpoint: RESO_API_BASE_URL, host: process.env.REDIS_HOST ?? '127.0.0.1',
  port: Number(process.env.REDIS_PORT ?? '6379'), token: RESO_ACCESS_TOKEN,
}) : undefined
const app = createApp({
  pool, allowedOrigin: new URL(FRONTEND_URL).origin, adminKey: ADMIN_API_KEY,
  enqueueSync: sync?.enqueue, trustProxy: process.env.TRUST_PROXY === '1' ? 1 : undefined,
})
const port = Number(process.env.PORT ?? '5000')
const server = app.listen(port, process.env.BIND_HOST ?? '127.0.0.1', () => console.log(`API listening on port ${port}`))
const shutdown = () => server.close(async () => {
  await sync?.close()
  await pool.end()
})
process.once('SIGTERM', shutdown)
process.once('SIGINT', shutdown)
