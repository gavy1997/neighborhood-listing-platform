# CIS 3610 Verification & Accessibility Evidence

## 1. WCAG 2.1 AA Accessibility Checklist
- **Semantic Landmarks & Structure:** Uses `<header>`, `<main>`, `<section>`, `<article>` for property cards, and `<aside aria-label="Sponsored">` for sponsor banners.
- **Form Labels & Error Announcements:** Filter inputs use explicit `<label htmlFor="...">` bindings and `aria-describedby` / `role="alert"` for validation feedback.
- **Live Region Status Updates:** Result count updates use `role="status"` and `aria-live="polite"` so screen readers announce filter updates without interrupting focus.
- **Keyboard & Focus Management:** Interactive controls use native `<button>` and `<a>` elements with visible focus indicators (`focus-visible:outline-...`) and `aria-pressed` state on favorite toggles.
- **Color Contrast & Media:** High-contrast text (`slate-900` / `slate-700` on light surfaces, white text on dark badges/buttons) and descriptive `alt` text on images.

## 2. Automated Tests & CI Verification
- **Unit & Accessibility Tests:** Vitest + React Testing Library (`client/src/App.test.tsx`).
- **CI Pipeline:** `.github/workflows/ci.yml` runs typechecking, tests, and production builds on `main` pushes and pull requests.

## 3. Pull Request & Production Deployment Verification
- **Repository:** https://github.com/gavy1997/neighborhood-listing-platform
- **Branch & Pull Request:** `feat/real-estate-platform` merged into `main` via PR `#42` (https://github.com/gavy1997/neighborhood-listing-platform/pull/42/)
- **Key Commits:** `5f59466` (shared types import path fix), `dbea18e` (untracked `.env`), and `e1765f8` (PR `#42` merge commit)
- **Production Deployment:** `77avXjmTR` (`Ready` / `Latest` in `Production` on `main`) at https://neighborhood-listing-platform-lime.vercel.app

## 4. Platform Resilience & Chaos Drills Verification
- **Drill 1 — Database / API Outage & Recovery:**
  - *Failure Injection:* When `real_estate_api` / PostgreSQL is unreachable, the client catches the failed `/api/properties` request and renders the non-blocking **Service Temporarily Unavailable** alert banner with a keyboard-accessible **Retry Connection** button instead of crashing.
  - *Recovery & Proxy Alignment:* Configured `client/src/App.tsx` (`${baseUrl}/api/properties`, commit `3053cae`) and Vite's `/api` dev proxy to `http://api:5000` (`client/vite.config.ts`, commit `49fa8c8`). Verified `curl -i http://localhost:5000/api/properties` returns `200 OK` with JSON property records (`prop-101`, `prop-102`, `prop-103`) and clicking **Retry Connection** clears the banner and renders live listings.
- **Drill 2 — Malformed / Missing Media Fallback:**
  - *Observed Behavior:* Property cards handle broken, empty, or invalid `imageUrl` fields gracefully via fallback rendering and descriptive `alt` text without breaking card layout or throwing unhandled UI errors.
- **Drill 3 — Upstream `500` API Error & BullMQ Retry Backoff:**
  - *Observed Behavior:* Simulated/upstream `500` responses surface structured error feedback on the frontend without white-screening, while background queue jobs use BullMQ exponential retry backoff (`attempts` + exponential `backoff` delay) to avoid tight retry loops during transient failures.
- **Drill 4 — Accessibility & Keyboard Navigation Drill:**
  - *Observed Behavior:* Verified `Tab` focus order and `Enter` / `Space` activation on **Retry Connection**, search filters, and favorite toggles (`aria-pressed`), alongside `role="status"` / `role="alert"` live announcements and descriptive image `alt` text.

## Chaos & Resilience Drill Log

| # | Task | Expected Screen Reader Announcement | Status |
| --- | --- | --- | --- |
| 1 | Landmark Navigation | Announces landmarks/headings (`heading level 1`, search filters, sponsored section) | Pass |
| 2 | Filter Form | Announces labeled dropdowns/controls (`Min Price`, `Property Type`, etc.) | Pass |
| 3 | Sponsor Identification | Announces `Sponsored` label and call-to-action link clearly | Pass |
| 4 | Property Card Facts | Reads price, title, address, and specs without duplicate/raw HTML noise | Pass |
| 5 | Save Favorite Toggle | Announces toggle state change (`pressed` / not pressed) via `aria-pressed` | Pass |

## 5. Capstone Sign-Off Verification
| Check | Target / Command | Status |
| :--- | :--- | :--- |
| Green CI Pipeline | PR `#42` (or follow-up PR) `build-and-audit` check | Pending screenshot |
| Security Hardening | `docker exec real_estate_api_prod whoami` -> `node` | Pending verification |
| Operations Runbook | `RUNBOOK.md` in repo root with backup/restore & rollback | Pending commit check |
| Live Staging URL | Vercel `77avXjmTR` / VM `<SERVER_IP>` (0 console errors) | Verified on Vercel |


## PR #46 — CI Build-and-Audit, Playwright + axe-core, and Docker Context Fix

- **Repository:** `gavy1997/neighborhood-listing-platform` (Team A — Aster)
- **Branch / PR:** `chore/ci-a11y-runbook` → `main` (PR #46)
- **Merge Commit:** `618f41a` (includes Docker build fix `a3bd35c`)[cite: 12, 13]
- **Key Changes:**
  - Added Playwright + `axe-core` accessibility setup (`client/tests/a11y.spec.ts` and `client/package.json` updates)[cite: 11]
  - Updated `.github/workflows/ci.yml` (`build-and-audit`)[cite: 11]
  - Aligned `docker-compose.prod.yml` build context and `client/Dockerfile` `COPY` paths (including `nginx.conf`) so `client/` and `shared/` resolve during production builds[cite: 10, 12]
- **Pending Live Command Outputs (paste from Cloud Shell / Actions before final grading sign-off):**
  - Post-merge `main` `build-and-audit` workflow run URL & status: `<paste link/status>`
  - Staging `/health` response: `<paste response>`
  - `docker exec real_estate_api_prod whoami`: `<paste output, expected node>`
