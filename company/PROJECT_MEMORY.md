# Project Memory — Persistent Company State

**Last updated:** 2026-12-15 · **Owner:** Human Project Owner
**Purpose:** Durable memory across sessions. Files are the source of truth; conversation history is not.

## 1. How to resume

Any new session must read, in order:
1. `AGENTS.md`
2. This file
3. `company/AGENT_STATUS.md`
4. `company/COMPANY_RULES.md`
5. `company/COMPANY_OPERATING_MODEL.md`
6. The active project folder.

Do not rely on model memory. Update this file after milestones, decisions and approvals.

## 2. Current state (verified 2026-12-15)

| Area | State | Evidence |
| --- | --- | --- |
| Existing storefront | Present, runs, now performance- and deploy-hardened | `npm run check` pass; `/api/health` 200; see the 2026-12-15 evidence rows |
| Frontend design | Unchanged — layout, copy, colour and interactions are the owner-approved ones | Only asset encoding, `srcset` wiring, load strategy and render-cost rules changed (D-015) |
| Frontend assets | Responsive WebP ladders, pristine originals kept in `assets-src/` | Masters 7361.0 KB → 4843.2 KB (−34%); 91 variants; 47-source inlined manifest |
| Fonts | Self-hosted; no request to `fonts.googleapis.com` or `fonts.gstatic.com` | 11 woff2 / 464.0 KB, Telugu block verified 39/39 codepoints |
| Server | Brotli + gzip with a per-file compression cache, CSP and hardening headers, generated SEO files | Header and payload measurements in the evidence log |
| Deploy artifacts | `Dockerfile`, `docker-compose.yml`, `.dockerignore`, `site.webmanifest`, README deploy section | Written 2026-12-15; **image build not verified** (no Docker here) |
| Git | Nothing committed — the git root is the user home, not this project | `git status` shows home-directory noise; D-012 still open |
| Company knowledge base | Created | 15 agents, 5 reviewers, 10 workflows + master, 5 standards, 8 templates, 6 audits |
| Subagent orchestration | 20 configured | `.opencode/agents/company/*.md` |
| Subagent tests | 5 launched (R01–R05); 5 completed with written deliverables | `company/AGENT_STATUS.md`; `projects/simulated-ecommerce/reviews/` |
| Simulation | Tabletop e-commerce completed (documents) | `projects/simulated-ecommerce/` |
| Production systems | None touched | No deploys, DNS, purchases, messages |
| Paid tools | None purchased | Free/open-source only; no new dependencies added |
| Client commitments | None made | No proposal sent or contract signed |

## 3. Client context — Kshatriya Foods

- Bhimavaram food brand since 1985; pickles, podis, masalas, sweets, vadiyalu; pan-India shipping.
- Live site observed as Next.js + Supabase media, with accounts/orders/cart/search/offers.
- Our approved frontend is a differentiated premium storefront; **do not replace or restyle it**.
- Client asks for an **upgrade**, not a clone. The current gap is production commerce, not design.
- Known unresolved: asset/image licence, payment gateway/KYC, content ownership, budget, volume data, client decision maker.
- Contact page facts: +91 88533 36669; Bhimavaram 534204; social links; free delivery above ₹1,250 (verify before publishing).

## 4. Decision log

| ID | Date | Decision | Rationale | Status |
| --- | --- | --- | --- | --- |
| D-001 | 2026-12-14 | Keep `kshatriya-foods/public` and `server.js` unchanged | Explicit owner instruction; approved design and working demo | Active |
| D-002 | 2026-12-14 | Build production commerce behind/alongside the frontend | Preserve differentiator; reduce migration risk | Active |
| D-003 | 2026-12-14 | Do not copy the live client site | Client wants upgrade; copying is legally/ethically wrong | Active |
| D-004 | 2026-12-14 | Use OpenCode native subagents + Markdown, not LangGraph/CrewAI/AutoGen/OpenHands | Least complexity/cost; current needs are file-based | Active; revisit on scheduler need |
| D-005 | 2026-12-14 | No paid tools, APIs, hosting or downloads without approval | Cost discipline; user instruction | Active |
| D-006 | 2026-12-14 | Simulation is tabletop only, never proof of production capacity | Honesty rule; no build/tests performed | Active |
| D-007 | 2026-12-14 | Treat "20 lakh users" as registered accounts, not concurrency | Client clarification; capacity from orders/DAU | Active |
| D-008 | 2026-12-14 | Asset licensing is unresolved and must be fixed before launch | README says images collected from client's public site | Open |
| D-009 | 2026-12-14 | No production deployments/changes by agents | Company rule + user instruction | Active |
| D-010 | 2026-12-14 | Company docs at repository root, app remains in `kshatriya-foods/` subfolder | Adapt to existing repo; avoid duplication | Active |
| D-011 | 2026-12-14 | Use range-based estimates with verified prices/allowances | No invented vendor costs | Active |
| D-012 | 2026-12-14 | Set up dedicated project git repo before build | Current git root is the user home, not project | Proposed; needs owner |
| D-013 | 2026-12-14 | Correct the estimate's payment-fee line and scenario table after independent review | R02 proved a 30× unit error: ₹24k–34k/day was published as /month; true run rate ₹7.3L–10.1L/month at plan volume | Applied to `ESTIMATE.md`; all 12 R02 conditions remain open |
| D-014 | 2026-12-14 | Council verdict: FAIL for release; paid discovery only; no build/quote until conditions close | R03/R04 FAIL for release; R01 CONDITIONAL for build; R02 CONDITIONAL for proposal; R05 PROCEED WITH CONDITIONS | Recorded in `projects/simulated-ecommerce/COUNCIL_REVIEW.md` and `FINAL_REPORT.md` |
| D-015 | 2026-12-15 | Owner instruction supersedes D-001 for asset/performance files only: optimise `kshatriya-foods/public` and harden `server.js` in place | Owner asked to "compress all 3d assets … make it ready to deploy". Layout, copy, colour and interaction design are untouched — only asset encoding, load strategy and server headers changed | Active |
| D-016 | 2026-12-15 | Generate responsive images with `ffmpeg` (already on PATH) instead of adding `sharp`/ImageMagick | No new dependency, no install approval, `libwebp` encoder verified present | Active |
| D-017 | 2026-12-15 | Keep pristine originals in `kshatriya-foods/assets-src/` and encode every master/variant from them | Repeated pipeline runs must not compound lossy compression | Active |
| D-018 | 2026-12-15 | Self-host all four webfont families; store identical variable-font weights once; clamp `wght` to 400–800; subset the Telugu face to the complete Telugu block, not to the characters currently in the copy | Removes two external origins from the phone's blocking path; per-character subsetting saved only ~0 KB more but produced tofu for 15 codepoints already used in product data | Active |
| D-019 | 2026-12-15 | Do not minify `styles.css` / `app.js` | The server already compresses (gzip ~24 KB, brotli ~22 KB for CSS); minification would save ~5 KB and destroy readability, which the owner asked to keep | Active |
| D-020 | 2026-12-15 | Ship `__PUBLIC_URL__` placeholders and substitute `SITE_URL` at request time; generate `robots.txt` / `sitemap.xml` from the live catalogue | The repository must not hardcode a production domain, and the SEO files must always describe the origin actually deployed | Active |
| D-021 | 2026-12-15 | Add `Dockerfile` + `docker-compose.yml` but do **not** claim the image builds | Docker is not installed on this machine; the image is written but unverified | Open — needs a machine with Docker |

## 5. Evidence log

| Date | Check | Result |
| --- | --- | --- |
| 2026-12-14 | `npm run check` in `kshatriya-foods/` | Pass (`node --check server.js`, `app.js`) |
| 2026-12-14 | Start server, GET `/api/health` | 200, service `kshatriya-foods`, uptime 2s |
| 2026-12-14 | GET `/api/products?category=veg-pickles&limit=3` | 200, 3 products |
| 2026-12-14 | Public site fetch | HTML received; Next.js; content details above |
| 2026-12-14 | Tool availability check | Node/npm/Python/Git/Semgrep/Trivy present; Docker/Terraform/Gitleaks/ZAP/Playwright/gh absent |
| 2026-12-14 | Runtime store files | Sizes noted; contents not opened (privacy) |
| 2026-12-14 | Subagent R03 analysis | Document audit completed; `reviews/SECURITY_REVIEW.md` written; verdict FAIL for release readiness |
| 2026-12-14 | Subagent R02 | `reviews/FINANCIAL_REVIEW.md` written; verdict CONDITIONAL; found 30× payment-fee error and 12 open conditions |
| 2026-12-14 | Subagent R05 | `reviews/DEVILS_ADVOCATE_REVIEW.md` written; verdict PROCEED WITH CONDITIONS (paid discovery only) |
| 2026-12-14 | Estimate correction | Payment fees restated at ₹7.29L–₹10.13L/month ex-GST; scenario table rebuilt with expected value ₹22.9L |
| 2026-12-14 | Subagent R01/R04 | Completed; `reviews/TECHNICAL_REVIEW.md` (CONDITIONAL for build) and `reviews/QUALITY_REVIEW.md` (FAIL for release) |
| 2026-12-14 | Council consolidation | `COUNCIL_REVIEW.md` written; 5/5 reviewers; overall FAIL for release, paid discovery only |
| 2026-12-14 | Simulation final report | `FINAL_REPORT.md` written; feasibility, cost, failure modes, human/automation boundaries |
| 2026-12-15 | `npm run build:images` (ffmpeg pipeline) | Masters 7361.0 KB → 4843.2 KB (−34%); 91 width variants generated, 3697.4 KB; 47 sources in the inlined manifest; 6 static `srcset` candidates verified on disk |
| 2026-12-15 | `npm run build:fonts` | 42 Google faces parsed, 31 kept (latin / latin-ext / telugu), 20 duplicate weight files collapsed into 11 woff2, 464.0 KB total; preload tags emitted for Anton 400 latin and Archivo 400 latin |
| 2026-12-15 | Telugu glyph coverage audit (fontTools) | Before: 24 of 39 codepoints used in the repo were present — 15 missing (ఉ ఎ గ చ జ ద ధ న ఫ ళ ూ ె ే ై ో). Cause: the subsetter scanned `data/*.js` non-recursively and missed `data/products/*.js`. After: 39 of 39 |
| 2026-12-15 | `npm run check` | Pass (`node --check server.js`, `node --check public/js/app.js`) |
| 2026-12-15 | Response headers, `GET /` | 200, `Content-Encoding: br`, CSP + nosniff + DENY + COOP + Permissions-Policy present; HSTS correctly absent over plain HTTP |
| 2026-12-15 | Compressed transfer sizes (brotli) | `/` 10,824 B · `/css/styles.css` 22,210 B · `/js/app.js` 25,182 B · `/css/fonts.css` 630 B · `/api/content` 14,443 B (was gzip-only 15,509 B) |
| 2026-12-15 | ETag revalidation | `/`, `/js/app.js`, `/css/styles.css`, one image variant all return 304 on `If-None-Match` |
| 2026-12-15 | Method + 404 handling | `HEAD /` 200 · `POST /` 405 · unknown `.png` 404 |
| 2026-12-15 | Asset resolution sweep | All 21 local URLs in `index.html` → 200; all 45 distinct `/api/content` image paths → 200; all 91 manifest variant URLs → 200 |
| 2026-12-15 | Headless Chrome, emulated 390×844 @ DPR 3 (mobile, 1.6 Mbps) | 0 horizontal overflow; 0 broken images; 65 of 73 images carry `srcset`; 8 hero jars laid out; fonts Anton/Archivo/Fraunces/Noto Serif Telugu all loaded; 0 console errors; 0 4xx/5xx; 34 requests |
| 2026-12-15 | Headless Chrome, 1440×900 @ DPR 1 | 0 horizontal overflow; 0 broken images; ring renders; 0 console errors |
| 2026-12-15 | Scroll walk with `content-visibility: auto` | 5/5 `.reveal` elements became visible; section heights identical to the pre-change measurement (no layout shift); 0 console errors |
| 2026-12-15 | Docker image build | **Not run** — Docker is not installed on this machine. `Dockerfile` and `docker-compose.yml` are written but unverified |
| 2026-12-15 | Real device / real network test | **Not run** — all rendering evidence is headless Chrome emulation, not a physical phone |

## 6. Key artifacts

| Path | Content |
| --- | --- |
| `company/` | Operating model, rules, status, memory |
| `agents/`, `reviewers/` | 20 role specifications |
| `workflows/` | Gated delivery procedures |
| `standards/`, `templates/` | Reusable standards and client-safe templates |
| `audits/` | Project, agent, tool, security, financial, roadmap audits |
| `projects/kshatriya-foods-storefront/` | Client context, website audit, upgrade roadmap |
| `projects/simulated-ecommerce/` | Tabletop simulation and council reviews |
| `kshatriya-foods/` | Frozen approved storefront |

## 7. Open questions for the human owner

1. Approve paid Phase 0/discovery with Kshatriya Foods? (Recommended before build.)
2. Who is the client decision maker and budget owner?
3. Confirm written licence/ownership for images, fonts and content.
4. Choose payment gateway/account owner and start KYC.
5. Approve hosting account ownership, region and monthly budget.
6. Confirm support hours, languages and refund authority.
7. Approve creating a dedicated project git repository.
8. Authorize installation of Playwright/axe and CI when build starts (large downloads, no licence fee).

## 8. Immediate next actions

- Present Phase 0 proposal to client with explicit exclusions.
- Do not deploy, spend or contact the client without owner approval.
- **Done 2026-12-15:** storefront assets compressed, fonts self-hosted, render cost reduced on phones, server hardened, deploy artifacts written. No deploy performed.
- **Open before any real deploy:** (1) owner must approve the deploy target and domain; (2) set `SITE_URL`; (3) verify the Docker image on a machine that has Docker; (4) run a real-device check on an actual phone; (5) resolve D-008 asset licensing; (6) D-012 dedicated git repo.
- **Open questions 3 and 8 above now partly answered:** no Playwright/axe was installed (headless Chrome was used instead, driven over CDP); font licensing is settled — all four families are SIL OFL 1.1 and self-hosting is permitted.

## 9. Memory update protocol

1. Append dated decisions/evidence; never delete history.
2. Change status only with evidence (test output, approval record, file).
3. Keep client private data out of this file.
4. If a session ends mid-task, record the exact next action here.
5. At the end of every milestone, add a row to the evidence log.

## 10. Update history

| Date | Change |
| --- | --- |
| 2026-12-14 | Initial company memory created; architecture of work recorded; frontend verified; simulation tabletop created |
| 2026-12-14 | Council completed (R01–R05); `COUNCIL_REVIEW.md` + `FINAL_REPORT.md` written; estimate corrected; status files reconciled; frozen storefront re-checked (`npm run check` pass) |
| 2026-12-15 | Storefront optimisation pass: responsive WebP pipeline, self-hosted fonts, srcset wiring across all templates, phone render-cost rules, server hardening (brotli/cache/CSP/SEO), deploy artifacts. Bug found and fixed: Telugu subset was missing 15 codepoints used in product data |
