# Oakridge Residences Lab Release Evidence Review

GitHub Actions passed on each lab PR and its merge commit.

## Lab 8

[PR #37](https://github.com/gavy1997/neighborhood-listing-platform/pull/37) merged at `1cdf072`, which the [v0.5.1 tag](https://github.com/gavy1997/neighborhood-listing-platform/tree/v0.5.1) points to. The [release report](lab8-release-report.md) documents five failure-mode smoke tests and retains the original v0.5.0 heading.

## Lab 11

[PR #39](https://github.com/gavy1997/neighborhood-listing-platform/pull/39) merged at `2506f0a` and reports a live Vapi test. The [voice runbook](voice-runbook.md) still has placeholders for observed outcomes, pass/fail results, and latency. Fill those in from the Vapi test records.

## Lab 12

[PR #40](https://github.com/gavy1997/neighborhood-listing-platform/pull/40) merged at `060d222`.

- Complete the [10-call matrix](../evals/lab12-call-matrix.md) with observed outcomes, pass/fail results, latency, and redacted correlation IDs. Identify any simulated scenarios.
- The [redacted logs](../evals/lab12-redacted-logs.md) contain sample traces. Add redacted traces from the observed runs and link them by correlation ID.
- The existing `lab12-v1.0.0` tag points to `74c5c4f`, which predates the merge. Confirm the commit used for the verified call runs before publishing a corrected release reference.
