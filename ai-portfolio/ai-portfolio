# AI Interaction Log

## Interaction 2026-09-10
- **Tool:** ChatGPT
- **Model:** Not recorded in UI export
- **Purpose:** Scaffold initial Next.js, TypeScript, and Tailwind CSS architecture for `neighborhood-listing-platform`.
- **Prompt:** See `prompts/week-01-app-shell.md`
- **Output used:** App Router folder layout, strict TypeScript `tsconfig` baseline, shared listing card types.
- **Output rejected:** Suggested placing a server-side Supabase service role helper inside a shared client utility module.
- **Verification:** Local typecheck, Vercel preview build verification, manual route review.
- **GitHub evidence:** Initial scaffold PR (update with exact PR/commit link).

## Interaction 2026-09-15
- **Tool:** Google AI Studio
- **Model:** Gemini studio preset (exact snapshot not archived)
- **Purpose:** Generate property-listing and sponsor JSON Schemas.
- **Prompt:** See `prompts/week-03-json-schema.md`
- **Output used:** Required listing ID, positive numeric price floor, enum status values, separate sponsor reference structure.
- **Output rejected:** Embedding full sponsor objects inside every property record (violated many-to-many modeling).
- **Verification:** Validated with Ajv and Zod against valid and intentionally malformed payloads.
- **GitHub evidence:** PR #14 / PR #36 review context (verify exact issue/commit SHA).

## Interaction 2026-10-14
- **Tool:** Google Gemini
- **Model:** Gemini web session
- **Purpose:** Draft PostgreSQL migrations and Supabase Row-Level Security (RLS) policies with `@rislam05`.
- **Prompt:** See `prompts/week-05-database-rls.md`
- **Output used:** Separate read policies for public listings and owner-scoped write policies.
- **Output rejected:** `ALTER TABLE listings DISABLE ROW LEVEL SECURITY;` suggested to debug an initial policy denial.
- **Verification:** Tested unauthenticated vs. authenticated queries in Supabase SQL checks; peer-reviewed with `@rislam05`.
- **GitHub evidence:** Database migration PR (verify exact SHA).

## Interaction 2026-11-04
- **Tool:** Google AI Studio
- **Model:** Studio prompt v2
- **Purpose:** Constrain bilingual neighborhood marketing copy and WebP media metadata to grounded listing facts.
- **Prompt:** See `prompts/week-07-marketing-copy.md`
- **Output used:** Field-locked summary template requiring explicit source fields.
- **Output rejected:** Invented school ratings, transit times, and "guaranteed ROI" claims absent from database records.
- **Verification:** Diffed generated copy against fixture records; checked `ci.yml` release gates.
- **GitHub evidence:** `ci.yml` governance PR (verify exact SHA).

## Interaction 2026-12-02
- **Tool:** Google AI Studio
- **Model:** Studio voice/tool config (`Oakridge-Lab11-Test-Aster`)
- **Purpose:** Define tool declarations and failure recovery for `/api/vapi/tools`.
- **Prompt:** See `prompts/week-10-voice-persona.md`
- **Output used:** Read-only `search_properties` and `get_sponsor_context` schemas with fallback error responses.
- **Output rejected:** Requesting caller SSN/DOB during voice intake and skipping server-side argument validation.
- **Verification:** Tested tool-call payloads, timeout fallbacks, and telephony recovery matrix without storing raw transcripts.
- **GitHub evidence:** Voice routing PR (verify exact SHA).

## Interaction 2026-12-10
- **Tool:** ChatGPT & Google Gemini
- **Model:** Side-by-side comparison (`evaluations/model-comparison.md`)
- **Purpose:** Red-team auth/RLS boundaries, webhook verification, and dependency hygiene.
- **Prompt:** See `prompts/week-15-security-audit.md`
- **Output used:** Server-side allowlist checks for tool names and explicit env var separation.
- **Output rejected:** Adding an unmaintained third-party auth wrapper and claiming test coverage without running Vitest/Playwright.
- **Verification:** Ran Vitest/Playwright/lint checks in CI; reviewed with `@mfalujo23` and `@towens14`.
- **GitHub evidence:** Security review PR (verify exact SHA).
