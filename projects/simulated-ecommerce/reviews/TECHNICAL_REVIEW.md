# Technical Reality Review — Simulated E-Commerce Platform

**Reviewer:** R01 — Technical Reality Checker (Independent Audit Council)
**Date:** 2026-12-14 · **Type:** Document review only · **Nothing built, nothing executed**
**Inputs:** `SRS.md` v0.1 · `ARCHITECTURE.md` v0.1 · `ESTIMATE.md` · `VERIFICATION_AND_OPERATIONS.md`
**Independence:** I did not author, estimate or design any part of this system. My alternative proposals are not approved by me; only the owner may accept them.

---

## 1. Verdict

**CONDITIONAL** — proceed to a **supervised, time-boxed build** (G1–G4 below), **not** to release.

The architecture is deliberately boring and, in shape, appropriate: a modular monolith for 1,500 orders/day is the right call, and the document explicitly refuses microservices, Kubernetes, GraphQL and event sourcing (ARCHITECTURE §11). That refusal is the single strongest technical decision in the pack and it should be protected from scope drift.

The condition is not the shape. It is that four material contradictions inside the documents are unresolved, every number in the scale model is a hypothesis, and the pack contains **zero executed evidence** — by its own admission (VERIFICATION p.3). A build can start while those are settled; a release cannot. Two of the four contradictions change schema and flow, so starting to code before deciding them creates rework, not progress.

Note also that R03 already returned **FAIL for release readiness** (ARCHITECTURE header). I did not read `SECURITY_REVIEW.md` — it is outside my assigned inputs — so I take that verdict at face value and do not re-litigate it.

---

## 2. Findings by severity

### S1 — Critical: oversell window at the reservation-expiry boundary
**Evidence:** ARCHITECTURE §6 step 1 (reservation TTL 15 min); §6 step 4 (release on failure/abandon); §6 step 3 (webhook → mark paid → decrement reserved stock); §9 row "Payment provider — webhook delay → orders pending". SRS NFR-007: "No oversell".
**Gap:** the flow defines reserving, releasing on expiry, and converting on payment, but never defines what happens when a **verified payment succeeds after its reservation has already been released**. At that point the stock is sold to another buyer; an unconditional decrement either drives `on_hand` negative or takes stock already promised. The tester plan does not cover this — §6 and VERIFICATION A4 only test *simultaneous* checkouts (100 parallel for 10 units), which is the easy case.
**Remediation:** define the expiry-vs-payment state transition before schema freeze; the business outcome (hold, refund, backorder, or re-reserve-and-may-fail) is an **owner decision**, the mechanism is the architect's. Add a DB constraint preventing negative available stock, and a test with an injected delayed webhook. This is the only finding I consider build-blocking for the inventory module.

### S2 — High: the workload model contradicts itself and nothing is measured
**Evidence:** SRS §9 (1,500 orders/day avg; 2–3% conversion); VERIFICATION C1 (100k MAU / 20k DAU / 1,000 peak concurrent / 300 req/s sustained / 600 burst / peak factor 3×); ARCHITECTURE §8 (same table, "any number here is a hypothesis until measured").
**Gap:** these cannot all be true at once. 1,500 orders/day at 2–3% conversion implies ~50k–75k sessions/day (~0.7/s average). At a realistic 10–30 requests per session that is single-digit rps average, ~20–30 rps at 3× peak — roughly **an order of magnitude below the 300 rps sustained target**. Conversely, 20k DAU producing 1,500 orders is a 7.5% daily conversion, two to three times the stated 2–3%. The error direction matters: if orders are right, the load target and the infra allowance are inflated; if rps is right, the 500-SKU/one-warehouse operating model that the whole estimate rests on (ESTIMATE §1, §10) is wrong.
**Credit where due:** the pack correctly refuses to read "20 lakh registered" as concurrency (SRS §8, ARCHITECTURE §8). That confusion was defused. It has simply reappeared downstream as an unsourced rps figure.
**Remediation:** produce one reconciled table in which orders/day, sessions, DAU, rps and concurrency are derived from each other by stated factors, marked measured or assumed, and restate NFR-001/003 from it. Until then no capacity claim, sizing or load-test target in this pack is defensible.

### S3 — High: server-rendered SEO pages contradict the frozen storefront
**Evidence:** SRS NFR-010 ("server-rendered category/product pages"), FR-001 (SEO-friendly URLs, 500 SKUs); ARCHITECTURE ADR-002 and §3.1 (storefront "existing HTML/CSS/JS, unchanged"; only account/checkout/admin become server-rendered).
**Gap:** product and category pages belong to neither list. Either they stay in the static frontend (and NFR-010 is not met as written), or they are reimplemented in Fastify (and the approved design is rebuilt, product templates exist twice, and the frozen-frontend constraint is partly fiction). ESTIMATE §2 budgets 18–25 frontend days on the assumption that the storefront is preserved — the second path breaks that line item.
**Remediation:** an owner decision, recorded as an ADR, on where product/category pages render and who owns their templates. If server-rendered, the frontend estimate needs a written delta. **Limitation:** I was not permitted to inspect the storefront, so I cannot verify what it currently renders or whether it is already SEO-adequate.

### S4 — High: NFR-008 recovery targets are not supported by ADR-005
**Evidence:** NFR-008 (RPO ≤15 min, RTO ≤4h); ADR-005 (single India region, accepted risk); ARCHITECTURE §9 ("Single region → full outage → Accept initially; backup copy in second region").
**Gap:** a cross-region *backup copy* does not deliver a 15-minute RPO — that requires continuous WAL archiving or a cross-region replica, neither of which is in §2 or §3. And 4-hour RTO assumes a new region's database, containers, secrets, DNS and payment webhook re-registration can be stood up and verified, unattended, from a cold backup. No such runbook exists and no restore has been timed. RPO/RTO is currently an aspiration attached to an accepted single-region risk.
**Remediation:** either re-baseline NFR-008 to what one region plus backups actually delivers (and state the real RTO honestly to the client), or produce a costed warm-standby design plus a staging restore timed end-to-end. Both are owner decisions; I propose neither.

### S5 — Medium-High: Redis is a shared SPOF that can fail a security control open
**Evidence:** ARCHITECTURE §3 (app "stateless"; sessions in Redis/DB); §7 (rate limits on login, reset, OTP, checkout, coupon, webhook, search); §9 ("Redis down → sessions/rate limits degrade → fallback DB sessions only if designed").
**Gap:** the causal chain is inverted in the document. Two instances exist for availability (NFR-002) and rolling deploys (VERIFICATION D3), not for load; Redis exists *because* there are two instances. So a small managed Redis becomes a single point of failure for the availability that motivated the whole shape: an outage logs out every customer mid-checkout **and** disables the brute-force and OTP limits at the exact moment of an incident. "Only if designed" is an admission that the fallback does not exist.
**Remediation:** a written degradation decision per subsystem — sessions (fail to DB, or reject), and rate limits (fail-closed for auth/OTP/webhook, fail-open for search) — plus a failover test (VERIFICATION C3 step 7 already schedules Redis loss; it currently has nothing to verify against).

### S6 — Medium: Telugu search on Postgres FTS is asserted, not shown
**Evidence:** SRS FR-002 (search by Telugu name); ARCHITECTURE §1 and ADR-004 (PostgreSQL full-text + `pg_trgm`, revisit at >50k SKUs).
**Gap:** stock PostgreSQL ships no Telugu text-search configuration or stemmer, so `to_tsvector` on `name_te` will not tokenise Telugu as FR-002 implies; the realistic behaviour is substring matching via `pg_trgm`. Whether that satisfies "search by Telugu name" is unproven either way. This is my technical judgement, not a measured result — I ran nothing — and it is exactly the kind of claim ADR-004 should have carried evidence for.
**Remediation:** a one-day spike on 50 real Telugu product names and 30 queries, recording hit rate and p95 on the target Postgres config; then either confirm ADR-004 or reword FR-002 to the proven capability. Cheap now, expensive after launch.

### S7 — Medium: maintainability is asserted against a team that is thinner than the runbook
**Evidence:** ESTIMATE §1 (1 tech lead, 1–2 full-stack engineers, part-time designer, "DevOps support"); §6 (monitoring/patching/backups at 0.5–1 day/week); VERIFICATION Part E (daily backup/job/ticket checks, weekly patch and cost review, monthly dependency updates, quarterly restore drill and access review); ARCHITECTURE §9 (key person → "second trained person"); ESTIMATE §2 (6–10 days documentation/handover total).
**Gap:** the operating surface is roughly eight managed services (two app containers, worker, Postgres+PITR, Redis, object storage, CDN/WAF, LB) plus four third-party integrations. Part E's cadence — including a quarterly timed restore drill and monthly dependency patching across that surface — does not fit in 0.5–1 day/week. "Second trained person" names no person, no budget, and no handover days. For a 1–2 engineer team this is the most likely way the system degrades quietly: not a crash, just unpatched dependencies and a backup nobody restored.
**Remediation:** name the operational owner and the second person; reconcile the Part E hours against the retainer hours and the documentation budget; if they disagree (they do), the estimate is the document that is wrong.

### S8 — Medium: vendor exit paths are named, not specified
**Evidence:** ARCHITECTURE §9 (email fallback; "provider abstraction" for WhatsApp/SMS); §11 (no vendor selected); ADR-003 (hosted checkout).
**Gap:** "provider abstraction" overstates portability for WhatsApp, where switching means new message templates through a re-approval process — a calendar delay measured in days to weeks, not a code change. Nothing covers how pending orders, `provider_ref` history and reconciliation records move if the **payment gateway** is replaced; that is the hardest exit in the pack and it is not mentioned. There is also no data-export requirement (order history, PII) as a contractual leaving right, which matters for DPDP obligations.
**Remediation:** one page per critical vendor: what is stored, what is provider-specific, what the migration path is, and what the re-approval lead time is. Add a customer-data export as a stated requirement, not a good intention.

### S9 — Medium: the estimate is optimistic at the low end for the stated scope
**Evidence:** SRS §4 (20 functional requirements, including payments, refunds, coupons, GST invoicing, audit log, RBAC, tickets, monitoring) and §7 (12 items "must be resolved before build"); ESTIMATE §2 (backend 40–55 days, QA 20–28, DevOps 10–15, security 8–12; total 185–270 MVP) and §2 confidence "Low–Medium".
**Gap:** 20 FRs across ~200 MVP person-days is ~10 days per requirement across every discipline including QA and security. The backend line alone covers catalogue, cart, auth, orders, payments, webhooks, refunds and admin; the admin surface with RBAC, an order state machine, refund approvals and an audit log is itself plausibly 15–25 days. QA 20–28 days must cover ten test areas including load and accessibility. The range is directionally honest but the lower bound will not hold.
**Mitigation already present and worth keeping:** the contingency is labelled risk-linked rather than padding, the third-party fees are separated out, and §11 explicitly refuses to cite an R02 verdict that did not exist — a self-correction after R03 flagged it. That is the behaviour I want to see more of, and it raises rather than lowers the bar for the next claims.
**Remediation:** add calendar lead times for gateway KYC, DLT registration and WhatsApp template approval as dates, not effort days; re-baseline the lower bound after S2 and S3 are decided.

### S10 — Low (track, don't block)
- Hot-row contention: `SELECT ... FOR UPDATE` on one variant row (ARCHITECTURE §6) serialises every checkout of a bestseller. Manageable at this volume, but the concurrency test should target a single hot SKU, not 10 units of an arbitrary one.
- Stack currency: Node.js 22 LTS and PostgreSQL 16 are supportable today but will be mid-maintenance by build start; confirm current LTS status at kickoff rather than trusting this document's snapshot (I did not check online).
- Document hygiene: SRS NFR-004 says "ASVS L2", VERIFICATION B3 says "ASVS 5.0 L2" — pin one version.
- Missing ADRs for non-obvious choices that Company Rules #23 requires: reservation-expiry policy, Redis failure policy, invoice numbering, single-region DR. Each maps to a finding above.

---

## 3. Justified vs premature decisions

**Justified now, keep:**
- ADR-001 modular monolith + worker. Correct for the volume; the alternatives cost more to operate than they save.
- ADR-003 hosted checkout. Removes PCI scope for a team with no payments specialist. Non-negotiable.
- Postgres as source of truth, integer paise, UTC, append-only audit log, idempotency keys, expand/contract migrations, separate admin prefix + MFA. All boring and all right.
- ADR-006 no Kubernetes, ADR-007 Postgres queue. Right-sized; the revisit triggers (>1M jobs/day) are stated, which is what a good ADR does.
- Two app instances — but for **availability and rolling deploys**, not for load. The documents should say so, because that is the argument that survives S2.

**Premature — asserted before evidence exists:**
- Every instance size and rps figure in §8 (S2). Sizing before measurement is a guess wearing a table.
- NFR-008 RPO/RTO (S4). A target, not a capability, until a restore is timed.
- The Redis decision is *conditionally* justified: right for shared sessions, but its failure semantics are undecided, so it currently converts an availability feature into a security risk (S5). Decide the semantics, then the choice stands.
- "Provider abstraction" for WhatsApp (S8): the abstraction is cheap, the re-approval is not.

**Correctly deferred:** Terraform "when the team is ready" (§1), search-engine replacement (ADR-004 trigger), multi-region active-active (§11). Deferring these is judgement, not omission.

---

## 4. Required evidence before build and before release

**Before build starts (gates G1–G5, testable):**
1. **G1** Reservation-expiry transition written and owner-accepted; DB constraint blocking negative availability; test proving a verified payment arriving 20 min after expiry cannot oversell (S1).
2. **G2** One reconciled workload table (orders ↔ sessions ↔ DAU ↔ rps), each factor marked measured or assumed; owner confirms which; NFR-001/003 restated from it (S2).
3. **G3** Owner ADR on product/category page rendering, with an estimate delta if server-rendered (S3).
4. **G4** Either NFR-008 re-baselined to single-region reality **or** a costed warm-standby design with a timed staging restore (S4). Plus the per-subsystem Redis degradation decision (S5).
5. **G5** Telugu search spike result: 50 real product names, 30 queries, hit rate and p95 recorded; FR-002 wording matches what was proven (S6).

**Before release (mostly already in the plan — these are the ones I would not let be waived):**
- Oversell test on a **single hot SKU** and at the reservation boundary, not only simultaneous checkouts.
- Payment matrix: success, failure, cancel, duplicate, out-of-order, amount mismatch, refund, and **late webhook**. Sandbox completion is a gate, not a checklist tick.
- Load test at the reconciled peak from G2, reporting p95/p99, error rate and the saturation point — not at 300 rps by default.
- IDOR two-account tests on every object route; admin MFA; IDOR on invoices and exports.
- **Timed** restore drill, not a documented rollback. VERIFICATION A4 currently accepts "tested **or** documented with owner acceptance" — for money and inventory data that alternative should be removed.
- Invoice numbering under concurrency plus the client CA's review of tax fields (FR-017).
- Failover behaviour for DB restart and Redis loss (C3 step 7) with the G4 decision actually verified.
- Accessibility: axe plus manual keyboard on cart → checkout → confirmation.

---

## 5. Residual risks

1. **Single region.** Accepted. One regional outage is a full outage; the client should hear that sentence in plain language, not as "ADR-005".
2. **Key person.** Still unresolved and still the highest-probability cause of a bad year two.
3. **Team versus surface area.** 1–2 engineers maintaining eight managed services plus four integrations is the design's weakest link, not its architecture.
4. **Estimate lower bound.** Low–Medium confidence with 12 open requirements items; expect the tail, not the midpoint.
5. **Unpriced dependencies.** No vendor selected and no KYC started (ARCHITECTURE §11, ESTIMATE §4). All infrastructure and transaction costs are allowances at ±40%.
6. **Legacy data and current traffic are unknown** (SRS §7 items 7 and 9). Migration scope and existing customer/order volume cannot be sized from these documents.
7. **COD, if approved.** Fraud and return exposure enter a system whose refund workflow is already the thinnest-specified part.
8. **2M accounts as a long-term liability.** Data minimisation and deletion (NFR-005) are stated as principles; retention periods are unresolved (SRS §7 item 7).
9. **Frozen storefront.** I could not inspect it. If it is not SEO-adequate today, S3 gets more expensive, not less.

---

## 6. Limitations of this review

- **Document-only.** I read five documents (`SRS`, `ARCHITECTURE`, `ESTIMATE`, `VERIFICATION_AND_OPERATIONS`, plus role and company rules). I inspected no code, no repository contents and no storefront source, by instruction.
- **No benchmark, no load test, no spike.** Every performance, capacity and search claim above is analysis of text. Nothing was executed. No number in this review is measured.
- **No production access**, no staging access, no vendor accounts, no pricing verified against any provider.
- **Not reviewed:** `SECURITY_REVIEW.md`, `FINANCIAL_REVIEW.md`, `COUNCIL_REVIEW.md` and any ADR file beyond the summaries in ARCHITECTURE §10. R03's FAIL is taken at face value from the architecture header; its reasoning is outside my evidence.
- **Judgement flagged as such:** the Telugu FTS limitation (S6), the Redis fail-open consequence (S5) and the LTS currency note (S10) are reviewer technical opinion pending verification, not findings I proved.
- This review does not approve the architecture, does not propose a replacement for it, and cannot substitute for the independent human security review required by Company Rules #26.
