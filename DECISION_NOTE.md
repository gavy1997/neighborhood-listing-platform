# Decision Note — Platform Resilience & Failure Handling

## 1. Architectural Decisions & Trade-offs
- **API Route & Dev Proxy Alignment (`client/src/App.tsx`, `client/vite.config.ts`):** Standardized frontend fetches on `/api/properties` and configured Vite's dev proxy to forward `/api` to `http://api:5000` inside the Docker Compose network so browser clients in Codespaces reach the Express API without hardcoded host URLs.
- **Graceful Degradation & Non-Blocking Error Alerts:** Rather than crashing on database or upstream API outages, the client surfaces a clear **Service Temporarily Unavailable** alert banner with a keyboard-accessible **Retry Connection** action.
- **Malformed Media & Queue Resilience:** Broken or missing property `imageUrl` values degrade cleanly to fallback states without breaking card layout, while transient backend/job failures use BullMQ exponential retry backoff instead of tight retry loops.

## 2. AI Collaboration & Adversarial Testing Log
| Prompt / Context | Useful AI Suggestions | Rejected AI Suggestions | Verification & Commit Hash |
| :--- | :--- | :--- | :--- |
| **Docker Compose & Env Parsing:** Diagnosed startup failures when `.env` values were missing or misparsed across `postgres`, `api`, and `client`. | Validated container healthchecks, `.env` variable loading, and `curl -i http://localhost:5000/api/properties` (`200 OK`). | Any suggestion to commit `.env` secrets to Git (`kept .env untracked`). | Verified via `docker compose ps` and `curl` on `main`. |
| **Codespaces API Routing & Drill 1 Recovery:** Browser on port `3000` showed `Service Temporarily Unavailable` because `/api` hit Vite instead of Express. | Aligned `App.tsx` to `${baseUrl}/api/properties` and added `/api` proxy to `http://api:5000` in `client/vite.config.ts`. | Hardcoding ephemeral Codespaces preview URLs in source code. | Verified in commits `3053cae` and `49fa8c8`. |
| **Chaos & Accessibility Drills:** Evaluated malformed `imageUrl`, `500` API error / BullMQ backoff, and keyboard/alt-text accessibility. | Structured repeatable drill checks and documented observed outputs in `EVIDENCE.md`. | Suppressing error alerts silently without user feedback or retry controls. | Documented in `EVIDENCE.md` on `main`. |

## 3. Resilience & Accessibility Verification Checklist
- [x] Outage fallback banner (`Service Temporarily Unavailable`) renders cleanly and recovers upon **Retry Connection**.
- [x] Malformed or missing media URLs fall back without breaking property card layout.
- [x] `500` API errors and BullMQ retry backoff behavior are handled and documented.
- [x] Interactive controls (`Retry Connection`, filters) are keyboard-accessible and property images include descriptive `alt` text.
- [x] Secrets (`.env`) remain untracked and excluded from `origin/main`.
