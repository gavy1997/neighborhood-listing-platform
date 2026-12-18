# Final Reflection: AI Engineering Portfolio

Working on `neighborhood-listing-platform` (BarrioList) with Team A — Aster taught me that AI is most valuable as a drafting and stress-testing accelerator, never as an autonomous authority. Across ChatGPT, Google Gemini, and Google AI Studio, the highest-leverage workflow was pairing fast initial drafts with strict verification gates: TypeScript builds, Zod and Ajv schema checks, Supabase Row-Level Security tests, GitHub Actions (`ci.yml`) checks, and peer code reviews with Michael Falujo (`@mfalujo23`), Rahim Islam (`@rislam05`), and Tavia Owens (`@towens14`).

**1. Most useful tool by task:** Google AI Studio was strongest for rapid schema iteration, system instructions, and voice-tool prototyping (`Oakridge-Lab11-Test-Aster`). ChatGPT was most helpful for challenging edge-case assumptions and structuring red-team checklists, while Gemini worked well for quick explanations and comparative sanity checks.

**2. Where AI saved meaningful time:** AI saved the most time on boilerplate scaffolding, drafting initial JSON Schema skeletons, enumerating negative test fixtures, and summarizing diff trade-offs before PR reviews. Turning a blank migration file or tool contract into a concrete first draft cut setup friction significantly.

**3. Where AI created extra work or risk:** Whenever I accepted broad prose without checking contracts, it created rework—especially around relational modeling, UI accessibility semantics, and environment boundaries. Reviewing and pruning over-engineered suggestions sometimes took longer than writing a focused helper directly.

**4. Most serious incorrect suggestion:** The highest-risk suggestions were architectural and security shortcuts: embedding mutable sponsor data inside listings, proposing to disable Row-Level Security to unblock a failing query, and encouraging secret handling patterns that risk client exposure. Any of those would have broken data integrity or tenant isolation.

**5. How testing changed trust:** Running concrete checks changed my trust from vibes-based to conditional. Passing Ajv/Zod validation on malformed payloads, verifying RLS behavior across roles, and confirming Vitest, Playwright, and CI gates made me treat model output as untrusted input until proven otherwise.

**6. Protecting credentials and personal data:** I enforced strict separation between public client configuration and server-only credentials, audited diffs before committing, avoided pasting secrets or raw caller transcripts into prompts, and kept schemas focused on the minimum fields needed for public discovery and sponsor attribution.

**7. How prompting improved:** My early prompts asked for "a complete solution," which invited hidden assumptions and unrequested dependencies. Later prompts specified exact invariants (relational keys, `additionalProperties: false`, explicit failure modes, and refusal rules) and requested counterexamples first.

**8. What I would do differently next time:** I would archive exact model versions, prompt hashes, and negative test fixtures in the same PR as the code change from Week 1, run red-team checks on every endpoint before integration demos, and keep attribution notes updated continuously rather than reconciling them at the end of the semester.
