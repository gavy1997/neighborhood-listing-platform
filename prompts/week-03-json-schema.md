# Week 03 — JSON Schema Generation Prompt
- **Goal:** Produce JSON Schema Draft-07/2020-12 definitions for `PropertyListing` and `Sponsor` entities supporting a many-to-many relationship.
- **Constraints:** Reject unknown properties (`additionalProperties: false`), enforce non-negative prices, use controlled status enums.
- **Iteration note:** Added `sponsorIds` array references after V1 embedded mutable sponsor records inside listings.
