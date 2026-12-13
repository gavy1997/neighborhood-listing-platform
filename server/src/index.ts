import express, { Request, Response } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { Pool } from 'pg';
import type { Property } from './types';

const app = express();
const port = Number(process.env.PORT) || 5000;

app.set('trust proxy', 1);
app.use(helmet());

const allowedOrigins = (process.env.FRONTEND_URL || 'http://localhost')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Not allowed by CORS'));
    },
  })
);

app.use(express.json());

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
});

app.use('/api', apiLimiter);

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Health check
app.get('/health', async (_req: Request, res: Response) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'healthy', database: 'connected' });
  } catch (err) {
    res.status(500).json({ status: 'unhealthy', error: (err as Error).message });
  }
});

const ALLOWED_PROPERTY_TYPES = new Set(['condo', 'single-family', 'townhouse', 'multi-family']);

// API Routes
app.get('/api/properties', async (req: Request, res: Response) => {
  const { minPrice, propertyType } = req.query;
  let query = 'SELECT * FROM properties WHERE 1=1';
  const values: (string | number)[] = [];

  if (minPrice !== undefined) {
    const rawMinPrice = Array.isArray(minPrice) ? String(minPrice[0]) : String(minPrice);
    const parsedMinPrice = Number(rawMinPrice);
    if (rawMinPrice.trim() === '' || Number.isNaN(parsedMinPrice) || !Number.isFinite(parsedMinPrice) || parsedMinPrice < 0) {
      res.status(400).json({ error: 'Invalid minPrice parameter.' });
      return;
    }
    values.push(parsedMinPrice);
    query += ` AND price >= $${values.length}`;
  }

  if (propertyType && propertyType !== 'all') {
    const normalizedType = String(propertyType);
    if (!ALLOWED_PROPERTY_TYPES.has(normalizedType)) {
      res.status(400).json({ error: 'Invalid propertyType parameter.' });
      return;
    }
    values.push(normalizedType);
    query += ` AND property_type = $${values.length}`;
  }

  try {
    const result = await pool.query(query, values);
    const properties: Property[] = result.rows.map(
      (row: Record<string, unknown>) => ({
        id: String(row.id),
        title: String(row.title),
        price: Number(row.price),
        bedrooms: Number(row.bedrooms),
        bathrooms: parseFloat(String(row.bathrooms)),
        squareFeet: Number(row.square_feet),
        imageUrl: String(row.image_url),
        imageAlt: String(row.image_alt),
        propertyType: String(row.property_type) as Property['propertyType'],
        address: {
          street: String(row.street),
          city: String(row.city),
          state: String(row.state),
          zipCode: String(row.zip_code),
        },
      })
    );
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.get('/api/sponsors', async (_req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM sponsors LIMIT 1');
    if (result.rows.length === 0) {
      res.status(404).json({ message: 'No sponsor available' });
      return;
    }

    const row = result.rows[0] as Record<string, unknown>;
    res.json({
      id: row.id,
      businessName: row.business_name,
      headline: row.headline,
      ctaText: row.cta_text,
      targetUrl: row.target_url,
      logoUrl: row.logo_url,
      logoAlt: row.logo_alt,
    });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
