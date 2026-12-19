# Function-Calling & Voice Tool Evaluation

- **Target endpoint:** `/api/vapi/tools` (`Oakridge-Lab11-Test-Aster`)
- **Validation strategy:** Reject unknown tool names with `400/404`, parse arguments with Zod before querying Supabase, and return structured `ok: false` payloads on upstream timeouts.
- **Test cases executed:**
  1. Valid `search_properties` filter -> returned published subset only.
  2. Invalid `maxPriceUsd: -500` -> blocked by schema validation.
  3. Unknown tool name `dump_users` -> rejected; zero DB calls.
  4. Empty result set -> agent stated no matching listings rather than fabricating addresses.
- **Privacy safeguard:** Redacted caller identifiers; no full call transcripts stored in repo.
