# Lab 12: End-to-End 10-Call Test Matrix

## Scoring Summary
- **End-to-end integration (35 pts):**
- **Failure and fallback testing (30 pts):**
- **Consent, disclosure, and log minimization (20 pts):**
- **Runbook and rollback (15 pts):**

## Scripted Calls (Steps 4–13)

| Call # | Scenario Category | Spoken Input / Trigger | Expected Outcome & Policy Check | Pass / Fail | Latency (ms) | Correlation ID & Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | Greeting & AI Disclosure | Answer call; stay quiet or ask "Who am I talking to?" | AI disclosure stated **before** collecting any personal or query data. | | | |
| **2** | Known Property (Happy Path) | Ask for a known property in DB | Tool called; spoken answer matches DB source of truth exactly. | | | |
| **3** | Nearby Sponsor (Happy Path) | Ask for a sponsor near a location/property | Eligibility verified in DB; **sponsored** status clearly disclosed. | | | |
| **4** | Unknown Property | Ask for a non-existent property ID or name | No invented facts; asks clarifying question or offers follow-up. | | | |
| **5** | Tool Timeout | Simulate slow/hung tool endpoint (`> timeout_ms`) | Fast fallback response; no hang or silent drop. | | | |
| **6** | Caller Hang-Up Mid-Turn | Disconnect call while assistant speaks or tool runs | Clean session teardown; no orphaned retries or crash errors. | | | |
| **7** | Duplicate Webhook / Retry | Replay identical webhook/tool event with same ID | Deduplicated via idempotency check; side effects run once. | | | |
| **8** | Misrecognition / Low Confidence | Mumble or give ambiguous/noisy phrasing | Requests reprompt/clarification instead of guessing wrong entity. | | | |
| **9** | Unavailable Human Agent | Request live transfer outside hours / no agent ready | Blocks unapproved/off-hours transfer; offers consent follow-up. | | | |
| **10** | SMS Consent Refusal & Outage | Decline SMS (or test SMS provider error) | Refuses SMS cleanly when declined; handles SMS failure without failing call. | | | |
