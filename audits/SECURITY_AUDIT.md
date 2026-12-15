# Security Audit — Repository, Client Context and Simulation Plan

**Audit ID:** SEC-2026-12-001 · **Date:** 2026-12-14
**Auditor:** OpenCode primary agent (manual source/document review) · **Independent review:** pending human security specialist
**Scope:** `kshatriya-foods/` application source; public client site (passive fetch only); `projects/simulated-ecommerce/` design documents.
**Authorisation:** Owner requested a local audit. **No active exploitation, DAST, fuzzing, authenticated testing, third-party testing or production access was performed.**

## 1. Method and limitations

- Manual review of `server.js`, `public/index.html`, `public/js/app.js`, package/config/data layout.
- One passive HTTP fetch of the public client homepage.
- Document review of the proposed e-commerce architecture/plans.
- Quick source pattern review (secrets, `innerHTML`, `X-Forwarded-For`, crypto use) — **not** a substitute for SAST.
- SAST/SCA/DAST/secret-history scans were **not run**. No dependency tree (`node_modules`) exists.
- Runtime JSON records were not opened; sizes only.
- Client live site authentication, orders, payment flows and infrastructure were not tested.

## 2. Findings — current application

| ID | Severity | Finding | Evidence | Impact | Remediation |
| --- | --- | --- | --- | --- | --- |
| SEC-001 | High (production) | Personal/order data stored unencrypted in JSON files; no backup, access control or retention control. | `data/store/*.json`; `appendRecord` | Loss/leak of customer data; no recovery; DPDP exposure. | PostgreSQL with encryption, least-privilege roles, retention jobs, PITR backups, restore tests. |
| SEC-002 | Medium | Unauthenticated order lookup by ID. | `GET /api/orders/:id` | Order status/items enumeration; privacy leak. | Signed lookup token or authenticated account; rate limit; avoid sequential IDs. |
| SEC-003 | Medium | Rate-limit bypass via spoofed `X-Forwarded-For`; in-memory buckets reset and grow. | `server.js:712`; `rateBuckets` | Brute-force/spam/DoS bypass; memory growth. | Trust only configured proxy hops; edge/WAF limits; Redis/shared limiter; eviction. |
| SEC-004 | Medium | Missing CSP, `X-Frame-Options`/`frame-ancestors`, HSTS at app; third-party Google Fonts. | `index.html`; `sendJson` headers | XSS impact, clickjacking, third-party supply/privacy/perf risk. | Strict tested CSP, frame protection, HSTS at edge, self-host fonts. |
| SEC-005 | Low | 53 `innerHTML` sinks; currently local data and order ID uses `textContent`. | `public/js/app.js` | Future XSS if user-controlled content reaches these sinks. | Escape/encode or DOM APIs; add lint/check; CSP. |
| SEC-006 | Low | No CSRF defence for future cookie auth; current API is JSON/no auth. | API review | Future risk if sessions are added without CSRF controls. | Add CSRF tokens/origin checks with auth implementation. |
| SEC-007 | Low | No security.txt / disclosure path. | Headers/routes | Slower vulnerability reports. | Publish security contact and policy. |
| SEC-008 | Info | No hardcoded secrets found in reviewed source. `/api/health` exposes only service/time/uptime. Static root is constrained; path traversal guard present. 5xx messages are generic. | Source review | Positive controls. | Keep; add secret scanning in CI. |
| SEC-009 | Info | No third-party runtime packages; supply-chain surface limited to fonts/CDN. | `package.json` | Smaller dependency risk. | Reassess when adding packages; pin/lock/scan. |
| SEC-010 | Legal (not security) | Client-site imagery reuse licence undocumented. | README | Takedown/legal risk. | Written licence; replace unclear assets. |

Severity reflects **production** risk. As a local demo, no critical exploitable finding was identified in the reviewed code, but the application is **not** production-hardened.

## 3. Findings — client live site (limited)

| ID | Severity | Observation | Limitation |
| --- | --- | --- | --- |
| CLIENT-01 | Unknown | Next.js + Supabase media; accounts/orders/cart implied; security headers/configuration not inspected. | Passive homepage fetch only. No authorisation to test. |
| CLIENT-02 | Info | Public Schema.org LocalBusiness exposes business phone/address — intentional public data. | Not a vulnerability. |
| CLIENT-03 | Unknown | No conclusion about the client's security posture. Do not claim it is secure or insecure. | Needs client-authorised assessment. |

## 4. Simulation design review

| ID | Severity | Gap | Required control |
| --- | --- | --- | --- |
| SIM-01 | High | Payment webhook correctness is described but not proven; replay/out-of-order/amount-mismatch tests are mandatory. | Signature verification, idempotency table, server-side amount check, reconciliation, retest evidence. |
| SIM-02 | High | Object-level authorisation (IDOR) across orders/addresses/refunds must be tested with multiple accounts. | Policy layer + automated authz matrix + independent tests. |
| SIM-03 | High | Admin MFA/least privilege and refund approval are essential; admin compromise is catastrophic. | MFA, separate route, RBAC, dual approval for refunds/destructive actions, audit log. |
| SIM-04 | High | Backups must be restore-tested; encryption and access controls not yet specified in detail. | PITR + encrypted backups + quarterly restore drill + restricted access. |
| SIM-05 | High | DPDP compliance (consent, retention, deletion, breach notification) is under-specified. | Data map, notices, retention jobs, deletion workflow, incident process, legal review. |
| SIM-06 | Medium | Third-party secrets, SMS/WhatsApp templates and provider limits need a secret-management design. | Managed secret store, rotation, least privilege, no secrets in CI logs. |
| SIM-07 | Medium | Human penetration test for payment/auth is required but not budgeted explicitly. | Add to pre-launch budget and gate. |

No automated scan or live test was performed against the proposed system (it does not exist).

## 5. Compliance and privacy notes

- **DPDP Act 2023:** consent and purpose limitation, notice, retention, deletion and breach handling must be designed, not assumed. Legal review required.
- **PCI DSS:** hosted checkout reduces scope; do not store card data. Confirm provider responsibilities in writing.
- **GST/invoicing:** financial data must be correct and retained per tax rules; get accountant/CA input.
- **Food content:** FSSAI/labelling claims are client-owned; software must not invent nutrition/health claims.

## 6. Release assessment

**Current app:** PASS for local demo, **FAIL for production commerce** due to SEC-001/002 and missing auth/payments/backups/monitoring.
**Simulated system:** CONDITIONAL — design direction is sound; release is blocked until SIM-01–06 are implemented and independently verified, plus a human penetration test.

## 7. Required human involvement

- Independent human penetration test before any live payment/personal-data launch.
- Legal/DPDP review and privacy notice approval.
- Client authorisation for any testing of their assets.
- Human on-call and incident command.

**This report is not a security certification. Automated scans alone would not change that.**
