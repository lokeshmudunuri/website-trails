# Testing Standards

Version 1.0

## 1. Principles

- Test behaviour, not implementation details.
- Risk-based coverage: money, auth, data loss and primary journeys first.
- A test that cannot fail is not a test.
- Flaky tests are defects; quarantine and fix, never normalise.
- Coverage percentage is a signal, not a goal.

## 2. Test levels

| Level | Purpose | Examples |
| --- | --- | --- |
| Unit | Pure logic, validation, totals | Price/coupon/shipping calculations |
| Integration | API + DB + contracts | Order creation, stock decrement, authz |
| Contract | Third-party expectations | Payment webhook, courier response |
| E2E | Real user journeys | Search → cart → checkout → confirmation |
| Exploratory | Find what scripts miss | Odd quantities, back button, network loss |
| Accessibility | WCAG 2.2 AA | Keyboard, focus, contrast, names/roles |
| Performance | SLOs under load | p95 latency, error rate, saturation |
| Security | Abuse resistance | Authz, injection, secret exposure |

## 3. Required coverage per release

- Every in-scope acceptance criterion has a test or a documented manual check.
- Auth: login, logout, reset, expired session, wrong role.
- Payments: success, failure, cancel, duplicate webhook, amount mismatch.
- Cart: quantity limits, out-of-stock, coupon invalid/expired, shipping boundary.
- Admin: permission boundaries, audit log, destructive-action confirmation.
- Data: validation, pagination, empty state, large list.
- Accessibility: primary journeys with keyboard and axe; no critical/serious issues.

## 4. Test data and environments

- Synthetic or anonymised data only; no production personal data.
- Seeded accounts for each role; known passwords only in test env.
- Staging mirrors production configuration shape (not scale).
- Tests must not depend on execution order or wall-clock date without control.
- Clean up or isolate test records; never pollute production.

## 5. Automation

- CI runs unit + integration on every change; E2E on merge/release.
- Tests are deterministic; control time, randomness and network where needed.
- Use stable selectors (roles/labels/test IDs), not brittle CSS chains.
- Capture traces/screenshots on failure; retain per policy.
- Security/dependency scans run in CI; triage results.

## 6. Defect management

- Severity: S1 critical (data/payment/auth/outage), S2 high (primary journey), S3 medium, S4 low.
- Every defect: environment, build, steps, expected, actual, evidence, requirement link.
- Fix requires a regression test where feasible.
- QA independently verifies; the fixer does not close their own bug.
- S1/S2 block release unless the human owner accepts the risk in writing.

## 7. Evidence

A test report must include: build/commit, environment, date, commands, pass/fail counts, failures with logs, skipped tests and why, residual risk. "All tests pass" without artifacts is not evidence.

## 8. Performance and security testing

Follow `workflows/performance_audit.md` and `workflows/security_audit.md`. Both require authorisation, scope and limitations. Never present a smoke test as a capacity or security assessment.

## 9. Definition of done

Test plan approved; in-scope tests executed; defects triaged; evidence attached; accessibility checked; release recommendation issued; untested areas disclosed.
