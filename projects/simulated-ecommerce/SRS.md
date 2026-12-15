# SRS — Simulated E-Commerce Platform

**Version:** 0.1 (simulation) · **Author:** Agent 02 · **Reviewers:** Agent 04, Agent 10 · **Approver:** Human owner (simulated)

## 1. Scope

A direct-to-consumer food e-commerce platform: catalogue, search, accounts, cart, checkout, payment, orders, inventory, admin, notifications, support, monitoring and backups.

**Out of scope for v1:** marketplace/multi-vendor, native mobile apps, international shipping, subscriptions, loyalty points, live chat, ML recommendations, multi-language UI (Telugu content can be added later), ERP integration beyond a documented export.

## 2. Business context

- Regional food brand with seasonal demand (festivals), pan-India shipping, local delivery.
- Revenue: product sales; occasional bulk/festive orders.
- Operations: small team; one warehouse; manual packing; courier pickup.
- Success: successful orders, repeat purchase, low support load, no oversell, trustworthy payments.

## 3. Roles and permissions

| Role | Capabilities |
| --- | --- |
| Guest | Browse, search, cart, checkout as guest if enabled |
| Customer | Account, addresses, order history, cancel/return request |
| Support | View orders/customers (masked), add notes, no refunds without approval |
| Inventory manager | Products, variants, stock adjustments, purchase notes |
| Finance | Payments, refunds (approval), invoices, reconciliation reports |
| Admin | User/role management, settings, audit log; no destructive data action without second approval |
| System worker | Queue jobs, emails, webhooks; no human UI |

## 4. Functional requirements

| ID | Requirement | Priority | Acceptance (summary) |
| --- | --- | --- | --- |
| FR-001 | Browse categories and product listings | Must | 500 SKUs paginate; out-of-stock visible; SEO-friendly URLs |
| FR-002 | Search by name, Telugu name, category, tag | Must | Results < 500ms p95; empty state; typo tolerance optional |
| FR-003 | Product detail with variants, price, stock, images | Must | Correct variant price/stock; structured data |
| FR-004 | Cart add/update/remove; persisted for logged-in users | Must | Server recomputes totals; quantity limits; stock recheck |
| FR-005 | Guest or authenticated checkout | Must | Address, pincode serviceability, shipping estimate |
| FR-006 | Hosted payment gateway (UPI/cards/netbanking) | Must | Signature-verified webhook; idempotent order; failure recovery |
| FR-007 | Cash-on-delivery option (if client approves) | Should | COD limits; OTP/verification policy |
| FR-008 | Order confirmation and status notifications | Must | Email/WhatsApp consent; retries; no duplicate sends |
| FR-009 | Customer account and order history | Must | Verified email/phone; session security; deletion request |
| FR-010 | Admin order management | Must | Status transitions audited; refunds require approval |
| FR-011 | Inventory management with oversell prevention | Must | Atomic decrement/Reservation; low-stock alerts; ledger |
| FR-012 | Coupons and offers | Should | Server-side validation; usage limits; stacking rules |
| FR-013 | Returns/refunds workflow | Should | Request → approval → gateway refund → record |
| FR-014 | Customer support contact and ticket capture | Should | Contact form/ticket; no PII in logs; SLA timer |
| FR-015 | Admin dashboard: sales, orders, stock, failures | Must | Role-based; export with audit |
| FR-016 | Audit log for sensitive actions | Must | Who/what/when/before-after; immutable retention |
| FR-017 | Invoice data (GST-ready) | Should | Correct tax fields; sequential numbering; client CA review |
| FR-018 | Bulk/festive enquiry | Should | Form → CRM/queue; no payment |
| FR-019 | Content pages: shipping, returns, privacy, contact | Must | Versioned, accurate, owner-approved |
| FR-020 | Monitoring/backups/admin health page | Must | Alerts delivered; restore evidence |

## 5. Non-functional requirements

| ID | Category | Target | Measurement |
| --- | --- | --- | --- |
| NFR-001 | Performance | API p95 < 500ms; checkout quote p95 < 800ms; search p95 < 300ms at assumed peak | Load test |
| NFR-002 | Availability | 99.9% monthly (≤43m downtime) | Uptime monitoring |
| NFR-003 | Scalability | 1,000 concurrent / 300 rps sustained; 2,000 / 600 rps burst for 5 min | Load test, stated limits |
| NFR-004 | Security | OWASP ASVS L2-aligned; no critical/high open at launch | Independent audit |
| NFR-005 | Privacy | DPDP-aligned consent, minimisation, retention, deletion | Data audit |
| NFR-006 | Accessibility | WCAG 2.2 AA for customer journeys | Audit + manual |
| NFR-007 | Reliability | No oversell; payments reconciled; retries idempotent | Concurrency tests |
| NFR-008 | Recoverability | RPO ≤15 min; RTO ≤4h | Restore drill |
| NFR-009 | Maintainability | Boring stack, documented, CI, <10 min deploy | Review |
| NFR-010 | SEO | Server-rendered category/product pages, sitemap, redirects | Crawl check |
| NFR-011 | Observability | Logs, metrics, traces for checkout; alert routing tested | Monitoring drill |
| NFR-012 | Cost | Monthly run cost within approved budget at base load | Cost review |

## 6. Integrations

| Integration | Purpose | Failure mode |
| --- | --- | --- |
| Payment gateway (hosted) | Collect payments, refunds, webhooks | Order pending; retry/reconcile; never mark paid without verified webhook |
| Email provider | Receipts, status, resets | Queue + retry; fallback support link |
| WhatsApp/SMS provider | Order updates, OTP | Rate limits, template approval, consent; fallback email |
| Courier | Tracking, pickup, serviceability | Manual tracking fallback; webhook/poll |
| Accounting export | Reconciliation | Daily CSV/API; human review |
| Analytics | Funnel measurement | Consent-gated; no PII |

## 7. Missing information (must be resolved before build)

1. Legal entity, GST status, invoice format and tax treatment.
2. Payment gateway preference, KYC owner and settlement account.
3. COD policy, return/refund policy, shipping zones/rates and courier contracts.
4. Actual catalogue, variants, weights, shelf life and FSSAI labelling content.
5. Warehouse workflow, stock counts and purchase process.
6. Support staffing, hours, languages and escalation numbers.
7. Data retention periods and deletion policy; consent language.
8. Ownership of domain, hosting, current site and customer data.
9. Current traffic/order data and festive peaks (not guesses).
10. Budget range, launch deadline and must-have launch scope.
11. Whether accounts are mandatory or guest checkout is allowed.
12. Who approves refunds, discounts and content.

## 8. Conflicts and decisions needed

- **Registered users vs concurrency:** the client's 20 lakh figure is treated as a 3-year account target; capacity is sized to orders/concurrency. Owner must confirm.
- **Speed vs security:** launch date cannot bypass payment/webhook testing or auth review.
- **COD vs fraud:** COD increases return/fraud risk; needs limits and verification.
- **Custom UI vs approved frontend:** the approved frontend is preserved; new account/checkout surfaces must follow its design system, not redesign it.
- **Free shipping threshold:** published ₹1,250 conflicts with margin at high AOV discounting; finance must model.

## 9. Assumptions

- 500 SKUs, one warehouse, one currency (INR), India-only shipping.
- Payment via hosted checkout; no card data stored.
- English UI first; Telugu content for product names.
- 1,500 orders/day average, 4,000 festive peak.
- 2M registered accounts over 3 years, 100k MAU, 20k DAU, 1k peak concurrent.

## 10. Acceptance and sign-off

Baseline requires client + owner sign-off. This simulation SRS is **not signed** and cannot be used as a contract.
