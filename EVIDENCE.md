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

## 3. Dual-AI Review & Refinements
- **Review Pass 1 (Architecture & Accessibility):** Verified semantic landmarks, keyboard-safe favorite toggle (`aria-pressed`), and `localStorage` persistence.
- **Review Pass 2 (Deployment & Recovery):** Restored `client/src` after WebContainer session reset, committed to GitHub, and added CI + multi-stage Dockerfiles.
