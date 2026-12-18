# Security Audit, Red-Team & Rejected Outputs

## Rejected AI Suggestions (Required >= 3)
1. **Exposing privileged keys in client code** — Rejected; kept service/signing secrets strictly server-side.
2. **Disabling RLS (`DISABLE ROW LEVEL SECURITY`) to fix a query error** — Rejected; fixed policy predicates and tested role access instead.
3. **Clickable `<div>` instead of accessible interactive elements** — Rejected; preserved semantic controls and focus handling.
4. **Fabricating listing facts & unverified test claims** — Rejected; grounded copy in DB fields and required real CI/Vitest/Playwright runs.
5. **Unnecessary caller PII collection & unjustified dependencies** — Rejected; minimized voice inputs and kept `package.json` lean.

## Six Case Studies Coverage Checklist
- [x] Architecture & scaffolding
- [x] Component / accessibility review
- [x] Structured JSON output
- [x] Database & Row-Level Security
- [x] Function calling / voice-agent design
- [x] Security audit & red-team testing
