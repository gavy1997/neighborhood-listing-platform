# Oakridge Residences | Week 8 Technical Implementation

CIS 3610 · Team A (Aster) · Rahim Islam

This source bundle applies the December Canvas Docker exercise to the team's Oakridge Residences project. It retains the team prototype's `Property`, `Address`, and `Sponsor` response structure, file layout, and featured property identity. The demonstration uses local illustrations, fictional inventory, and a clearly marked sample sponsor. It runs as its own directory. The team’s public Next.js site and this Docker exercise are distinct deployments.

## Project files

| File | Role |
|---|---|
| `shared/types.ts` | Shared property, address, sponsor, and search contracts |
| `server/db/init.sql` | Local PostgreSQL schema and idempotent demonstration seed |
| `server/src/app.ts` | Health, parameterized listing search, sponsor filtering, and API security |
| `client/src/App.tsx` | Search results, accessible loading and error feedback, and local favorites |
| `client/src/components/` | Search, sponsor banner, and property-card components |
| `docker-compose.yml` | Development stack |
| `docker-compose.prod.yml` | Production-style local stack with isolated database and Redis |
| `.github/workflows/quality-gate.yml` | Strict lint, build, API tests, and Playwright/axe gate |
| `EVIDENCE.md` and `RUNBOOK.md` | Verification records and operational procedures |

## Mac Terminal

From the extracted project directory, start Docker Desktop first. Generate a development-only password in a private local file:

```sh
test ! -e .env && (umask 077; sed "s/^POSTGRES_PASSWORD=$/POSTGRES_PASSWORD=$(openssl rand -hex 16)/" .env.example > .env)
docker compose up --build -d
docker compose ps
curl --fail-with-body -sS http://localhost:5000/health
curl --fail-with-body -sS http://localhost:5000/api/properties
```

The development frontend is at `http://localhost:3000`. Check database persistence using `docker compose restart db`, wait for healthy status, then rerun the property request. The named database volume persists across `docker compose down`. Fresh initialization runs on a new volume. To apply the additive SQL to a pre-existing *development* database, review the current schema and back it up first, then run the script through `psql` as the database owner. Never reuse old example credentials for public staging.

For the production-style stack:

```sh
docker compose -f docker-compose.prod.yml config --quiet
docker compose -f docker-compose.prod.yml up --build -d
curl --fail-with-body -sS http://localhost:8080/health
```

Open `http://localhost:8080`. See `RUNBOOK.md` for deployment and operations. Run `npm ci`, `npm run build`, `npm run lint`, and `npm test` locally with Node 22 or a compatible later version. To run browser tests against the started stack:

```sh
npx playwright install chromium
BASE_URL=http://localhost:8080 npm run test:e2e
```

## Verification summary

The recorded local run used compiled Express, the built Vite client, Chrome headless, and a disposable PostgreSQL instance. Build, lint, two API tests, three browser tests, and the live local database recovery checks completed. The test database uses PostgreSQL 19 from the available native test package. The Docker Compose files specify PostgreSQL 16. Container-specific checks, a new public staging deployment, and the human VoiceOver exercise are pending. See `EVIDENCE.md` for evidence and scope.

[Team source at the audited commit](https://github.com/gavy1997/neighborhood-listing-platform/tree/f69e727c483e0ff25af2e2198e8fa18b892a78c4)
