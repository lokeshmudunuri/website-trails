# Financial Reality Check — Studio & Engagement

**Date:** 2026-12-14 · **Prepared by:** OpenCode primary (R02 checklist) · **Status:** Planning opinion, not financial advice, not a quote

## 1. Current cash reality

| Item | Current state | Financial meaning |
| --- | --- | --- |
| Client revenue | None contracted (no proposal signed) | No income yet; all work is investment |
| AI model cost | Current session uses a free-tier model | ₹0 direct, but rate limits/data terms apply; not a business guarantee |
| Tools installed | Free/open-source only | ₹0 licence; time and maintenance still cost |
| Hosting | Local only | ₹0 now; recurring once deployed |
| Frontend | Built in-house, owner-approved | Sunk effort; protect it, don't rebuild |
| Simulation | Tabletop | ₹0 infrastructure, but does not prove production economics |

**Do not confuse a free model with a free business.** Human time, review, support, legal and on-call are the real costs.

## 2. What the client is buying (and not)

- A differentiated storefront (already built) plus a production commerce layer.
- Not "20 lakh users included". Registered accounts are a data/ops outcome, not a capacity product.
- Not unlimited support, free content, free photography, free payment fees or free hosting.
- Not a guarantee of sales, conversion, rankings or uptime beyond a written SLA.

## 3. Cost buckets often missed

| Bucket | Why it matters | Planning allowance |
| --- | --- | --- |
| Payment gateway fees | 1.8–2.5% + GST of GMV | At ₹13.5L/month GMV → ₹24k–₹34k/month |
| SMS/WhatsApp | Marketing/OTP/status; template approval | Usage-based; verify provider |
| Email | Receipts/status | Low but non-zero |
| Hosting/DB/Redis/storage | Scales with traffic/data, not registrations alone | ₹19k–₹60k/month base planning |
| Backups/cross-region | Actual recovery capability | Add 10–20% of infra |
| Monitoring/error tracking | Free tiers expire/limit | ₹0–₹10k/month |
| Security testing | Human pen test for payments/auth | One-off, budget explicitly |
| Content/photo/video | Brand-quality assets | Client-owned or separately quoted |
| Support staff | Orders/refunds/complaints | Biggest recurring human cost |
| Maintenance engineering | Patching, deps, incidents | 15–20% of build/year |
| Legal/CA/DPDP | Contracts, GST, privacy | Professional fees |
| Courier/returns/COD fraud | Business cost, not software | Client unit economics |
| Contingency | Rework, integration surprises | 20% of build |

## 4. Estimate stress test

Simulation planning: 185–270 person-days MVP, 310–468 full. At an illustrative blended ₹6,500/day: **₹12.0L–₹17.6L MVP**, **₹20.2L–₹30.4L full** (internal cost, before margin/GST). At ₹4,000/day, MVP ₹7.4L–₹10.8L.

Reality checks:
- A quote under ~₹7L for a payment-enabled, tested, documented, monitored e-commerce build is likely underquoting.
- "We'll add tests/security later" moves cost into incidents and rework, usually larger.
- A 2M-account requirement does not justify a ₹1 crore infrastructure build at launch.
- Free hosting tiers and free AI models are not SLAs.

## 5. Margin and cash risks

| Risk | Effect | Mitigation |
| --- | --- | --- |
| Fixed-price scope creep | Margin collapse | Signed SRS, change requests, phase billing |
| Client delays content/KYC | Idle capacity, slipped date | Mobilisation fee, dated client responsibilities |
| Payment gateway delay | Launch blocked | Start KYC before build; sandbox first |
| Underestimated support | Monthly loss | Support tiers, ticket caps, business hours |
| Refund/COD fraud | Direct loss | Policy, limits, verification, reserve |
| Infra cost spike | Surprise bill | Budget alerts, caps, cost review |
| Security incident | Legal/reputational | Budget pen test/incident reserve; insurance review |
| Key-person dependency | Delivery stop | Documentation, second trained operator |
| Free-tier change | Cost/outage | Paid capacity reserved before launch |
| Client pays late | Cash crunch | Milestone payments, deposit, pause clause |

## 6. Break-even framing (illustrative)

If the studio carries ₹1.5L/month in human/tool overhead, it needs either:
- one maintenance retainer of ~₹50k–₹1L plus project work, or
- ~1–2 small projects per quarter at healthy margin.

The simulation does not create revenue. The fastest ethical path is a **paid Phase 0/discovery** with the client, then a phased build with client-owned infrastructure and a maintenance retainer.

## 7. What must be true before quoting

1. Client confirms budget range and decision maker.
2. Requirements baseline and exclusions signed.
3. Payment gateway/courier choices and KYC owner confirmed.
4. Content/asset licence confirmed.
5. Hosting account ownership and budget approved.
6. Security pen-test and legal review scoped.
7. Internal rate, contingency and margin approved by the owner.
8. Support scope/hours priced.

## 8. Verdict

**CONDITIONAL.** The technical plan can be profitable only with phased scope, 20% contingency, client-owned recurring costs, a paid support retainer and a bounded change process. Current state has **no contracted revenue**; do not spend on paid tools or infrastructure before a signed engagement or explicit owner approval.

## 9. Not verified

- Actual vendor pricing (no quotes obtained).
- Client budget, GMV, COGS and conversion.
- Human day rates and team availability.
- Insurance, tax and legal costs.
