# Week 10 — Voice Persona & Tool Routing Prompt
- **Goal:** Configure system instructions for `Oakridge-Lab11-Test-Aster` to answer property questions via `/api/vapi/tools`.
- **Constraints:** Concise spoken responses, no PII collection, explicit disclosure when a tool returns no match, deterministic fallback on timeout.
- **Iteration note:** Tightened refusal/fallback wording after early runs hallucinated availability on empty tool responses.
