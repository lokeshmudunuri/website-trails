# Verification & Operations Plan — Simulated E-Commerce Platform

**Status:** Plan only. **None of these tests were executed.** No system was built.

## Part A — QA Strategy (Agent 10)

### A1. Test approach

Risk-based pyramid: unit for money/stock logic; integration for API+DB; contract tests for payment/courier; E2E for primary journeys; exploratory for abuse and edge cases; accessibility and cross-browser for customer surfaces. QA is independent of engineering.

### A2. Environments and data

| Environment | Data | Purpose |
| --- | --- | --- |
| Local | 50 SKUs, seeded users | Development |
| Test/CI | Ephemeral; synthetic | Unit/integration/contract |
| Staging | 500 SKUs, 2M synthetic users, 1M synthetic orders | E2E, load, UAT |
| Production | Real | Smoke + monitoring only; no destructive testing |

No real personal data in test/load environments. Payment tests use provider sandbox accounts.

### A3. Priority test areas

1. **Money:** price, variant, coupon, shipping, tax, totals, rounding, refunds.
2. **Inventory:** reservations, expiry, concurrent checkout, oversell, cancellation.
3. **Payments:** success, failure, cancel, duplicate webhook, out-of-order webhook, amount mismatch, refund, reconciliation.
4. **Auth/authorisation:** session lifecycle, password reset, role escalation, IDOR (two users), admin MFA.
5. **Orders:** state machine, cancellation, partial refund, address validation, pincode serviceability.
6. **Notifications:** retries, duplicates, consent, template variables, provider failure.
7. **Accessibility:** keyboard, focus, screen reader smoke, contrast, form errors.
8. **Compatibility:** Chrome/Android, Safari/iOS, Firefox, Edge; 360px–1440px.
9. **Data migration:** legacy orders/customers, redirects, SEO, rollback.
10. **Regression:** critical journeys on every release.

### A4. Release gates

| Gate | Requirement |
| --- | --- |
| Unit/integration | 100% pass; no skipped critical tests |
| E2E | Primary journeys pass in staging |
| Payment | Sandbox matrix complete; webhook idempotency proven |
| Inventory | 100-parallel-checkout test: no oversell |
| Accessibility | No critical/serious axe issues on primary journeys; keyboard verified |
| Security | No open critical/high; R03 verdict |
| Performance | NFR targets met or owner-accepted |
| UAT | Client sign-off on sample orders |
| Rollback | Tested or documented with owner acceptance |

### A5. Defect policy

S1 data loss/payment/auth outage → stop; S2 primary journey → release block; S3 fix/schedule; S4 backlog. Every fix retested independently. Residual risk documented.

## Part B — Security Plan (Agent 11)

### B1. Assets and actors

Assets: accounts, addresses, order history, payment references, admin access, inventory, audit logs. Actors: guest, customer, support, inventory, finance, admin, worker, external provider, attacker.

### B2. Top threats and controls

| Threat | Control | Verification |
| --- | --- | --- |
| IDOR — read another customer's order | Ownership check in query + policy layer | Two-account tests on every object route |
| Admin takeover | MFA, strong sessions, least privilege, audit, no shared accounts | Auth review + DAST |
| Payment webhook forgery/replay | Signature verification on raw body; unique event id; server-side amount check | Replay/duplicate tests |
| Price/coupon tampering | Server recomputes; coupon constraints; no client trust | Negative tests |
| Inventory race / oversell | Row locks/transactions; reservation ledger | 100-concurrent test |
| Credential stuffing / OTP abuse | Rate limits, lockout, generic errors, monitoring | Load + abuse tests |
| PII exposure in logs | Log scrubbing, field allow-list, retention | Log review |
| Supply-chain compromise | Lockfile, pinned deps, SCA, CI least privilege | Scans + review |
| Refund fraud | Human approval, limits, audit, reconciliation | Workflow test |
| DDoS / cost attack | CDN/WAF, rate limits, budget alerts | Config review |

### B3. Standards and tools

OWASP ASVS 5.0 L2-aligned, OWASP Top 10, DPDP Act 2023, PCI-DSS scope reduction via hosted checkout. Candidate tools (not installed): Semgrep, Trivy, Gitleaks, OWASP ZAP, npm audit. Automated scans are triaged, never certification.

### B4. Required before launch

- Threat model and authz matrix reviewed.
- SAST/dependency/secret scans with no unaccepted critical/high.
- DAST on staging within written scope.
- Independent human penetration test for payment/auth flows.
- Incident response, breach notification and backup access tested.
- R03 audit with explicit limitations.

**No "fully secure" claim will be made. Absence of evidence is not evidence of absence.**

## Part C — Performance Plan (Agent 12)

### C1. Workload model (assumptions, not facts)

- 2,000,000 registered accounts (cumulative), 100k MAU, 20k DAU, 1,000 peak concurrent, 2,000 burst.
- 1,500 orders/day average, 4,000 festive peak; AOV ₹900.
- 300 req/s sustained, 600 req/s burst; search 100 req/s.
- Read:write ratio ~20:1; checkout conversion ~2–3%.
- Peak factor 3× average; festive factor 5×.

### C2. Benchmarks

| Metric | Target |
| --- | --- |
| Catalogue API p95 | <300 ms |
| Search p95 | <300 ms |
| Cart/quote p95 | <500 ms |
| Checkout intent p95 | <800 ms |
| Payment webhook processing p95 | <1 s |
| Error rate at peak | <0.5% |
| Availability | 99.9% monthly |
| Recovery after burst | <2 min |

### C3. Test sequence

1. Smoke (1 user) — correctness baseline.
2. Load (300 rps, 1k concurrent, 60 min) — steady state.
3. Peak/festive (600 rps, 2k concurrent, 15 min).
4. Burst (0→600 rps in 30 s, hold 5 min).
5. Soak (150 rps, 8 h) — leaks/connections/disk.
6. Stress (ramp to failure) — saturation point and graceful degradation.
7. Failover (DB restart, Redis loss) — recovery behaviour.

### C4. Evidence and limits

Report p50/p95/p99, error rate, throughput, CPU/memory/connections, DB plans/locks, queue depth. State environment parity, synthetic data realism, third-party sandbox limits and traffic-shape limitations. No production load test without written authorisation; no capacity claim without the workload model and limits.

## Part D — Deployment Plan (Agent 13)

### D1. Environments

Dev (local), staging (production-like, protected), production (India region). Separate accounts, databases, secrets and payment modes. No production credentials on laptops.

### D2. Pipeline

```
lint → unit → build → integration → image scan → staging deploy
→ E2E/smoke → manual approval → production deploy (same artifact)
→ smoke + monitor → release record
```

### D3. Release strategy

- Rolling deploy behind load balancer; 2 instances minimum.
- Expand/contract migrations: add nullable columns → backfill → switch reads/writes → remove old.
- Feature flags for checkout/pricing changes.
- Rollback: redeploy previous image; forward-fix DB; restore only with owner approval.
- Change window for customer-facing work; status page and support brief.

### D4. Human approvals

Production deploy, DNS/SSL, paid resources, payment live mode and destructive migrations require named human approval with a recorded change ticket.

### D5. Go-live checklist

- [ ] Backups + restore evidence
- [ ] Monitoring/alerts tested to a human
- [ ] Payment sandbox + one low-value live test (client-approved)
- [ ] Smoke tests pass
- [ ] Rollback plan and owner
- [ ] Support briefed and contactable
- [ ] Legal pages published
- [ ] Analytics consent verified

## Part E — Maintenance Plan (Agent 15)

| Cadence | Activity |
| --- | --- |
| Continuous | Uptime, error rate, payment failure, queue depth |
| Daily | Backup success, failed jobs, critical tickets, expiry watch |
| Weekly | Patch review, ticket trends, cost anomaly, access sample |
| Monthly | Health report, dependency updates, renewal calendar, restore due |
| Quarterly | Restore drill, access review, incident retrospective, load re-test if growth |

**Severity:** P1 site down/payment/data risk → immediate human on-call; P2 degraded/backup failure/SSL <7 days → same day; P3 next business day; P4 weekly. AI may diagnose read-only; production changes require approval.

**Renewals:** domain, SSL, hosting, gateway, SMS/WhatsApp, monitoring. Alerts at 30/14/7 days. Never auto-purchase.

**Support scope:** business-hours email/WhatsApp; response targets agreed in writing; refunds and compensation require human approval. Monitoring is not a substitute for on-call staff.
