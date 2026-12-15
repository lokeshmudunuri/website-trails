# Independent Council Review — Simulated E-Commerce Engagement

**Date:** 2026-12-14 · **Panel:** R01–R05 · **Method:** five independent document reviews, run in separate subagent sessions
**Inputs:** `README.md`, `SRS.md`, `ARCHITECTURE.md`, `ESTIMATE.md`, `VERIFICATION_AND_OPERATIONS.md`
**Nothing was built, deployed, load-tested, scanned or attacked.** No client data or vendor quote was available. Each reviewer worked from documents; no reviewer read another's report before forming a verdict (R01 and R04 explicitly confirm this in their limitations).

## 1. Overall verdict

**FAIL for release readiness. PROCEED WITH CONDITIONS to paid discovery only. No build, quote or client commitment until the conditions in §6 are met.**

This is not a unanimous-sounding verdict imposed on dissent. The five roles answered slightly different questions, and their answers are compatible:

| Reviewer | Question answered | Verdict |
| --- | --- | --- |
| R01 Technical Reality | Can this architecture proceed to a supervised build? | **CONDITIONAL** — build may start after G1–G5; release is not supported |
| R02 Financial Reality | Is the estimate approvable as a proposal? | **CONDITIONAL** — not approvable as-is; 12 conditions |
| R03 Security | Is the design releasable? | **FAIL** — three critical design gaps |
| R04 Product Quality | Can release readiness be established? | **FAIL** — two primary-journey blockers, no traceability |
| R05 Devil's Advocate | Should money be spent on this plan? | **PROCEED WITH CONDITIONS** — paid discovery only |

On the release question, the council is effectively unanimous: **no reviewer would release this system.** On the build question, R01 allows a time-boxed supervised build after five technical gates; R02 and R05 require commercial and client-data conditions first. On the discovery question, all five support validating demand and economics before committing to build.

## 2. What the council agrees is sound

These are real strengths, recorded so the FAIL is not misread as a rejection of the architecture:

- **Modular monolith plus one worker** is the right shape for the stated volume. Microservices, Kubernetes, GraphQL and event sourcing were explicitly refused (ADR-001/006, Architecture §11).
- **Hosted payment checkout** removes card data and materially reduces PCI scope (ADR-003).
- **PostgreSQL as source of truth**, integer paise, UTC, row locks, inventory ledger, append-only audit intent, expand/contract migrations — all boring and appropriate.
- **20 lakh registered accounts were correctly treated as cumulative accounts, not concurrency.** This avoided a catastrophic overbuild. The error is downstream: an unsourced 300 req/s target reappeared and is not reconciled with order volume (R01 S2).
- **The documents do not pretend.** They state that nothing was tested, label assumptions, and refuse to certify security. That honesty is why the findings are actionable.
- **The payment-fee error was corrected during the review cycle**, not defended. The estimate now shows ₹7.29L–₹10.13L/month ex-GST, not ₹24k–₹34k.

## 3. Cross-cutting findings

### F1 — The payment path is the dominant risk, and it fails in four different ways

| Evidence | Finding |
| --- | --- |
| R02 F-01, confirmed independently by R05 §4.1 | Payment fees were understated **30×**. At 1,500 orders/day × ₹900 AOV, the true run rate is **₹7.29L–₹10.13L/month ex-GST** (₹87L–₹1.2Cr/year). The published figure was the daily number labelled monthly. |
| R03 C-3 | Webhook verification is three controls, not a design: no timestamp tolerance, no secret-rotation overlap, no event sequencing, no amount-mismatch behaviour, no chargeback model. Rate-limiting the callback can **drop legitimate payments**. |
| R04 Q-01 | The customer-visible payment-pending journey is undefined. A debited customer with a delayed webhook sees `payment_failed` with no safe retry, no "do not pay again" state, and no duplicate-payment void path. |
| R01 S1 | A verified payment that arrives after the 15-minute reservation expires can oversell: stock has already been released, and no test covers the boundary. |

This is why the payment path is the council's first condition, not a security footnote. It combines money loss, customer harm and inventory corruption in one flow.

### F2 — Demand and sizing are unvalidated and internally inconsistent

- **R01 S2:** 1,500 orders/day at 2–3% conversion implies ~20–30 rps at peak, roughly **an order of magnitude below the 300 rps sustained target**. Alternatively, 20k DAU producing 1,500 orders is a 7.5% daily conversion, two to three times the stated rate. One of the assumptions is wrong; nothing reconciles them.
- **R02 F-02:** 1,500 orders/day × ₹900 is **₹4.05Cr GMV/month, ₹48.6Cr/year**, plus **₹2.2–6.0Cr of inventory float** — against a "small team, one warehouse, manual packing" profile. A 10× lower volume changes affordability by ~20×.
- **R05 A1/A7:** warehouse, festive staffing and support capacity are unmodeled; software can take orders the business cannot pack.
- **R04 Q-04:** 99.9% availability (≤43 min downtime/month) is promised alongside business-hours-only support and no funded on-call rota. One overnight outage exceeds the monthly budget.

**The 20 lakh clarification stands:** 2M is a cumulative account target, not concurrent load. At the plan's own ratios it implies ~100k MAU, ~20k DAU, ~1,000 peak concurrent and ~2,000 burst — a data/storage question, not a 2M-concurrent infrastructure build. But even that model inherits unvalidated volume.

### F3 — Requirements are not traceable and several are silently undelivered

- **R04 Q-03:** FR-019 (content pages, Must), FR-018 (bulk enquiry queue, Should) and FR-014 (ticket capture, Should) have no route or component in the architecture. The frozen storefront cannot satisfy FR-019 as written.
- **R04 Q-05:** there is no FR/NFR → test → evidence matrix. Gates require evidence (privacy audit, restore drill, audit-log immutability, deletion, SEO) that no planned activity produces.
- **R01 S3:** server-rendered category/product pages (NFR-010) conflict with the frozen static storefront (ADR-002). The product page belongs to neither scope.
- **R05 M1–M20:** migration, content production, batch/expiry inventory, GST logic, serviceability, fraud controls, DPDP operations, support staffing, legal pages, analytics, bundles, Telugu search, reservation-expiry policy and handover are missing or unresolved.

### F4 — Security and privacy are asserted, not enforced

- **R03 C-1:** authorisation has no chokepoint and no matrix; per-handler "ownership checks" are how IDOR happens.
- **R03 C-2:** DPDP basis, consent records, retention and deletion are listed as pre-launch unknowns, yet they shape the schema and the data model has no consent/retention fields.
- **R03 H-1/H-6/H-7:** backups are not restore-tested, there is no incident-response runbook, and secret rotation has no overlap procedure. The "no production credentials on laptops" rule has no break-glass path, so an incident will force a violation.
- **R05 legal:** merchant-of-record, DPA, FSSAI, Legal Metrology, Consumer Protection Rules, GST and IP licences all require client/CA/lawyer sign-off and are excluded from the estimate.

### F5 — The operating model contradicts the service promise

- **R01 S7:** ~8 managed services plus 4 integrations do not fit 0.5–1 day/week of operations for a 1–2 engineer team.
- **R02 F-09:** support is understated at plan volume (roughly 1–3 FTE at normal contact rates), while P1 promises "immediate human on-call" and the retainer prices business hours.
- **R04 Q-04, R05 C10:** 99.9% and business-hours support cannot both be true. Either fund 24/7 or publish a lower availability target.

### F6 — There is no executed evidence, and no verified external price

- **R01, R03, R04:** nothing was built, tested, benchmarked, scanned or audited. Every capacity, security and quality claim is a hypothesis.
- **R02 §6:** all 16 external cost lines are allowances; **0 of 16** has a vendor, URL, quote or verification date.
- **R05:** no signed SRS, contract, DPA or SLA exists; the 2M target is a marketing aspiration unless the client says otherwise.

## 4. Numeric reality check

| Metric | Value | Source / status |
| --- | --- | --- |
| Plan volume | 1,500 orders/day; 4,000 festive peak | Assumption, not client data |
| Plan GMV | ₹4.05Cr/month; ₹48.6Cr/year | Derived at ₹900 AOV |
| Payment fees | ₹7.29L–₹10.13L/month ex-GST; ₹87L–₹1.2Cr/year | Derived; corrected after R02 |
| Inventory float | ₹2.2–6.0Cr | Derived from 45% gross margin, 30 days' cover |
| Build cost, stated range | ₹7.4L–₹42.1L | Estimate, all external costs unverified |
| Build cost, expected value | **₹22.9L** | R02 reconstruction; reviewer probabilities |
| Annual TCO | 32–87% of build | R02 §4.2; excludes payment fees |
| Peak API load implied by orders | ~20–30 rps, not 300 rps sustained | R01 S2 |
| Accounts | 2M cumulative → 100k MAU → 20k DAU → 1k concurrent | Planning model, not measured |
| Requirements | 20 FRs, 12 open SRS items | R02/R01/R04 |
| Security findings | 3 critical, 7 high, 16 medium | R03 |
| Quality findings | 2 blockers, 3 high, 9 medium | R04 |

## 5. Divergences and independence notes

- **R01's CONDITIONAL is not a release approval.** It permits a supervised, time-boxed build after G1–G5; it explicitly says release is not supported.
- **R03 and R04 did not read each other's reports.** Their overlapping conclusions (missing evidence, undefined payment recovery, support/SLA contradiction) are independent convergence, not coordination.
- **R02 and R05 independently found the same 30× fee error.** R05 reached it in a different review frame; that is the strongest single validation in the pack.
- **R01 did not read R03's review** and took its FAIL at face value; R04 likewise. This preserves independence but means the council's security and quality verdicts rest on separate evidence, not cross-checking.
- **R03's evidence-integrity annex is partly stale:** it flagged `company/AGENT_STATUS.md` and `company/PROJECT_MEMORY.md` as absent. They were created later in the same working session. The underlying point — cite only artifacts that exist — remains valid and has been applied.
- **The architecture header previously named R01/R03 as reviewers before they had reviewed.** R01 notes this; it has been corrected to record R03's completed review and R01's pending status at the time.

## 6. Consolidated conditions

These merge the reviewers' conditions. They are not optional; each has a test of completion.

| # | Condition | Owner | Test of completion |
| --- | --- | --- | --- |
| C-01 | **Client demand pack:** 12 months of orders, AOV, festive peak, traffic, returns/RTO, support contacts, COGS, CAC, working capital, budget and launch deadline. | Client | Signed data sheet; no figure marked "assumed" where client data exists |
| C-02 | **Commercial term sheet:** price, margin target, payment schedule, advance, late-payment interest, liability cap, warranty, change-request day rate, acceptance criteria, termination and IP terms. | Owner + counsel | Signed term sheet; estimate rebuilt from real terms |
| C-03 | **Corrected estimate:** payment fees, migration, content, staging, independent pen test, accessibility audit, legal/tax, support/on-call, hypercare and contingency all costed or explicitly owner-accepted. | Estimation + R02 | Revised estimate passes R02; no ₹0 line without a documented limit and owner |
| C-04 | **Payment design:** named provider; verification recipe (header, algorithm, encoding, timing-safe compare, tolerance, dual-secret rotation); event ordering and mismatch behaviour; customer-visible pending/retry/duplicate-void journey; reservation-expiry policy. | Architect + Integration + Security | Written design + sandbox matrix + boundary test (late webhook after expiry) |
| C-05 | **Authorisation:** one enforcement chokepoint, `AUTHZ_MATRIX.md`, deny-by-default boot assertion, per-object ownership binding, two-account IDOR tests on every route. | Backend + Security | Matrix reviewed; boot test fails on an unmapped route; IDOR tests pass/fail closed |
| C-06 | **DPDP/legal pack:** data classification, purpose/basis, consent + withdrawal records, retention schedule, deletion propagation, processor register and DPAs, grievance officer, breach procedure. | Client + counsel + Architect | Signed pack; schema reflects it; legal review recorded |
| C-07 | **Backup and incident response:** encrypted backups with key separation and immutability, **pre-launch timed restore drill** into an isolated masked environment, and an IR runbook with named on-call, containment authority and breach decision tree. | DevOps + Maintenance + owner | Restore record with timings; IR tabletop executed; alert reaches a human out of hours |
| C-08 | **Support/SLA reconciliation:** either fund 24/7 on-call or publish a lower availability target with business-hours support, in writing. | Owner + client | Signed SLA matches staffing and price |
| C-09 | **Accessibility:** page/journey inventory, WCAG 2.2 AA criterion mapping, manual AT scripts, keyboard walkthrough, provider-page scope decision and exception register. | UX + QA + external auditor | Manual audit evidence per journey; no critical/serious open |
| C-10 | **Frontend scope ADR:** precisely what "unchanged" means; where product/category pages render; how cart/session/CSRF/CSP integrate; written estimate delta. | Owner + Architect | Signed ADR; estimate reflects it |
| C-11 | **Workload reconciliation:** one table deriving orders → sessions → DAU → rps → concurrency, each factor measured or assumed; load test to the reconciled peak. | Architect + Performance | Reproducible table; p95/p99, error rate, saturation point recorded |
| C-12 | **Migration plan:** user/order export feasibility, password-reset strategy, redirect map, dual-run, rollback and SEO baseline. | Architect + client | Runbook + estimated delta; rollback tested |
| C-13 | **Independent security testing:** named human pen tester, written scope, staging window, budget and remediation reserve. | Owner + R03 | SOW signed; test completed; no open critical/high |
| C-14 | **Contract and data-processing agreement:** SRS baseline signed, DPA in place, SLA, acceptance criteria, liability cap, IP and handover terms. | Owner + client + counsel | Signed contract; SRS no longer "unsigned" |
| C-15 | **Traceability and missing surfaces:** FR/NFR → test → evidence matrix; routes/components for FR-014, FR-018, FR-019 and export; explicit change request for anything removed. | Requirements + QA + Architect | Matrix covers 100% of in-scope requirements; no silent omissions |
| C-16 | **Operational capacity:** warehouse pick-pack timing, festive staffing, support contact rate, courier and returns plan. | Client operations | Timed capacity test and staffing plan; order cap if capacity is exceeded |

**Gate rule:** no proposal until C-01, C-02, C-03 and C-14 are satisfied; no build until C-04–C-06, C-10, C-11, C-15 and C-16 are satisfied; no release until every condition is closed or formally accepted in writing by the owner.

## 7. Release gate scorecard

| Gate | Status | Why |
| --- | --- | --- |
| Requirements baseline | **FAIL** | SRS unsigned; 12 open items; contradictions (search p95, guest checkout, free-shipping margin) |
| Architecture | **CONDITIONAL** | Sound shape; reservation-expiry, Redis failure and product-page rendering unresolved |
| Security design | **FAIL** | R03: no authz chokepoint, no DPDP basis, unverifiable webhook, no IR |
| Payment path | **FAIL** | Fee error, webhook gaps, pending UX undefined, expiry oversell |
| Data/privacy | **FAIL** | No consent/retention model; processor register incomplete |
| Performance | **UNPROVEN** | No benchmark; workload model contradicts itself |
| Accessibility | **FAIL** | Automated-scan-only plan; no manual AT evidence |
| Quality/traceability | **FAIL** | R04 two blockers; no FR/NFR evidence matrix |
| Operations/support | **FAIL** | 99.9% vs business-hours support; no on-call rota |
| Financial | **CONDITIONAL** | R02: ranges honest, but commmercial terms and missing costs |
| Legal/compliance | **FAIL** | No DPA, FSSAI/Legal Metrology/consumer-rule review, IP licence confirmation |
| Migration | **FAIL** | No plan, no estimate, no rollback |
| Observability | **UNPROVEN** | Plan exists; no alert delivery or restore evidence |

## 8. What would change the verdict

- **To CONDITIONAL for a proposal:** C-01, C-02, C-03 and C-14 closed; R02 re-review passes; payment fee and scenario model remain corrected.
- **To CONDITIONAL for build:** R01 G1–G5 closed (expiry policy, workload table, frontend ADR, RPO/RTO, Telugu search spike) plus C-04–C-06, C-10, C-11, C-15 and C-16.
- **To PASS for release:** every critical/high finding closed with retest evidence; independent human pen test with no open critical/high; timed restore drill; manual accessibility audit; payment matrix including late/duplicate/out-of-order webhooks; load test at reconciled peak; signed contract/DPA/SLA; owner acceptance of residual risk.
- **No scan, no document, and no agent can substitute for the human legal, security and financial sign-offs.**

## 9. Sign-off

| Role | Verdict | Artifact | Human review required |
| --- | --- | --- | --- |
| R01 Technical Reality | CONDITIONAL (build) | `reviews/TECHNICAL_REVIEW.md` | Yes — architect/owner |
| R02 Financial Reality | CONDITIONAL (no proposal) | `reviews/FINANCIAL_REVIEW.md` | Yes — owner price approval |
| R03 Security | FAIL (release) | `reviews/SECURITY_REVIEW.md` | Yes — human security specialist |
| R04 Product Quality | FAIL (release) | `reviews/QUALITY_REVIEW.md` | Yes — client/UAT owner |
| R05 Devil's Advocate | PROCEED WITH CONDITIONS (discovery) | `reviews/DEVILS_ADVOCATE_REVIEW.md` | Yes — owner go/no-go |

**Council outcome:** no release; paid discovery only; build conditional on technical and commercial gates. **No reviewer is autonomous, no reviewer signed a contract, and this council is not a professional certification.**

## 10. Limitations

- All five reviews are document-based. No system, code, infrastructure, browser, device, load test, scan or penetration test was available.
- No client financials, traffic, contracts, vendor quotes or legal advice were available.
- Reviewers did not read each other's reports before forming verdicts; this council document was written by the orchestrator from their outputs.
- The simulation is a tabletop exercise, not evidence of production capacity, security or quality.
