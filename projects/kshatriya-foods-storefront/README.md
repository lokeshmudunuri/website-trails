# Project — Kshatriya Foods Storefront Upgrade

**Client:** Kshatriya Foods, Bhimavaram, Andhra Pradesh
**Engagement:** Upgrade the brand's online storefront; do not clone the existing site.
**Our asset:** `kshatriya-foods/` — owner-approved premium frontend, **frozen** unless the owner requests a change.
**Prepared:** 2026-12-14

## Client context

- Family food brand since 1985; pickles, podis, masalas, sweets and vadiyalu; firewood-made, traditional Andhra recipes.
- Pan-India shipping; free delivery above ₹1,250 (as published on the live site); local Bhimavaram delivery focus.
- Contact published on the live site: +91 88533 36669; near Dhanukondamma Temple, opposite Kalyana Mandapam, China Amiram, Bhimavaram 534204.
- Social: Instagram `kshatriya_foods_bhimavaram`, Facebook, YouTube.
- The live site is a Next.js storefront using Supabase-hosted media, with search, offers, delivery location, accounts/orders and cart.

## What the client is asking for

An **upgrade**, not a copy. The approved frontend already delivers a differentiated premium brand experience (storytelling, pantry-box builder, editorial recipe content, accessible interactions). The upgrade work is primarily:

1. Production-grade commerce backend (accounts, payments, order lifecycle, inventory, admin).
2. Operational reliability (monitoring, backups, security, support).
3. Migration/handover from the current live site without losing SEO, orders or customer trust.
4. Honest scale planning around the client's "20 lakh registered users" expectation.

## Non-negotiables

- Do not replace or restyle the approved frontend without explicit owner approval.
- Do not copy the live client site's layout, code or assets beyond what the client authorises.
- Do not take payments, deploy, change DNS or create paid resources without human approval.
- Do not claim production scale from the Part 9 simulation.

## Documents

| File | Purpose |
| --- | --- |
| `WEBSITE_AUDIT.md` | What we observed on the live site and in our build; gaps and risks. |
| `UPGRADE_ROADMAP.md` | Phased, approval-gated upgrade plan. |
| `../../audits/PROJECT_AUDIT.md` | Technical audit of the existing repository. |
| `../../projects/simulated-ecommerce/` | Tabletop scale/commerce simulation (not this client's live system). |

## Current status

- Existing storefront verified locally: `npm run check` passes; `/api/health` returns 200; `/api/products` returns data.
- No frontend changes made during this engagement setup.
- Production upgrade: **not started**; requires client approvals, payment gateway KYC, hosting decisions and a signed scope.
