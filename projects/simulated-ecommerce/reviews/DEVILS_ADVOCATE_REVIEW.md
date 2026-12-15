# Devil's Advocate Review — Simulated E-Commerce Engagement

**Reviewer:** R05 — Devil's Advocate (Independent Audit Council)  
**Date:** 2026-12-14  
**Scope:** `projects/simulated-ecommerce/` — README, SRS, ARCHITECTURE, ESTIMATE, VERIFICATION_AND_OPERATIONS  
**Status:** Desk review of a tabletop simulation. No system was built, deployed, load-tested or security-tested.  
**Verdict:** **PROCEED WITH CONDITIONS** — proceed to paid discovery; do not proceed to build, quote or client commitment until the conditions in §1 are met.

## 0. Summary

This plan is better than most: it labels assumptions, refuses to claim 2M-user capacity, chooses a boring modular monolith, and defines release gates. Those are real strengths. But if used as the basis for a real engagement, the most likely six-month failure is a business-model and operations failure already visible in the documents:

- The order-volume assumptions imply a **₹48.6 crore/year** business run by a small team with manual packing.
- The payment-fee line is understated by roughly **30×**.
- Migration, content, support, legal and on-call work are missing from the estimate.
- The "unchanged frontend" constraint conflicts with the SRS's SEO and checkout requirements.

**Headline test:** *"Regional food brand's new ₹30 lakh store takes festive orders it cannot pack, charges customers it cannot reconcile, and loses the organic traffic it already had."*

## 1. Verdict and conditions

**PROCEED WITH CONDITIONS — to paid discovery only.** If C1–C5 cannot be met before a quote, the correct verdict becomes **DO NOT PROCEED**: a custom build should not be priced on guesses.

| ID | Condition (must be true before…) | Evidence required | Gate |
| --- | --- | --- | --- |
| C1 | Demand baseline: 12 months orders/traffic/AOV/festive peak/returns/support contacts | Client export or signed statement; source named | Before quote |
| C2 | Written budget range and approval authority; client confirms affordability of build + 12 months run + maintenance | Signed internal go/no-go; client email/PO | Before quote |
| C3 | Contribution-margin model with actual COGS, packaging, courier, gateway, returns, free shipping; CA/finance sign-off | Spreadsheet + sign-off | Before quote |
| C4 | Corrected estimate: payment fees, migration, content, pen test, legal, support/on-call, hypercare, staging, contingency | Revised ESTIMATE with assumptions | Before quote |
| C5 | Build-vs-buy / in-place-upgrade analysis with 3-year TCO | ADR with decision and reasons | Before quote |
| C6 | Written decision on "unchanged frontend": required changes for cart/session/CSRF/CSP/SEO routes/bundles; estimate delta | Owner-signed scope note | Before build |
| C7 | SRS v0.2 resolving missing requirements and contradictions; client + owner sign-off | Signed SRS | Before build |
| C8 | Migration plan: user/order export feasibility, password reset, redirect map, dual-run, rollback, SEO baseline | Migration runbook + estimate | Before build |
| C9 | Legal/tax/compliance review: FSSAI, Legal Metrology, Consumer Protection (E-Commerce) Rules, GST, DPDP, merchant of record, IP/licences | Client CA/lawyer sign-off; DPA | Before build |
| C10 | Support/on-call model priced: hours, languages, staffing, P1 response, 99.9% feasibility or lower SLA | Support plan + contract terms | Before launch |
| C11 | Security: named independent pen tester, budget, incident/breach plan, cyber-insurance decision | Pen test SOW; IR runbook | Before launch |
| C12 | Contract: phase scope, acceptance criteria, change control, payment schedule, IP, DPA, liability cap, warranty, handover, kill fee | Signed contract | Before build |
| C13 | Success metrics defined: paid orders, contribution margin, checkout success, repeat rate, support contacts/order, on-time delivery | Metrics spec + baseline | Before launch |
| C14 | Owner risk acceptance for remaining unknowns recorded in `DECISIONS.md` | Signed risk register | Before each gate |

## 2. Ranked failure scenarios

Ranked by likelihood × impact, assuming launch occurs and we look back six months later.

| # | Failure in six months | Likelihood | Impact | Early warning | Mitigation |
| --- | --- | --- | --- | --- | --- |
| 1 | **Demand/volume assumptions are wrong.** The client overpays for unused scale, or the lean build cannot handle real festive peak. | High | High | Discovery cannot produce 12 months of order data; actual orders <100/day; the only number available is "20 lakh users"; no analytics. | Measure first; size to measured peak; phase gates; launch lean; contract change control; rescope if data contradicts assumptions. |
| 2 | **Unit economics fail.** Payment fees + free shipping + packaging + returns make orders unprofitable; client cuts spend or delays payments. | High | High/Critical | COGS/margin withheld; AOV below ₹900; free shipping widely used; payment fee line understated; returns/COD high. | Contribution-margin model before build; reprice shipping; negotiate gateway rates; cap discounts; prepaid incentives; no loss-making free shipping. |
| 3 | **Festive operations collapse.** 4,000 orders/day cannot be picked, packed, shipped or supported; late deliveries, refunds, chargebacks. | Medium-High | High | Manual packing, one warehouse, no seasonal staff plan; timed capacity <500/day; business-hours support only; manual courier. | Ops capacity plan; seasonal staff; pre-pack bundles; order caps; realistic delivery promises; courier SLA; status comms. |
| 4 | **Migration loses SEO, accounts or orders.** Organic revenue drops; customers cannot log in; old orders vanish. | Medium | High | No analytics/Search Console access; no URL inventory; unknown password-hash export; no redirect plan; no dual-run. | SEO crawl/redirect map; staged cutover; password-reset campaign; order import; dual-run; rollback; baseline before launch. |
| 5 | **Payment edge cases and reconciliation backlog.** Paid-but-unfulfilled orders, double charges, "money debited" tickets. | Medium | High | Pending orders >0.5% for >30 min; settlement mismatches; webhook failures; support tickets "money debited". | Idempotency; late-payment policy; reservation-expiry handling; reconciliation dashboard; daily finance review; sandbox matrix; low-value live test. |
| 6 | **Security/privacy incident.** Account takeover, admin compromise or PII leak triggers trust loss and DPDP obligations. | Medium | Critical | No MFA enforcement; shared admin accounts; PII in logs; no pen-test budget; no incident plan; unpatched dependencies. | MFA/RBAC; independent pen test; log scrubbing; DPDP incident runbook; breach counsel; cyber insurance; least privilege; encrypted backups. |
| 7 | **Client cannot supply content, decisions or KYC.** Launch slips and cost grows. | High | Medium-High | No named decision maker; <50% SKU data complete; KYC not started; approvals >1 week; no content owner. | RACI; content freeze; KYC week 1; decision SLA; phase gates; kill fee; launch top SKUs only. |
| 8 | **Support/SLA mismatch.** 99.9% promised, business-hours support delivered; disputes or penalties. | Medium | Medium-High | 99.9% target vs business-hours support; no on-call rota; alerts to one person; P1 response >30 min; ticket backlog. | Define support hours/SLA in writing; price 24/7 separately; lower SLA to 99.5% with business-hours P1; staff/outsource; status page; escalation. |
| 9 | **Scope creep and unnecessary features.** Loyalty, apps, custom ticket system, analytics, ML, "Amazon parity" requests. | High | Medium | Verbal requests; no change log; client compares to Amazon/Flipkart; "while you're at it" asks. | Written change requests; out-of-scope list; phase gates; trade-off conversations; defer/decline/charge. |
| 10 | **Key-person/handover failure.** Only one engineer knows the system; client cannot operate admin; agency holds all access. | Medium | Medium-High | Credentials in one person's account; no runbooks/training; no second engineer; client staff never used admin. | Docs; recorded training; access escrow; client-owned accounts; two trained client admins; handover checklist; warranty period. |
| 11 | **Legal/regulatory non-compliance.** Missing FSSAI/labelling data, GST invoice issues, DPDP consent gaps, consumer-rule gaps. | Medium | High | No CA/lawyer review; no grievance officer; GST treatment unresolved; no DPA/consent records; no image/font licence confirmation. | Compliance checklist; client CA/lawyer sign-off; block launch until signed off; DPA; consumer rules; labelling; licence confirmation. |
| 12 | **Vendor failure or price change.** Payment gateway, WhatsApp/SMS, courier or hosting outage/price rise disrupts operations/margin. | Medium | Medium | Single provider; no contract/price lock; WhatsApp template rejection; courier API outage; gateway settlement delay. | Provider abstraction; email/manual fallback; contract terms; monitor pricing; evaluate alternate provider; status comms. |

**Most likely single cause:** #1 and #2 are two sides of the same problem. The plan is sized for a large business while the estimate's cost model assumes much smaller volume. Until the client's actual orders and margins are on the table, every other number is a guess.

## 3. Assumption kill-list and cheap falsifiable experiments

These are the load-bearing assumptions. Most are labelled "planning assumption" in the README, but the estimate and architecture inherit them as if they were facts. Each experiment is desk-based, client-owned, and cheap enough to run before money is committed.

| # | Assumption that must be true | Why it matters | Current evidence | Cheap falsifiable experiment | Kill/re-scope trigger |
| --- | --- | --- | --- | --- | --- |
| A1 | 1,500 orders/day average and 4,000 festive peak are realistic. | Drives infra, warehouse, support, cost, and the business case. | Planning assumption only; README §2 says "not client facts"; SRS §9 repeats them. | Pull 12 months of orders from current site/WhatsApp/offline/accounting; count daily orders, AOV, festive peak. 1–2 days. | If actual <150/day, rescope to lean MVP. If >2,000/day, validate ops capacity before build. |
| A2 | The client can fund ₹20–40L build + ₹60k–1.5L/month + fees. | No budget range is known; estimate is not a quote. | SRS §7 item 10 missing; ESTIMATE §11 says approval not granted. | Present three fixed-price options (lean/full/over-scoped) and ask for written selection/PO. 1 meeting + 1 day. | If budget <₹10L, do not propose full build; offer phased/lean or decline. |
| A3 | Contribution margin is positive at ₹900 AOV with free shipping above ₹1,250. | Fees + packaging + courier + returns can make orders unprofitable. | SRS §8 flags the conflict; ESTIMATE §8 says client must provide COGS; none supplied. | One-page margin model with actual COGS, courier rate card, packaging, gateway fee, return rate. 1 day + CA review. | If contribution margin <10–15% before marketing, do not launch free shipping/paid ads; reprice. |
| A4 | Custom build is cheaper/better than upgrading the current platform or buying a commerce platform. | Live site already has accounts, orders, cart, delivery selector; custom build is ₹20–40L + maintenance. | No build-vs-buy analysis or ADR in ESTIMATE/ARCHITECTURE. | 3-year TCO for (a) upgrade current Next.js/Supabase, (b) Shopify/WooCommerce/headless, (c) custom. 2–3 days. | If a platform meets 80% of Musts at <50% 3-year TCO, recommend platform/hybrid. |
| A5 | The current live site cannot be upgraded in place cost-effectively. | Rebuilding may discard working accounts/orders/SEO. | WEBSITE_AUDIT says live site has accounts/orders/cart; actual code/admin/payment unknown. | 2-day technical audit with client access: stack, admin, payment, data model, limitations. | If upgrade path is viable, pivot to upgrade; do not rebuild for its own sake. |
| A6 | 500 SKUs with complete content are available at launch. | Content is the usual launch blocker; estimate excludes content/photo production. | Our build has 40 products; live catalogue unknown; SRS assumes 500. | Audit 20 random SKUs for name, Telugu name, weight, price, stock, HSN, FSSAI label, shelf life, 3+ photos. 1 day. | If <50% complete, launch top 50–100 SKUs; add content workstream and cost. |
| A7 | Warehouse and support can handle the assumed volume. | Software can take orders ops cannot fulfil; festive failure is a trust event. | SRS §2 says small team, one warehouse, manual packing; no capacity plan. | Time 10 real orders pick-pack-label; count current support contacts/order; extrapolate. Half day. | If capacity <500 orders/day, cap orders, add seasonal staff, or delay scale features. |
| A8 | Client can complete payment KYC and be merchant of record. | No live payments without KYC; settlement/chargeback liability must sit with client. | SRS §7 item 2 missing; ESTIMATE §9 flags KYC delay. | Client submits KYC to provider sandbox/test; track approval steps. 0 cost, 1–2 weeks lead time. | If KYC not started by week 2, launch date is at risk; do not build around an unapproved provider. |
| A9 | Migration of users/orders/SEO is feasible and cheap. | Losing accounts/rankings can erase the upgrade's value. | ESTIMATE has no migration line; QA mentions data migration as a test area only. | Export current users/orders; inventory top 50 URLs; test redirect mapping; check password-hash portability. 1–2 days. | If export impossible, plan password reset/dual-run; add migration cost; set SEO baseline. |
| A10 | Accounts are required for the 2M target and do not hurt conversion. | Account mandate adds friction, support and privacy burden; 2M is a vanity metric. | SRS §7 item 11 unresolved; FR-009; client target. | A/B or fake-door guest vs account checkout on current site/WhatsApp; survey 20 customers. 2–3 days. | If guest checkout lifts completion, make accounts optional; do not optimize registrations over orders. |
| A11 | Postgres FTS + `pg_trgm` is enough for Telugu/transliterated search. | Search failure loses sales; Telugu is a core user need. | ADR-004; no Telugu search spike; `pg_trgm` is not transliteration. | Prototype 20 real queries (Telugu, transliteration, typos) against PG FTS/trgm; measure relevance. 1–2 days. | If <80% relevant, add synonym/transliteration table or search service; add cost. |
| A12 | 99.9% availability is affordable with the proposed support model. | 99.9% needs 24/7 response; business-hours support cannot meet it. | NFR-002; VERIFICATION Part E says business-hours support; no on-call rota. | Cost a 24/7 rota vs business-hours + 99.5% SLA; compare. 1 day. | If client won't fund 24/7, offer 99.5% with business-hours P1 or adjust contract. |
| A13 | Legal/tax/compliance can be handled by the client without blocking launch. | FSSAI/Legal Metrology/Consumer Protection/GST/DPDP gaps can block or fine. | SRS §7 items 1, 4, 7; ESTIMATE excludes legal/tax. | Client CA/lawyer reviews a one-page compliance checklist; name owner and dates. 1–2 weeks. | If no owner/date, do not launch; add compliance workstream. |

**The cheapest experiment that could falsify the whole plan:** A4/A5. If the current site can be upgraded, or a commerce platform meets most Musts at a fraction of the 3-year TCO, the custom build is unnecessary. Run this before refining the architecture.

## 4. Hidden costs and scope-creep risks

### 4.1 Hidden costs

| Cost | Why it is hidden / evidence | Indicative impact | Action |
| --- | --- | --- | --- |
| **Payment gateway fees** | ESTIMATE §5 says "at 1,500 orders/day × ₹900 AOV, payment fees are roughly ₹24k–₹34k/month." Arithmetic: 1,500 × ₹900 = ₹13.5L/day; 1.8–2.5% = **₹24.3k–33.75k/day**, or **₹7.3L–10.1L/month**. The stated figure is exactly what 1,500 orders **per month** would produce. Either the volume or the fee line is wrong. | **~30× understated**; ₹87L–1.21Cr/year at the stated volume. | Fix the model; reconcile one month of gateway settlements; show the client the real number. |
| **SMS/WhatsApp** | 45,000 orders/month × 2–3 messages = 90k–135k messages. ESTIMATE says "usage-based" with no monthly figure. | ~₹13.5k–47k/month for SMS at ₹0.15–0.35; WhatsApp pricing must be verified. | Add to TCO; start DLT/template approval in week 1. |
| **Support staffing** | 45k orders/month; 1–3% contact rate = 450–1,350 tickets/month. ESTIMATE line is ₹15k–50k/month. | 0.5–2 FTE before multilingual/7-day coverage; likely exceeds the line. | Staff model; SaaS helpdesk; canned responses; measure contacts/order. |
| **Content production** | 500 SKUs × photos, copy, Telugu names, weights, FSSAI/label data; explicitly excluded from ESTIMATE §4. | Weeks of client/agency work; the usual launch blocker. | Content audit; budget; launch top SKUs; name a content owner. |
| **Migration** | Users, orders, SEO URLs, DNS, dual-run; no line in ESTIMATE. | 10–30+ days and SEO risk; can consume the 20% contingency. | Add migration workstream; redirect map; password reset; rollback. |
| **External pen test / accessibility audit** | VERIFICATION Part B requires an independent human pen test; ESTIMATE has review/scans/remediation, no external tester line. | Not budgeted; obtain 2–3 written quotes and allow scheduling lead time. | Get quotes; budget; book early. |
| **Legal/tax/CA/FSSAI** | ESTIMATE §4 excludes legal/tax advice; SRS §7 lists unresolved legal/tax items. | Professional fees; launch delay. | Client-owned; compliance checklist; sign-off gate. |
| **Staging/load-test infrastructure** | Infra table reads as production run cost; staging/load tests not separately priced. | Cloud cost for load tests; building 2M synthetic users/1M orders is overkill. | Right-size staging; use a representative synthetic subset. |
| **Returns/COD/reverse logistics** | Not modeled; food returns typically cannot be resold for food-safety reasons; COD adds remittance/fraud. | Refund + courier + disposal cost; working capital. | Policy; reserve; prepaid incentives; COD caps. |
| **24/7 on-call** | Maintenance table has an incident reserve, not a rota. | Staffing/retainer; 99.9% requires it. | Price separately or lower SLA. |
| **Monitoring/logging overage** | Free tiers have limits; traces/logs at 45k orders/month. | Ingestion/retention cost. | Budget; sample logs; set retention. |
| **Image/CDN egress** | Allowance ±40%; 500 SKUs × images at 100k MAU. | Could exceed base. | Measure; optimise; CDN. |
| **Hypercare/warranty** | Not costed. | 2–4 weeks post-launch bug fixing and support surge. | Add to estimate; define warranty vs change request. |
| **Insurance/breach response** | Not mentioned. | Cyber liability, forensics, notification. | Evaluate; client policy; retain counsel. |
| **Training/handover** | 6–10 days may be low for admin, support and finance. | Client cannot operate; support burden returns to studio. | Add training; recorded sessions; checklists. |
| **Seasonal warehouse staff** | Client cost, not software, but launch-critical. | Festive capacity. | Ops plan; budget. |
| **Gateway/template/DLT onboarding** | Lead time, not effort. | Launch slip. | Start week 1; track as critical path. |

**Total-cost framing:** At the stated volume, payment fees alone exceed the entire build cost every year. At a more realistic small-brand volume, the build cost may exceed annual revenue. Both statements can be true because the plan never anchors cost to verified revenue. That is the single most important number to fix.

### 4.2 Scope-creep risks

| Request | Why it is tempting | Risk | Recommendation |
| --- | --- | --- | --- |
| Custom ticket system | FR-014 "ticket capture"; support need. | Duplicates SaaS; builds admin UI; maintenance. | Shared inbox/helpdesk; store ticket link. |
| Custom analytics dashboard | FR-015 sales/orders/stock. | Vanity metrics; duplicates gateway/accounting/GA. | Basic ops dashboard; export; use existing tools. |
| Coupon stacking | FR-012 coupons/offers. | Margin leakage; support disputes; fraud. | One coupon per order; server-side; caps. |
| Reviews | Roadmap Phase 3. | Moderation, abuse, legal; not in SRS. | Defer; use Google/Instagram reviews initially. |
| Bulk/festive enquiry automation | FR-018. | Low volume; custom CRM. | Form + email/WhatsApp queue; manual. |
| Loyalty/subscriptions | Common client ask. | Complex billing, churn, support. | Defer; written change request. |
| Native apps/marketplace/ML recommendations | "Amazon parity." | Enormous scope; no evidence of demand. | Decline for v1; revisit after measurement. |
| Multi-language UI | Telugu content need. | UI/i18n complexity; content translation. | English UI + Telugu product names first. |
| COD | Customer convenience. | Fraud, RTO, remittance, support. | Defer until fraud/ops controls exist. |
| Automated refunds | FR-013. | Fraud, reconciliation. | Manual approval first; automate later. |
| Full returns portal | FR-013. | Food-safety disposal, policy complexity. | Policy + support workflow first. |
| Microservices/K8s/GraphQL/event sourcing | "Scale." | Operational overhead with no measured need. | Reject; ADR-001/006 are correct. |
| 2M-user optimisation | Client target. | Overbuild; privacy burden. | Measure; 2M is cumulative accounts, not concurrency. |
| Redesign | "Upgrade." | Breaks owner-approved frontend; rework. | Frozen frontend; written change approval. |

## 5. Missing requirements, contradictions and technical debt

### 5.1 Missing requirements

These are not "nice to haves." Each will cause rework, a launch slip, or a trust incident if discovered after build.

| ID | Gap | Why it matters | Resolve before |
| --- | --- | --- | --- |
| M1 | **Migration** of users, orders, addresses, SEO URLs and DNS from the live site. | The storefront README calls migration a key ask; ESTIMATE has no line. Lost rankings/accounts can erase the upgrade's value. | Build |
| M2 | **Content production and CMS.** 500 SKUs with photos, Telugu names, weights, descriptions, HSN, labels; pages versioned. | ESTIMATE excludes content/photo production; admin product CRUD is not a content pipeline. | Build |
| M3 | **Food inventory:** batch, expiry, FEFO, damaged/returned stock, shelf-life rules. | Shipping expired/soon-expiring food is a legal/trust risk; data model has no batch/expiry. | Build |
| M4 | **Omnichannel stock.** Website, WhatsApp/Instagram orders, retail/warehouse sales may share stock. | Without sync, oversell is likely; "one warehouse" does not mean one channel. | Build |
| M5 | **Tax/GST:** HSN, rates, inclusive/exclusive pricing, shipping tax, invoice numbering, place of supply, CA sign-off. | "GST-ready" (FR-017) is not a requirement; tax logic is nontrivial and audit-sensitive. | Build |
| M6 | **Shipping serviceability and rate engine.** Pincode source, courier zones/weights, free-shipping margin, COD availability. | FR-005 requires pincode serviceability; manual checks are impossible at 1,500/day. | Build |
| M7 | **Fraud/abuse controls:** COD limits, coupon velocity, address quality, account-takeover monitoring, refund abuse. | QA has abuse tests but no product requirements; margin leakage is real. | Build |
| M8 | **DPDP operations:** consent records, retention schedule, erasure/anonymisation, data-principal requests, breach runbook, DPA. | 2M accounts increase exposure; "deletion request" in FR-009 is not an operating process. | Launch |
| M9 | **Support model:** tooling, hours, languages, staffing, escalation, macros, refund authority, SLA. | FR-014 captures tickets; it does not staff a support function. | Launch |
| M10 | **Legal pages/grievance officer:** consumer-rule seller details, grievance contact, returns/refunds, privacy, shipping. | Content is owner-approved and legally sensitive; "versioned pages" is not legal review. | Launch |
| M11 | **Analytics/measurement:** event taxonomy, consent, funnel definitions, baseline, dashboards. | NFR-011 is observability, not product analytics; without baseline, success is unmeasurable. | Launch |
| M12 | **Bundle/pantry-box support.** The approved frontend has a pantry-box builder; SRS/data model has no bundle/kit. | Either the frontend feature is dropped (owner approval) or the backend must price/deduct component stock. | Build |
| M13 | **Frontend integration contract:** cart/session/CSRF/CSP/analytics/error handling between static frontend and server-rendered account/checkout. | "Unchanged" frontend currently has its own cart and in-memory limits; two carts/sessions will confuse users. | Build |
| M14 | **Telugu/transliterated search.** PG FTS/`pg_trgm` does not transliterate "avakaya" ↔ "ఆవకాయ". | Search failure loses sales; Telugu names are a stated requirement (FR-002). | Build |
| M15 | **Reservation expiry/late payment policy.** What happens if payment succeeds after the 15-min reservation expires? | Current flow can release stock and resell it; paid order becomes unfulfillable. | Build |
| M16 | **Hypercare/warranty.** Post-launch support surge, bug-fix window, exit criteria. | Not costed; launch is when support load peaks. | Build |
| M17 | **Handover/credential ownership:** domain, cloud, gateway, WhatsApp, code, customer data, access escrow. | Without it, the client is locked in and key-person risk is high. | Launch |
| M18 | **Incident response/status page:** severity matrix, comms templates, on-call rota, vendor escalation. | Monitoring is not incident management; 99.9% needs a response model. | Launch |
| M19 | **Manual accessibility audit.** axe covers only part of WCAG 2.2 AA; keyboard/screen-reader testing is required. | NFR-006 is a customer-facing commitment; automated scans are not certification. | Launch |
| M20 | **Image/font/IP licences.** Live-site imagery may not be licensed for reuse; AI-generated code/tools need licence review. | WEBSITE_AUDIT flags this; legal exposure and rework. | Build |

### 5.2 Contradictions in the documents

| ID | Contradiction | Evidence | Resolution needed |
| --- | --- | --- | --- |
| X1 | Storefront "unchanged" vs server-rendered category/product pages and new account/checkout surfaces. | ARCHITECTURE §1/§3 says unchanged; NFR-010 requires SSR category/product pages; WEBSITE_AUDIT says the approved build is a one-page experience with modals. | Written owner decision on what may change; frontend delta and estimate. |
| X2 | Search p95 target is both <500 ms and <300 ms. | FR-002 says <500 ms; NFR-001 says <300 ms. | Pick one; measure consistently. |
| X3 | 500 SKUs assumed vs 40 products in our build and unknown live catalogue. | README/ESTIMATE assume 500; WEBSITE_AUDIT says 40 products/7 categories. | Content audit; confirm actual catalogue. |
| X4 | 1,500 orders/day vs "small team, one warehouse, manual packing" and manual courier fallback. | SRS §2; ARCHITECTURE §9; ESTIMATE §9. | Ops capacity plan; or rescope volume. |
| X5 | Payment fees ₹24k–34k/month vs arithmetic ₹7.3L–10.1L/month at 1,500/day. | ESTIMATE §5. | Correct the model; decide whether volume is daily or monthly. |
| X6 | 99.9% availability vs business-hours support and no funded 24/7 on-call. | NFR-002; VERIFICATION Part E. | Lower SLA or fund on-call. |
| X7 | Migration is a key client ask but absent from the estimate. | Storefront README; ESTIMATE §2 workstreams. | Add migration workstream/cost. |
| X8 | Maintenance "15–20% of build" vs retainer range and assumed support volume. | ESTIMATE §6/§7. | Model support at 45k orders/month; adjust retainer. |
| X9 | Staging with 2M synthetic users/1M orders vs load target 600 rps. | VERIFICATION A2; NFR-003. | Right-size staging; don't build a scale test that isn't needed. |
| X10 | SRS is unsigned, yet architecture/estimate are treated as a basis. | SRS §10; COMPANY_OPERATING_MODEL G1/G2. | Pass G1 before quoting/building. |
| X11 | README lists `COUNCIL_REVIEW.md` and `FINAL_REPORT.md`, but they are not present. | README artifact table; folder listing. | Produce them or mark pending. |
| X12 | Roadmap includes reviews/multi-language; SRS says multi-language later and does not scope reviews. | UPGRADE_ROADMAP Phase 3; SRS §1. | Align scope; change request if added. |

### 5.3 Technical debt and operational fragility

- **Two surfaces, two states:** static storefront and server-rendered account/checkout need a shared cart/session contract; duplicated design-system and CSP/CSRF handling will drift.
- **JSON persistence in the approved frontend vs PostgreSQL backend:** an adapter/compatibility layer is needed; the frontend's current cart/checkout request flow must be reconciled.
- **In-memory rate limits** in the frontend reset on restart and do not work across instances; edge/shared limits required.
- **No IaC:** manual infrastructure is a disaster-recovery and rebuild risk; at minimum document the setup and test rebuild.
- **Postgres queue without DLQ/versioning:** poison messages and payload changes can silently stall notifications/reconciliation.
- **Redis fallback undefined:** if Redis is down, sessions/rate limits degrade; the plan says DB fallback "only if designed" — it is not designed.
- **Reservation TTL:** 15 minutes may be shorter than UPI/netbanking completion; late payments need a defined outcome.
- **Hand-rolled tax logic:** GST rules and invoice sequencing are easy to get wrong; use a tested tax component or CA-reviewed rules.
- **Search relevance:** FTS/trigram is fine for English typos, weak for Telugu transliteration; needs a spike.
- **Custom support/analytics:** building these adds maintenance without differentiating the brand.
- **Vendor lock-in:** payment, WhatsApp, courier, hosting; abstractions and exit plans are not specified.
- **Migration scripts:** one-off scripts without repeatable pipelines are a handover liability.
- **Feature flags:** DB flags can become permanent debt; define ownership and expiry.
- **Backups contain PII:** restore environment access, encryption and retention need rules.
- **Data deletion vs tax retention:** erasure requests conflict with order/invoice retention; policy needed.
- **Dependency updates:** monthly + emergency patching is stated, but no patch SLA or owner.
- **Security headers/CSP across two surfaces:** easy to miss on the static frontend; test both.
- **Capacity re-test trigger:** "quarterly if growth" is vague; define thresholds and owner.

## 6. Operational, legal and contractual red flags

### 6.1 Operational weaknesses

- **No on-call rota or paging tool.** Alerts go to "a human"; P1 acknowledgement target is 30 minutes; support is business hours. These cannot all be true.
- **Backups are planned, not proven.** No restore drill has been run; RPO/RTO are proposals.
- **No status page or incident-comms templates.** Customers will learn about outages from social media.
- **Key-person dependency:** tech lead, owner, and whoever holds production access. Architecture mentions runbooks/access escrow, but no named backup.
- **Warehouse capacity is unmodeled.** Software scale is irrelevant if packing/support cannot keep up.
- **Courier performance/returns are unmodeled.** Pan-India food shipping has breakage/leakage and return-to-origin (RTO) costs.
- **Payment reconciliation ownership is unclear.** "Human tasks" need a named finance person and a daily cadence.
- **Content operations ownership is unclear.** Who updates products, prices, stock, pages, and legal content?
- **Access management/offboarding:** client staff turnover, agency access, least privilege, MFA recovery.
- **Vendor escalation contacts:** gateway/WhatsApp/courier/hosting account managers and status pages.
- **Business continuity for the warehouse:** acknowledged as non-software, but no plan.
- **No error budget/SLO review:** 99.9% is a target, not an operating habit.
- **No change advisory for festive freezes:** code/deploy freeze before peak; not stated.
- **No customer communication plan for delays/stockouts:** support macros and proactive notices.

### 6.2 Legal and contractual red flags

*Not legal advice. Engage an Indian lawyer/CA; verify every item.*

- **No signed SRS, contract, DPA, SLA or decision log is present in the project folder or referenced from it.** The estimate is not a quote; the SRS says it cannot be used as a contract. Do not send a proposal until the approval matrix is satisfied.
- **Merchant of record / payment KYC:** the client must own the gateway account, settlement account and chargeback liability. If the studio's account is used, money-flow/licensing risk.
- **DPDP Act 2023:** client is data fiduciary, studio is processor; need DPA, consent, retention, breach notification, data-principal rights, cross-border/subprocessor terms. AI subprocessors need disclosure/authorisation.
- **Consumer Protection (E-Commerce) Rules 2020:** seller details, grievance officer, return/refund policy, no misleading claims. Verify applicability with counsel.
- **Legal Metrology (Packaged Commodities) Rules:** declarations for pre-packaged goods; e-commerce display requirements. Verify with counsel.
- **FSSAI:** licence display, labelling, claims, shelf life. Client must supply; do not invent.
- **GST:** invoice format, HSN, tax rates, sequential numbering, shipping tax, place of supply; CA sign-off.
- **PCI:** hosted checkout reduces scope, but SAQ/attestation responsibility must be assigned.
- **IP/licences:** image/font licences; AI-generated code/tool terms; open-source licences; code ownership on payment.
- **SLA:** 99.9% uptime, support hours, credits/penalties, exclusions for third-party outages and maintenance; don't contract 99.9% without 24/7.
- **Liability/indemnity/insurance:** cap, data-breach costs, professional indemnity/cyber liability; not mentioned.
- **Handover/exit:** domain, cloud accounts, code, customer data export, access escrow, transition assistance.
- **Payment terms:** milestones, acceptance criteria, late fees, kill fee, warranty vs change request.
- **Subcontractors/freelancers:** NDAs, IP assignment, security obligations.
- **Jurisdiction/arbitration:** not specified.

### 6.3 What the client may think they bought that is not in the SRS

| Client expectation | What the plan actually says | Action |
| --- | --- | --- |
| A new website/redesign | Approved frontend is frozen; only new account/checkout/admin surfaces. | Written scope note with visuals; owner approval. |
| Native apps, marketplace, loyalty, subscriptions, ML recommendations | Explicitly out of scope for v1. | Put in writing; change request if needed. |
| 2M concurrent users | 2M cumulative accounts; peak concurrency 1,000. | Educate with the workload model; don't warrant capacity. |
| Migration included | Not estimated; only mentioned as a QA area. | Add migration scope/cost. |
| Payment gateway setup/KYC handled | Client must complete KYC; provider TBD. | KYC week 1; client owner named. |
| Content/photography included | Excluded. | Content workstream/budget. |
| Legal/tax/FSSAI compliance included | Excluded. | Client CA/lawyer sign-off. |
| 24/7 support and 99.9% | Business-hours support; 99.9% proposed, not contracted. | Define SLA or lower target. |
| Free lifetime support | Estimate explicitly warns against it. | Retainer from handover; written scope. |
| Code/cloud/domain ownership | Not specified. | Contract/handover terms. |
| COD included | "Should, if client approves." | Decide; model fraud/ops. |
| Telugu UI | English UI; Telugu product names only. | Clarify; phase later. |
| Reviews | Roadmap Phase 3, not SRS. | Defer or change request. |
| SEO rankings preserved | Migration risk acknowledged; no guarantee. | Baseline, redirects, no ranking warranty. |

## 7. Vanity metrics vs decision metrics

| Vanity metric | Why it misleads | Replace with |
| --- | --- | --- |
| 2M registered users | Registrations are not revenue; optimizing for them drives account friction, SMS/email cost and privacy exposure. | Paid orders/day; activated buyers; 90-day repeat purchase; contribution margin/order. |
| "10,000+ happy families" | Unverified marketing claim; not a KPI. | Verified orders; repeat rate; NPS/CSAT from a real sample. |
| Page views/followers | Activity, not purchase. | Checkout success rate; conversion by channel; cost per paid order. |
| SKU count | Breadth without sell-through adds inventory/content risk. | Sell-through; stock cover; dead stock; content completeness. |
| Uptime alone | 99.9% uptime can coexist with broken checkout. | Checkout success rate; payment success rate; p95 checkout latency; error budget. |
| Features shipped | Output, not outcome. | Adoption of must-have flows; support contacts/order; task completion. |
| Test coverage % | Coverage is not correctness. | Critical-journey E2E pass; payment/inventory concurrency evidence; defect escape rate. |
| "No downtime" claims | Unfalsifiable without measurement. | Incident count/MTTR; customer-visible errors; status-page history. |

**Proposed launch scorecard:** paid orders/day, GMV, contribution margin/order, checkout success %, payment success %, p95 checkout latency, support contacts per 100 orders, on-time delivery %, return/RTO %, 90-day repeat purchase %, organic revenue retention, cost per order, P1 MTTR, change failure rate. Set targets in discovery; baseline before launch.

## 8. Questions the human owner must answer before spending money

**Demand and money (before quote)**
1. What were the client's actual orders/day, AOV, festive peak, return/RTO rate and repeat rate over the last 12 months? Can they export the data, and from which systems?
2. What is the client's written budget range, approval authority and payment schedule? Who signs, and what is the decision SLA?
3. What is the contribution margin per order at ₹900 AOV using actual COGS, packaging, courier, gateway fees and returns? Is free shipping above ₹1,250 sustainable?
4. Is custom build the right buy? What would upgrading the current Next.js/Supabase site or using a commerce platform cost over three years?
5. Is the 2M registered-user target contractual, or a marketing aspiration? What happens if actual users are 50k?

**Scope and operations (before build)**
6. What does "unchanged frontend" mean in practice? Which changes are allowed for cart/session/CSRF/CSP/SEO routes/pantry-box checkout?
7. How many sellable SKUs have complete data, photos, Telugu names, weights, HSN, FSSAI labels and shelf life? Who owns content after launch?
8. Is stock shared with WhatsApp/Instagram/retail? How is it synced, and who is accountable for oversell?
9. What is the warehouse's timed pick-pack capacity, and what is the festive staffing plan? What is the order cap if capacity is exceeded?
10. What is the support model: hours, languages, staffing, ticket volume, refund authority, P1 on-call? Who pays for 24/7, if needed?
11. What is the returns/refund/COD policy? Who approves refunds, and what fraud/RTO tolerance is acceptable?

**Legal and ownership (before build/launch)**
12. Who is merchant of record for payments? Whose KYC, settlement account and chargeback liability?
13. Who owns the domain, cloud accounts, gateway/WhatsApp accounts, code IP and customer data? What happens at termination/handover?
14. Who owns FSSAI, Legal Metrology, Consumer Protection (E-Commerce) Rules, GST and DPDP compliance? Will the client fund CA/lawyer review and a DPA?
15. Has the client confirmed licences for all images/fonts/content reused from the live site? What about AI-generated code/tool terms?

**Delivery and risk (before contract)**
16. What is the launch deadline and the must-have launch scope? What can be deferred without harming the business?
17. What is the contract structure: fixed price per phase vs T&M, acceptance criteria, change control, liability cap, warranty, kill fee?
18. What is the maintenance budget and renewal ownership? Is there a named second engineer/support person?
19. What is the client's risk appetite for a single-region deployment and a 99.9% target? Will they accept 99.5% with business-hours P1, or pay for 24/7?
20. What evidence will prove launch readiness: restore drill, pen test, load test, UAT sample orders, rollback test? Who signs?

## 9. Evidence base, limitations and artifact gaps

**Read for this review:** `reviewers/devil_advocate.md`; `company/COMPANY_RULES.md`; `company/COMPANY_OPERATING_MODEL.md`; `company/README.md`; `AGENTS.md`; all five files in `projects/simulated-ecommerce/`; `projects/kshatriya-foods-storefront/README.md`, `WEBSITE_AUDIT.md`, `UPGRADE_ROADMAP.md`.

**Limitations:**
- No system was built, deployed, load-tested or security-tested. This is a document review, not a benchmark or penetration test.
- No client financials, analytics, order data, contracts, vendor quotes or legal/tax advice were available.
- No external vendor pricing was verified; all ranges remain "verify before quoting."
- This is not legal, tax or financial advice. Engage Indian counsel/CA for the compliance items.

**Artifact gaps (as of review date):**
- `company/PROJECT_MEMORY.md` and `company/AGENT_STATUS.md` are referenced by `AGENTS.md`/`company/README.md` but are not present in `company/`.
- `projects/simulated-ecommerce/README.md` lists `COUNCIL_REVIEW.md` and `FINAL_REPORT.md`, but neither is present; `reviews/` contained no prior council reports when this review was written.
- No `DECISIONS.md` or standalone risk register is present in the project; risk tables live inside SRS/ESTIMATE.
- These gaps do not invalidate the simulation, but they weaken the evidence trail the company rules require. Produce the files or mark them explicitly "pending."

## 10. Recommended next step

Do **not** quote or build on this plan yet. Sell a **paid discovery (1–2 weeks)** with concrete deliverables:

1. Data pack: 12 months orders, AOV, festive peak, returns, support contacts, traffic/SEO baseline.
2. Margin model: COGS, packaging, courier, gateway, returns, free-shipping impact; CA-reviewed.
3. Content/catalogue audit: top SKUs, completeness, photo/label gaps, owner.
4. Ops capacity test: timed pick-pack; support contact rate; festive staffing plan.
5. Technical options: upgrade current site vs commerce platform vs custom, 3-year TCO; ADR.
6. Migration map: user/order export feasibility, password reset, redirect map, dual-run/rollback.
7. Compliance checklist: FSSAI, Legal Metrology, consumer rules, GST, DPDP, payment merchant-of-record, IP.
8. Revised estimate with corrected fees, migration, content, pen test, legal, support/on-call, hypercare, contingency.
9. Risk register and go/no-go recommendation with a kill criterion.

**Decision after discovery:** PROCEED (with a signed contract and phase gates), RESCOPE (lean launch or platform upgrade), or DECLINE (economics don't support the spend). Any of those is a better outcome than discovering the mismatch six months after launch.

**What would change this verdict to PROCEED:** all conditions C1–C14 met with evidence, including a positive contribution-margin model, a funded support/on-call model, a written frontend/migration scope, client CA/lawyer sign-off, and a contract with change control and acceptance criteria.

---

*Reviewer R05 — Devil's Advocate. No veto; findings and recommendations only. The human owner may accept a risk, but it must be recorded in the decision log with date and rationale.*
