# Lab 12: Redacted Cross-System Logs

## Redaction & Privacy Rules
- **Correlation ID only:** Every trace is linked by `correlationId` (`corr_<id>`). Raw E.164 caller phone numbers, destination numbers, and caller names are replaced with `[REDACTED_PHONE]` or omitted from application events.
- **No message bodies or secrets:** SMS text bodies are replaced with `[REDACTED_SMS_BODY]`; bearer tokens, API keys, and webhook signatures are never logged.
- **Source of truth:** Property availability, sponsor eligibility, and transfer operating hours come from the database; no facts are fabricated on fallbacks.

## Trace 1 — Known Property Lookup (`corr_sample_001`)

```json
[
  {
    "system": "twilio",
    "timestamp": "2026-11-29T00:00:00Z",
    "correlationId": "corr_sample_001",
    "callSid": "CA_REDACTED",
    "from": "[REDACTED_PHONE]",
    "event": "call.inbound_routed_to_vapi"
  },
  {
    "system": "vapi",
    "timestamp": "2026-11-29T00:00:01Z",
    "correlationId": "corr_sample_001",
    "event": "assistant.greeting_and_ai_disclosure_spoken",
    "dataCollectedBeforeDisclosure": false
  },
  {
    "system": "app_tool_api",
    "timestamp": "2026-11-29T00:00:04Z",
    "correlationId": "corr_sample_001",
    "tool": "lookup_property",
    "idempotencyKey": "corr_sample_001:tc_01",
    "authVerified": true,
    "dbSourceOfTruth": "properties",
    "status": "found",
    "latencyMs": 145
  },
  {
    "system": "vapi",
    "timestamp": "2026-11-29T00:00:05Z",
    "correlationId": "corr_sample_001",
    "event": "assistant.verified_property_response_spoken"
  }
]
