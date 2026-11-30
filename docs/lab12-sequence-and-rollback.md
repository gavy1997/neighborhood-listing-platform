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
