# Lab 12: AI Collaboration Checkpoint

## Prompt Used
> Create an end-to-end test matrix for Twilio → voice assistant → authenticated tools → database → optional SMS. Include happy path, timeouts, duplicate events, misrecognition, unavailable agent, consent refusal, and provider outage.

## Comparison (ChatGPT vs. Gemini)
- **Useful Output Adopted:**
  - Structured test cases covering greeting/AI disclosure before data collection, known property lookup against the database source of truth, nearby sponsor eligibility with sponsored disclosure, unknown property non-fabrication, tool timeout fallbacks, caller hang-ups, duplicate webhook idempotency, misrecognition clarification, off-hours/unavailable human transfer fallback, and SMS consent refusal/outage handling.
  - Correlation ID (`corr_<id>`) linking across Twilio, Vapi, tool API, and app logs without exposing raw phone numbers, SMS bodies, or secrets.
- **Rejected / Corrected Output:**
  - Corrected any generic assumptions that did not match our repo layout (`docs/`, `evals/`, `fixtures/`), Supabase/Next.js stack, or non-PII redaction rules.
  - Excluded any sample/placeholder values from final grading claims until verified against actual call runs.

## Verification & Commit
- **Verification:** Cross-checked the test matrix against the Lab 12 rubric (end-to-end integration, failure/fallback testing, consent/disclosure/log minimization, and runbook/rollback) and verified rendered Markdown in GitHub.
- **Branch / Commit / PR:** `<branch-or-commit-sha-or-pr-url>`
