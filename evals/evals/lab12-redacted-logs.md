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
```
## Trace 2 — Nearby Sponsor with Sponsored Disclosure (`corr_sample_002`)

```json
[
  {
    "system": "twilio",
    "timestamp": "2026-11-29T00:05:00Z",
    "correlationId": "corr_sample_002",
    "callSid": "CA_REDACTED",
    "from": "[REDACTED_PHONE]",
    "event": "call.inbound_routed_to_vapi"
  },
  {
    "system": "app_tool_api",
    "timestamp": "2026-11-29T00:05:03Z",
    "correlationId": "corr_sample_002",
    "tool": "find_nearby_sponsor",
    "idempotencyKey": "corr_sample_002:tc_01",
    "authVerified": true,
    "dbSourceOfTruth": "sponsors",
    "eligible": true,
    "sponsoredDisclosureRequired": true,
    "latencyMs": 162
  },
  {
    "system": "vapi",
    "timestamp": "2026-11-29T00:05:04Z",
    "correlationId": "corr_sample_002",
    "event": "assistant.sponsor_answer_with_disclosure_spoken"
  }
]
```

## Trace 3 — Tool Timeout & Fallback (`corr_sample_003`)

```json
[
  {
    "system": "app_tool_api",
    "timestamp": "2026-11-29T00:10:02Z",
    "correlationId": "corr_sample_003",
    "tool": "lookup_property",
    "idempotencyKey": "corr_sample_003:tc_01",
    "timeoutBudgetMs": 1500,
    "outcome": "timeout_fallback",
    "fabricatedData": false
  },
  {
    "system": "vapi",
    "timestamp": "2026-11-29T00:10:04Z",
    "correlationId": "corr_sample_003",
    "event": "assistant.fallback_spoken",
    "offeredFollowUp": true
  }
]
```

## Trace 4 — Duplicate Webhook / Retry Deduplication (`corr_sample_004`)

```json
[
  {
    "system": "app_tool_api",
    "timestamp": "2026-11-29T00:15:01Z",
    "correlationId": "corr_sample_004",
    "tool": "lookup_property",
    "idempotencyKey": "corr_sample_004:tc_01",
    "outcome": "executed_once"
  },
  {
    "system": "app_tool_api",
    "timestamp": "2026-11-29T00:15:02Z",
    "correlationId": "corr_sample_004",
    "tool": "lookup_property",
    "idempotencyKey": "corr_sample_004:tc_01",
    "outcome": "duplicate_ignored_cached_response"
  }
]
```

## Trace 5 — Unavailable Human Agent & SMS Consent Check (`corr_sample_005`)

```json
[
  {
    "system": "app_tool_api",
    "timestamp": "2026-11-29T00:20:03Z",
    "correlationId": "corr_sample_005",
    "action": "transfer_check",
    "approvedDestination": true,
    "withinOperatingHours": false,
    "transferAllowed": false,
    "fallback": "consent_based_followup"
  },
  {
    "system": "app_tool_api",
    "timestamp": "2026-11-29T00:20:10Z",
    "correlationId": "corr_sample_005",
    "action": "sms_summary",
    "callerConsentGiven": true,
    "to": "[REDACTED_PHONE]",
    "body": "[REDACTED_SMS_BODY]",
    "containsConfidentialData": false,
    "status": "sent_or_simulated"
  }
]
```

