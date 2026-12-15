# Simulated E-Commerce Engagement — Tabletop Exercise

**Status:** Simulation only. No production system was built, deployed, load-tested or security-tested.
**Date:** 2026-12-14 · **Facilitator:** OpenCode primary agent · **Roles:** Agent 02–15 + Reviewers R01–R05 (defined roles; see `company/AGENT_STATUS.md`).
**Outcome:** all five reviewers produced independent reports; overall **FAIL for release readiness**, **paid discovery only**, no build or quote until the conditions in `COUNCIL_REVIEW.md` §6 are met.

## Scenario

A regional Indian food brand (hypothetical; modelled on the Kshatriya Foods upgrade context) wants a full e-commerce application:

- Product catalogue and product search
- Customer accounts
- Shopping cart and checkout
- Payment gateway
- Order management and inventory
- Admin dashboard
- Notifications and customer support
- Secure authentication
- Scalable architecture
- Monitoring and backups

The client says it expects **20 lakh (2,000,000) registered users**. That is a cumulative account target, **not** 20 lakh simultaneous users. The agents must state what that means operationally.

## Simulation assumptions

| Assumption | Value | Basis |
| --- | --- | --- |
| Registered accounts (cumulative, 3-year target) | 2,000,000 | Client statement |
| Monthly active users (MAU) | 5% = 100,000 | Planning assumption |
| Daily active users (DAU) | 20% of MAU = 20,000 | Planning assumption |
| Peak concurrent users | 5% of DAU = 1,000 | Planning assumption |
| Burst concurrent users | 2,000 for 5 minutes | Festive campaign assumption |
| Orders/day (average) | 1,500 | Planning assumption |
| Orders/day (festive peak) | 4,000 | Planning assumption |
| Average order value | ₹900 | Planning assumption |
| Catalogue | 500 SKUs, 40 categories | Planning assumption |
| Availability target | 99.9% monthly | Proposed |
| RPO / RTO | 15 min / 4 hours | Proposed |
| Peak API load | 300 req/s sustained, 600 req/s burst (target) | Contradicted by the order-derived ~20–30 req/s; reconcile before any capacity claim (R01 S2) |
| Search load | 100 req/s peak | Unvalidated assumption |

These assumptions are **not client facts** and must be validated in discovery. All capacity claims inherit them.

## Artifacts

| File | Produced by | Contents |
| --- | --- | --- |
| `SRS.md` | Requirements Analyst | Scope, FR/NFR, roles, integrations, gaps, acceptance |
| `ARCHITECTURE.md` | Chief Architect | Stack, diagram, data/API/auth, scale, SPOFs, ADRs |
| `ESTIMATE.md` | Estimation Agent | Effort, cost ranges, infra, third-party, maintenance, risks |
| `VERIFICATION_AND_OPERATIONS.md` | QA, Security, Performance, DevOps, Maintenance | Test/security/load/deploy/maintenance plans |
| `COUNCIL_REVIEW.md` | Orchestrator from R01–R05 | Consolidated verdicts, cross-cutting findings, conditions, gate scorecard |
| `FINAL_REPORT.md` | Orchestrator | Feasibility, cost, failure modes, human expertise, automation limits |
| `reviews/TECHNICAL_REVIEW.md` | R01 | CONDITIONAL for supervised build; workload contradiction, reservation-expiry oversell |
| `reviews/FINANCIAL_REVIEW.md` | R02 | CONDITIONAL; 30× payment-fee error, missing costs, 12 conditions |
| `reviews/SECURITY_REVIEW.md` | R03 | FAIL for release; authz, DPDP, webhook, backup/IR gaps |
| `reviews/QUALITY_REVIEW.md` | R04 | FAIL for release; payment-pending UX and accessibility blockers |
| `reviews/DEVILS_ADVOCATE_REVIEW.md` | R05 | PROCEED WITH CONDITIONS to paid discovery only |

## Explicit non-claims

- This is not a benchmark, penetration test, architecture review of a real system, or proof of 2M-user capacity.
- No prices are vendor quotes; they are planning ranges to be verified.
- No agent operated autonomously. The simulation was produced as a structured tabletop exercise under human-defined rules.
