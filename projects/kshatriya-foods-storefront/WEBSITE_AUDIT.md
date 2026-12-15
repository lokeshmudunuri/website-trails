# Website Audit — Client Live Site vs Our Build

**Date:** 2026-12-14 · **Auditor:** Agent 04/05 (desk review) · **Method:** public HTTP fetch, repository inspection, local run.
**No active security testing, crawling behind auth, or performance benchmarking was performed.**

## 1. Live site — observed facts

Source: `https://www.kshatriyafoodsbhimavaram.com/` (HTML fetched 2026-12-14).

| Area | Observation |
| --- | --- |
| Platform | Next.js (App Router; `_next` chunks), React hydration, manifests. |
| Media | Supabase Storage public buckets for banners/categories. |
| Navigation | Home, Pickles, Podis & Masalas, Sweets & Snacks, Fryums, More; category submenus. |
| Commerce surface | Search, Offers, My Orders/account, Cart, delivery-location selector. |
| Conversion | Floating WhatsApp CTA; phone `+91 88533 36669`; pan-India shipping; free delivery above ₹1,250. |
| Content | Hero illustration, offers carousel, category grid, brand story, SEO metadata, Schema.org Organization/WebSite/LocalBusiness. |
| Trust | Address, geo coordinates, social links (Instagram, Facebook, YouTube), 10,000+ happy families claim. |
| Accessibility signals | Skip link, aria labels, focus styles visible in markup; full audit not performed. |
| Rendering | Initial HTML shows a loading shell for dynamic sections (client-side bailout); content relies on JS. |
| Unknown | Actual catalogue size/prices, order volume, traffic, hosting region, analytics, payment provider, account implementation, mobile field performance, security posture. |

### Inferences (not facts)

- Accounts/orders and delivery-location features imply server-side customer data and session handling.
- Supabase media implies a hosted backend/storage dependency and potential egress cost.
- The current site likely carries SEO equity; a migration needs redirects and content parity.

### What we must not assume

- That "10,000+ happy families" equals 10,000 registered or active users.
- That the live site's current architecture is secure, fast or cheap.
- That the client owns every image/font licence — this needs written confirmation.

## 2. Our build — observed facts

Path: `kshatriya-foods/`. Zero runtime dependencies; Node 20+; static frontend + small REST API; JSON file persistence.

| Area | Status |
| --- | --- |
| Run/verification | `npm run check` passes; server starts; `/api/health` 200; `/api/products` 200 (verified 2026-12-14). |
| Catalogue | 40 products, 7 categories, variants, stock, coupons. |
| Frontend | Premium one-page experience: hero table, pantry shelves, box builder, story, recipe reel, shop, product modal, cart drawer, checkout request, enquiry, newsletter, FAQs. |
| Accessibility | Skip/focus traps, keyboard support, reduced motion, aria labels (implementation reviewed at code level only). |
| Commerce | Order **request** flow, no live payment capture; coupons validated server-side; totals recomputed server-side. |
| Persistence | `data/store/*.json`; append-only order/enquiry/subscriber lists; cart sessions. |
| Security | Input validation, rate limiting (in-memory), no auth/accounts, no CSRF tokens (no cookie auth), no CSP, no HTTPS termination, no secret management. |
| Scale | Single Node process + JSON files; suitable for demo/low-volume, **not** for 2M registered users or concurrent checkout. |
| Tests/CI | No automated test suite; `node --check` only. No CI pipeline. |
| Data | Runtime store files exist and may contain personal data; must not be committed, shared or uploaded. |

## 3. Gap analysis

| Gap | Severity | Why it matters | Recommended direction |
| --- | --- | --- | --- |
| JSON persistence / single process | Critical for scale | File writes serialise; no transactions, replication or PITR; corruption risk. | PostgreSQL + migrations + backups; keep JSON only for local demo. |
| No customer accounts/auth | High | No order history, addresses or trust; client expects accounts. | Session-based auth, Argon2id, verified email/phone, RBAC. |
| No live payments | High | Business cannot transact at scale; COD-only request flow. | Hosted checkout (Razorpay/PhonePe/etc.), webhook verification, reconciliation. |
| No admin/inventory | High | Manual operations, oversell risk, no order lifecycle. | Admin app with roles, inventory ledger, audit log. |
| No automated tests/CI | High | Regressions likely; unsafe releases. | Unit/integration/E2E + CI gates. |
| No monitoring/backups | High | Outages silent; data loss unrecoverable. | Uptime/error alerts, structured logs, PITR, restore tests. |
| In-memory rate limiting | Medium | Resets on restart; bypass under multi-instance. | Shared store (Redis) or edge/WAF limits. |
| Missing security headers/CSP | Medium | XSS/clickjacking exposure. | Tested CSP, HSTS, frame protections. |
| Image/font licensing | Medium/Legal | Public-site imagery may not be licensed for reuse. | Written client confirmation/licence; replace if unclear. |
| SEO continuity on migration | Medium | Lost rankings/revenue. | Redirect map, metadata parity, sitemap, staged cutover. |
| Single-page content depth | Medium | Limited landing pages for categories/recipes. | Add server-rendered category/recipe pages without changing the approved visual system. |
| No analytics/consent | Medium | Can't measure funnel; DPDP compliance. | Privacy-respecting analytics + consent. |

## 4. What to preserve

- Approved premium visual direction and storytelling — do not rewrite it.
- Brand assets, Telugu names, product photography (licence permitting).
- Existing API contract and zero-dependency simplicity for the demo layer.
- Accessibility behaviours already implemented.
- Client contact, address, shipping threshold and social links (verify before publishing).

## 5. What to change first

1. Production backend and checkout (separate app surface; frontend untouched).
2. Admin/inventory and order lifecycle.
3. Monitoring, backups, security hardening.
4. SEO-preserving migration and analytics/consent.
5. Scale work only after measured demand.

## 6. Limitations of this audit

No crawl of authenticated pages, no performance traces, no security scans, no client interview, no access to orders/analytics. The live site's dynamic content was not fully rendered in the fetch. Treat all inferences as hypotheses to validate in discovery.
