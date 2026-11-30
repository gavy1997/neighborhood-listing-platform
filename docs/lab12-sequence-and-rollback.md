```mermaid
sequenceDiagram
    autonumber
    actor Caller
    participant Twilio as Twilio (Telephony)
    participant Vapi as Vapi (Voice Assistant)
    participant App as App / Tool API
    participant DB as Database (Source of Truth)
    participant SMS as SMS / Transfer Gateway

    Caller->>Twilio: Inbound Call
    Twilio->>Vapi: Route Call + CallSid
    Note over Vapi,App: Mint correlationId = corr_xxx (no raw phone in app events)
    Vapi->>Caller: Greeting + Upfront AI Disclosure
    Caller->>Vapi: Request Property / Sponsor / Transfer
    Vapi->>App: Authenticated Tool Call (corr_xxx, idempotencyKey)
    App->>DB: Query Authoritative Record (with timeout budget)
    DB-->>App: Record / Eligibility / Hours
    alt Success & Within Policy
        App-->>Vapi: Verified Result + Disclosure Flag
        Vapi-->>Caller: Spoken Answer (+ Sponsored Disclosure if applicable)
    else Timeout / Unknown / Unavailable
        App-->>Vapi: Fallback / Clarification / Follow-Up Offer
        Vapi-->>Caller: Honest Fallback (No Fabricated Facts)
    end
    opt Explicit Consent Given
        App->>SMS: Send Redacted Summary (corr_xxx)
    end
```
## Architecture, Trust Boundaries & Sources of Truth (Step 1 & Step 3)

| Boundary | Segment | Auth & Secret Location | Source of Truth & Data Policy |
| :--- | :--- | :--- | :--- |
| **Boundary 1** | Caller ↔ Twilio ↔ Vapi | Twilio webhook signature & Vapi assistant/phone routing config (stored in Twilio/Vapi dashboards & `.env` / deployment secrets, never committed to git). | Twilio owns `CallSid`; ingress mints `correlationId = corr_<uuid>` and drops raw E.164 caller phone numbers from downstream application events. |
| **Boundary 2** | Vapi ↔ App / Tool API | Bearer token / shared tool secret validated on every tool webhook request (`process.env.VAPI_TOOL_SECRET` in Vercel/Codespaces secrets). | App enforces schema validation, timeout budgets, and idempotency keys (`correlationId + toolCallId`) so duplicate webhooks/retries never double-execute. |
| **Boundary 3** | App / Tool API ↔ Supabase DB & SMS / Transfer | Supabase service/RLS credentials & SMS provider API keys stored in server-side environment variables only. | **Supabase PostgreSQL** is the single source of truth for property listings, sponsor eligibility, and human-agent operating hours. SMS is only sent after explicit caller consent with zero confidential fields. |

## Config Freeze, Release Tag & Rollback Runbook (Step 14)

### 1. Freeze & Tag Procedure
1. Complete and verify all 10 scripted calls in `evals/lab12-call-matrix.md`.
2. Merge the Lab 12 Pull Request into `main` and freeze assistant prompt, tool schema, and webhook URL edits.
3. Tag the verified release commit and push the tag:
   ```bash
   git checkout main && git pull origin main
   git tag -a lab12-v1.0.0 -m "Lab 12 verified call routing and failure recovery"
   git push origin lab12-v1.0.0
```
### 2. Reproducible Rollback Procedure
1. **Identify last working version:** Check `git tag -l` (for example, `v0.5.1` or your prior verified release tag) and note the previous Vapi assistant version/snapshot ID.
2. **Revert application deployment:**
   ```bash
   git checkout <last-working-tag>
   # Or revert the Lab 12 merge commit on a hotfix branch and redeploy to Vercel
   ```
3. **Restore Vapi & Twilio routing:** Point the Twilio inbound voice webhook and Vapi assistant/tool server URLs back to the prior verified endpoint/version.
4. **Verify rollback:** Place 2 smoke-test calls (upfront AI disclosure + known property lookup) and confirm clean, redacted logs under a new `correlationId`.
