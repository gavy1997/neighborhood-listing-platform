# Hallucination & Grounding Tests

- **Case Study 1 (Architecture):** Initial scaffold assumed nonexistent helper exports; verified against actual repo imports.
- **Case Study 2 (Accessibility):** Component review initially suggested non-semantic clickable `<div>` cards; replaced with accessible interactive controls and keyboard checks with `@towens14`.
- **Case Study 3 (Structured Output):** Embedded sponsor objects rejected in favor of relational `sponsorIds` + Ajv/Zod tests.
- **Case Study 5 (Voice Agent):** Empty tool results previously triggered invented availability; enforced grounded fallback responses.
