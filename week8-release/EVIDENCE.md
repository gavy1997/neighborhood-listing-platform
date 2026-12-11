# Oakridge Residences | Week 8 evidence

## Technical Implementation

| Check | Observed result |
|---|---|
| TypeScript and production bundle | `npm run build` exited 0 for Express and React/Vite. |
| ESLint and API tests | `npm run lint` exited 0. `npm test` passed 2/2 in a loopback-enabled test environment. |
| Clean PostgreSQL seed | The SQL applied to an isolated native PostgreSQL 19 instance. The API returned `prop-102`, `prop-103`, and `prop-101`, including Mid-Century Modern Villa. |
| Database connectivity | `/health` returned `200` and `{"status":"healthy","database":"connected"}`. |
| Frontend, search and layout | Playwright passed 3/3. Results covered keyboard focus, filtering and empty state, the named sponsor link, favorite persistence, one/two/three-column layouts, and broken media. |
| Automated accessibility | The Playwright axe scan found zero violations for the tested page under WCAG 2.0 and 2.1 A/AA tags. |
| Restart persistence | The original listings returned after the native PostgreSQL process stopped and restarted without reapplying the SQL. |
| Docker verification | Production and development configs are included. Container health, PostgreSQL 16, and host-side readiness screenshots are pending. |

Evidence files: `evidence/build-lint-test.log`, `evidence/local-proof.log`, and `evidence/responsive-desktop.png`.

## Security & Production Hardening Audit

- **Git and secrets.** On upstream `main` at `f69e727`, the checked Git index showed no tracked `.env` or `.env.local`. Full-history path inspection showed that `.env` existed in the parent of `dbea18e` and that `dbea18e` removed it. The course sample password pickaxe returned no history matches. The command scope does not prove that every credential is absent. Treat any credentials used in the old tracked file as exposed and coordinate rotation with the repository owner. No credential values are reproduced here. [Tracked-file removal](https://github.com/gavy1997/neighborhood-listing-platform/commit/dbea18e)
- **Headers and CORS.** The local terminal check for an unapproved origin returned `403`, `X-Frame-Options: SAMEORIGIN`, and `X-Content-Type-Options: nosniff`. Neither `Access-Control-Allow-Origin` nor `X-Powered-By` was returned. The test suite also verified the permitted origin.
- **Invalid input.** `minPrice=-500` returned `400` with `{"error":"Invalid minPrice parameter."}`. Validated input reaches PostgreSQL through parameter binding and results are capped at 50.
- **Rate control.** A bounded local run returned `429`. The public limit is 100 requests per 15 minutes per IP and the optional admin limit is five per hour per source.
- **Container users.** The server Dockerfile declares `USER node`. The frontend uses NGINX’s unprivileged image. Runtime proof is pending. Run `docker compose -f docker-compose.prod.yml exec -T api whoami` and `docker compose -f docker-compose.prod.yml exec -T client whoami` and capture the outputs with the matching revision. Record the browser and API endpoints tested. PostgreSQL and Redis ports are unpublished in production Compose.
- **Credential handling.** Set a distinct random database password for staging. `.env`, `.env.*`, and local backups are ignored. The source includes only an empty password template. No team credentials are needed to open the work.

## Chaos & Resilience Drill Log

| Drill | Evidence and result |
|---|---|
| Database disconnect and recovery | Real local PostgreSQL process stopped. API health returned `503` with `database: disconnected`. The built client showed a visible alert and a keyboard-focusable retry. After restarting PostgreSQL, Enter on Retry brought back the original listings. See `evidence/database-unavailable.png` and `evidence/local-proof.log`. |
| Broken listing media | Changed the disposable test row `prop-101` to a missing local URL, loaded the client, and restored the original image path. The fallback was visible, retained an accessible description, and passed the 16:9 ratio check. See `evidence/broken-image.png`. |
| Expired sponsor | Temporarily expired the seed sponsor in the test database. The API returned `null`. Restored the original expiration afterward. |
| Upstream HTTP 500 | An authenticated local sync returned `202` and an unauthenticated request returned `401`. Against a local HTTP 500 fixture and native Redis, BullMQ made 3 attempts, with measured delays of 2,079 ms and 4,022 ms. The job moved to failed, the database fixture was untouched, and the listings endpoint still returned `200`. See `evidence/queue-proof.log`. |
| Keyboard and screen reader | Headless Chromium keyboard navigation passed. A person still needs to listen with VoiceOver and complete the table below. |

| Manual VoiceOver task | Expected announcement or behavior | Result |
|---|---|---|
| Landmarks | Featured Real Estate heading, Property search filters search landmark, Sponsored Content complementary landmark. | Pending |
| Filter controls | Min Price, Property Type, Apply filters in order. | Pending |
| Sponsored link | Sponsored disclosure and Check Eligibility: Pacific Coast Mortgage, opens in a new tab. | Pending |
| Property facts | Mid-Century Modern Villa, price, 1428 Elm Avenue, three beds, two baths, 2,100 sqft. | Pending |
| Favorite toggle | Save 1428 Elm Avenue to favorites, unpressed and then pressed after Space. | Pending |

To record this evidence on a Mac after starting the local stack, use Command-F5 to start VoiceOver, Control-Option-Right Arrow to advance through text and landmarks, and Tab/Shift-Tab to move across controls. One teammate operates with the display dimmed while another records heard labels and pass/fail outcomes.

## AI collaboration and attribution

For the existing Lab 8 team release, Gabriela's report documents ChatGPT and Gemini review of the release checklist. It records comparison of build success with runtime evidence and rejection of a suggestion to bypass strict validation. For this December bundle, Codex reviewed the source, identified the need to verify the listings endpoint separately from the homepage, retained input validation and parameterized queries, and verified behavior with the recorded test runs. A second-model review of this new source bundle is pending. The team release and original repository work remain attributed to their respective authors. [Team release report](https://github.com/gavy1997/neighborhood-listing-platform/blob/main/docs/lab8-release-report.md)
