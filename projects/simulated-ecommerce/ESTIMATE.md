# Estimate — Simulated E-Commerce Platform

**Author:** Agent 03 · **Reviewer:** R02 · **Status:** Planning ranges, **not a quote**
**Currency:** INR · **Tax:** GST extra · **Date:** 2026-12-14

> Every external price below is an allowance unless marked verified. No vendor quote was obtained. Rates are illustrative.

## 1. Basis

- SRS v0.1 and architecture v0.1.
- Preserve the approved storefront; build new account/checkout/admin surfaces.
- One warehouse, India-only, hosted payments, English UI, 500 SKUs.
- Team assumed: 1 tech lead, 1–2 full-stack engineers, part-time designer, QA, security/performance review, DevOps support.
- Client provides content, product data, policies, gateway KYC and courier accounts.

## 2. Effort (person-days)

| Workstream | MVP | Full (phases 1–3) | Notes |
| --- | --- | --- | --- |
| Discovery / PM | 10–15 | 20–30 | Requirements, ceremonies, client management |
| UX / UI | 10–15 | 20–30 | Checkout/account/admin flows; storefront preserved |
| Frontend | 18–25 | 30–45 | Checkout, account, admin UI; no redesign |
| Backend | 40–55 | 60–85 | Catalogue, cart, orders, auth, payments, admin |
| Database | 10–15 | 18–28 | Schema, migrations, inventory invariants |
| Integrations | 18–28 | 30–45 | Payment, email, WhatsApp/SMS, courier, accounting |
| QA | 20–28 | 32–48 | Automation + manual + regression |
| Security | 8–12 | 14–22 | Review, scans, remediation, retest |
| Performance | 4–7 | 8–15 | Workload model, load/stress, tuning |
| DevOps | 10–15 | 16–26 | Environments, CI/CD, monitoring, backups |
| Documentation / handover | 6–10 | 10–16 | Runbooks, manuals, training |
| **Subtotal** | **154–225** | **258–390** | |
| Contingency 20% | 31–45 | 52–78 | Risk-linked, not padding |
| **Total** | **185–270** | **310–468** | |

**Confidence:** Low–Medium. Requirements are simulated; vendor and client dependencies unresolved.

## 3. Engineering cost (illustrative)

| Blended internal rate (₹/day) | MVP (₹) | Full (₹) |
| --- | --- | --- |
| 4,000 | 7.4L – 10.8L | 12.4L – 18.7L |
| 6,500 | 12.0L – 17.6L | 20.2L – 30.4L |
| 9,000 | 16.7L – 24.3L | 27.9L – 42.1L |

Rates are an internal planning assumption, not market advice. The owner sets the client price, margin and payment terms.

## 4. Infrastructure allowances (monthly)

| Item | Base | Growth | Stress | Status |
| --- | --- | --- | --- | --- |
| App compute (2–12 containers) | ₹6k–15k | ₹15k–35k | ₹35k–80k | Allowance |
| Managed PostgreSQL (HA, PITR) | ₹8k–20k | ₹20k–50k | ₹50k–120k | Allowance |
| Redis (small) | ₹1.5k–4k | ₹4k–10k | ₹10k–25k | Allowance |
| Object storage + CDN | ₹2k–6k | ₹6k–15k | ₹15k–40k | Allowance |
| Backups / cross-region copy | ₹1k–4k | ₹4k–10k | ₹10k–25k | Allowance |
| Monitoring / logs / errors | ₹0–4k | ₹4k–10k | ₹10k–25k | Free tiers have limits |
| Email | ₹0.5k–2k | ₹2k–6k | ₹6k–15k | Allowance |
| SMS / WhatsApp | Usage-based | Usage-based | Usage-based | Verify per conversation |
| WAF / DDoS | ₹0–5k | ₹5k–15k | ₹15k–40k | Allowance |
| Domain / SSL | ₹100–300 | same | same | Verify registrar |
| **Total** | **₹19k–60k** | **₹60k–150k** | **₹1.5L–4L** | ±40% uncertainty |

Excluded: payment gateway fees, courier charges, packaging, content/photo production, legal/tax advice, staff salaries, paid advertising.

## 5. Third-party transaction costs

| Item | Planning range | Notes |
| --- | --- | --- |
| Payment gateway | ~1.8%–2.5% + GST per transaction | Provider/negotiation dependent; verify |
| Refunds/chargebacks | ₹0–₹500+ per event | Policy/provider dependent |
| SMS OTP/transactional | ~₹0.15–₹0.35 per SMS | Verify; DLT registration required in India |
| WhatsApp business | Per-conversation pricing | Template approval, category-dependent; verify |
| Email | ~₹0.02–₹0.20 per email | Provider/volume dependent |
| Courier | Per shipment | Client contract; not software cost |

At 1,500 orders/day × ₹900 AOV, daily GMV is ₹13.5L and payment fees are **₹24,300–₹33,750/day** at 1.8–2.5% before GST — **₹7.29L–₹10.13L/month** (₹8.60L–₹11.95L with 18% GST), roughly **₹87L–₹1.2Cr/year**. A previous draft stated the daily figure as monthly, a 30× understatement. Corrected 2026-12-14 after the R02 review (F-01); the fee is client-borne but must appear in any total-cost-of-ownership figure.

## 6. Maintenance

| Item | Monthly (₹) | Assumption |
| --- | --- | --- |
| Monitoring, patching, backups | 10k–25k | 0.5–1 day/week |
| Support (business hours) | 15k–50k | Based on ticket volume, not registrations |
| Incident reserve | 5k–15k | Funded, not always spent |
| Security/dependency updates | 5k–12k | Monthly + emergency patching |
| **Retainer range** | **₹35k–₹1L** | Scope-dependent |

Rule of thumb: **15–20% of build cost covers engineering maintenance only** — patching, dependency updates and small fixes. It excludes infrastructure, support staffing, on-call and third-party fees. At this plan's own allowances, total annual cost of ownership is **32–87% of build** (R02 review §4.2). Do not sell "free lifetime support".

## 7. Scenarios

| Scenario | Basis | Build cost (₹) | Comment |
| --- | --- | --- | --- |
| S1 Best | MVP, 185 pd × ₹4,000 | 7.4L | Lowest effort and rate; ~20% probability (reviewer judgement) |
| S2 Likely | MVP, 270 pd × ₹6,500 | 17.55L | Top of MVP effort, mid rate; ~50% |
| S3 Worst within stated ranges | Full, 468 pd × ₹9,000 | 42.12L | Top of both ranges; ~30% |
| **Expected value** | Probability-weighted | **22.9L** | Threshold below which a quote has less than even odds of covering cost |

Run cost is separate from build cost. The narrow annual TCO (infrastructure + retainer) is **₹6.5L–₹19.2L**; the loaded TCO including staging, festive provisioning and messaging is **₹11.6L–₹36.7L** (32–87% of build). Payment gateway fees are additional and normally client-borne: ₹7.3L–₹10.1L/month at plan volume (§5). Scenario probabilities are reviewer judgement, not measured. Price must include contingency, QA, security, docs and support; any quote materially below the ₹22.9L expected cost is likely underquoted.

## 8. Unit-economics sanity check (client must provide COGS)

At ₹900 AOV:
- Payment fee ~₹18 (2%)
- Packaging ~₹20–40
- Courier ~₹50–90 (varies by zone/weight)
- Support/returns allowance ~₹15–30
- Free-shipping threshold ₹1,250 subsidises shipping; model the margin impact.

If gross product margin is below ~45%, paid acquisition plus free shipping can make orders unprofitable. This is a business-model issue, not a software fix.

### 8.1 Post-review corrections and open conditions

- **F-01 corrected:** payment fees restated at the correct monthly magnitude (see §5).
- **Sizing is unvalidated:** 1,500 orders/day implies ₹4.05Cr/month GMV and roughly ₹2–6Cr of inventory float, which conflicts with the "small team, one warehouse, manual packing" profile. Client must supply 12 months of real orders/AOV before any quote (R02 F-02, R05 failure scenario 1).
- **Four mandatory lines remain unbudgeted:** independent penetration test, external accessibility audit, staging environment and data/content migration (R02 F-05). They must be quoted or explicitly owner-accepted before a proposal.
- **Commercial terms do not exist yet:** price, margin, payment schedule, liability cap, warranty and change-request rate remain owner decisions (R02 F-03).
- **No price in this document is verified.** All 16 external cost lines are allowances; see `reviews/FINANCIAL_REVIEW.md` §6.
- **Status:** CONDITIONAL only. Not a quote; not approved for sending.

## 9. Risks affecting cost

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Payment KYC/delay | Launch slip | Client starts KYC early; sandbox first |
| Content/product data late | Rework, slip | Content freeze before build; client owner named |
| Courier integration complexity | +10–20 days | Manual tracking fallback for MVP |
| Refund/COD fraud | Support cost | Limits, verification, policy, deposit for high-risk |
| Scope creep (loyalty, apps, ML) | +30–100% | Written change requests; phase gates |
| Security findings | +5–15 days | Budget remediation; don't ship criticals |
| Traffic assumptions wrong | Over/under-provision | Measure, then scale; load test at realistic peak |
| 2M accounts treated as concurrency | Massive overbuild | Educate client; capacity based on orders/DAU |

## 10. What would make this estimate invalid

- More than 500 SKUs/40 categories or complex variants.
- Multi-warehouse, multi-currency, international shipping.
- Custom card processing or stored payment credentials.
- Native mobile apps, marketplace, subscriptions.
- ERP/accounting deep integration with a legacy system.
- Client-mandated stack with no team experience.
- Regulatory review beyond standard DPDP/GST.

## 11. Approval

- R02 verdict: **CONDITIONAL — not approvable as-is** (`reviews/FINANCIAL_REVIEW.md`; twelve conditions C1–C12).
- Council verdict: **FAIL for release; paid discovery only** (`COUNCIL_REVIEW.md`).
- Human price approval: not granted (simulation).
- Proposal sent: no.
- Correction history (2026-12-14): an earlier draft cited an R02 verdict before the review existed (flagged by R03). That was removed; the review has since been completed independently and the fee error corrected.
