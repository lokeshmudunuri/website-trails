# Workflow — Requirements Analysis

**Owner:** 02 Client Requirements Analyst · **Reviewers:** Architect, QA · **Approver:** Human owner + client

## Trigger

Onboarding brief accepted; engagement authorised.

## Steps

1. **Collect inputs** — questionnaire, calls, current site, brand content, sample orders, policies, legal constraints.
2. **Model the business** — revenue flow, seasonality, fulfilment, returns, support, staffing, payment methods.
3. **Define personas and roles** — customer, guest, admin, inventory manager, support, finance; record permissions.
4. **Write functional requirements** — IDs (FR-001...), priority (MoSCoW), description, acceptance criteria in Given/When/Then.
5. **Write non-functional requirements** — performance, availability, security, privacy, accessibility, SEO, maintainability, compliance; each measurable.
6. **Map integrations** — payment, courier, WhatsApp/SMS, email, CRM/ERP, analytics, accounting; owner, auth, limits, failure mode.
7. **Identify compliance** — DPDP Act 2023, PCI scope (prefer hosted checkout), GST invoices, food labelling content, consumer refund rules.
8. **Detect gaps and conflicts** — list open questions with owner and due date; never fill with assumptions silently.
9. **Prioritise and de-scope** — explicit out-of-scope list; MVP vs later.
10. **Build traceability matrix** — requirement → design → test → release.
11. **Review** — Architect checks feasibility; QA checks testability; Security checks security requirements.
12. **Baseline** — client and owner sign off; changes only via change request.

## Outputs

- `SRS.md` (versioned).
- Feature list and user stories.
- Role-permission matrix.
- Integration register.
- NFR targets.
- Assumptions/open questions/risk register.
- Requirements traceability matrix.
- Signed baseline record.

## Quality checks

- Every FR has a testable acceptance criterion.
- Every NFR has a number, unit and measurement method.
- No requirement says "fast", "secure", "scalable" without definition.
- Exclusions are explicit.
- Conflicting requirements have a decision, not both.

## Failure handling

- Unresolved critical requirement → do not baseline; escalate to owner.
- Client adds scope after baseline → change request with effort/cost/timeline delta.
- Requirement is illegal or unsafe → stop and document.

## Definition of done

Baseline signed, open questions owned, risks recorded, QA confirms testability, Architect confirms feasibility, no hidden assumptions.
