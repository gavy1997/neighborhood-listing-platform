# Week 15 — Security Audit & Red-Team Prompt
- **Goal:** Audit `/api/vapi/tools`, Supabase RLS assumptions, and CI release gates for injection, broken object-level authorization, and secret leakage.
- **Constraints:** Prioritize concrete exploits, minimal diffs, and verifiable regression tests over generic checklists.
- **Iteration note:** Forced the model to cite exact file/layer boundaries and distinguish confirmed risks from unverified hypotheses.
