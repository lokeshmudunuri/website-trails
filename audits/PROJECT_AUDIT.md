# Project Audit — Existing Repository

**Date:** 2026-12-14 · **Auditor:** OpenCode primary agent (technical review) · **Scope:** `kshatriya-foods/` repository and its documented behaviour
**Changes made:** None. The frontend/server were not modified (owner instruction).

## 1. What exists

| Item | Evidence |
| --- | --- |
| Zero-dependency Node storefront | `server.js` (759 lines), Node 20+, standard library only |
| Static premium frontend | `public/index.html` (674 lines), `public/css/styles.css` (6,913 lines), `public/js/app.js` (3,001 lines) |
| Catalogue data | 40 products across 7 categories, variants, stock, coupons, story, FAQs, policies |
| API | health, content, products, categories, offers, cart, coupon, orders, enquiries, subscribe |
| Persistence | JSON files in `data/store/` (orders, enquiries, subscribers, carts) |
| Assets | 50 files, 7.78 MB total, local WebP/PNG |
| Verification performed | `npm run check` passed; server started; `/api/health` 200; `/api/products?category=veg-pickles&limit=3` 200 (2026-12-14) |
| External font dependency | Google Fonts CSS for Anton, Archivo, Fraunces, Noto Serif Telugu |

**Privacy note:** `data/store/*.json` currently contain runtime records (2.4 KB orders, 0.6 KB enquiries, 0.3 KB subscribers, 0.2 KB carts). Contents were **not inspected**. These may contain personal data and must not be committed, shared or uploaded.

## 2. Findings

| ID | Severity | Area | Finding | Evidence / impact | Recommendation |
| --- | --- | --- | --- | --- | --- |
| PA-01 | High (production) | Data | JSON file persistence with no transactions, encryption, replication or backup. | `server.js` `appendRecord`/`mutateStoreList`; single process. Crash/corruption loses orders; no recovery. | Keep for demo; migrate to PostgreSQL before real orders. |
| PA-02 | High | Commerce | No customer accounts, no live payment, no admin/inventory. Checkout is an order request. | README + routes. Cannot operate at scale or reconcile payments. | Phase 1 upgrade; do not market as full e-commerce yet. |
| PA-03 | High | Quality | No automated test suite or CI. Only `node --check`. | `package.json` `check` script. Regressions and unsafe releases. | Add unit/integration/E2E + CI before production. |
| PA-04 | High (legal) | Assets | Product/category imagery “collected from the public Kshatriya Foods site” per README; licence not documented. | README note. Reuse without permission is legal/reputational risk. | Obtain written client confirmation/licence; replace unclear assets. |
| PA-05 | Medium | Security | No CSP, frame protection or HSTS at app layer; external Google Fonts. | `index.html` headers absent; font CSS external. XSS/clickjacking exposure; third-party privacy/perf. | Add tested CSP/headers at edge; self-host fonts or document consent. |
| PA-06 | Medium | Security | Order lookup `GET /api/orders/:id` is unauthenticated; IDs are 5-digit random per year. | `server.js` route; returns items/totals/status. Order enumeration possible (~90k space, unlimited attempts). | Require signed lookup token or authenticated account; rate-limit. |
| PA-07 | Medium | Security | Client IP trusts `X-Forwarded-For` unconditionally; rate limits are in-memory and buckets never pruned. | `server.js` line 712; `rateBuckets` Map. Bypass via direct access/spoofed header; memory growth. | Trust proxy list only; move limits to edge/Redis; prune buckets. |
| PA-08 | Medium | Performance | 7.78 MB assets; 728 KB footer image, 356 KB PNG logo, 353 KB category image; 252 KB hero. | Asset inventory. Mobile data and LCP risk. | Compress/resize; AVIF/WebP logo; responsive `srcset`; lazy-load below fold. |
| PA-09 | Medium | SEO | No canonical, JSON-LD, Twitter cards, sitemap or robots.txt; OG lacks URL/site name. | `index.html` metadata review. Weaker discoverability vs live site's structured data. | Add metadata/schema/robots/sitemap; preserve canonical URL on migration. |
| PA-10 | Medium | Accessibility | Claims are implementation-level; no executed axe/keyboard/screen-reader audit. | README claims + code patterns; no evidence. | Run axe + manual keyboard test before client demo. |
| PA-11 | Medium | Operations | No monitoring, uptime checks, error tracking, backup/restore process or runbook. | Repo inspection. Outages silent; no recovery evidence. | Add before production (Phase 2). |
| PA-12 | Low | Security | 53 `innerHTML` assignments; data currently local, order ID uses `textContent`. Future dynamic fields could introduce XSS. | `public/js/app.js`. | Escape all user/dynamic values; prefer DOM APIs; CSP. |
| PA-13 | Low | Privacy | No privacy policy page tied to analytics/consent; no consent mechanism. | Content review. DPDP readiness gap. | Add privacy policy + consent if analytics introduced. |
| PA-14 | Low | Code | Single 6,913-line CSS and 3,001-line JS file; maintainability burden as features grow. | File sizes. | Modularise build-time or split files when upgrade begins (not during freeze). |
| PA-15 | Positive | Security | No runtime npm dependencies; server validates totals/coupons/stock; output errors hide 5xx details; rate limits present; path traversal guard present; static store is outside `public`. | Code review. | Keep these properties; add tests to prevent regression. |

## 3. Frontend assessment

- **Strengths:** Distinctive premium design, strong storytelling, pantry-box builder, accessible dialog/focus patterns in code, reduced-motion handling, local imagery, no framework bloat.
- **Weaknesses:** Very large CSS/JS for one page, heavy imagery, no automated a11y/performance evidence, no auth/account UX, checkout unsuited to live payments, no admin.
- **Design integrity:** The approved design should be preserved. Upgrades belong behind/alongside it; a redesign would discard the differentiator and is not requested.

## 4. Live client site comparison (desk review)

| Dimension | Client live site | Our build |
| --- | --- | --- |
| Stack | Next.js + Supabase-hosted media | Node standard library + static assets |
| Commerce | Accounts/orders/cart, search, offers, delivery selector (observed) | Order request, cart, search, coupons; no accounts/payment |
| Content | Category grid, offers, hero, brand story | Editorial storytelling, recipe book, fire/stone sections, pantry box |
| SEO | Canonical, OG, Schema.org, manifest | OG only; gaps above |
| Differentiators | Existing brand/search/checkout | Premium narrative and interaction design |
| Risk | Unknown code/security/perf; migration needs redirects | Demo-grade backend; legal asset question |

The goal is not to copy the live site. It is to keep our differentiated frontend and add production commerce behind it.

## 5. Verdict

**Demo-ready, not production-ready.** Verified to run; suitable for client presentation and content validation. Not suitable for live payments, 2M accounts or high-volume orders without the upgrade roadmap. Critical gaps: persistence, auth/payments/admin, tests/CI, asset licensing, monitoring/backups.

**No changes were made to the approved frontend.** Next step is Phase 0 of `projects/kshatriya-foods-storefront/UPGRADE_ROADMAP.md`.
