import { timingSafeEqual } from 'node:crypto'
import cors from 'cors'
import express, { type ErrorRequestHandler } from 'express'
import rateLimit from 'express-rate-limit'
import helmet from 'helmet'
import type { Pool } from 'pg'
import type { Property, Sponsor } from '../../shared/types.js'
import { parseFilters } from './filters.js'

interface AppOptions {
  pool: Pick<Pool, 'query'>
  allowedOrigin: string
  trustProxy?: number
  adminKey?: string
  enqueueSync?: () => Promise<string | undefined>
}

function keysMatch(actual: string | undefined, expected: string | undefined) {
  if (!actual || !expected) return false
  const actualBuffer = Buffer.from(actual)
  const expectedBuffer = Buffer.from(expected)
  return actualBuffer.length === expectedBuffer.length && timingSafeEqual(actualBuffer, expectedBuffer)
}

export function createApp({ pool, allowedOrigin, trustProxy, adminKey, enqueueSync }: AppOptions) {
  const app = express()
  if (trustProxy) app.set('trust proxy', trustProxy)
  app.disable('x-powered-by')
  app.use(helmet())
  app.use((req, res, next) => {
    const origin = req.get('Origin')
    if (origin && origin !== allowedOrigin) {
      res.status(403).json({ error: 'Origin is not permitted.' })
      return
    }
    next()
  })
  app.use(cors({ origin: allowedOrigin, methods: ['GET', 'POST'], allowedHeaders: ['Content-Type', 'Authorization'] }))
  app.use(express.json({ limit: '10kb' }))
  app.get('/health', async (_req, res) => {
    try {
      await pool.query('SELECT 1 FROM properties LIMIT 1')
      res.json({ status: 'healthy', database: 'connected' })
    } catch {
      res.status(503).json({ status: 'unavailable', database: 'disconnected' })
    }
  })
  app.use('/api', rateLimit({
    windowMs: 15 * 60_000, limit: 100, standardHeaders: 'draft-8', legacyHeaders: false,
    message: { error: 'Too many requests. Try again later.' },
  }))
  app.get('/api/properties', async (req, res) => {
    const filters = parseFilters(req.query)
    if (typeof filters === 'string') {
      res.status(400).json({ error: filters })
      return
    }
    try {
      const result = await pool.query<Property>(`
        SELECT id, title, json_build_object(
          'street', street, 'city', city, 'state', state, 'zipCode', zip_code
        ) AS address, price, bedrooms, bathrooms::float8,
          square_feet AS "squareFeet", image_url AS "imageUrl",
          image_alt AS "imageAlt", property_type AS "propertyType"
        FROM properties
        WHERE approved AND price >= $1 AND ($2 = 'all' OR property_type = $2)
        ORDER BY price, id LIMIT 50`,
      [filters.minPrice, filters.propertyType])
      res.json(result.rows)
    } catch {
      res.status(503).json({ error: 'Service temporarily unavailable.' })
    }
  })
  app.get('/api/sponsors', async (_req, res) => {
    try {
      const result = await pool.query<Sponsor>(`
        SELECT id, business_name AS "businessName", headline, target_url AS "targetUrl",
          cta_text AS "ctaText", logo_url AS "logoUrl", logo_alt AS "logoAlt"
        FROM sponsors WHERE starts_at <= now() AND ends_at > now()
        ORDER BY priority DESC, id LIMIT 1`)
      res.json(result.rows[0] ?? null)
    } catch {
      res.status(503).json({ error: 'Sponsor service temporarily unavailable.' })
    }
  })
  if (enqueueSync) {
    const adminLimiter = rateLimit({
      windowMs: 60 * 60_000, limit: 5, standardHeaders: 'draft-8', legacyHeaders: false,
      message: { error: 'Admin request limit reached.' },
    })
    app.post('/api/admin/trigger-sync', adminLimiter, async (req, res) => {
      if (!keysMatch(req.get('x-admin-api-key'), adminKey)) {
        res.status(401).json({ error: 'Unauthorized.' })
        return
      }
      const jobId = await enqueueSync()
      res.status(202).json({ message: 'Sync queued', jobId })
    })
  }
  const handleError: ErrorRequestHandler = (err, _req, res, next) => {
    if (res.headersSent) return next(err)
    const status = err.status === 413 ? 413 : err.status === 400 ? 400 : 500
    res.status(status).json({
      error: status === 413 ? 'Request body is too large.'
        : status === 400 ? 'Request body is invalid.' : 'Request could not be completed.',
    })
  }
  app.use(handleError)
  return app
}
