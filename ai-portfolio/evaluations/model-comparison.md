# Model Comparison: ChatGPT vs. Gemini (Security & RLS Boundary Review)

- **Prompt basis:** `prompts/week-15-security-audit.md`
- **Comparison rubric:**
  - **Technical accuracy:** Gemini gave clearer Postgres policy syntax; ChatGPT caught server/client env boundary issues faster.
  - **Completeness & tests:** Both needed explicit prompting to write negative/unauthorized test cases.
  - **Security & assumptions:** ChatGPT flagged webhook replay/auth header checks earlier; Gemini initially assumed a single-tenant owner column.
  - **Verdict:** ChatGPT was marginally more useful for threat-modeling edge cases, while Gemini paired smoothly with Google AI Studio schema/voice iterations once verified against Ajv, Zod, and RLS tests.
