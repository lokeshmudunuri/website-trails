# Architecture — Simulated E-Commerce Platform

**Author:** Agent 04 · **Independent review:** R03 completed (`reviews/SECURITY_REVIEW.md`, verdict FAIL for release readiness); R01 completed (`reviews/TECHNICAL_REVIEW.md`, verdict CONDITIONAL for supervised build) · **Status:** Proposed (simulation, not implemented)

## 1. Decision summary

| Area | Decision | Why |
| --- | --- | --- |
| Shape | Modular monolith + background worker | 1,500 orders/day does not justify microservices |
| Language | TypeScript on Node.js 22 LTS | Team familiarity, shared types, existing Node estate |
| App framework | Fastify + server-rendered pages for account/checkout/admin | Small surface, fast, low ceremony |
| Storefront | Keep the owner-approved static frontend; extend via separate routes | Owner constraint; avoid redesign risk |
| Database | PostgreSQL 16 (managed) | Transactions, constraints, JSONB, FTS, proven |
| Cache/session | Redis (managed, small) | Shared sessions, rate limits, catalogue cache |
| Jobs | PostgreSQL `SKIP LOCKED` queue | No extra broker; at-least-once with idempotency |
| Search | PostgreSQL full-text + `pg_trgm` | 500 SKUs; dedicated search engine not justified yet |
| Payments | Hosted checkout (provider TBD by client KYC) | Minimises PCI scope; UPI/cards handled by provider |
| Media | Object storage + CDN + image resizing | Offload static delivery; WebP/AVIF |
| Hosting | 2 app containers + worker, single India region | Simple HA within region; no Kubernetes |
| Observability | JSON logs + metrics + traces + uptime checks | Detect checkout/payment failures |
| IaC | Documented scripts/Terraform when team is ready | Avoid tooling the team cannot maintain |

## 2. Context diagram

```
Customer browser
   │ HTTPS
   ▼
CDN / WAF  ──►  static storefront (approved frontend)
   │
   ▼
Load balancer
   ├── app instance A ─┐
   └── app instance B ─┼──► PostgreSQL (primary; PITR backups)
                       ├──► Redis (sessions, rate limits, cache)
                       ├──► object storage (product images, invoices)
                       └──► job worker ──► email / WhatsApp / courier / payment webhooks
                                      └──► payment gateway (hosted checkout)
Admin browser ──► same app, RBAC + MFA, audit log
Monitoring ──► logs/metrics/traces/alerts ──► human on-call
```

## 3. Components

1. **Storefront** — existing HTML/CSS/JS, unchanged; consumes public catalogue APIs; account/checkout links route to server-rendered pages.
2. **App server** — catalogue, search, cart, checkout, orders, account, admin, webhooks. Stateless; sessions in Redis/DB.
3. **Worker** — order emails, WhatsApp/SMS, courier sync, payment reconciliation, exports, cleanup. Idempotent jobs.
4. **PostgreSQL** — source of truth; transactions for stock/order/payment invariants.
5. **Redis** — session store, rate limiting, short-lived cache; never the source of truth.
6. **Object storage/CDN** — images, invoices, exports; signed URLs for private files.
7. **Payment gateway** — hosted checkout, webhook events, refunds API.
8. **Observability** — structured logs, RED/USE metrics, traces for checkout, alert routing.

## 4. Data model (core tables)

| Table | Key fields |
| --- | --- |
| `users` | id, email (unique, citext), phone, password_hash, email_verified_at, phone_verified_at, status, created_at |
| `sessions` | id, user_id, token_hash, expires_at, ip_hash, user_agent_hash, revoked_at |
| `roles` / `user_roles` | role, user_id, granted_by, granted_at |
| `addresses` | id, user_id, name, phone, line1/2, city, state, pincode, is_default |
| `products` | id, slug, name, name_te, description, category_id, status, seo fields |
| `variants` | id, product_id, sku, pack_size, price_paise, weight_g, status |
| `inventory` | variant_id, on_hand, reserved, version (optimistic lock) |
| `inventory_ledger` | id, variant_id, delta, reason, order_id, actor_id, created_at |
| `carts` / `cart_items` | id, user_id/session_id, variant_id, qty, price_snapshot |
| `orders` | id, number, user_id, status, subtotal/discount/shipping/tax/total (paise), payment_status, address_snapshot, created_at |
| `order_items` | order_id, variant_id, sku, name, qty, unit_price_paise, line_total |
| `payments` | id, order_id, provider, provider_ref, amount, status, raw_event_id, created_at |
| `refunds` | id, payment_id, amount, reason, approved_by, provider_ref, status |
| `coupons` / `redemptions` | code, type, value, min_order, max_discount, starts/ends, usage_limit, per_user_limit |
| `shipments` | order_id, courier, awb, status, tracking_url, shipped_at |
| `notifications` | id, user_id, channel, template, status, provider_ref, sent_at |
| `tickets` | id, user_id, order_id, subject, status, priority, assignee |
| `audit_logs` | id, actor_id, action, entity, entity_id, before/after (redacted), ip_hash, created_at |
| `jobs` | id, type, payload, run_at, attempts, locked_at, status |

Rules: money in integer paise; timestamps UTC; soft delete only where legally justified; PII encrypted at rest via provider; audit logs append-only.

## 5. API surface (v1)

```
GET  /api/v1/products?category=&q=&page=&sort=
GET  /api/v1/products/:slug
GET  /api/v1/categories
POST /api/v1/cart/items            POST /api/v1/cart/quote
POST /api/v1/auth/register|login|logout|verify-email|request-reset|reset
GET  /api/v1/account/orders
POST /api/v1/checkout/intent       (idempotency key)
POST /api/v1/payments/webhook      (signature verified; raw body)
POST /api/v1/orders/:id/cancel
POST /api/v1/returns
GET  /api/v1/admin/orders          (RBAC + MFA)
PATCH /api/v1/admin/orders/:id/status
POST /api/v1/admin/refunds         (finance approval)
POST /api/v1/admin/products|inventory
GET  /api/v1/health (liveness/readiness)
```

Conventions: JSON envelope, stable error codes, cursor pagination, `Idempotency-Key` on writes, rate limits, per-route auth matrix, OpenAPI generated/maintained.

## 6. Critical flows

### Checkout / payment

1. Server quotes cart (price, stock snapshot, shipping, coupon) and creates a `pending` order with reservations (TTL 15 min).
2. Create provider payment intent; redirect to hosted checkout.
3. Provider webhook → verify signature → store raw event id (unique) → mark payment paid (idempotent) → confirm order → decrement reserved stock → enqueue notifications.
4. If payment fails/abandoned → release reservation after TTL; order `payment_failed`/`abandoned`.
5. Reconciliation job compares provider settlements with payments daily; mismatches create human tasks.

### Inventory (oversell prevention)

```sql
BEGIN;
SELECT on_hand, reserved FROM inventory WHERE variant_id=$1 FOR UPDATE;
-- if on_hand - reserved >= qty:
UPDATE inventory SET reserved = reserved + $qty, version = version + 1 WHERE variant_id=$1;
INSERT INTO inventory_ledger(...);
COMMIT;
```
Payment success converts reserved → on_hand decrement; expiry/cancel releases reserved. Concurrency test: 100 parallel checkouts for 10 units → exactly 10 succeed.

## 7. Authentication and authorisation

- Email + password (Argon2id), optional phone OTP for COD; verified email for account actions.
- HttpOnly, Secure, SameSite=Lax session cookie; server-side session records; rotation on login; revoke on password reset.
- CSRF token for state-changing browser requests; SameSite is defence-in-depth, not the only control.
- RBAC + ownership checks on every object; admin MFA; separate admin route prefix; audit all sensitive actions.
- Rate limits: login, reset, OTP, checkout, coupon, webhook (by provider + IP), search.
- Secrets in managed secret store; per-environment; rotated.

## 8. Scale model

| Metric | Base | Growth | Stress |
| --- | --- | --- | --- |
| Registered accounts | 2,000,000 (cumulative) | 2M | 5M |
| MAU / DAU | 100k / 20k | 250k / 50k | 500k / 100k |
| Peak concurrent | 1,000 | 5,000 | 20,000 |
| API req/s | 300 | 1,000 | 4,000 |
| Orders/day | 1,500 | 5,000 | 15,000 |
| App instances | 2 | 3–4 | 8–12 + DB tuning |
| PostgreSQL | 4 vCPU / 16 GB | 8 vCPU / 32 GB + replica | 16+ vCPU, partitioned/read replicas |
| Storage (year 1) | <100 GB | <500 GB | >1 TB |

**What 20 lakh means:** mostly a data/storage and account-management concern. At 5% MAU and 20% DAU, It does **not** require 20 lakh concurrent infrastructure. 20 lakh concurrent users would require a fundamentally different architecture and is not a realistic requirement for this business. Any number here is a hypothesis until measured.

## 9. Failure modes and single points of failure

| Component | Failure | Impact | Mitigation |
| --- | --- | --- | --- |
| PostgreSQL primary | Down/corruption | Site read-only or down | Managed HA, PITR, restore drills, status page |
| Single region | Region outage | Full outage | Accept initially; documented DR; backup copy in second region |
| Payment provider | Outage/webhook delay | Checkout fails; orders pending | Retry, reconciliation, alternate method later |
| WhatsApp/SMS provider | Outage/price change | Notifications delayed | Email fallback; queue; provider abstraction |
| Redis | Down | Sessions/rate limits degrade | Reconnect; fallback DB sessions only if designed |
| Single warehouse | Fire/flood | Fulfilment stops | Business continuity plan (non-software) |
| Key person | Unavailable | Slow recovery | Runbooks, access escrow, second trained person |

## 10. ADRs (summary)

- **ADR-001:** Modular monolith + worker over microservices. Rejected microservices: operational cost, small team, no independent scaling need.
- **ADR-002:** Preserve approved storefront; build account/checkout/admin as separate server-rendered surfaces. Rejected full SPA rewrite.
- **ADR-003:** Hosted payment checkout. Rejected custom card form (PCI burden, risk).
- **ADR-004:** PostgreSQL FTS before Elasticsearch/Meilisearch. Revisit at >50k SKUs or measured relevance problems.
- **ADR-005:** Single India region initially. Accepted risk; quarterly DR review.
- **ADR-006:** No Kubernetes at launch. Rejected for operational overhead.
- **ADR-007:** Postgres queue over Kafka/RabbitMQ. Revisit if job volume >1M/day.
- **ADR-008:** Redis for sessions/rate limits/cache. Justified by multi-instance deployment and shared limits.

## 11. Explicit non-decisions

- No microservices, event sourcing, CQRS, GraphQL, multi-region active-active, ML recommendations or native apps in v1.
- No vendor selected: payment, hosting, email/WhatsApp and courier require client KYC, price verification and owner approval.
