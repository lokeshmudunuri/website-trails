# Test Report — Template

**Project:** [name] · **Build/commit:** [id] · **Environment:** [staging URL/version]
**Date:** [date] · **Tester:** Agent 10 · **Requirement baseline:** SRS v[ ]

## 1. Scope

- Features/journeys tested.
- Explicitly not tested (and why).
- Browser/device matrix.
- Test data: synthetic / seeded (no production personal data).

## 2. Summary

| Metric | Result |
| --- | --- |
| Test cases planned | ... |
| Executed | ... |
| Passed | ... |
| Failed | ... |
| Blocked | ... |
| Critical/High defects open | ... |
| Acceptance criteria covered | ...% |
| Release recommendation | PASS / CONDITIONAL / FAIL |

## 3. Execution detail

| ID | Requirement | Test | Browser/env | Result | Evidence |
| --- | --- | --- | --- | --- | --- |
| T-001 | FR-001 | ... | ... | Pass/Fail | link/log |

## 4. Defects

| ID | Severity | Title | Steps | Expected | Actual | Owner | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | S1/S2/S3/S4 | ... | ... | ... | ... | ... | Open/Fixed/Verified |

## 5. Regression

- Previous defects retested: ...
- High-risk areas covered: ...
- New regressions found: ...

## 6. Accessibility

- axe results (critical/serious): ...
- Keyboard/focus checks: ...
- Screen reader smoke: ...
- Gaps: ...

## 7. Cross-browser/device

| Browser/device | Result | Notes |
| --- | --- | --- |
| ... | ... | ... |

## 8. Commands and evidence

```
# exact commands used
npm test
npx playwright test
```

Attach logs/screenshots/traces. A claim without evidence is not a pass.

## 9. Residual risk and recommendation

- Known issues and workarounds.
- Untested areas.
- Conditions for release.
- Recommendation: PASS / CONDITIONAL / FAIL.
- Human risk acceptance (if overriding a failure): name, date, rationale.

## 10. Sign-off

| Role | Name | Date |
| --- | --- | --- |
| QA Engineer | ... | ... |
| Independent quality reviewer (R04) | ... | ... |
| Owner (release decision) | ... | ... |
