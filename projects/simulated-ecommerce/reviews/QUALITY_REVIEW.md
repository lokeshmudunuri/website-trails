# Quality Review — Simulated E-Commerce Platform

**Reviewer:** R04 · Product Quality Auditor (Independent Audit Council) · **Date:** 2026-12-14
**Subject:** Document-stage product-quality audit of `SRS.md` v0.1, `ARCHITECTURE.md`, `VERIFICATION_AND_OPERATIONS.md`
**Verdict scope:** Hypothetical release readiness of the *specified and planned* product.

## 1. Verdict

**FAIL — for release readiness (document stage).**

Not because the product is bad, but because release readiness cannot be *established* from this artifact set. Two primary-journey risks are unspecified (payment-pending, accessibility), at least three Must/Should requirements have no implementation surface, and the release gates demand evidence that no planned activity produces. Under R04 §8, an undefined primary-journey failure branch and unverifiable Must requirements are release blocks, not conditions.

This is the correct result for an unbuilt plan. It converts to **CONDITIONAL** once Q-01, Q-02, Q-03 and Q-05 are closed on paper, and to **PASS** only with the executed evidence in §4.

**What is genuinely good** (stated so the FAIL is not misread): the plan does not pretend. `VERIFICATION_AND_OPERATIONS.md` opens with "None of these tests were executed. No system was built." Workload figures are labelled assumptions (Part C1), capacity claims are bounded (Architecture §8 "Any number here is a hypothesis until measured"), and no secure/accessible claim is certified. My findings are about coverage, not honesty.

## 2. Findings (ranked)

**Q-01 · Blocker · The payment-failure journey has no defined customer experience**
Evidence: `SRS.md` FR-006 acceptance says only "failure recovery"; §6 says "Order pending; retry/reconcile"; `ARCHITECTURE.md` §6 step 4 releases the reservation and sets the order `payment_failed`/`abandoned`. Nothing states what the customer sees when the provider debits and the webhook is delayed, how they safely retry, how a duplicate payment is voided, or what the support agent uses to prove the state. The most likely real outcome is a customer who pays twice or abandons and disputes.
Remediation: add an explicit FR for the customer-visible pending state (order status page with polling, "do not pay again" copy, provider reference, support escalation path), duplicate-payment detection/auto-void, and E2E scenarios for delayed, duplicated and out-of-order webhooks *as seen in the UI*, not only server-side.

**Q-02 · Blocker · Accessibility is asserted, not planned or measurable**
Evidence: WCAG 2.2 AA appears exactly once as an SRS target (NFR-006), scoped only to "customer journeys". The only gate is `VERIFICATION` A4: "No critical/serious axe issues on primary journeys; keyboard verified" — automated scans plus one manual check, which is precisely the evidence class R04 §3 rejects ("accessibility claims backed by tests, or only by intent"). No page inventory, no per-criterion mapping, no assistive-technology matrix (NVDA/TalkBack/VoiceOver), no screen-reader script, no admin accessibility, no check that transactional emails/SMS are readable. WCAG 2.2 additions that automation cannot judge are unaddressed: focus not obscured (2.4.11), target size (2.5.8), dragging (2.5.7), consistent help (3.2.6), accessible authentication (3.3.8 — directly hit by OTP). The hosted payment page is a third party in the journey with no stated in/out-of-scope decision.
Remediation: page/journey inventory, per-criterion conformance table with an accountable owner and evidence column, manual AT scripts for a named browser+AT pair per journey, explicit scope decision for the provider page, and a written exception register for anything not met.

**Q-03 · High · Three requirements have no implementation surface (silently undelivered)**
Evidence: FR-019 (Must — content pages "versioned, accurate, owner-approved") has no component in `ARCHITECTURE.md` §3 and no route in the §5 API surface, while the storefront is frozen by ADR-002 — so the requirement as written cannot be met. FR-014 (Should — support contact and ticket capture) has a `tickets` table (§4) but no route in §5 and no admin surface. FR-018 (Should — bulk/festive enquiry → "CRM/queue") names an integration that does not exist in §6. Also unaddressed: FR-015 "export with audit".
Remediation: either add the surfaces (content store with version/approval, ticket route + admin screen, queue-backed enquiry) or amend the SRS through a written change request (Company Rules D18). No silent acceptance.

**Q-04 · High · 99.9% availability is not achievable with the stated support model — the documents contradict each other**
Evidence: NFR-002 targets ≤43 min downtime/month. `VERIFICATION` Part E assigns P1 ("site down/payment/data risk") to "immediate human on-call", then closes with "Support scope: business-hours email/WhatsApp… Monitoring is not a substitute for on-call staff." No rota, no out-of-hours escalation, one region accepted as risk (ADR-005). A 02:00 payment outage therefore lasts until business hours — one night exceeds the monthly budget.
Remediation: state the real support window in the SRS, either fund a rota or re-baseline availability honestly per window, and define customer-facing outage handling (status page, cart preservation, apology/compensation policy).

**Q-05 · High · Traceability is absent and several gates require evidence no activity produces**
Evidence: there is no FR/NFR → test → evidence matrix anywhere. A3 groups tests by theme ("money", "inventory") without FR IDs, so gate coverage cannot be demonstrated. Gaps between the SRS and the plan: NFR-005 privacy/DPDP (no data audit activity), NFR-008 RPO/RTO (no restore drill — only a D5 checklist line), FR-016 audit-log immutability, FR-009 deletion request, FR-019 page accuracy, NFR-010 SEO crawl (only implied under A3 #9), NFR-002 availability. A3 #5 tests an order "state machine" and "pincode serviceability" that the SRS never specifies — you cannot test an unspecified state machine.
Remediation: publish the matrix, specify the order state machine and serviceability rules in the SRS, and add the missing gates. R04's target is 100% of in-scope requirements verified (§7).

**Q-06 · High · Performance is defined only in server terms, never as the customer experiences it**
Evidence: NFR-001 and C2 target API/cart/checkout endpoint p95. No Core Web Vitals (LCP, INP, CLS), no page-weight or image budget, no mobile-network profile, no low-end device floor, no measurement of the hosted-checkout page (a third-party hop inside the customer's checkout), no synthetic transactional monitor proving an order can be placed. Load tests generate datacentre HTTP load, not a 4G Android phone on a product page.
Remediation: add client-side NFRs measured at p75 on named device/network profiles, an image/JS weight budget, and a periodic synthetic order on production (owner-authorised, low value, refunded/void).

**Q-07 · Medium-High · No browser/device support matrix exists**
Evidence: A3 #8 lists "Chrome/Android, Safari/iOS, Firefox, Edge; 360px–1440px" — no versions, OS floors, device classes or network conditions, and no owner sign-off. R04 §4 requires an *agreed* matrix. Nothing excludes or acknowledges older Android WebView, and in-app browsers (WhatsApp/Instagram/Facebook), the likeliest entry point for links shared in a food brand's customer base, are neither in nor out of scope. `SRS.md` §7 also shows traffic data is not yet available.
Remediation: publish a versioned matrix with the device floor, get owner approval, add in-app-browser smoke checks, and state unsupported combinations plus the graceful fallback.

**Q-08 · Medium · "Primary journeys" is a release gate with no journey inventory**
Evidence: A4 gates on "E2E: Primary journeys pass in staging", but no journey map, journey list or entry/exit/success definition exists in the SRS or the plan — and R04 §4 lists journey maps as a required input. The gate is therefore unbounded.
Remediation: enumerate J-01…J-n (first-time guest order, returning account order, payment failure/recovery, cancel, return/refund, order tracking, support contact, festive bulk enquiry) with success criteria and FR mapping.

**Q-09 · Medium · Checkout cannot be "honest" until shipping, tax, COD and returns are decided**
Evidence: SRS §7 items 1, 3, 12 unresolved; §8 records that the ₹1,250 free-shipping threshold "conflicts with margin". FR-005 only requires a "shipping estimate"; FR-017 GST is Should; FR-007 COD is Should with policy undefined. A customer will see a price and then a different payable amount, with no defined disclosure requirement.
Remediation: decide before build; add a Must requirement that the payable total including shipping and tax is displayed before the payment redirect, and publish returns/COD policy on an approved page.

**Q-10 · Medium · Food-catalogue trust content is missing from a Must requirement**
Evidence: FR-003 (Must) demands correct product detail, but SRS §7 item 4 leaves FSSAI labelling, weights, shelf life and ingredients unresolved. No requirement covers allergens, net quantity, licence number or expiry visibility. For a food brand this is both a legal and a trust gap — customers check it before paying.
Remediation: make a per-SKU content checklist (FSSAI licence, net weight, ingredients, allergens, shelf life, storage) an acceptance criterion, and block publication of SKUs without it.

**Q-11 · Medium · Guest checkout is a Must requirement whose existence is still open**
Evidence: FR-005 says "Guest or authenticated checkout" (Must), while §7 item 11 asks "Whether accounts are mandatory or guest checkout is allowed". FR-004 persists carts for logged-in users only. The answer changes the journey, session/consent model, order lookup, and all E2E scope.
Remediation: decide and sign off; if guest is allowed, add guest cart persistence and order-lookup-by-reference requirements.

**Q-12 · Medium · Search does not meet the customer's actual language behaviour**
Evidence: FR-002 requires search "by Telugu name", but there is no requirement for romanised input ("gongura" for గోంగూర), transliteration or alias matching, no relevance/recall acceptance criterion, and typo tolerance is "optional". Separately, mixed Telugu/Latin content needs language marking for screen readers (WCAG 3.1.2); no requirement mentions `lang` attributes on `name_te`.
Remediation: add a romanised alias field with a fixed recall test set, a relevance acceptance criterion, and a language-marking requirement.

**Q-13 · Medium · Email deliverability is unrequired, yet email is the declared fallback for everything**
Evidence: SRS §6 makes email the fallback when WhatsApp/SMS fail, and FR-008 (Must) covers receipts, status and resets. Nothing requires SPF/DKIM/DMARC, bounce/complaint handling, inbox placement testing or an alternative retrieval path for a receipt. Undeliverable receipts and reset emails are the single largest avoidable support driver in small D2C stores.
Remediation: add a deliverability requirement and a pre-launch placement check across the clients the customer base actually uses; always expose order status in-app/web so email is never the only record.

**Q-14 · Low-Medium · Operator safety and non-happy-path states are undefined**
Evidence: no requirement for confirmation/undo/reason capture on irreversible admin actions (stock adjustments, refunds, status changes, bulk product edits), none for pick lists or printable packing slips for the warehouse, none for admin accessibility (`SRS.md` §3, FR-010/015/016; Architecture §7). Customer-side, only search has a stated empty state (FR-002); missing: empty cart, no orders, no filter results, address-validation failure, coupon rejection, and a dropped connection mid-checkout.
Remediation: state the error/empty-state matrix per surface with actionable copy, and add confirm+reason+audit requirements for irreversible operator actions; include print/packing output.

## 3. Requirements coverage and journeys most at risk

- **No planned evidence:** NFR-002, NFR-005, NFR-008, NFR-012, and partially NFR-010.
- **No implementation surface:** FR-019, FR-018, FR-014 (ticket UI/route).
- **Undefined acceptance:** FR-006 (recovery), FR-007 (COD policy), FR-013 (approval path), FR-015 (export), FR-016 (immutability), FR-017 (tax fields), FR-009 (deletion), FR-019 (versioning/approval).
- **Journeys most at risk:** (1) paid-but-pending order; (2) first-time guest on a low-end Android in an in-app browser; (3) return/refund for a perishable food item; (4) Telugu-first customer searching in Latin script; (5) operator during a festive peak with no undo and no print output; (6) any customer needing help outside business hours.

## 4. Evidence required before a PASS

1. Executed E2E for every enumerated journey, with the run log, environment, date and artifact links — not a summary claim.
2. Accessibility: per-criterion WCAG 2.2 AA evidence for each primary journey, manual screen-reader transcripts, keyboard-only walkthrough, and a signed exception register. Automated scan output alone will not be accepted.
3. Client-side performance: LCP/INP/CLS at p75 on named device/network profiles for PDP, category, cart and checkout, plus a real-device run.
4. A signed browser/device matrix with results per cell, including in-app browsers.
5. Traceability matrix showing every in-scope FR/NFR verified, with the evidence artifact per row.
6. Restore drill record (RPO/RTO measured, not planned), audit-log immutability proof, and one executed out-of-hours alert reaching a human.
7. Payment failure matrix executed against the provider sandbox, including delayed and duplicate webhooks, with the customer-visible result captured.
8. Owner-signed decisions on the open SRS items in §7 and §8, or a change request removing the affected requirements.
9. Support SLA targets agreed in writing and staffed for the peak window.

## 5. Residual risks and limitations of this review

- **Document-only.** I read five documents. I ran no tests, opened no browser, used no device, executed no accessibility or performance tool, and inspected no code. No staging environment, seeded account, QA report, accessibility result, performance measurement, device matrix or client support data exists (R04 §4 inputs — none supplied).
- I did **not** read the other reviewers' reports. The `ARCHITECTURE.md` header's statement that R03 returned FAIL was treated as an unverified claim; my verdict was reached independently.
- I cannot verify the frozen storefront's real HTML/CSS/JS behaviour, image weight or animation, so anything about the frontend is unassessed, not passed.
- Absence of a finding is not evidence of quality — many requirements were untestable at this stage precisely because nothing is built.
- Requirements that are unresolved (COD, guest checkout, shipping rates, tax, retention, support staffing) may change the journeys materially; a re-review is required after they are signed.
- The SRS is explicitly unsigned (`SRS.md` §10) and cannot be used as a contract. This verdict is a statement about the evidence base, not about any running system.
