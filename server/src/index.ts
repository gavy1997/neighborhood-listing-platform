import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { Pool } from 'pg';

const app = express();
const port = Number(process.env.PORT) || 5000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// 1. Protective HTTP headers
app.use(helmet());

// 2. Strict CORS allowlist
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:3000';
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || origin === allowedOrigin) {
        callback(null, true);
      } else {
        callback(null, false);
      }
    },
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

// 3. Body size limit
app.use(express.json({ limit: '10kb' }));

app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'healthy' });
});

// Tiered rate limiters (milliseconds)
const publicApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP. Please try again in 15 minutes.' },
});

const strictActionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Rate limit exceeded for this action. Try again in 1 hour.' },
});

app.use('/api/', publicApiLimiter);

const ALLOWED_PROPERTY_TYPES = ['all', 'single-family', 'condo', 'townhouse'];

app.get('/api/properties', async (req: Request, res: Response) => {
  const { minPrice, propertyType } = req.query;
  let query = 'SELECT * FROM properties WHERE 1=1';
  const values: (number | string)[] = [];

  if (minPrice !== undefined && minPrice !== '') {
    const rawPrice = String(minPrice).trim();
    if (!/^\d+$/.test(rawPrice)) {
      return res.status(400).json({ error: 'Invalid minPrice parameter.' });
    }
    const parsedPrice = Number(rawPrice);
    if (!Number.isSafeInteger(parsedPrice) || parsedPrice < 0 || parsedPrice > 100000000) {
      return res.status(400).json({ error: 'Invalid minPrice parameter.' });
    }
    values.push(parsedPrice);
    query += ` AND price >= $${values.length}`;
  }

  if (propertyType !== undefined && propertyType !== '') {
    const typeStr = String(propertyType).toLowerCase().trim();
    if (!ALLOWED_PROPERTY_TYPES.includes(typeStr)) {
      return res.status(400).json({ error: 'Invalid propertyType parameter.' });
    }
    if (typeStr !== 'all') {
      values.push(typeStr);
      query += ` AND property_type = $${values.length}`;
    }
  }

  query += ' LIMIT 50';

  try {
    const result = await pool.query(query, values);
    res.json(result.rows);
  } catch (err) {
    console.error('Error querying properties:', err);
    res.status(500).json({ error: 'Database query failed.' });
  }
});

// Keep this only if your app actually uses a queue named syncQueue; otherwise adapt to your sync logic
app.post('/api/admin/trigger-sync', strictActionLimiter, async (req: Request, res: Response) => {
  const adminKey = req.headers['x-admin-api-key'];
  if (!process.env.ADMIN_API_KEY || adminKey !== process.env.ADMIN_API_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  // Replace with your actual sync trigger if syncQueue isn't used in this repo
  res.json({ message: 'Sync authorized' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
