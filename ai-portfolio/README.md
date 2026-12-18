# AI Engineering Portfolio — `neighborhood-listing-platform` (BarrioList)

- **Student:** Gabriela Avila Rodriguez (`@gavy1997`)
- **Team:** Team A — Aster (collaborators referenced for attribution: Michael Falujo `@mfalujo23`, Rahim Islam `@rislam05`, Tavia Owens `@towens14`)
- **Repository:** `neighborhood-listing-platform` (BarrioList)
- **Privacy & Safety Attestation:** This portfolio contains zero API keys, personal contact details, private client records, full caller transcripts, or restricted course files.

## Traceability Model
Every case study and log entry follows:
`Problem -> Prompt -> AI Output -> Student Judgment -> Verification Test -> Code Change -> GitHub Evidence`

## Folder Map
- `ai-interaction-log.md` — Chronological log of material ChatGPT, Gemini, and Google AI Studio interactions.
- `prompts/` — Six versioned prompt files (`week-01` through `week-15`).
- `structured-output/` — JSON Schemas (`property-schema.json`, `sponsor-schema.json`) and `sample-response.json`.
- `function-calling/` — Tool declarations (`property-tools.json`) and `tool-evaluation.md`.
- `evaluations/` — `model-comparison.md`, `hallucination-tests.md`, and `security-review.md`.
- `final-reflection.md` — End-of-term synthesis (750–1,000 words).

## Featured Case Studies Summary
1. **Application architecture & scaffolding** — Next.js/TypeScript/Tailwind shell & Vercel deployment (`prompts/week-01-app-shell.md`).
2. **Component & accessibility review** — Semantic controls & sponsor-matching UI review with `@towens14`.
3. **Structured JSON output** — Property & sponsor schemas validated with Zod/Ajv (`structured-output/`).
4. **Database & Row-Level Security** — Supabase/PostgreSQL migrations & RLS policies with `@rislam05`.
5. **Function calling / voice-agent design** — Grounded Vapi routing (`/api/vapi/tools`) & telephony recovery matrix (`function-calling/`).
6. **Security audit & red-team testing** — Client/server secret boundaries, CI gates, and rejected suggestions (`evaluations/security-review.md`).
