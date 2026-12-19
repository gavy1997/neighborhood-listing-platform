# Week 01 — App Shell & Architecture Prompt
- **Goal:** Propose a clean Next.js (App Router) + TypeScript + Tailwind CSS structure for `neighborhood-listing-platform` with strict separation between public listing views and server-only data access.
- **Constraints:** No secrets in client components; explicit Zod boundary types; incremental PR-friendly modules.
- **Iteration note:** V1 returned a monolithic `src/app/page.tsx` with direct DB calls; V2 split UI cards, schema validators, and server queries.
