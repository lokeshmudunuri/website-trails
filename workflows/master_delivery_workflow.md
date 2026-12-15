# Master Delivery Workflow

**Owner:** Human Project Owner · **Orchestrator:** OpenCode primary agent · **Version:** 1.0

## Purpose

One gated path from lead to operating software, with independent review and recorded approvals. Agents must not make conflicting decisions in parallel; this sequence resolves authority.

## Sequence

| # | Step | Responsible | Required output | Gate |
| --- | --- | --- | --- | --- |
| 1 | Qualify lead | 01 Business Development | Lead brief + fit score | Human go/no-go |
| 2 | Onboard client | 14 Documentation + Owner | Workspace, NDA, access register | Signed engagement |
| 3 | Requirements | 02 Requirements Analyst | SRS, stories, risks, open questions | G1 client + owner sign-off |
| 4 | Architecture review | 04 Chief Architect | ADRs, diagrams, tech spec | R01 + R03 review |
| 5 | Estimate & proposal | 03 Estimation Agent | Estimate, cost model, proposal | R02 financial review + owner price approval |
| 6 | Design | 05 UI/UX Designer | Journeys, wireframes, design system | Design review + R04 |
| 7 | Implementation | 06–09 Engineers | Code, tests, docs in staging | CI green + peer review |
| 8 | Independent QA | 10 QA Engineer | Test report, defects, release rec | G5 quality gate |
| 9 | Security audit | 11 Security Engineer | Findings, remediation, assessment | R03 independent audit |
| 10 | Performance evaluation | 12 Performance Engineer | Workload model, results, limits | Targets met or accepted |
| 11 | Council review | R01–R05 | Verdicts + residual risks | Conditions resolved or accepted |
| 12 | Deployment preparation | 13 DevOps | Runbook, rollback, monitoring | Human production approval |
| 13 | Handover | 14 Documentation | Docs, ownership register, training | Client acceptance |
| 14 | Maintenance | 15 Maintenance | Monitoring, incidents, renewals | Monthly report |

## Problem / issue loop

When any agent finds a problem:

1. **Create a documented issue** — project, title, description, evidence, requirement ID.
2. **Assign the responsible agent** — not the finder, unless the finder owns the area.
3. **Set severity** — S1 critical (release block), S2 high, S3 medium, S4 low.
4. **Define expected resolution** — fix, test, evidence required, deadline.
5. **Request a new review** — the original finder or an independent reviewer verifies.
6. **Record the final result** — fixed / accepted risk / deferred, with approver and date.

S1/S2 issues require human visibility. No agent may close an issue it opened without independent verification.

## Conflict resolution

- Requirements conflict → Requirements Analyst + owner.
- Architecture conflict → Architect + R01 + owner.
- Cost/scope conflict → Estimation + R02 + owner.
- Security vs delivery → Security Engineer + R03; security wins by default.
- Quality vs date → QA + R04 + owner; date pressure never silently lowers the bar.
- Any unresolved disagreement → written options to the human owner. The owner decides and the decision is logged.

## Evidence pack per release

- Build/commit identifier and CI result.
- QA report with executed commands and residual risk.
- Security report with scope, findings and retest status.
- Performance report with workload model and limitations.
- Council verdicts.
- Deployment/rollback plan and monitoring proof.
- Human approval record.

## Definition of done

All gates passed or exceptions recorded; evidence pack complete; documentation updated; memory updated; no S1/S2 open without owner acceptance; production change approved by a human.
