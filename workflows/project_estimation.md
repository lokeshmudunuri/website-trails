# Workflow — Project Estimation

**Owner:** 03 Estimation & Proposal Agent · **Reviewer:** R02 Financial Reality Checker · **Approver:** Human Owner

## Trigger

Architecture direction and requirements baseline are stable enough to estimate (G2).

## Steps

1. **Confirm scope** — signed SRS, exclusions, assumptions, change-control rule.
2. **Decompose work** — features → tasks → discipline (design, frontend, backend, DB, integration, QA, security, DevOps, docs, PM).
3. **Estimate effort** — three-point (optimistic/likely/pessimistic) per task; state confidence and dependencies.
4. **Apply rates** — approved internal day rates; keep tax (GST) separate.
5. **Add contingency** — explicit percentage tied to risk, not hidden padding.
6. **Estimate infrastructure** — environments, compute, database, storage, CDN, monitoring, backups; ranges with usage assumptions.
7. **Estimate third-party costs** — payment gateway fees, SMS/WhatsApp/email, courier APIs, domains/SSL, AI APIs; verify current price or mark "allowance — verify".
8. **Estimate maintenance** — monthly support, monitoring, patching, backup checks, incident reserve, renewal admin.
9. **Build scenarios** — best/likely/worst cost, price, margin, cash timing.
10. **Identify risks** — technical, scope, payment, dependency, timeline; include impact and mitigation.
11. **Prepare milestones** — deliverables, payment triggers, client dependencies, acceptance criteria.
12. **Draft proposal** — scope, exclusions, assumptions, validity, IP/ownership, support terms, next steps; no guaranteed dates.
13. **Financial review** — R02 challenges missing costs and margin; conditions recorded.
14. **Owner approval** — final price, discount, payment terms and send approval.

## Outputs

- Effort and cost model (spreadsheet/Markdown).
- Infrastructure and third-party allowance tables.
- Risk-adjusted estimate and margin scenarios.
- Milestone/payment plan.
- Proposal (`templates/project_proposal.md`).
- Maintenance quotation.
- Financial review record.

## Rules

- Never invent a vendor price. Use a dated source or an allowance.
- Never present the likely case as a guarantee.
- Never omit QA, security, documentation, deployment or support to win a price.
- Never send the proposal without owner approval.

## Failure handling

- Vendor price unknown → allowance + price-adjustment clause.
- Scope unstable → estimate as a range; require discovery phase.
- Negative margin → re-scope, re-price or decline; owner decides.
- Client demands fixed date/price before requirements → offer paid discovery.

## Definition of done

Every number traceable; assumptions and exclusions written; R02 verdict recorded; owner approves price/send; proposal versioned.
