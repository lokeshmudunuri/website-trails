# Risk Register — Template

**Project:** [name] · **Owner:** [Human owner] · **Last updated:** [date]

**Scoring:** Probability 1–5 × Impact 1–5 = Score. Bands: 1–4 low, 5–9 medium, 10–14 high, 15–25 critical.

| ID | Risk | Category | Prob | Impact | Score | Early warning | Mitigation | Owner | Review date | Status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R-001 | ... | Technical / Commercial / Security / Legal / Delivery / Operational | 3 | 4 | 12 | ... | ... | ... | ... | Open |

## Categories to consider

- **Requirements:** ambiguity, conflicting stakeholders, missing content, scope creep.
- **Commercial:** underquoting, client payment delay, vendor price change, refunds.
- **Technical:** integration limits, data model change, performance bottleneck, legacy constraint.
- **Security/privacy:** auth flaw, secret leak, dependency vulnerability, data retention breach.
- **Legal/compliance:** DPDP consent, GST invoicing, consumer refund rules, IP/licence.
- **Delivery:** key-person dependency, unavailable client, late approvals, underestimated QA.
- **Operational:** no on-call, untested backup, domain/SSL expiry, vendor lock-in.
- **Reputational:** outage, misleading claims, data incident, review bombing.

## Rules

1. Every risk has one owner and a review date.
2. Mitigation must be an action, not "monitor".
3. Critical risks require a human decision recorded in the decision log.
4. Risks that materialise become incidents or issues, not deleted rows.
5. Accepted risks record who accepted them and why.
6. Re-score at every gate; closed risks keep their history.

## Top-risk summary (for owner)

| Rank | Risk | Score | Decision needed |
| --- | --- | --- | --- |
| 1 | ... | ... | ... |

## Decision log

| Date | Risk | Decision | Approver | Rationale |
| --- | --- | --- | --- | --- |
| ... | ... | ... | ... | ... |
