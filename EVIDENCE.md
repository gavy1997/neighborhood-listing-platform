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
* **Repository:** https://github.com/gavy1997/neighborhood-listing-platform
* **Branch & Pull Request:** `feat/real-estate-platform` merged into `main` via PR `#42` (https://github.com/gavy1997/neighborhood-listing-platform/pull/42/)
* **Key Commits:** `5f59466` (shared types import path fix), `dbea18e` (untracked `.env`), and `e1765f8` (PR `#42` merge commit)
* **Production Deployment:** `77avXjmTR` (`Ready` / `Latest` in `Production` on `main`) at https://neighborhood-listing-platform-lime.vercel.app

## Week 8 Live Go-To-Market Sign-Off

| Check | Evidence |
|---|---|
| Passing CI | The pull-request `build-and-audit` job passed at `88b47a4`. [PR #43](https://github.com/gavy1997/neighborhood-listing-platform/pull/43) · [Actions run](https://github.com/gavy1997/neighborhood-listing-platform/actions/runs/47754502719) · [GitHub screenshot](week8-release/evidence/build-and-audit-pr43.jpg) |
| Security hardening | The Docker API user was `node`. The audit log is in the workflow’s `week8-docker-evidence` artifact. |
| Chaos drills | The database outage and recovery, image fallback, queue retries, and five reported VoiceOver passes are in the [Week 8 drill log](week8-release/EVIDENCE.md#chaos--resilience-drill-log). |
| Live staging | Pending. On Dec. 12, 2026, the team’s Vercel homepage and PR preview each returned HTTP 200 at `/` and HTTP 404 at `/health` and `/api/properties`. The Docker staging endpoints and responsive browser verification remain outstanding. |
| Operations | The [root runbook](RUNBOOK.md) documents deployment, backup, restore, and rollback. The Docker backup/restore rehearsal recovered three seed listings. |
| Main branch rules | On Dec. 12, 2026, GitHub reported that `main` was unprotected. A repository administrator needs to require a PR approval and the `build-and-audit` check. |
