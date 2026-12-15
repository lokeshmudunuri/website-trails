# Financial Review — Simulated E-Commerce Engagement

**Reviewer:** R02 — Financial Reality Checker (Independent Audit Council)
**Subject:** `projects/simulated-ecommerce/ESTIMATE.md` v2026-12-14, read against `SRS.md`, `ARCHITECTURE.md`, `VERIFICATION_AND_OPERATIONS.md`, `README.md`
**Date:** 2026-12-14
**Authority:** Challenge and verdict on economics only. I did not write the estimate, and I have no authority to set price, approve spend or contact vendors (role file §6).
**Status:** Reviewed — **CONDITIONAL**. Not approved for a proposal.
**Filename note:** my role file (`reviewers/financial_reviewer.md` §5) names the deliverable `FINANCIAL_REALITY_CHECK.md`; this engagement called for `FINANCIAL_REVIEW.md`. This document satisfies both; if the council requires the literal role filename, an alias copy may be added.

---

## 0. Verdict

**CONDITIONAL — the estimate is not approvable in its current form.**

The estimate is an honest, correctly-labelled *cost range*. It is not a financial plan, and it cannot be sent to a client as-is, for four independent reasons:

1. It contains a **30× arithmetic error** in the largest recurring cost line (payment fees), which it then describes as "a real recurring cost, not a rounding error."
2. It contains **no price, no margin target, no payment schedule, no liability cap and no warranty period**. It explicitly delegates all of those to the owner and then stops, so there is nothing to approve or reject.
3. It **omits four mandated cost lines entirely** — independent penetration test, external accessibility audit, a staging/load environment, and data/content migration — while the same project documents make those gates mandatory for launch.
4. Its **sizing assumption (1,500 orders/day) is internally incompatible with the client profile** in `SRS.md` §2 and implies ₹2–6 crore of inventory working capital that no document assigns to anyone.

None of these are fatal to the engagement. All four are fixable before a proposal. That is why the verdict is **CONDITIONAL**, not **NOT VIABLE**. The architecture is financially sound for the stated workload; the software cost is a small fraction of the client's GMV *if the GMV is real*. The problem is the arithmetic, the missing lines, and the unstated commercial terms.

**No quote may leave the building until the conditions in §8 are met.**

---

## 1. Scope, method and evidence standard

**Method.** I re-derived every total in the estimate from its own line items, rebuilt the annual cost of ownership, rebuilt the per-order unit economics, and stress-tested the result. Where a number could not be derived from the files, I did not substitute a guess: I marked it as an allowance requiring a quote.

**Evidence labels used throughout:**

| Label | Meaning |
| --- | --- |
| **Fact** | Stated in a project file, or arithmetic I re-computed from stated inputs. Reproducible. |
| **Allowance** | A planning range explicitly flagged unverified in the source, or one I introduce and flag as requiring a quote. |
| **Assumption** | A planning belief. Recorded with an owner in §10. |
| **Unverified** | No vendor, URL, quote or date exists anywhere in the repository. Not usable in a proposal. |

**What I did not do:** I did not contact any vendor, obtain any quote, inspect any public price page, access payroll or bank data, or spend money. I did not modify any file outside this `reviews/` directory.

---

## 2. What I checked, and what held up

I want to be precise about what is *right* in this estimate, because the defects below are specific and fixable rather than systemic.

| Check | Result |
| --- | --- |
| Effort table totals (`ESTIMATE.md` L31–33) | **Correct.** 154 × 20% = 30.8 → 31; 154+31 = 185. 225 × 20% = 45; 225+45 = 270. Full: 258 × 20% = 51.6 → 52; 258+52 = 310. 390 × 20% = 78; 390+78 = 468. All four subtotals reconcile. |
| Engineering cost table (L39–43) | **Correct.** 185 × 4,000 = ₹7.4L; 270 × 4,000 = ₹10.8L; 310 × 6,500 = ₹20.15L; 468 × 9,000 = ₹42.12L. Every cell checks out against the effort table. |
| Infrastructure column totals (L49–61) | **Correct.** Base low 6+8+1.5+2+1+0+0.5+0+0+0.1 = ₹19.1k. Base high = ₹60.3k. Growth low = ₹60.1k; growth high = ₹151.3k (stated ₹150k, rounding). Stress high = ₹370.3k (stated ₹4L, conservative). The columns add up. |
| Allowances flagged rather than fabricated (L6, L49–61 status column) | **Good.** Every external cost is labelled "Allowance" or "Verify". This is fully compliant with `COMPANY_RULES.md` #4 (never invent cloud pricing). |
| Exclusions stated (L63) | **Good, but incomplete** — see §5. Several exclusions have no named owner, which converts a scope exclusion into a delay risk. |
| Capacity not conflated with registrations (`README.md` L21, `ARCHITECTURE.md` L146) | **Good.** The 20 lakh figure is correctly treated as cumulative accounts, not concurrency. This is mature and avoids a massive overbuild. |
| Contingency labelled "risk-linked, not padding" (L32) | **Correct intent**, insufficient amount and applied to the wrong base — see F-10. |
| Hosted payment checkout (ADR-003) | **Financially sound.** Keeps PCI scope at SAQ A and avoids the largest single tail risk on this project. |

**Consequence:** the estimate's *internal arithmetic* is reliable everywhere except one line. The 30× error in F-01 is therefore an isolated defect, not evidence that the whole model is corrupt — which makes it more actionable, not less serious.

---

## 3. Top 10 findings ranked by financial impact

Ranking is by expected financial exposure to the engagement: the studio's margin first, the client's ability to pay and renew second, and the accuracy of the numbers the owner will sign third.

---

### F-01 — Payment fee line is understated by a factor of 30 (unit error: day stated as month)

**Evidence:** `ESTIMATE.md` L76: *"At 1,500 orders/day × ₹900 AOV, payment fees alone are roughly **₹24k–₹34k/month** at 1.8–2.5% (before GST). This is a real recurring cost, not a rounding error."*
**Inputs:** `ESTIMATE.md` L69 (1.8%–2.5%), `README.md` L32–34 (1,500 orders/day, ₹900 AOV).

**Arithmetic (Fact):**

| Step | Calculation | Result |
| --- | --- | --- |
| Daily GMV | 1,500 × ₹900 | **₹13,50,000/day** |
| Fee at 1.8% | 0.018 × 13,50,000 | **₹24,300/day** |
| Fee at 2.5% | 0.025 × 13,50,000 | **₹33,750/day** |
| Monthly, 30 days | × 30 | **₹7,29,000 – ₹10,12,500/month** |
| Monthly incl. 18% GST (2.124%–2.95%) | × 1.18 | **₹8,60,220 – ₹11,94,750/month** |
| Annual, ex-GST | × 12 | **₹87.5L – ₹121.5L/year** |

**The stated ₹24k–₹34k is the *daily* figure, published as *monthly*.** The understatement is exactly 30× (7,29,000 ÷ 24,300 = 30.0). The sentence "this is a real recurring cost, not a rounding error" is correct in spirit and 30× wrong in magnitude.

**Financial impact:** ₹7.0L–₹9.8L/month misstated; ₹87L–₹1.2Cr/year. This is the single number in the document most likely to be quoted back at the studio by a client comparing providers. It also means the scenario table's "monthly run 60k–1.5L **+ fees**" (L95) implies a total run rate of roughly **₹8L–₹13L/month**, not ₹60k–₹1.5L. Anyone budgeting from L95 is out by an order of magnitude.

**Mitigating fact:** payment MDR is normally the *client's* cost as merchant of record, not the studio's. That does not excuse the error, because (a) the estimate presents it as a platform running cost, (b) any total-cost-of-ownership figure given to the client inherits it, and (c) if the studio ever becomes merchant of record or resells payments, this line becomes a studio liability.

**Required action:** correct the unit, restate as ₹7.3L–₹10.1L/month ex-GST, and re-issue before the estimate is cited anywhere.

**Status:** **Fact.** This is a hard error, not a judgement call.

---

### F-02 — The sizing basis is incompatible with the client profile and implies ₹2–6 crore of inventory the client may not have

**Evidence:** `SRS.md` L15: *"Operations: small team; one warehouse; manual packing; courier pickup."* `README.md` L32–34: 1,500 orders/day at ₹900 AOV. `SRS.md` L111 repeats it. `ARCHITECTURE.md` L141 scales to 15,000 orders/day. No document reconciles the volume.

**Arithmetic (Fact):**

| Quantity | Calculation | Result |
| --- | --- | --- |
| Monthly GMV | 45,000 orders × ₹900 | **₹4.05 crore/month** |
| Annual GMV | × 12 | **₹48.6 crore/year** |
| Monthly COGS at the estimate's own 45% gross-margin benchmark (`ESTIMATE.md` L109) | 55% × 4.05 Cr | **₹2.23 crore/month** |
| Inventory float at 30 days' cover | 2.23 Cr | **₹2.2 crore** |
| Inventory float at festive 2.7× peak (`README.md` L33) | 2.23 × 2.7 | **≈ ₹6.0 crore** |

**The contradiction.** A business doing ₹48.6 crore of annual GMV with 45,000 orders/month is a mid-size D2C operation. It does not run on "a small team, one warehouse, manual packing." At 1,500 orders/day, manual packing alone implies a packing team of roughly ten people at typical manual throughput rates (this productivity figure is my estimate, **unverified** — the client must confirm). Meanwhile the same client's *software* budget is being discussed in the ₹20L–₹42L range, which is 0.4%–0.9% of GMV. Those two portraits are of different companies.

**Financial impact — and why it cuts both ways:**

| If the real volume is… | Consequence |
| --- | --- |
| 1,500 orders/day (as assumed) | The client needs **₹2–6 crore of inventory working capital** and a real warehouse team. The estimate never asks whether they have it. If they do not, the project is affordable but the *business* cannot operate it, and the retainer dies within a year. |
| ~150 orders/day (10× lower, plausible for the described business) | Monthly GMV ≈ ₹40.5L. The same ₹1L–₹2.5L/month software run cost becomes **2.5%–6% of GMV** instead of 0.25%–0.6%. Affordability flips. The scale-heavy architecture and the retainer are then overpriced for the client and undefendable. |
| 1,500 orders/day and the client *does* have the capital | Fine — but then this is not a "regional food brand" upgrade, it is a growth-stage commerce build, and the rate card in F-04 is far too low for that client's expectations. |

**This single unvalidated number swings the entire commercial basis by a factor of ~10–20× in affordability terms.** Every capacity claim, every infra tier and every retainer in the document inherits it.

**Required action:** obtain current orders/day, MAU, AOV and working-capital capacity from the client (`SRS.md` §7 item 10 already lists this as missing). Price against measured volume, and publish the scale-up trigger that moves the client to the next infra tier.

**Status:** **Fact** (the arithmetic) + **Assumption** (the 1,500/day figure, which `README.md` L41 itself labels "not client facts").

---

### F-03 — There is no price, no margin, no payment terms, no liability cap and no warranty: the document is unapprovable and its downside is unbounded

**Evidence:** `ESTIMATE.md` L45: *"The owner sets the client price, margin and payment terms."* There is no payment-schedule section, no deposit, no milestone billing, no late-payment clause, no liability cap, no warranty period, no acceptance criteria, no termination clause and no change-request day rate anywhere in the file. `COMPANY_RULES.md` approval matrix requires *"Reviewed estimate + financial review"* before a proposal; a reviewed cost range with no price cannot satisfy that gate.

**Why this outranks the smaller numeric errors.** The contract value is ₹20L–₹42L. The tail exposure is larger:

- **Uncapped liability.** The system holds personal data for up to 2,000,000 accounts (`README.md` L28) and touches payments. A breach or a payment-reconciliation defect without a liability cap can generate claims exceeding the entire contract multiple times over. No file caps it.
- **No warranty period.** Either the studio absorbs post-launch defect repair for free indefinitely (margin erosion), or the client pays per fix (relationship damage). Neither is stated.
- **No change-request rate.** `ESTIMATE.md` L119 identifies scope creep at "+30–100%" and mitigates it with "written change requests" — but there is no day rate to price one, and no task-level baseline to measure one against. **The mitigation is a sentence, not a mechanism.**
- **No acceptance definition.** With no agreed acceptance criteria, "done" is whatever the client says it is on the day. On a WCAG 2.2 AA + ASVS L2 build, that is an open-ended commitment.
- **No payment schedule.** See §7.4 for the cash consequence.

**Financial impact:** unbounded tail. Even at a moderate reading, one disputed scope item at 8% of contract value (₹1.6L–₹3.4L) exceeds every arithmetic error in this review combined.

**Required action:** see conditions C5, C6 and C7 in §8.

**Status:** **Fact** (absence). This is an omission, not an error.

---

### F-04 — The ₹4,000/day blended rate is probably below fully-loaded cost, so the bottom of every range is a negative-margin option presented as viable

**Evidence:** `ESTIMATE.md` L39–43 (three rate rows: ₹4,000 / ₹6,500 / ₹9,000) and L13 (team is *"1 tech lead, 1–2 full-stack engineers, part-time designer, QA, security/performance review, DevOps support"*). L45 calls the rates *"an internal planning assumption, not market advice."* No payroll evidence exists anywhere in `company/` (I searched).

**Arithmetic (Fact, using only statutory rates):**

| Step | Calculation | Result |
| --- | --- | --- |
| Monthly pool per person at the ₹4,000 row | 4,000 × 21 billable days | **₹84,000/month** |
| Less statutory employer contributions (EPF 12%, EDLI 0.5%, gratuity 4.81%, bonus 8.33% — public statutory rates, verify with payroll) | ÷ ~1.13 to ~1.18 | **₹71,000 – ₹74,000 gross salary/month** |

That is the salary of **one mid-level engineer**. It is not the salary of a tech lead *plus* a QA engineer *plus* a security/performance reviewer *plus* DevOps support, which is the team `L13` specifies. To make ₹4,000/day work, every role on the project must be paid at or below mid-level, including the people personally accountable for payment code and auth review (`COMPANY_RULES.md` #20).

**Consequence:** the ₹4,000 row is either (a) an owner-subsidised rate, (b) a rate that excludes real overhead (bench time, sales, non-billable PM, equipment, recruitment, office), or (c) simply wrong. In all three cases, the "MVP, lean team ₹7.4L" scenario (`L94`) is a **negative-margin quote presented as the cheap option.** An owner who anchors on it will lose money on every day delivered.

The ₹6,500 and ₹9,000 rows are more defensible — ₹6,500 × 21 = ₹1,36,500/month, ₹9,000 × 21 = ₹1,89,000/month, which are credible *billing* rates for this mix. But the estimate never distinguishes **cost** from **billing rate**, so the same number is used for both. That is the underlying defect: **a cost model and a price model are two different tables, and only one exists.**

**Financial impact:** the difference between the ₹4,000 and ₹9,000 rows on the Full scope is ₹42.1L − ₹12.4L = **₹29.7L**, a 3.4× swing on identical scope. No other single variable in the estimate has that leverage.

**Required action:** either evidence the loaded cost per role from payroll (owner-approved access), or strike the ₹4,000 row from all client-facing material and mark it "owner-only, not repeatable."

**Status:** **Assumption** (the rates) + **Fact** (the statutory arithmetic). I have not invented a salary; I derived the ceiling implied by their own rate.

---

### F-05 — Four mandatory launch gates have no line item: independent penetration test, accessibility audit, staging environment, data migration

**Evidence — each of these is required by the project's own documents, and each is absent from `ESTIMATE.md` §2 and §4:**

| Required item | Where it is mandated | Where it is costed |
| --- | --- | --- |
| Independent human penetration test (payment/auth flows) | `VERIFICATION_AND_OPERATIONS.md` L83, under heading B4 "Required before launch" | **Nowhere.** Not in §2 effort, not in §4 infra, not in exclusions L63. |
| Accessibility audit to WCAG 2.2 AA | `SRS.md` NFR-006 L64 ("Audit + manual"); `VERIFICATION_AND_OPERATIONS.md` L42–43 (release gate) | Partially inside QA 20–28 days; **no external audit line**. |
| Staging environment at production-like scale | `VERIFICATION_AND_OPERATIONS.md` L17 (500 SKUs, **2M synthetic users, 1M synthetic orders**) | **Nowhere.** §4 is production-only; its header says "monthly" and every line is a production component. |
| Data migration / legacy import | `VERIFICATION_AND_OPERATIONS.md` L32 (test area 9: "Legacy orders/customers, redirects, SEO, rollback"); `SRS.md` L41 (accounts) | **Nowhere.** No effort line, no risk entry. |

**Why this matters more than a normal omission:** three of the four are **release gates**, not nice-to-haves. `VERIFICATION_AND_OPERATIONS.md` L82–85 says no launch without them. So the estimate as written commits the studio to delivering a launchable system without budgeting two of the audits that make it launchable.

**Financial impact:** unbudgeted work must be either absorbed (direct margin loss) or charged as a change request after the client has anchored on the original number (relationship damage and probable refusal). The pentest and a11y audit are third-party costs the studio cannot self-perform — `COMPANY_RULES.md` #20 and #21 forbid self-approval of security work, so "we'll do it ourselves" is not available.

**I will not invent a price for these.** No vendor, quote or public price page exists in the repository, and the role file forbids fabricating vendor prices (§6). They must be **quoted and inserted before the estimate is approved**, with the caveat that any proposal lacking them is either unprofitable or non-compliant with its own launch gate.

**Required action:** add four explicit line items with owner, allowance and quote status.

**Status:** **Fact** (absence is verifiable) + **Allowance required** (amounts unknown to me).

---

### F-06 — Messaging is "usage-based" with no number, and at plan volume it rivals the entire infrastructure budget

**Evidence:** `ESTIMATE.md` L58: *"SMS / WhatsApp | Usage-based | Usage-based | Usage-based | Verify per conversation"* — the only row in the entire infrastructure table with **no figure at all**. `SRS.md` FR-008 L41 requires order-confirmation and status notifications. `SRS.md` L78 makes WhatsApp/SMS a first-class integration.

**Arithmetic using the estimate's own SMS rate (`L71`: ₹0.15–₹0.35, unverified) and 2–3 messages per order (Fact × Assumption):**

| Step | Calculation | Result |
| --- | --- | --- |
| Monthly order volume | 1,500 × 30 | 45,000 orders |
| Messages at 2–3 per order | 45,000 × 2 to × 3 | **90,000 – 135,000 messages/month** |
| Monthly cost at ₹0.15–₹0.35 | 90,000 × 0.15 → 135,000 × 0.35 | **₹13,500 – ₹47,250/month** |
| As a share of the ₹19k base infra column | 13,500 ÷ 19,000 → 47,250 ÷ 19,000 | **71% – 249%** |

**A single blank cell is worth up to 2.5× the entire base infrastructure allowance.** In the base column it is recorded as ₹0, which is why the ₹19k floor looks achievable.

**Note on WhatsApp:** the row says "per conversation". Meta's WhatsApp Business pricing model and India rate card have changed more than once; whether per-conversation pricing is still the correct model must be verified against the current rate card, not assumed. I make no claim about the current rate — only that the line has no number and cannot be budgeted at zero.

**Also understated:** email at L57 is ₹0.5k–₹2k/month, but 45,000+ transactional emails/month at the estimate's own L73 range (₹0.02–₹0.20) = **₹900–₹9,000/month**. The allowance covers only the cheapest provider at the cheapest rate; at the top of the range it is 4.5× over budget.

**Financial impact:** ₹1.6L–₹5.7L/year understated on messaging alone, before WhatsApp.

**Required action:** obtain the current rate cards (WhatsApp Business, an Indian SMS/DLT aggregator), model at 2–3 messages/order, and add a per-message pass-through clause with a spend cap and alert threshold.

**Status:** **Allowance** (unverified), quantified here for the first time.

---

### F-07 — The free-shipping threshold is flagged as a margin risk but never quantified; at plausible uptake it exceeds the entire software budget

**Evidence:** `SRS.md` L104: *"Free shipping threshold: published ₹1,250 conflicts with margin at high AOV discounting; finance must model."* `ESTIMATE.md` L107: *"Free-shipping threshold ₹1,250 subsidises shipping; model the margin impact."* `ESTIMATE.md` L106 gives courier at ₹50–₹90 per shipment.

**Both documents say "model it". Neither models it.** I have modelled it.

**Arithmetic (Fact × stated assumption):**

| Step | Calculation | Result |
| --- | --- | --- |
| Orders above threshold at 30% uptake (**my assumption**, not in any file) | 45,000 × 0.30 | 13,500 orders |
| Subsidy per order | ₹50 – ₹90 | — |
| Monthly subsidy | 13,500 × ₹50 → × ₹90 | **₹6,75,000 – ₹12,15,000/month** |
| Annual | × 12 | **₹81L – ₹1.46Cr/year** |

**The structural trap:** the threshold is ₹1,250 and AOV is ₹900. The customer must add **39% to basket value** to qualify. If they do, COGS rises by the same 39% — so the "free" shipping is paid for with 55%-margin product at the same time as ₹50–₹90 of freight. The threshold does not protect margin unless the added items carry high contribution; it simply relocates the discount.

**Financial impact:** this is the client's margin, not the studio's. It matters to the studio for two reasons: (1) the estimate offers the client a TCO without the largest controllable marketing expense, so the client's business case looks better than it is and the retainer will not survive contact with reality; (2) if the client discovers this after launch, the software gets blamed.

**Required action:** produce a threshold model with three uptake levels and a gross-margin floor per order; either raise the threshold, exclude low-margin SKUs, or state the subsidy as a marketing budget line with an owner.

**Status:** **Fact** (arithmetic) + **Assumption** (30% uptake — client must supply real data).

---

### F-08 — Infrastructure allowances assume free tiers at production volume and carry ±40% uncertainty against 0% contingency: the ₹19k floor is not attainable

**Evidence:** `ESTIMATE.md` L56: monitoring/logs/errors **₹0**–₹4k, footnote *"free tiers have limits."* L59: WAF/DDoS **₹0**–₹5k. L61: **"±40% uncertainty"**. L32: contingency 20% is applied **only** to person-days.

**The three defects, in order of severity:**

1. **The low column requires three zeros.** Base low = monitoring ₹0 + WAF ₹0 + SMS ₹0. A site taking live payments at 300 req/s (`README.md` L38) with no WAF and no paid log retention is not a base case, it is a liability. The ₹19k floor is arithmetically correct (I verified the sum) and operationally fictional.
2. **±40% uncertainty with 0% contingency is a contradiction.** `L61` admits 40% error on a cost category, and `L32` applies no contingency to it. A 40% miss on ₹19k–₹60k is ₹7.6k–₹24k/month — larger than the entire low-end allowance for messaging.
3. **There is no staging environment in the table at all** (see F-05), yet staging must hold 2M users and 1M orders (`V&O` L17). Even at 40–70% of production sizing, that is a derived **₹7.6k–₹42k/month** that appears nowhere. *(Derivation is mine; the 40–70% ratio is an assumption, not a vendor fact.)*

**Financial impact:** the true base infrastructure is plausibly **1.5–2.5×** the published low column once staging, paid monitoring, WAF and messaging are included. On the client's side that is ₹2.3L–₹7.2L/year becoming ₹4L–₹15L/year.

**Required action:** replace every ₹0 with either a paid tier price or a documented limit plus an upgrade trigger and owner.

**Status:** **Allowance** (unverified) + **Assumption** (staging ratio).

---

### F-09 — Support is understated against plan volume, and the on-call commitment contradicts the support hours

**Evidence:** `ESTIMATE.md` L83: *"Support (business hours) | 15k–50k | Based on ticket volume, not registrations."* `VERIFICATION_AND_OPERATIONS.md` L177: *"Support scope: business-hours email/WhatsApp."* L173: *"P1 site down/payment/data risk → **immediate human on-call**."*

**Arithmetic (Fact × stated assumption):**

| Step | Calculation | Result |
| --- | --- | --- |
| Tickets at 2–4% contact rate (**assumption**) | 45,000 × 2% → × 4% | 900 – 1,800 tickets/month |
| Handling time at 10–15 min | × 10 to × 15 | 150 – 450 hours/month |
| Productive hours per FTE | ~140/month | **1.1 – 3.2 FTE** |
| Allowance | L83 | **₹15,000 – ₹50,000/month** |

Even the top of that allowance does not fund three support FTEs. At the 4% contact rate — normal for Indian D2C with COD and returns — the support line is understated by **2–4×**.

**And the SLA contradicts the price.** `V&O` L173 promises immediate human on-call for P1; `V&O` L177 sells business-hours support. You cannot deliver both. On-call is either unbudgeted (the studio eats nights and weekends) or unpriced (the client is promised something no one is paying for). `V&O` L177's own closing line — *"Monitoring is not a substitute for on-call staff"* — is correct and is exactly what the estimate does.

**Financial impact:** ₹3.6L–₹12L/year understated in support; on-call unbudgeted entirely.

**Required action:** either price on-call explicitly (retainer uplift or per-incident) or remove P1 immediate response from the SLA and state the response window in writing, with the client's acknowledgement.

**Status:** **Allowance** + **Fact** (the internal contradiction is verifiable in two lines of the same file).

---

### F-10 — Contingency is 20% on effort only, with no task-level breakdown, so neither stated mitigation has a mechanism

**Evidence:** `ESTIMATE.md` L32: *"Contingency 20% | 31–45 | 52–78 | Risk-linked, not padding."* L119: scope creep "+30–100%" mitigated by *"Written change requests; phase gates."* L35: *"Confidence: Low–Medium. Requirements are simulated; vendor and client dependencies unresolved."*

**Three separate problems:**

1. **20% is calibrated to a known scope; this scope is not known.** The estimate itself says requirements are simulated (`L35`), the client has not supplied traffic, COGS, policies or catalogue (`SRS.md` §7 lists twelve open items), the payment provider is unselected, and KYC is unstarted. Historical greenfield commerce overrun under those conditions is routinely above 20% — but I will not assert a benchmark I cannot cite. The defensible statement is narrower and stronger: **the estimate's own risk register (`L115–122`) lists seven risks, and only one of them ("traffic assumptions wrong") is a cost risk. The unlisted cost risks — migration, content delay, revision rounds, pentest findings, staging — are the ones with no contingency attached.** 20% against that register is a judgement, not a calculation.
2. **Nothing is broken down by feature.** `SRS.md` has 20 functional requirements, six of them "Should" (COD, coupons, returns, tickets, invoices, bulk enquiry). None has an effort figure. That means: the client cannot see what any feature costs; the studio cannot remove scope to hit a budget; and no change request can be priced because there is no unit to price it against. **The estimate is unauditable at the feature level, which is where scope actually changes.**
3. **Contingency protects the wrong side.** It protects the *cost* estimate. Nothing protects the *revenue* side: no price escalation clause, no change-request rate, no re-estimate trigger.

**Financial impact:** 30% under-run on a ₹22.9L expected cost is ₹6.9L of unpriced work; 100% (the top of their own L119 range) is ₹22.9L — the entire projected margin and more.

**Required action:** break effort down to feature level, then attach contingency to the *specific* risks with a named owner each, and publish a change-request day rate.

**Status:** **Fact** (absence of breakdown) + **Assumption** (the 20% adequacy judgement).

---

## 4. Rebuilt cost model

All figures derived from `ESTIMATE.md` inputs. Nothing invented.

### 4.1 Build cost (re-verified, unchanged from source)

| Blended rate | MVP (185–270 pd, incl. 20% contingency) | Full (310–468 pd) |
| --- | --- | --- |
| ₹4,000/day | ₹7.4L – ₹10.8L | ₹12.4L – ₹18.7L |
| ₹6,500/day | ₹12.0L – ₹17.6L | ₹20.2L – ₹30.4L |
| ₹9,000/day | ₹16.7L – ₹24.3L | ₹27.9L – ₹42.1L |

**Plus, excluded from every cell above:** independent penetration test (unquoted), external a11y audit (unquoted), staging environment (₹0.9L–₹5.0L/year, derived), data migration (unestimated), content load for 500 SKUs (unestimated), photography (excluded, unowned), legal/DPDP/FSSAI (excluded, unowned), GSP/e-invoicing integration (unestimated).

**The published build range therefore understates total delivery cost by an amount I cannot compute from these files — and that inability is itself the finding.**

### 4.2 Annual run cost (total cost of ownership)

Narrow TCO — infrastructure + retainer only, using `ESTIMATE.md` §4 base column and §6:

| Component | Annual low | Annual high | Basis |
| --- | --- | --- | --- |
| Infrastructure, base tier | ₹2.28L | ₹7.20L | ₹19k–₹60k × 12 (allowance) |
| Maintenance retainer | ₹4.20L | ₹12.00L | ₹35k–₹1L × 12 (allowance) |
| **Narrow total** | **₹6.48L** | **₹19.20L** | |
| **As % of build (₹20.2L–₹42.1L)** | **32%** | **46%** | |

Loaded TCO — adding the lines the estimate omits:

| Component | Annual low | Annual high | Status |
| --- | --- | --- | --- |
| Narrow total (above) | ₹6.48L | ₹19.20L | |
| Festive provisioning (2 months at stress tier, net of base) | ₹2.62L | ₹6.80L | Derived |
| Staging environment | ₹0.91L | ₹5.04L | Derived, 40–70% of prod |
| Messaging (SMS at the estimate's own rate) | ₹1.62L | ₹5.67L | Allowance, unverified |
| Penetration test / a11y audit refresh | **unquoted** | **unquoted** | Missing |
| **Loaded total** | **₹11.6L** | **₹36.7L** | |
| **As % of build** | **58%** | **87%** | |

**This is the most important table in the report.** `ESTIMATE.md` L88 tells the owner and client: *"Rule of thumb: annual maintenance budget 15–20% of build cost."* The estimate's own line items produce **32%–46%** on the narrow reading and **58%–87%** on the loaded reading. The rule of thumb is understated by **2× to 4×**, and it is the number a client will remember and budget against.

Either the rule of thumb is wrong (likely — it usually means *engineering maintenance only*, excluding infrastructure and support) or the retainer is over-scoped for a ₹20L build. Both cannot be true. **The label must be fixed: "15–20% covers engineering maintenance only; total annual cost of ownership is 32%–87% of build at these allowances."**

### 4.3 Third-party transaction costs (client-borne, but mis-stated)

| Item | Rate | Monthly at plan volume | Status |
| --- | --- | --- | --- |
| Payment gateway | 1.8%–2.5% + 18% GST | **₹7.29L – ₹10.13L** (ex-GST) | Allowance, unverified |
| Payment gateway incl. GST | 2.124%–2.95% | **₹8.60L – ₹11.95L** | Derived |
| Refunds/chargebacks at 1% of orders (**assumption**) | ₹0–₹500/event | up to **₹2.25L** | Unverified |
| Messaging | see F-06 | ₹0.14L – ₹0.47L | Unverified |
| Courier | client contract | — | Not a software cost |

**Sanity check that helps the owner:** at ₹4.05 Cr/month GMV, the entire narrow software run cost (₹1L–₹2.5L/month) is **0.25%–0.6% of GMV**. Software is not the client's cost problem — COGS, freight and acquisition are. That is a strong argument *for* the project and should be in the proposal. It is only true if the GMV is real (F-02).

### 4.4 Per-order unit economics (client's, rebuilt)

Using `ESTIMATE.md` §8 inputs at ₹900 AOV:

| Component | Low | High |
| --- | --- | --- |
| Payment fee incl. GST | ₹19.13 | ₹26.55 |
| Packaging | ₹20 | ₹40 |
| Courier | ₹50 | ₹90 |
| Support / returns allowance | ₹15 | ₹30 |
| **Total fulfilment cost** | **₹104** | **₹187** |
| **As % of AOV** | **11.6%** | **20.7%** |
| Contribution before COGS | ₹713 | ₹796 |
| COGS at the estimate's 45% gross margin | ₹495 | ₹495 |
| **Contribution after COGS** | **₹218** | **₹301** |
| Less free-shipping subsidy at 30% uptake (**assumption**) | −₹15 | −₹27 |
| **Contribution per order** | **₹191** | **₹286** |
| **As % of AOV** | **21%** | **32%** |

**Break-even acquisition cost:** the client can spend **at most ₹191–₹286 to acquire an order** before the first purchase loses money. `ESTIMATE.md` L109's claim that "if gross product margin is below ~45%, paid acquisition plus free shipping can make orders unprofitable" is **directionally right but imprecise**: at exactly 45% gross margin, the true breakeven CAC is ₹191–₹286, i.e. 21%–32% of AOV. A 45% margin is *not* a safe margin — it is the margin at which the business survives only if acquisition is nearly free.

I have not invented a CAC figure. The client must supply it (`SRS.md` §7 item 10). My point is that the threshold in the estimate is stated in the wrong unit and at the wrong level to be actionable.

---

## 5. Missing-cost checklist

Every item below is absent from `ESTIMATE.md` or present without a figure. Impact is my judgement of financial significance to the engagement.

### Commercial and contractual

| # | Missing item | Impact | Evidence / note |
| --- | --- | --- | --- |
| 1 | Client price and target margin | **High** | `L45` delegates both; nothing else states them |
| 2 | Payment schedule, advance, milestone billing | **High** | Absent entirely; drives §7.4 |
| 3 | Late-payment interest, suspension right | **High** | Absent |
| 4 | Liability cap and limitation of liability | **High** | Absent; see F-03 |
| 5 | Warranty period and defect definition | **High** | Absent; either free rework or a dispute |
| 6 | Change-request day rate and approval process | **High** | `L119` relies on CRs that cannot be priced |
| 7 | Acceptance criteria and sign-off gate | **High** | `SRS.md` §10 says unsigned; no acceptance test defined |
| 8 | Termination, exit and knowledge-transfer terms | Medium | Absent |
| 9 | IP ownership and source-code escrow | Medium | `COMPANY_RULES.md` #12 covers credentials, not IP transfer |
| 10 | GST treatment, TDS 194J, e-invoicing compliance | Medium | `L4` says "GST extra" only |
| 11 | Currency/FX on USD-priced SaaS + bank charges + 15CA/CB | Medium | No foreign-remittance line |
| 12 | Retention / holdback if the client requires one | Medium | Absent; a 10% holdback is ₹2L–₹4.2L of delayed cash |

### Delivery work with no effort line

| # | Missing item | Impact | Evidence |
| --- | --- | --- | --- |
| 13 | Data migration (legacy orders/customers) | **High** | `V&O` L32 lists it as a test area; no effort line |
| 14 | Content load for 500 SKUs + 40 categories | **High** | `README.md` L35; `SRS.md` L88 |
| 15 | Product photography for 500 SKUs | **High** | Excluded at `L63`, no owner named |
| 16 | SEO redirect mapping from the existing site | Medium | `SRS.md` NFR-010 L68; no line |
| 17 | Analytics implementation and consent gating | Medium | `SRS.md` L81; no line |
| 18 | UAT support and client revision rounds | **High** | No fixed number of rounds → open-ended |
| 19 | Accessibility remediation after audit | Medium | Gate at `V&O` L43; no remediation budget |
| 20 | Hypercare (2–4 weeks post-launch) | Medium | Between "deploy" and "retainer"; unpriced |
| 21 | Training for client ops/admin staff | Medium | `L30` allows 6–10 days for docs *and* training combined |
| 22 | External penetration test | **High** | `V&O` L83; see F-05 |
| 23 | External accessibility audit | Medium | `SRS.md` NFR-006 |
| 24 | Staging environment at load-test scale | **High** | `V&O` L17; see F-08 |
| 25 | Load-test tooling and execution window | Low–Medium | `V&O` Part C; no line |

### Third-party one-time costs

| # | Missing item | Impact | Evidence |
| --- | --- | --- | --- |
| 26 | Payment gateway onboarding/KYC (and lead time) | **High** | `SRS.md` L86; `L115` calls it a launch-slip risk with no cost |
| 27 | WhatsApp Business Solution Provider onboarding + template approval | Medium | `SRS.md` L78 |
| 28 | DLT registration for SMS sender IDs (India) | Medium | `L71` mentions "DLT registration required" but not its cost/lead time |
| 29 | GSP / e-invoicing integration (turnover above the threshold at assumed GMV) | Medium | `SRS.md` FR-017 L50; verify threshold and applicability with a CA |
| 30 | Courier API onboarding and test shipments | Low–Medium | `SRS.md` L79 |
| 31 | Domain transfer/renewal, SSL, DNS | Low | `L60` "verify registrar" |

### Third-party recurring costs

| # | Missing item | Impact | Evidence |
| --- | --- | --- | --- |
| 32 | Payment MDR — correctly identified, **mis-stated 30×** | **Critical** | F-01 |
| 33 | Chargeback/refund fees at real volume | Medium | `L70` gives per-event cost, no volume |
| 34 | Rolling reserve / settlement hold for new merchants | Medium | Not mentioned; a cash-flow risk to the client. Verify with provider. |
| 35 | SMS/WhatsApp volume | **High** | F-06; blank cell at `L58` |
| 36 | Email at real volume | Medium | `L57` covers only the cheapest case |
| 37 | Paid monitoring/log retention once free tiers expire | Medium | `L56` "free tiers have limits" |
| 38 | WAF at realistic load | Medium | `L59` floor is ₹0 |
| 39 | Cross-region backup storage + restore egress | Low–Medium | `L55`; restore cost not modelled |
| 40 | Secret manager, status page, uptime monitoring | Low | Not listed individually |
| 41 | Cloud egress beyond CDN allowance | Low–Medium | Not modelled |
| 42 | DPDP consent-management tooling | Medium | `SRS.md` NFR-005 |

### Operational and risk costs

| # | Missing item | Impact | Evidence |
| --- | --- | --- | --- |
| 43 | On-call (nights/weekends) | **High** | `V&O` L173 promises it; `L83` prices business hours |
| 44 | Incident response retainer / forensics | Medium–High | `L84` reserve is ₹5k–15k/month of *time*, not an IR contract |
| 45 | Breach notification and legal cost for a 2M-account system | **High** | Not modelled anywhere |
| 46 | Cost of delay (team idle or extended, festive window missed) | **High** | No schedule, no penalty, no acceleration clause |
| 47 | Refund/COD-RTO wave | Medium | `L119` names refund/COD fraud as a risk, prices it at zero |
| 48 | Renewal calendar administration | Low | `V&O` L175; no effort line |
| 49 | Festive surge support staffing | Medium | `README.md` L33 assumes 2.7× peak |
| 50 | Owner/sales time on the engagement (pre-sales, negotiation) | Medium | Never estimated; real cost of winning the work |

### Explicitly excluded, with no named owner

`ESTIMATE.md` L63 excludes: payment gateway fees, courier, packaging, content/photo production, legal/tax advice, staff salaries, paid advertising. **Three of those — content/photo production, legal/tax, and advertising — are launch blockers, not optional extras.** An exclusion without a named owner and a client commitment is not a scope boundary; it is a future delay. `SRS.md` §6 requires published shipping, returns, privacy and contact pages (`FR-019`); those cannot exist without the legal/tax advice the estimate excludes.

---

## 6. Price-verification status

**Role requirement (`reviewers/financial_reviewer.md` §7): 100% of external costs carry either evidence or an explicit allowance flag.**

| Criterion | Result |
| --- | --- |
| External cost lines carrying an allowance/verify flag | **16 of 16 — 100%. Compliant.** |
| External cost lines carrying a vendor, URL, quote or verification date | **0 of 16 — 0%.** |
| Lines with no figure at all | **1** (SMS/WhatsApp, `L58`) |

The estimate meets the letter of the rule and none of its intent. Every price in it is an unverified planning range. That is *acceptable for a simulation* (`README.md` L57 says so explicitly) and *unacceptable for a proposal*. Before any number leaves the building, each line needs: vendor name, source (quote reference or public price page), date checked, currency, GST treatment, and an expiry/re-verify date.

| Line | Stated value | Verification status |
| --- | --- | --- |
| App compute | ₹6k–₹80k/mo across tiers | **Unverified** — no provider, no region named (`ARCHITECTURE.md` L19) |
| Managed PostgreSQL HA/PITR | ₹8k–₹120k/mo | **Unverified** |
| Redis | ₹1.5k–₹25k/mo | **Unverified** |
| Object storage + CDN | ₹2k–₹40k/mo | **Unverified** |
| Backups cross-region | ₹1k–₹25k/mo | **Unverified** |
| Monitoring/logs | ₹0–₹25k/mo | **Unverified, and ₹0 is not credible at volume** |
| Email | ₹0.5k–₹15k/mo | **Unverified**; per-email rate ₹0.02–₹0.20 unverified |
| SMS | ₹0.15–₹0.35/msg | **Unverified** |
| WhatsApp | "per conversation" | **Unverified**, no figure, model may have changed |
| WAF/DDoS | ₹0–₹40k/mo | **Unverified** |
| Domain/SSL | ₹100–₹300/mo | **Unverified** ("verify registrar") |
| Payment gateway | 1.8%–2.5% | **Unverified** — provider, category and volume all unknown |
| Chargebacks | ₹0–₹500/event | **Unverified** |
| Courier | per shipment | **Delegated to client** — not verified, and not the studio's cost |
| Internal day rates | ₹4,000–₹9,000 | **No evidence anywhere in the repository** (searched `company/`); `L45` calls them illustrative |
| Penetration test / a11y audit / GSP / DLT | absent | **No figure exists** — cannot be flagged, must be quoted |

**Independent verification of any of these would require public price-page inspection, which I did not perform in this session.** I have therefore left all of them as unverified rather than substituting recollection for evidence.

---

## 7. Scenario and margin critique

### 7.1 Why the existing scenario table cannot be used

`ESTIMATE.md` §7 (L92–96) is not a scenario table. It is a summary of the range:

| Problem | Detail |
| --- | --- |
| **Mixed rate rows** | "MVP, lean team ₹7.4L–₹17.6L" spans the ₹4,000 row (₹7.4L) *and* the ₹6,500 row (₹17.6L). That is not one scenario; it is the union of two. |
| **Same again on Full** | "Full, professional ₹20L–₹42L" spans ₹6,500 (₹20.2L) and ₹9,000 (₹42.1L). |
| **Inconsistent run cost** | "Monthly run 35k–60k" for MVP contradicts §4's base total of ₹19k–60k. |
| **Unsupported case** | "Over-scoped 45L+ / 2L+" has no basis line, no scope and no rate. |
| **" + fees"** | `L95` appends "+ fees" to the run cost, where "fees" is F-01's 30×-misstated ₹7.3L–₹10.1L/month. |

**No scenario in that table can be reproduced from a stated rate, team and scope. Therefore no scenario in it can be priced, defended or compared.** A client reading it learns that the project costs between ₹7.4L and ₹45L+, which is not a decision aid.

### 7.2 Three coherent scenarios (my reconstruction)

I rebuilt the scenarios so each is a single, reproducible combination of rate × effort. Probabilities are **my judgement**, not measured — there is no historical data in this repository to calibrate them.

| | Scope | Person-days | Blended rate | Build cost | Probability (judgement) | Basis |
| --- | --- | --- | --- | --- | --- | --- |
| **S1 Best** | MVP, 100% of Must + Should, no overrun | 185 | ₹4,000 | **₹7.4L** | ~20% | Bottom of both ranges simultaneously |
| **S2 Likely** | MVP with realistic delivery friction | 270 | ₹6,500 | **₹17.55L** | ~50% | Top of MVP effort, mid rate |
| **S3 Worst within stated ranges** | Full, phases 1–3 | 468 | ₹9,000 | **₹42.12L** | ~30% | Top of both ranges |
| **Expected value** | | | | **₹22.9L** | | 0.2×7.4 + 0.5×17.55 + 0.3×42.12 |

**And S3 is not the true worst case.** It assumes the scope is fully known. It is not (`SRS.md` §7 lists twelve unresolved items). The tail beyond ₹42.1L is genuinely unbounded — which is precisely what a 20% effort-only contingency and no change-request rate fail to protect against.

**The decision-relevant number is ₹22.9L.** Any quote materially below it has less than even odds of covering cost. That is not a price recommendation — the owner sets the price. It is a floor below which the project cannot be approved.

### 7.3 Margin thresholds

Gross margin on the expected cost (₹22.9L), before studio overhead:

| Price | Gross margin | Net after 25% overhead (assumption) |
| --- | --- | --- |
| ₹25L | 8.4% | **−16.6%** |
| ₹30L | 23.7% | **−1.3%** |
| ₹35L | 34.6% | 9.6% |
| ₹40L | 42.8% | 17.8% |

Studio overhead at 25% of revenue is **my assumption**, unevidenced — there is no P&L anywhere in the repository. It is included only to show that *gross* margin and *net* margin are different questions and the estimate answers neither. Whatever the real overhead, the shape holds: **a price at the bottom of the published Full range (₹20L) is not merely thin, it is loss-making, and a price at ₹30L is roughly break-even.**

### 7.4 Cash flow and working capital

**Assumptions (illustrative, not agreed):** ₹22.9L build over 6 months, ~3.2 FTE, ₹3.82L monthly spend, payments 30/40/30 at month 0/3/6, net of GST.

| Month | Spend (cum.) | Receipt (cum.) | Cash position |
| --- | --- | --- | --- |
| 1 | ₹3.82L | ₹6.87L | **+₹3.05L** |
| 2 | ₹7.64L | ₹6.87L | **−₹0.77L** |
| 3 | ₹11.46L | ₹16.03L | +₹4.57L |
| 4 | ₹15.28L | ₹16.03L | +₹0.75L |
| 5 | ₹19.10L | ₹16.03L | **−₹3.07L** |
| 6 | ₹22.92L | ₹22.90L | −₹0.02L |

**Peak funding requirement on honoured terms: ≈ ₹3.1L.** That is manageable. Now the three things that break it:

| Variation | Peak funding need |
| --- | --- |
| Payment terms net-30 on every milestone | ≈ ₹4.5L |
| Payment terms net-60 on every milestone | **≈ ₹7.6L** |
| TDS 194J at 10% withheld (₹2.29L) and recovered only on ITR filing | **+₹2.29L for up to 12 months** |
| All three together | **≈ ₹9.9L of working capital** |

**The estimate contains no payment terms at all**, so this table cannot be built from it — I had to assume the 30/40/30 split. That is the finding: **the cash risk is entirely a function of a term sheet that does not exist.** Three additional cash facts are never mentioned: GST is collected and must be remitted on a different cycle to receipts; the client may impose a retention/holdback; and the first invoice typically triggers a 45–60 day approval cycle at a mid-size Indian company regardless of stated terms.

### 7.5 Sensitivity: what breaks the margin

Ordered by how little it takes to break the number:

| Trigger | Financial effect | Breaks at |
| --- | --- | --- |
| **Effort +30%** (the low end of the estimate's own scope-creep range, `L119`) | +₹6.9L on ₹22.9L | Any price below ₹30L |
| **Rate must move ₹6,500 → ₹9,000** to staff the team described at `L13` | +38% on the same effort | Any price set from the ₹4,000 row |
| **Scope creep +100%** (`L119`) | +₹22.9L | Every price in the published range |
| **Net-60 payment terms** | +₹4.5L working capital vs net-0 | Studio cash, not margin |
| **Pentest findings +5–15 days** (`L120`) | ₹0.32L–₹1.35L | Thin at the bottom of the range |
| **Unlimited revision rounds** (no cap in the estimate) | Unbounded | Any fixed price |
| **Free-tier expiry + staging + messaging** (F-06, F-08) | +₹5.1L–₹17.5L/year recurring | The client's renewal decision |
| **One security incident, no liability cap** (F-03) | Unbounded | The company, not the project |
| **Volume is 10× lower than assumed** (F-02) | Affordability of ₹1L–₹2.5L/month falls from 0.6% to 6% of GMV | The retainer |

**The single most dangerous combination:** a ₹4,000-rate quote near ₹7.4L, with payment at net-60, unlimited revisions, and the mandatory audits absorbed as goodwill. That combination is loss-making on day one and cannot be rescued by delivery quality.

---

## 8. Conditions required before a proposal could be sent

Each condition is testable. Until all of C1–C12 are satisfied, this estimate must not be attached to any client-facing document.

| # | Condition | Test of completion |
| --- | --- | --- |
| **C1** | **Fix F-01 and re-issue the estimate.** Payment fees restated as ₹7.3L–₹10.1L/month ex-GST (₹8.6L–₹12.0L incl. GST) at plan volume. | Corrected figure appears in `ESTIMATE.md` and in the TCO; no remaining "₹24k–₹34k/month". |
| **C2** | **One scenario, fully specified.** A single named scope with a stated team, blended rate, calendar duration and feature-level effort breakdown. Ranges become variance around it, not substitutes for it. | A third party can reproduce the total from the stated inputs without asking a question. |
| **C3** | **Client's real volume and budget, in writing.** Current orders/day, MAU, AOV, COGS, CAC, working-capital capacity, budget band and launch deadline (`SRS.md` §7 items 9–10). | Signed client input sheet. Until received, every capacity and cost figure is provisional. |
| **C4** | **Every external cost verified or explicitly allowed with a pass-through clause.** Vendor, source, date, currency, GST/FX treatment. Unverified lines are quoted as "allowance, adjusted at cost". | Verification table complete; no bare number without a source or an allowance flag. |
| **C5** | **Four missing mandatory lines inserted with owners:** penetration test, external a11y audit, staging environment, data migration. | Each has a line item, an owner and a quote-or-allowance status. |
| **C6** | **Payment terms defined in writing:** ≥30% advance, milestone billing, net-15/30 preferred, late-payment interest, GST and TDS clauses, merchant-of-record confirmed as the client, all gateway/messaging/courier fees borne by the client. | Term sheet attached; cash model (7.4) rebuilt from the real terms. |
| **C7** | **Commercial protections:** liability capped at fees paid (or a stated multiple), 30–90 day warranty with a defined scope, published change-request day rate, written change-control process, termination and IP-transfer-on-payment clauses. | Clause list reviewed by the owner; ideally by counsel. |
| **C8** | **Contingency re-based.** Either raised to ≥30% with named risks, or replaced by risk-specific allowances. Contingency must not be presented to the client as padding. | Contingency traceable to the risk register, risk by risk. |
| **C9** | **Free-tier purge.** Every ₹0 line replaced by a paid price or a documented limit plus an upgrade trigger and an owner. | No ₹0 rows remain in the infrastructure table. |
| **C10** | **Messaging modelled and capped.** SMS/WhatsApp modelled at 2–3 messages per order at current rates, with a spend cap and alert threshold. | No blank cells in §4. |
| **C11** | **Rate floor evidenced.** Either loaded cost per role from payroll (owner-approved), or a written owner decision that the ₹4,000 row is a deliberate, non-repeatable subsidy. | Decision recorded in `company/PROJECT_MEMORY.md` with a date. |
| **C12** | **Support and on-call reconciled.** Either price on-call, or remove "immediate human on-call" from the SLA and state the response window in writing. | SLA and price agree. |

**Recommended additionally (not gating):** annualise all recurring costs for the client (nobody budgets monthly × 12 correctly); state the 15–20% maintenance rule as *engineering maintenance only*; give the client the 0.25%–0.6%-of-GMV framing as the affordability argument, with the volume caveat attached.

---

## 9. What I could not verify

Stated plainly, because absence of evidence is not evidence of correctness.

1. **Every vendor price.** No quote, invoice, URL, screenshot or verification date exists in the repository for any of the sixteen external cost lines. I performed no public price-page inspection in this session. All remain unverified.
2. **Payment gateway MDR.** 1.8%–2.5% depends on provider, merchant category, monthly volume, negotiation and card mix. None is known.
3. **WhatsApp pricing model.** The estimate says "per conversation". Meta's Business pricing structure and India rates have changed historically; the current model and per-message utility rate must be confirmed against the live rate card. I make no assertion about it.
4. **SMS rate and DLT cost.** ₹0.15–₹0.35 unverified; DLT registration fee and lead time not listed anywhere.
5. **Cloud pricing.** `ARCHITECTURE.md` L174 says no vendor is selected. Without a provider and region, no cloud price can be confirmed — the allowances are not checkable even in principle.
6. **Internal day rates and salaries.** No payroll or rate-card evidence exists in `company/`; accessing payroll requires owner approval (`reviewers/financial_reviewer.md` §6). The ₹4,000–₹9,000 rows are unevidenced.
7. **Studio overhead as a percentage of revenue.** I used 25% as an illustration only. There is no P&L in the repository.
8. **Client volume, COGS, CAC, gross margin, budget, payment appetite, and working-capital capacity.** All unknown; all listed as missing in `SRS.md` §7.
9. **Whether the client can obtain payment gateway KYC** as a food merchant, and whether any rolling reserve or settlement hold will apply. Provider-dependent, unverified.
10. **Data migration scope.** `V&O` L32 says migration is tested; no file states what exists to migrate, in what format, or how much.
11. **Load-test results and capacity.** Nothing was built or executed. `VERIFICATION_AND_OPERATIONS.md` L3: *"None of these tests were executed."* Every capacity figure is a hypothesis.
12. **The ±40% infrastructure uncertainty at `ESTIMATE.md` L61.** No derivation or basis is given for the figure.
13. **GST/DPDP/e-invoicing applicability specifics.** Requires a CA and counsel. I flag the e-invoicing threshold as a question to ask, not a conclusion.
14. **The probabilities in §7.2 and the 30% free-shipping uptake in F-07.** My judgement, explicitly labelled, with no historical data to calibrate against.
15. **Whether the client has ever operated at the assumed volume.** No traffic data supplied.

---

## 10. Assumption register and owners

Every assumption in this review, with who must close it.

| # | Assumption | Value used | Owner | Used in |
| --- | --- | --- | --- | --- |
| A1 | Orders/day average | 1,500 | **Client** (unvalidated) | F-01, F-02, F-06, F-07, F-09 |
| A2 | AOV | ₹900 | **Client** (unvalidated) | F-01, F-07, §4.4 |
| A3 | Gross margin | 45% | **Client** (from `ESTIMATE.md` L109 benchmark) | F-02, §4.4 |
| A4 | Messages per order | 2–3 | Studio + client | F-06 |
| A5 | Support contact rate | 2–4% of orders | **Client** | F-09 |
| A6 | Free-shipping uptake | 30% | **Client** | F-07 |
| A7 | Chargeback/refund rate | 1% of orders | **Client** | §4.3 |
| A8 | Staging as % of production | 40–70% | **Architect / DevOps** | F-08, §4.2 |
| A9 | Scenario probabilities | 20/50/30 | **Reviewer judgement** | §7.2 |
| A10 | Studio overhead | 25% of revenue | **Owner** | §7.3 |
| A11 | Payment split 30/40/30 | Illustrative | **Owner** | §7.4 |
| A12 | Packing throughput (manual) | ~10 packers at 1,500/day | **Client** | F-02 |
| A13 | Build duration | 6 months | **Delivery lead** | §7.4 |

---

## 11. Process and evidence findings

Separate from the money, three things in the artifact set should be corrected before the council report is issued.

1. **A verdict was recorded before the review existed.** `ESTIMATE.md` L136 states: *"R02 verdict: **CONDITIONAL** — see `COUNCIL_REVIEW.md`."* No `COUNCIL_REVIEW.md` exists in the project folder, and no review had been produced. This is a pre-stated conclusion attributed to an independent reviewer. `COMPANY_RULES.md` #20 forbids an agent approving its own high-risk work, and the approval matrix requires a *completed* financial review before a proposal. The correct wording is "R02 verdict: pending". **This must be fixed in `ESTIMATE.md` by its author — I cannot edit outside `reviews/`.**
2. **Two declared artifacts are missing.** `README.md` L51–52 lists `COUNCIL_REVIEW.md` and `FINAL_REPORT.md`. Neither exists. The engagement's own definition of done (`COMPANY_RULES.md`, "Definition of done") requires the reviewer opportunity and the artifacts; neither can be evidenced yet.
3. **The estimate's own §7 figure is the one most likely to be quoted, and it is the least reliable.** It mixes rate rows and appends "+ fees" to a 30×-wrong fee figure. If only one page of this project ever reaches the client, it will be that table — which is the argument for fixing it first.

None of these are accusations of bad faith. They are ordinary tabletop-exercise hygiene failures, and they are exactly what an independent review exists to catch.

---

## 12. Sign-off

| Field | Value |
| --- | --- |
| Verdict | **CONDITIONAL** |
| Basis | Four blocking defects (F-01, F-02, F-03, F-05) plus six material understatements |
| Approvable as-is | **No** |
| Proposal may be sent | **No** — twelve conditions outstanding (§8) |
| Human price approval | **Not granted** |
| Spend authorised by this review | **₹0** |
| Estimated exposure of the defects | ₹7.0L–₹9.8L/month misstated (F-01); ₹2–6 Cr of unassigned client working capital (F-02); unbounded contractual tail (F-03); ₹5–17L/year of unbudgeted recurring cost (F-06, F-08) |
| Reviewer independence | Maintained — I did not author the estimate and have no pricing authority |
| Next required action | Estimate author fixes F-01 and pre-stated verdict; owner obtains client volume and budget; R02 re-reviews on receipt |

**The estimate is honest about what it does not know, and that is to its credit. But it mistakes labelling a gap for closing it. A client reading this document would be told that payment fees on ₹4 crore of monthly GMV cost ₹30,000, that a launch-ready system costs ₹20 lakh, and that running it costs 15–20% of that per year. All three statements are wrong by a factor of between 2 and 30. Fix those three numbers and this becomes a genuinely defensible piece of work.**
