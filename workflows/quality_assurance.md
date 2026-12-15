# Workflow — Quality Assurance

**Owner:** 10 QA & Software Testing Engineer · **Independent of engineering**

## Trigger

A staging build is ready with a change summary and test notes.

## Entry criteria

- Build/commit identified; CI green for unit checks.
- Acceptance criteria and test data available.
- Staging environment stable; dependencies reachable.
- Known limitations disclosed by engineering.

## Steps

1. **Review requirements** — testability, ambiguity, missing acceptance criteria; raise before testing.
2. **Write the test plan** — scope, risks, levels, browsers/devices, data, entry/exit criteria, out-of-scope.
3. **Map tests to requirements** — every in-scope FR/NFR has a verification method.
4. **Run unit tests** — inspect assertions, skipped tests and coverage claims; rerun independently.
5. **Run integration/contract tests** — API success, error, auth, idempotency, limits.
6. **Run E2E journeys** — browse → cart → checkout → confirmation; account, admin, inventory, notifications.
7. **Test negative and abuse paths** — invalid input, expired coupon, out-of-stock, duplicate submit, unauthorized access, payment failure.
8. **Cross-browser/device checks** — agreed matrix; keyboard-only and screen-reader smoke.
9. **Accessibility checks** — axe + manual keyboard/focus; report critical/serious.
10. **Regression** — previous defects and high-risk areas.
11. **File defects** — severity, environment, steps, expected/actual, evidence; assign owner.
12. **Verify fixes independently** — retest the exact scenario plus adjacent paths.
13. **Issue release recommendation** — PASS / CONDITIONAL / FAIL, residual risk, untested areas.

## Defect severity

| Severity | Meaning | Release impact |
| --- | --- | --- |
| S1 Critical | Data loss, payment error, auth bypass, site unusable | Blocks release |
| S2 High | Primary journey broken, major workaround | Blocks unless owner accepts |
| S3 Medium | Secondary feature impaired | Fix or schedule with owner |
| S4 Low | Cosmetic/minor | Backlog |

## Outputs

- Test plan.
- Execution report (commands, environment, results, evidence).
- Defect log.
- Requirement coverage matrix.
- Accessibility and browser results.
- Release recommendation with residual risk.

## Failure handling

- Environment broken → mark test blocked, do not mark pass.
- Disputed behaviour → Requirements Analyst interprets; owner decides scope.
- Quality gate failure → no release; owner may override in writing with risk acceptance.

## Definition of done

All in-scope requirements tested; S1/S2 resolved or explicitly accepted; evidence reproducible; recommendation recorded; QA did not certify code it wrote alone.
