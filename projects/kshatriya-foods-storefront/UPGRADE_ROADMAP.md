# Upgrade Roadmap — Kshatriya Foods Storefront

**Principle:** Keep the owner-approved frontend. Upgrade behind it. Every phase ends with evidence and a human approval gate.

## Phase 0 — Stabilise the demo (1–2 weeks)

| Task | Owner | Output |
| --- | --- | --- |
| Freeze and tag the approved frontend | Owner | Baseline snapshot/hash |
| Add automated smoke tests for API + primary journey | QA | Test report |
| Add security headers + env config documented | Backend/DevOps | Checklist |
| Confirm image/font licences with client | Owner | Written confirmation |
| Decide production hosting region/account ownership | Owner + DevOps | Decision record |
| Stop committing runtime store data; add `.gitignore` if repo is created | DevOps | Hygiene note |

**Exit:** demo reproducible; no unlicensed assets; production ownership clear.

## Phase 1 — Commerce core (4–6 weeks)

- PostgreSQL schema: users, addresses, products, variants, inventory, carts, orders, order_items, payments, shipments, coupons, audit_logs.
- Customer accounts: email/phone verification, sessions, password reset, order history.
- Server-side cart and checkout; shipping rules; GST-ready invoice data.
- Hosted payment gateway (client KYC), webhook verification, idempotent order creation, refunds workflow.
- Admin: product/variant CRUD, stock adjustments, order status, coupon management, role-based access.
- Notifications: order confirmation and status via email/WhatsApp (approved templates, consent).
- Keep the existing frontend; add account/checkout routes or embed via approved extension points — no redesign.

**Exit:** sandbox end-to-end order with payment; admin can fulfil/refund; audit log; QA pass.

## Phase 2 — Operations & trust (3–4 weeks)

- Inventory ledger with oversell prevention under concurrency.
- Courier integration (or manual tracking first) with customer updates.
- Returns/refunds workflow and policy pages.
- Support inbox/ticket basics; canned responses; escalation.
- Backups (PITR), restore test, monitoring/alerting, error tracking.
- Security hardening: CSP, rate limits, secret management, dependency scanning; independent review.

**Exit:** restore test passed; alerts tested; security findings closed/accepted; support runbook.

## Phase 3 — Growth & SEO (3–5 weeks)

- Server-rendered category/product/recipe landing pages; sitemap; structured data; redirect map from current site.
- Privacy-respecting analytics + consent; funnel measurement.
- Search relevance tuning; filters; reviews (moderated).
- Performance budget and field measurement; image/CDN optimisation.
- Multi-language/Telugu content evaluation.

**Exit:** SEO parity/redirect validation; Core Web Vitals targets met or documented; analytics verified.

## Phase 4 — Scale (only after measurement)

- Load test against realistic workload (registered ≠ concurrent).
- Read replica/caching only if measurements justify it.
- Queue for notifications/webhooks if synchronous paths saturate.
- Multi-instance stateless app; connection pooling; cost review.

**Exit:** capacity report with assumptions, results and limits; monthly cost within approved budget.

## Commercial guardrails

- Each phase gets its own scope, estimate and approval. No open-ended "build everything".
- Payment gateway, SMS/WhatsApp, hosting and domain costs are client-owned unless agreed otherwise.
- Maintenance retainer starts at handover; support scope and hours in writing.
- "20 lakh registered users" is a business target, not a capacity requirement. Capacity is sized to measured orders and concurrency.

## Immediate next actions (human)

1. Approve Phase 0 and nominate a client decision maker.
2. Confirm asset licences and content ownership.
3. Choose payment gateway and complete KYC (client).
4. Choose hosting account owner and budget.
5. Schedule a discovery session for Phase 1 requirements.
