# Final Report — Simulated E-Commerce Engagement

**Date:** 2026-12-14 · **Author:** Orchestrator (OpenCode primary) · **Inputs:** Agent 02–13 simulation documents + five independent council reviews
**Status:** Tabletop exercise. **No system was built, deployed, load-tested, scanned, penetration-tested or connected to a payment provider.** No client data or vendor quote was used.

## 1. Executive verdict

| Question | Answer |
| --- | --- |
| Can a food brand run catalogue, accounts, cart, checkout, payments, orders, inventory, admin, notifications, support, monitoring and backups on this design? | **Yes — as a supervised, phased build at a realistic volume, after the council conditions are met.** |
| Is the plan releasable today? | **No.** R03 and R04 return FAIL for release readiness; R01 allows only a supervised build after five gates; R02 will not approve a proposal; R05 allows paid discovery only. |
| Is 20 lakh registered users feasible? | **Yes, as a cumulative account target.** It is a data, privacy and support burden — not a 20-lakh-concurrent infrastructure requirement. |
| Is 20 lakh concurrent users feasible? | **No — not at this budget, and not a realistic requirement for this business.** It would require a fundamentally different architecture. |
| Can this be quoted now? | **No.** The estimate has no price, no commercial terms and no verified external costs, and four mandatory delivery lines remain unbudgeted. |
| What should happen next? | **Sell a paid, time-boxed discovery.** Validate demand, margin, content, operations and build-vs-buy before committing to build. |

The architecture is directionally sound. The economics, evidence and operating model are not ready. Those are different problems, and only the second set blocks progress.

## 2. What this exercise did and did not prove

### Produced

- A v0.1 SRS: 20 functional requirements, 12 non-functional requirements, roles, integrations, exclusions and open questions.
- A proposed architecture: modular monolith + worker, PostgreSQL, Redis, hosted checkout, object storage/CDN, observability, backup and deployment plans.
- An estimate: effort, engineering cost, infrastructure allowances, third-party fees, maintenance and scenarios.
- Verification and operations plans: QA, security, performance, deployment, maintenance.
- Five independent reviews, each written by a separate role with no shared chat context.
- A corrected estimate after R02 found a 30× payment-fee error and R03 found unsupported citations.

### Not proved

- That any of it builds, performs, scales, is secure, is accessible, or is operable.
- That the client has the assumed volume, margin, budget, content, warehouse capacity or payment KYC.
- That any vendor price is current or real.
- That migration from an existing site would preserve accounts, orders or SEO.
- That 20 lakh accounts can be acquired, supported or retained.

**Evidence on disk:** `SRS.md`, `ARCHITECTURE.md`, `ESTIMATE.md`, `VERIFICATION_AND_OPERATIONS.md`, `COUNCIL_REVIEW.md`, `reviews/*.md`.
**Commands executed:** none against a built system. The only earlier repository checks were `npm run check`, `/api/health` and `/api/products` on the existing frozen Kshatriya Foods demo — separate from this simulation.

## 3. Feasibility matrix

### Feasible with standard engineering

| Capability | Condition |
| --- | --- |
| Catalogue, categories, variants, pricing | Clean product data and a content owner; 500 SKUs is small for PostgreSQL |
| Search | English/typo search is routine; **Telugu and romanised search needs a one-day spike** before it is promised |
| Accounts, addresses, order history | Standard auth/session design; requires the authorisation and DPDP conditions |
| Cart and checkout | Standard, provided server recomputes totals and inventory reservations are correct |
| Hosted payments (UPI/cards/netbanking) | Provider KYC and a complete webhook/pending-state design; do not store card data |
| Orders, admin, inventory ledger | Standard CRUD plus a state machine; refunds and stock adjustments need audit and approval |
| Notifications (email/WhatsApp/SMS) | Provider selection, consent, template approval and DLT registration; usage-based cost |
| Support ticketing | Buy or use a shared inbox before building a custom ticket system |
| Monitoring, backups, deployment | Managed services plus runbooks; restore must be tested, not assumed |

### Feasible but expensive or operationally demanding

| Capability | Why |
| --- | --- |
| 99.9% availability | Requires 24/7 response, redundant infrastructure and tested failover. Business-hours support cannot deliver it. |
| 2M-account data platform | Storage is affordable; the cost is PII protection, consent, deletion, support and legal process, not disk. |
| Festive peak (4,000 orders/day) | Warehouse staffing, packing, courier pickup and support scale faster than software. |
| Migration from the current site | Account/order export, password-reset strategy, redirect map, dual-run and rollback are real work and are currently unbudgeted. |
| Multi-language/Telugu UI | Content and i18n work; defer until the English/Telugu-name experience is proven. |
| Real-time analytics/recommendations | Not needed for v1; buy or defer. |

### Infeasible or unjustified at this stage

| Item | Verdict |
| --- | --- |
| 20 lakh concurrent users | Infeasible at this budget and not required. Registered ≠ concurrent. |
| Microservices, Kubernetes, event sourcing, GraphQL | Unjustified for 1,500 orders/day; operational cost exceeds benefit. |
| Custom payment card form | Avoid; hosted checkout removes PCI scope. |
| 2M synthetic users + 1M orders in staging | Overkill and expensive; use a representative subset. |
| Custom analytics/CRM/loyalty platform | Buy or defer; not a differentiator. |
| Fixed launch date without content, KYC and legal sign-off | Infeasible without cutting scope or accepting legal/security risk. |
| "Fully secure", "unhackable" or "PCI compliant" claims | Cannot be made by this studio or these agents. |

### Risky even after build

| Risk | Why |
| --- | --- |
| Free shipping above ₹1,250 at ₹900 AOV | Subsidy and margin interaction is unmodeled; at 30% uptake it is ₹6.75L–₹12.15L/month. |
| COD | Fraud, RTO, remittance and support cost; policy and limits required. |
| Discount/coupon stacking | Margin leakage and abuse; one coupon, server-side, capped. |
| Single-region deployment | One regional outage is a full outage; accept explicitly or fund DR. |
| Frozen storefront + new account/checkout | Integration contract, CSP/CSRF and cart ownership must be decided in writing. |
| AI-assisted security work | Valuable for review, not a substitute for a human penetration test or certification. |

## 4. The 20 lakh question

The client's figure is **cumulative registered accounts**, not simultaneous users. The plan's own ratios:

| Layer | Value | Basis |
| --- | --- | --- |
| Registered accounts (3-year target) | 2,000,000 | Client statement |
| Monthly active users | ~100,000 (5% of registered) | Planning assumption |
| Daily active users | ~20,000 (20% of MAU) | Planning assumption |
| Peak concurrent | ~1,000 (5% of DAU) | Planning assumption |
| Festive burst | ~2,000 for 5 minutes | Planning assumption |
| Orders/day | 1,500 average; 4,000 festive | Planning assumption, **unvalidated** |
| API load implied by orders | ~20–30 req/s at peak | R01 derivation from 2–3% conversion |
| Stated API target | 300 req/s sustained; 600 burst | **Contradicts the order-derived figure** |

**What 2M accounts actually means:** roughly 100k monthly actives, 20k daily actives and 1k concurrent sessions. That is a normal PostgreSQL workload. The hard parts are account security, PII lifecycle, support and legal compliance — not server capacity.

**What it does not mean:** 2M people shopping at once. Designing for that would multiply infrastructure and operational cost for a scenario the business will not see. R01's workload contradiction must be resolved before any capacity claim or load-test target is credible.

## 5. Recommended architecture

Keep it boring:

```
CDN / WAF
  → 2 stateless app instances (availability + rolling deploy, not load)
  → PostgreSQL primary (transactions, constraints, PITR backups)
  → Redis only for shared sessions, rate limits and short-lived cache
  → object storage + CDN for images/invoices
  → worker + PostgreSQL queue for email, WhatsApp, webhooks, reconciliation
  → hosted payment checkout + verified webhooks
  → logs, metrics, traces, uptime checks, alerts to a named human
```

Decisions that survive review:

- Modular monolith + one worker (ADR-001).
- Hosted checkout (ADR-003).
- PostgreSQL as source of truth; integer paise; UTC; row locks; inventory ledger.
- No Kubernetes, microservices, GraphQL or event sourcing for v1.
- Two app instances for availability, not because 2M registrations require it.
- Redis is optional until shared sessions/rate limits actually need it; if used, its failure mode must be designed.

Open technical decisions:

- Where product/category pages render (static storefront vs server-rendered) — owner ADR required.
- Reservation-expiry and late-payment policy.
- Redis degradation semantics (fail-closed for auth/OTP, explicit for sessions).
- Telugu/romanised search approach.
- Single-region RPO/RTO honesty.

## 6. Cost reality

### Build

| Item | Range / value | Status |
| --- | --- | --- |
| Stated build range | ₹7.4L–₹42.1L | Planning range, not a quote |
| Low-end rate risk | ₹4,000/day is likely below the fully loaded cost of the specified team | R02 F-04; never use as a client-facing price |
| Expected value (R02 reconstruction) | **₹22.9L** | Reviewer probabilities, not measured |
| Missing lines | Independent pen test, external accessibility audit, staging, migration, content production, legal/tax, on-call, hypercare | **Unbudgeted** |
| External prices verified | **0 of 16** | All allowances |

### Run

| Item | Value | Status |
| --- | --- | --- |
| Narrow annual TCO (infra + retainer) | ₹6.5L–₹19.2L | 32–46% of build |
| Loaded annual TCO | ₹11.6L–₹36.7L | 58–87% of build; excludes payment fees |
| Payment fees at plan volume | **₹7.29L–₹10.13L/month ex-GST** (₹87L–₹1.2Cr/year) | Client-borne; corrected after R02 |
| GMV at plan volume | ₹4.05Cr/month; ₹48.6Cr/year | Derived; unvalidated |
| Inventory float implied | ₹2.2–6.0Cr | Derived; unassigned |

**The unit-economics warning:** at ₹900 AOV, payment fee, packaging, courier and support consume roughly ₹104–₹187 per order (11.6–20.7% of AOV). At a 45% gross margin, contribution before acquisition is about ₹191–₹286 per order. Free shipping above ₹1,250 can erase much of that. If the client cannot supply COGS and CAC, the business case is unproven regardless of software quality.

**What this is not:** a price, a vendor quote, a funding plan or a guarantee. No proposal may be sent until R02's conditions and the council's C-01/C-02/C-03/C-14 are met.

## 7. Top failure modes

| Rank | Failure | Why it is likely | Early warning |
| --- | --- | --- | --- |
| 1 | Demand/volume assumptions are wrong | 1,500 orders/day is a planning guess, not client data | No 12-month order export; actual volume <150/day |
| 2 | Unit economics fail | Fees, free shipping, packaging and returns are unmodeled against real COGS | Client withholds COGS; free-shipping uptake high |
| 3 | Payment reconciliation breaks | Webhook design incomplete; pending UX undefined; fee line was wrong by 30× | Pending orders >0.5% for 30 min; "money debited" tickets |
| 4 | Festive operations collapse | One warehouse, manual packing, business-hours support | Timed pick-pack capacity <500/day; support backlog |
| 5 | Security/privacy incident | No authz chokepoint, no DPDP pack, no IR runbook, no pen test budget | MFA gaps; PII in logs; unpatched dependencies |
| 6 | Migration loses SEO/accounts/orders | No migration plan or estimate; password hashes may not export | No URL inventory; no dual-run; no redirect map |
| 7 | Support/SLA mismatch | 99.9% target vs business-hours staff; no on-call rota | P1 outside hours unanswered; SLA credits |
| 8 | Scope creep | Loyalty, apps, ML, custom support/analytics are predictable asks | Verbal requests; no change-request rate |
| 9 | Key-person/handover failure | Small team, one region, credentials concentrated | No second engineer; client never trained |
| 10 | Legal/regulatory non-compliance | FSSAI, Legal Metrology, consumer rules, GST, DPDP, IP licences | No CA/lawyer sign-off; no DPA; imagery licence unclear |

## 8. Human vs automation

### Safe to automate (with review)

- Code scaffolding, refactoring and test generation.
- Unit/integration/E2E test execution and regression runs.
- SAST, dependency and secret scans; triage is human-confirmed.
- CI builds, artifact promotion and deployment **execution after human approval**.
- Monitoring alerts, backup jobs, reconciliation reports and renewal reminders.
- Documentation drafts, changelogs, runbook drafts and audit checklists.
- Data export/import scripts in isolated environments with synthetic data.

### AI can assist, but a human decides

- Architecture options and ADRs.
- Effort estimates and scenario models.
- Security threat models and test plans.
- Incident triage and log analysis.
- Requirements analysis and traceability.
- Vendor comparison and build-vs-buy analysis.

### Must remain human

- Setting price, margin, payment terms and liability.
- Client data access, DPA and DPDP decisions.
- Payment gateway KYC, merchant-of-record and settlement.
- Legal, tax, FSSAI, consumer-rule and IP decisions.
- Independent penetration test and security sign-off.
- Production deploy, DNS/SSL changes and destructive migrations.
- Refunds, payouts, chargeback disputes and compensation.
- Incident command, breach notification and public statements.
- Risk acceptance and go/no-go.
- Contracts, hiring and external commitments.

### Must never be autonomous

- Moving money, issuing refunds or changing payout accounts.
- Deleting production data or altering backups.
- Rotating or exporting production credentials.
- Changing DNS, SSL or production access.
- Certifying security, accessibility or legal compliance.
- Signing contracts or accepting liability.
- Contacting clients, vendors or customers without approval.
- Purchasing services or creating paid resources.

## 9. Agent company — what was actually demonstrated

| Claim | Reality |
| --- | --- |
| 15 operational roles + 5 reviewers defined | Yes — 20 role specifications and 20 OpenCode wrappers exist |
| Roles executed | 5 of 20 (all reviewers); 15 operational roles were not exercised |
| Tested | 5 reviewer roles completed a real document task; outputs are on disk |
| Autonomous | **0** — no scheduler, no approval software, no production access |
| Independent | Procedurally yes: separate sessions, no shared chat; substantively limited: same orchestrator, same model family, same source documents |
| Reliable | Not proven; step limits truncated one review, and outputs still need human review |

**What the exercise did demonstrate:** independent reviewers caught a 30× arithmetic error, a workload contradiction, an undefined payment-pending journey, missing authorisation enforcement and a support/SLA conflict. That is genuine value.

**What it did not demonstrate:** that agents can build, test, secure or operate a production commerce system without human control. They cannot, and this report does not claim it.

## 10. Conditions before a real build

Minimum set, consolidated from the council:

1. **Client data pack:** 12 months of orders, AOV, traffic, festive peak, returns, support contacts, COGS, CAC, budget and working capital.
2. **Commercial term sheet:** price, margin, payment schedule, liability cap, warranty, change-request rate and acceptance criteria.
3. **Corrected estimate** including migration, content, staging, pen test, accessibility audit, legal/tax, on-call and hypercare.
4. **Payment design:** named provider, webhook verification/rotation/ordering, pending/retry/duplicate-void UX, reservation-expiry policy.
5. **Authorisation design:** one chokepoint, matrix, deny-by-default assertion and per-object tests.
6. **DPDP/legal pack:** consent, retention, deletion, processor register, DPAs, grievance officer and breach procedure.
7. **Backup/IR:** encrypted, immutable, restore-tested; named on-call and incident authority.
8. **Support/SLA:** fund 24/7 or publish a lower availability target in writing.
9. **Accessibility:** manual WCAG 2.2 AA audit plan and evidence, not axe alone.
10. **Frontend scope ADR:** what "unchanged" means and where product/category pages render.
11. **Workload reconciliation:** orders → sessions → DAU → rps → concurrency, with measured/assumed labels.
12. **Migration plan:** export feasibility, password reset, redirects, dual-run and rollback.
13. **Security testing budget:** named human pen tester, scope and remediation reserve.
14. **Contract/DPA/SLA:** signed SRS baseline, data-processing agreement and acceptance criteria.
15. **Traceability:** every in-scope FR/NFR has a test and evidence; missing surfaces are added or formally removed.
16. **Operational capacity:** timed warehouse pick-pack, festive staffing, support and courier plan.

## 11. Recommended next steps

1. **Sell paid discovery (1–2 weeks).** Do not quote or build on guesses.
2. **Collect the client data pack** and build a contribution-margin model with real COGS, fees, courier and returns.
3. **Run build-vs-buy/upgrade analysis.** The current site already has accounts, orders, cart and SEO; upgrading may beat rebuilding.
4. **Audit content and operations:** top SKUs, missing FSSAI/label data, photos, pick-pack timing and support contact rate.
5. **Decide payment provider and start KYC**; confirm merchant-of-record and settlement ownership.
6. **Resolve the frontend scope ADR** and the workload contradiction before architecture freeze.
7. **Produce a corrected, signed estimate and term sheet**, then re-run R02.
8. **Only then** start a supervised build with the council's gates and a human release authority.

## 12. Honest limitations

- This is a **tabletop simulation**, not a production implementation, benchmark or certification.
- No code was written for the simulated system; no test, scan, load test, restore drill or penetration test was executed.
- No vendor price, client financial, traffic figure, contract or legal opinion was obtained.
- The reviewers are AI roles, not licensed engineers, lawyers, accountants or security professionals. Their output is structured analysis, not professional advice.
- The estimate is a planning range with unverified allowances, not a quote.
- The 20 lakh model is an assumption set; the client's actual numbers may change the architecture, cost and feasibility materially.
- Nothing in this report authorises spending, deployment, data access, external communication or a client commitment.
