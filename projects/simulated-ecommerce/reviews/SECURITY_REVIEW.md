# SECURITY_REVIEW.md — Independent Security Audit

**Reviewer:** R03 Security Auditor — structurally independent of design and delivery
**Subject:** Simulated E-Commerce Platform — `README.md`, `SRS.md`, `ARCHITECTURE.md`, `ESTIMATE.md`, `VERIFICATION_AND_OPERATIONS.md`
**Date:** 2026-12-14 · **Method:** document review only · **Live testing:** none performed
**Session:** R03 subagent — analysis pass 1, write pass 2 (step allowance extended). No session identifier is exposed to the role; trace this artifact by its dated entry.

> **Write provenance.** The analysis below was completed in pass 1; the step allowance expired before the file was written. This document was committed in pass 2 under a second, extended allowance, with **no change to the findings**. Disclosed because Company Rule 22 requires an audit trail, and because an unwritten review is not a review that happened.

**Verdict: FAIL** — for hypothetical release readiness.

## 1. Scope and limitations

**Reviewed:** architecture and trust boundaries, authn/session/recovery, authz and object access, money and webhook paths, secrets, dependencies/CI, backups, logging/monitoring/IR, DPDP-era data handling.
**Not reviewed:** any running system, source code, infrastructure or CI configuration — none exist. `VERIFICATION_AND_OPERATIONS.md` B3 lists candidate tools explicitly "not installed". No provider was selected, so no signature scheme, SAQ type or contract could be checked. No source scan, DAST, load test, restore drill or penetration test was executed.
**Limitations:** evidence here is documentary and reproducible by re-reading the cited section, not by exploitation. A finding means **"not designed or not demonstrated"**, never "known exploitable". Absence of findings is not evidence of security (Company Rules A.3, E.26). No legal advice is given; DPDP/GST positions require qualified human review. Single-session time box; a second auditor may reach different severities.

## 2. Verdict and rationale

**FAIL.** Not a condemnation of the architecture — the direction is sound: hosted checkout to remove card data, server-recomputed totals, row-locked inventory with a ledger, Argon2id, hashed session tokens, append-only-intent audit logs, and an unusually honest "plan only, nothing tested" posture. The failure is that three release-blocking properties have no design and no owner, and two of the documents that the plan depends on do not exist.

1. **Authorisation is asserted, not designed.** No enforcement chokepoint, no authz matrix, no deny-by-default route coverage. This is the highest-probability catastrophic failure class for an order/PII system.
2. **The privacy basis is a listed unknown, scheduled as pre-launch.** Retention, consent and processor terms shape the schema. Treating them as pre-launch guarantees rework and possibly unlawful processing.
3. **The payment webhook — the money path — is unverifiable and incomplete** beyond three named controls.

A PASS would require evidence that does not exist. CONDITIONAL is also wrong: conditional release implies tracked exceptions against a built system, whereas these are preconditions to *building*. Under a design-only reading the architecture would merit CONDITIONAL; under release-readiness, which is the question asked, the answer is FAIL.

## 3. Findings

### Critical

**C-1 — Object-level authorisation has no mechanism.**
*Evidence:* `ARCHITECTURE.md` §7 "RBAC + ownership checks on every object"; `VERIFICATION_AND_OPERATIONS.md` B4 lists "threat model and authz matrix reviewed" as *future* work. The API surface (§5) exposes `POST /orders/:id/cancel`, `POST /returns`, `GET /api/v1/admin/orders`, `PATCH /admin/orders/:id/status`, `POST /admin/refunds` with no per-route policy table. `standards/security_standards.md` §3 requires server-side checks on every route *and object*.
*Impact:* IDOR on order/address/invoice data, and privilege escalation into refunds and stock — the two highest-consequence admin actions. "Separate admin prefix" is path-string matching, not an authorisation boundary.
*Remediation:* publish `AUTHZ_MATRIX.md` (subject × action × resource × condition); enforce through one `authorize()` invoked by a Fastify `preHandler`; fail boot if any registered route lacks a declared policy; bind every query to the subject rather than filtering in the controller; two-account test per object route in CI.
*Verify:* matrix exists and is reviewed; boot-time assertion test; per-route IDOR tests failing closed.

**C-2 — DPDP basis unresolved and mis-sequenced; no consent record model.**
*Evidence:* `SRS.md` §7.7 lists "Data retention periods and deletion policy; consent language" as missing information; NFR-005 nonetheless asserts DPDP alignment. The data model (`ARCHITECTURE.md` §4) has no consent/consent-event table, no retention column, no data classification. FR-008 depends on "email/WhatsApp consent" that nothing records. No processor register despite payment, email, WhatsApp, courier, CDN, analytics and (unnamed) error tracking.
*Impact:* consent cannot be proven or withdrawn; erasure requests cannot be honoured against notifications, exports, logs or a 15-minute PITR window; GST's ~8-year invoice retention silently conflicts with minimisation; couriers receive name/phone/address as data processors with no stated basis. This is a legal exposure and a schema rework risk.
*Remediation:* gate build on a signed data-protection pack — fiduciary/processor role split, purpose and lawful basis per field, classification (public/internal/personal/sensitive), retention schedule, consent + withdrawal model, processor/sub-processor register with DPAs, grievance officer, and a deletion design that distinguishes statutory-retention fields from deletable ones. Record that DPA/notice text is client-legal, not agent-authored.

**C-3 — Payment webhook is unverifiable beyond three controls.**
*Evidence:* `ARCHITECTURE.md` §5–6 and `VERIFICATION_AND_OPERATIONS.md` B2 specify signature verification on the raw body, a unique event id, and a server-side amount check. Out-of-order events appear only as a *test case* (A3.3), never as a design. Provider unnamed (§11). `ARCHITECTURE.md` §7 rate-limits the webhook "by provider + IP".
*Impact:* four gap classes with money consequences — (a) no timestamp tolerance/secret-rotation overlap, so replay defence and zero-downtime rotation are unspecified; (b) no event sequencing, so `refund.processed` before `payment.captured`, or `failed` after `captured`, can corrupt order state; (c) amount-mismatch behaviour is undefined (log? alert? auto-refund?); (d) IP-based rate limiting and a WAF in front of a signature-verified callback can **drop legitimate payment events** — a security control that creates a revenue-loss failure mode. Daily reconciliation with no alerting SLA leaves a dropped webhook invisible for up to 24 h. Chargebacks/disputes are unmodelled despite `ESTIMATE.md` §5 pricing them.
*Remediation:* name the provider and document the verification recipe (header, algorithm, encoding, timing-safe compare, tolerance window); per-provider secret with dual-secret overlap; persist events with a sequence/version and define terminal-vs-stale transitions; explicit mismatch runbook; webhook path excluded from WAF body inspection and from any rate limit that can return 5xx/429 to the provider — verify → persist → 200, process asynchronously; reconciliation every 15 min with alerting; `disputes` table and evidence workflow.

### High

**H-1 — Backup and restore: asserted, not engineered; the drill as written leaks PII.**
*Evidence:* `ARCHITECTURE.md` §2/§8 (PITR, cross-region copy, RPO 15 m/RTO 4 h); `VERIFICATION_AND_OPERATIONS.md` D5 requires "Backups + restore evidence" pre-launch, but Part E schedules the restore drill *quarterly, post-launch* — the two cannot both hold. A2 forbids real personal data in test environments, yet restoring production to prove restore is the obvious method.
*Impact:* an attacker or ransomware with the app's DB credential can destroy both primary and backups if the backup credential lives in the same secret store; the first real restore attempt may occur during an outage; a production restore into staging creates a second uncontrolled copy of every customer record.
*Remediation:* backup encryption with a key distinct from the DB key; immutability/object-lock and a credential held outside the app's blast radius; documented retention window and restore target; **pre-launch** drill into an isolated, masked environment; evidence recorded with timings; define how erasure interacts with PITR (tombstone/redaction, not silent retention).

**H-2 — Session lifecycle incomplete and split across two stores.**
*Evidence:* `ARCHITECTURE.md` §4 has a `sessions` table with `token_hash`, `expires_at`, `revoked_at`; §7 says sessions live in Redis; §9 lists "fallback DB sessions only if designed". Rotation on login and revocation on password reset are stated; nothing covers role change, email/phone change, account disable, or "log out all devices". No absolute/idle timeout values. No step-up re-authentication before refunds or role changes.
*Impact:* a demoted admin keeps an MFA-satisfied session with old privileges; failure to revoke after an email change is the standard account-takeover pivot; with two stores it is undefined whether revocation is authoritative, and Redis loss has no stated fail-open/fail-closed behaviour.
*Remediation:* declare one authoritative store with Redis as cache only; revocation propagates for password reset, role change, email/phone change, disable, and explicit logout-all; publish absolute and idle lifetimes (shorter for admin); step-up auth for refunds, payout data, role and MFA changes; define Redis-unavailable behaviour explicitly as fail-closed for admin and authenticated writes.

**H-3 — Admin MFA and dual control are underspecified.**
*Evidence:* `ARCHITECTURE.md` §7 "admin MFA"; `SRS.md` §3 "no destructive data action without second approval"; `standards/security_standards.md` §2 also requires MFA for *production access*.
*Impact:* "MFA" without a factor type, enrolment path, recovery-code handling or break-glass process is a UI claim. Recovery codes are the conventional bypass; a second-approval rule with no workflow is unenforceable and will be satisfied socially.
*Remediation:* specify WebAuthn/passkey preferred, TOTP minimum, SMS excluded for admin; policy enforced server-side, not by hiding UI; recovery codes hashed, single-use, regenerable, and their use alerts the owner; named break-glass account with alerting and post-use rotation; dual-control implemented as an approval record on the refund/destructive action, not a verbal sign-off.

**H-4 — Account recovery and support are the likely takeover path and are undesigned.**
*Evidence:* `ARCHITECTURE.md` §5 exposes `request-reset`/`reset`; `standards/security_standards.md` §2 requires reset tokens single-use, short-lived, hashed at rest — none of these properties appear in the design. `SRS.md` §3 lets Support "view orders/customers (masked)" with no prohibition on changing email, phone or MFA. No enumeration-resistance contract for register or reset. No notification to the user on reset or contact change.
*Impact:* reset tokens of unknown entropy/TTL; account enumeration via register/reset responses and timing; social-engineering of support becomes the cheapest account takeover, and the most valuable target (a finance or admin account) is reachable the same way.
*Remediation:* reset tokens ≥128-bit, hashed at rest, single-use, ≤30 min, bound to the account and invalidated on use and on password change; uniform responses and timing for register/reset; no support ability to alter identifier or MFA state — recovery escalates to a named owner with identity evidence; notify the user on every reset, email change and MFA change; breached-password check at registration (k-anonymity), no forced rotation, length over composition.

**H-5 — Supply chain and CI trust boundary are claimed, not configured.**
*Evidence:* `VERIFICATION_AND_OPERATIONS.md` B2 claims "lockfile, pinned deps, SCA, CI least privilege"; B3/§10 of the standards require SAST, dependency and secret scanning in CI. The pipeline in D2 runs "lint → unit → build → integration → image scan → staging deploy" — **no SAST and no secret scan**; approval before production is "manual" with no technical enforcement; no SBOM, no provenance, no statement that the deployed digest equals the scanned digest.
*Impact:* the dominant npm path is a lifecycle `postinstall` script executing during `npm ci` in a build job that holds environment secrets — a single malicious transitive dependency can read provider keys and deploy credentials. An unenforced "manual approval" is a social control in a two-person team.
*Remediation:* build in a job with no production secrets and OIDC-scoped, environment-bound deploy identity; `--ignore-scripts` or a reviewed allow-list; registry allow-list and lockfile integrity; SAST + secret scan as blocking CI gates; SBOM and image signing; deploy the scanned digest only; approval enforced by a protected environment with required reviewers, recorded with approver identity.

**H-6 — No security monitoring and no incident response plan.**
*Evidence:* Part E's daily/weekly checks cover uptime, error rate, payment failure, queue depth and backup success — all availability metrics. No detection for failed-login spikes, OTP abuse, mass refunds, privilege changes, webhook signature failures, audit-log gaps or new-admin-account creation. B4 says "incident response, breach notification and backup access tested"; no IR artifact exists in the project folder.
*Impact:* a plan cannot be tested if it does not exist. Breach notification under DPDP has a statutory clock and no named decider, no timeline, no template, no evidence-preservation step, and no authority to revoke sessions or rotate keys.
*Remediation:* publish an IR runbook — severities, on-call rota with names, contact tree, evidence preservation, containment authority (who may revoke sessions/rotate keys/disable admin), breach-assessment decision tree with owner and DPDP timeline, comms templates, post-incident review. Add the six detections above as alerts routed to a human, each with a tested delivery path.

**H-7 — Secrets lifecycle undefined; a hard rule has no operating path.**
*Evidence:* `ARCHITECTURE.md` §7 "managed secret store; per-environment; rotated" — no inventory, cadence, overlap procedure or owner. `standards/security_standards.md` §5 requires rotation "on staff change or suspicion" and rotation-first on leak. D1/Operating Model §6 forbid production credentials on laptops, but **no JIT or break-glass path is designed**.
*Impact:* rotation without dual-secret overlap causes an outage, so it will not happen; during an incident the prohibition will be violated by copying a credential to a laptop — the rule creates the risk it forbids. Secret classes unnamed: DB, Redis, provider API key, webhook signing secret, session key, email/WhatsApp, object storage, CI deploy token.
*Remediation:* secret inventory with class, owner, consumers, rotation cadence and overlap plan; revoke-then-clean on any leak; `.env.example` with names only; prevent expansion of the frozen storefront bundle to carry any secret (publishable keys only, and only by owner approval); documented JIT break-glass with alerting and post-use rotation.

### Medium (condensed)

| ID | Finding | Evidence | Remediation |
| --- | --- | --- | --- |
| M-1 | **No security headers or CSP anywhere.** | Standards §8 mandates CSP (tested), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, frame-ancestors; absent from `ARCHITECTURE.md`. | Header baseline at the edge *and* app; tested CSP on checkout/admin; report-only rollout then enforce. |
| M-2 | **PCI claim outruns the design.** "Minimises PCI scope" with no SAQ type; PCI DSS v4.0 client-side script controls (6.4.3, 11.6.1) apply even to SAQ A. | `ARCHITECTURE.md` §1, ADR-003. | Determine SAQ with the provider; no provider JS on merchant origin without integrity monitoring; never use the word "compliant". |
| M-3 | **Idempotency-key semantics undefined.** No scope to principal, TTL, payload-hash binding, or in-flight behaviour; `/checkout/intent` is reachable by guests. | `ARCHITECTURE.md` §5. | Keys bound to subject, payload-hashed (mismatch → 422), in-flight → 409, stored responses never cross principals. |
| M-4 | **Reservations enable denial-of-sale.** 15-minute holds with no per-principal cap let one actor lock stock. | `ARCHITECTURE.md` §6. | Per-account/IP reservation caps, shorter cart holds, release on suspicious velocity. |
| M-5 | **Coupon abuse unmodelled.** No code entropy, velocity limit, or uniqueness constraint on `redemptions`; stacking rules undefined. | `ARCHITECTURE.md` §4, FR-012. | High-entropy codes, unique `(coupon,user)` and `(coupon,order)` constraints, per-IP attempt limits. |
| M-6 | **"Append-only" audit log is not enforced; PII access unlogged.** No DB privilege separation, WORM copy, retention, or logging of support PII views. | `ARCHITECTURE.md` §4, SRS §3. | INSERT-only role, shipped copy, retention, log every PII view by support/admin. |
| M-7 | **`ip_hash`/`user_agent_hash` construction unstated.** A static salt makes IPv4 enumerable. | `ARCHITECTURE.md` §4. | Keyed HMAC with a rotated key; document it. |
| M-8 | **File upload controls absent** though admin product images are certain. | Standards §4 requires type/size limits, generated names, out-of-web-root, malware scan. | Specify upload path end to end, including ticket attachments. |
| M-9 | **CDN may cache authenticated pages.** CDN sits in front of account/checkout/admin; no `Cache-Control: private`/`Vary` rule. | `ARCHITECTURE.md` §2. | Never cache authenticated responses; per-route cache policy review before launch. |
| M-10 | **Object storage/invoices: TTL, key guessability, bucket policy unspecified.** Sequential GST invoice numbers are enumerable. | `ARCHITECTURE.md` §3 "signed URLs". | Short TTLs, private-by-default buckets, non-sequential keys, authorisation before URL issuance. |
| M-11 | **Processors beyond the gateway are unrecognised** — courier, WhatsApp, email, analytics, error tracking, CDN — and no RBI payment-data-localisation position is stated. | `SRS.md` §6. | Processor register, DPAs, residency statement, exit plan. |
| M-12 | **No error/info-disclosure contract.** Stack traces, SQL and provider errors are not excluded from responses; health payload content unspecified. | Standards §4; `ARCHITECTURE.md` §5. | Generic errors + correlation ID; readiness returns boolean only; block public reachability. |
| M-13 | **Rate limits have no values and no failure mode**; Redis outage behaviour undefined. | `ARCHITECTURE.md` §7. | Per-route policy table, shared store, explicit fail-closed choice for auth/OTP/checkout. |
| M-14 | **Argon2id parameters and password policy unstated** — the hash claim is untestable. | `ARCHITECTURE.md` §7. | Document memory/iterations/parallelism; OWASP baseline; rehash on login. |
| M-15 | **Multi-item checkout lock ordering/retry unstated.** The §6 sketch locks one row and omits isolation level, deadlock retry, and ordered acquisition for multi-item carts. | `ARCHITECTURE.md` §6. | Ordered locking, bounded retry with backoff, documented isolation level. |
| M-16 | **Environment isolation unproven.** Staging is "production-like, protected" with no network isolation, distinct credentials or real-data prohibition enforcement. | D1 vs A2. | Separate accounts/DBs/keys; block production data routes into staging; deny by default. |

### Evidence-integrity annex (not a vulnerability; affects what can be believed)

- `ARCHITECTURE.md` names "R01, R03" as reviewers. **No prior R03 review exists** — this document is the first; the header was premature.
- `README.md` cites `COUNCIL_REVIEW.md` and `FINAL_REPORT.md`, and `ESTIMATE.md` §11 derives an "R02 verdict: CONDITIONAL" from `COUNCIL_REVIEW.md`. **Neither file exists** in the project folder. The cited verdict is unverifiable and must be produced or withdrawn (Company Rule A.1).
- `AGENTS.md` and `company/README.md` point to `company/AGENT_STATUS.md` and `company/PROJECT_MEMORY.md`. **Both are absent**, so the "Defined / Configured" status claims cannot be checked from the repository.
- The role file for the Security Engineer requires inputs (trust boundaries, data classification, CI and infrastructure config, authorisation records) that do not exist here. The security plan was therefore produced without its own declared inputs — this is a methodological finding, not a personal one.

## 4. Challenge log — Security Engineer's claims

| Claim (verbatim or near) | Challenge | What would settle it |
| --- | --- | --- |
| "RBAC + ownership checks on every object" | Not a control without a chokepoint and a matrix. Per-handler checks are how routes get missed. | Authz matrix + boot-time route coverage assertion + per-route IDOR tests. |
| "PCI-DSS scope reduction via hosted checkout" | Hosted checkout reduces scope; it does not choose the SAQ, and v4.0 client-side requirements still apply. | Provider integration pattern + SAQ determination signed by a human. |
| "Signature verification … unique event id … server-side amount check" | Necessary, not sufficient. Ordering, mismatch behaviour, secret rotation, WAF and rate-limit interaction are unspecified. | Documented verification recipe per provider + replay/out-of-order/mismatch tests. |
| "Row locks/transactions; reservation ledger" ⇒ no oversell | True for oversell; silent on denial-of-sale through reservations, deadlock retry, and multi-item lock order. | Concurrency test **and** an abuse test for stock hoarding. |
| "Rate limits: login, reset, OTP, checkout, coupon, webhook, search" | No values; rate-limiting the webhook can drop payments; Redis-down behaviour undefined. | Per-route policy with numbers and an explicit webhook exemption rationale. |
| "Secrets in managed secret store … rotated" | No cadence, no overlap, no inventory, no proof of absence from logs or build artifacts. | Inventory + rotation drill evidence + CI secret scan. |
| "PII exposure in logs → log scrubbing, field allow-list" | Allow-list not published; error-tracker payloads unaddressed; `ip_hash` construction unknown. | Published allow-list, redaction tests, keyed hashing. |
| "Supply-chain … CI least privilege" | The pipeline contains no SAST/secret scan, and build jobs can hold deploy secrets. | Pipeline config + no-secret build job + SBOM + digest promotion. |
| "DDoS/cost attack → CDN/WAF, rate limits, budget alerts" | Budget alerts are after-the-fact detection. OTP/SMS is the real cost surface. | Spend caps, per-phone/IP OTP limits, SMS-pumping controls. |
| "ASVS 5.0 L2-aligned" | No control-to-evidence mapping; "aligned" is not "verified". | Published mapping with evidence status per control. |
| "Independent human penetration test … incident response … backup access tested" | A test cannot be scheduled against plans that do not exist; no scope, window, authorisation or budget realism (14–22 pd across auth, payments and admin is thin). | Named tester, signed scope, IR plan, restore drill record. |
| "Audit logs append-only" | Not enforced by any stated privilege or WORM mechanism. | INSERT-only DB role, off-box copy, tamper test. |
| "No 'fully secure' claim will be made" | Correct and creditable. The converse must also be stated: no assurance level is claimed either. | Client-facing caveat that "ASVS L2-aligned" is not certification. |

## 5. Gaps in the stated security plan

Authorisation enforcement mechanism · DPDP basis pack (classification, purpose, consent records, retention, withdrawal, erasure propagation) · webhook lifecycle beyond three controls · backup immutability, key custody and pre-launch restore drill · incident response and breach notification · security detection content · CDN cache policy for authenticated routes · secrets inventory and rotation · CI enforcement (SAST, secret scan, protected deploy, provenance) · file-upload controls · security headers/CSP · processor register and RBI residency · authz matrix and threat model artifacts · ASVS evidence map · joiner/mover/leaver and offboarding · production break-glass · vulnerability disclosure path · dependency and licence register (Company Rule 17) · security acceptance criteria per FR (FR-007/008/012/013/014/017/018 carry none).

**Unowned risk:** the storefront is frozen by owner instruction. If a security fix is ever needed there, no one has authority to apply it; any admin-editable product content rendered into it also needs a named escaping/CSP owner. Flagged as a risk, not as a known vulnerability — the storefront was not tested.

## 6. Required human review items

1. Human penetration test of auth, account recovery, checkout, webhook handling and admin/refund paths — written scope, staging, named tester.
2. Human security-specialist sign-off on the threat model and authz matrix **before build** (Operating Model §3: certification is not an agent's to give).
3. Human DPDP/legal review: DPIA, notice and consent language, retention schedule vs GST, processor DPAs, grievance officer, breach procedure.
4. Human payment/PCI decision: provider choice, SAQ type, RBI localisation, refund and chargeback operations.
5. Human witness of a pre-launch restore drill, with timings recorded.
6. Human approval of the IR runbook, on-call names, contact tree and containment authority.
7. Human review of cloud IAM, CI identity and production access (JIT/break-glass).
8. Client countersignature on data handling and on any public security statement.
9. Owner acceptance, in writing, of every residual risk in §8.

## 7. Conditions to move FAIL → CONDITIONAL → PASS

**FAIL → CONDITIONAL** (design is reviewable): C-1 matrix and chokepoint specified; C-2 data-protection pack signed by client/legal, with schema impact recorded; C-3 provider named with full verification recipe and state machine; H-1 backup design with key custody and pre-launch drill plan; H-6 IR runbook drafted; M-1/M-9/M-12 header, cache and error contracts written; evidence-integrity annex corrected.

**CONDITIONAL → PASS** (release readiness): every Critical and High closed with retest evidence; SAST, dependency and secret scans green with triage notes; DAST on staging within written scope; human penetration test complete with no open critical/high; 100-parallel-checkout and stock-hoarding tests pass; restore drill executed and witnessed; IR tabletop run with a named decider; DPDP pack approved; residual risks accepted in writing by the owner. **No scan, and no agent, can substitute for items 1–9 in §6.**

## 8. Residual-risk register (survives full remediation)

| # | Risk | Why it persists | Owner acceptance needed |
| --- | --- | --- | --- |
| R1 | Single India region; region outage = full outage | Accepted in ADR-005 for cost and simplicity | Yes |
| R2 | Small team, business-hours support; 99.9% and RTO 4 h depend on humans | Monitoring is not on-call staffing | Yes |
| R3 | Insider risk is concentrated: few people hold admin, cloud and DB access | Small-team reality; mitigated by dual control and audit, not eliminated | Yes |
| R4 | Provider dependency (payment, WhatsApp, courier) | External failure and pricing risk remain | Yes |
| R5 | Frozen storefront cannot receive security changes without owner approval | Owner constraint | Yes |
| R6 | DB credential compromise exposes all personal data at rest (disk encryption only) | Proportionate for DPDP non-sensitive data, but a single-credential blast radius | Yes |
| R7 | Cash-on-delivery and guest checkout carry irreducible fraud/abuse cost | Business choice; limits reduce but do not remove it | Yes |
| R8 | AI-authored security work is not professional certification | Company Rules E.26 / Operating Model §9 | Standing |

---

**Reviewer 03 recommendation:** **FAIL** for release readiness. The architecture is a reasonable starting point and the documentation is honest about being untested; the security *design* is not yet reviewable to a releasable standard. Re-audit required after §7 conditions are met — by this role plus a human specialist, per `reviewers/security_reviewer.md` §9.

**No live testing was performed. No system was attacked. No client data was accessed.**
