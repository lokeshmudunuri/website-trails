# Implementation Roadmap

**Date:** 2026-12-14 · **Owner:** Human Project Owner · **Status:** Stages 1–9 complete; five independent reviewers executed; no production action taken.

## Stage status (Part 10)

| Stage | Description | Status | Evidence |
| --- | --- | --- | --- |
| 1 | Audit existing project | **Done** | `audits/PROJECT_AUDIT.md`; `npm run check`; health/product API verified |
| 2 | Identify agent framework/capabilities | **Done** | `audits/TOOL_AUDIT.md`; OpenCode native subagents; environment checks |
| 3 | Design agent organisation | **Done** | `company/COMPANY_OPERATING_MODEL.md`; 15 agents + 5 reviewers |
| 4 | Create agent definitions + knowledge base | **Done** | `agents/`, `reviewers/`, `workflows/`, `standards/`, `templates/` |
| 5 | Configure real orchestration (if supported) | **Done (simulation)** | 20 OpenCode subagent wrappers; all 5 reviewers executed; 15 operational roles not exercised |
| 6 | Communication, delegation, approvals | **Done (documents)** | `workflows/master_delivery_workflow.md`, issue loop, approval matrix |
| 7 | Independent review council | **Done** | 5 reviewer roles; R01–R05 executed; `COUNCIL_REVIEW.md` |
| 8 | Simulated e-commerce project | **Done (tabletop)** | `projects/simulated-ecommerce/`; no production build or tests |
| 9 | Final audit + roadmap | **Done** | `FINAL_REPORT.md`, `COUNCIL_REVIEW.md`, this file, project memory, agent status |

## Current truth

- All 20 roles are **defined** and **configured** as subagents.
- 5 reviewer roles have been **executed and tested** on the simulation; the 15 operational roles have not been exercised on a real task.
- No role is **autonomous**. There is no scheduler, shared queue, approval UI, cost tracker or production access.
- The storefront is verified to run; it is **not** production commerce.
- No paid tools, deployments, DNS changes or external messages were made.

## Rollout plan

### Now → 30 days (no paid commitments)

| # | Action | Owner | Gate/evidence |
| --- | --- | --- | --- |
| 1 | Present findings to client; agree Phase 0 discovery | Human owner | Client decision |
| 2 | Obtain written asset licence/content ownership confirmation | Client/owner | Signed/email record |
| 3 | Create a dedicated git repository for the project (not home dir) | Owner | Repo URL/commit |
| 4 | Add Node built-in smoke/API tests + CI skeleton | Engineering/QA | Test report |
| 5 | Add security headers + prune runtime data from version control | Backend/DevOps | Header test, `.gitignore` |
| 6 | Run Semgrep/Trivy locally with triage; no auto-fix | Security | Triage record |
| 7 | Define Phase 1 scope, estimate and payment terms | Sales/Estimation | Signed SRS/quote |
| 8 | Exercise 2 more subagents (requirements, QA) on real tasks | Orchestrator | Reviewed outputs |

### 31–60 days (only after signed discovery/build approval)

- Set up PostgreSQL, auth, cart/checkout, payment sandbox, admin/inventory.
- Install Playwright + axe with approval; automate primary journeys.
- Configure dev/staging, CI, backups (PITR) and monitoring.
- Independent security review of auth/payment design; budget human pen test.
- Client UAT for checkout/order/admin flows.
- Keep the approved frontend unchanged; new surfaces follow its design tokens.

### 61–90 days (launch readiness, if gates pass)

- Complete QA/security/performance evidence pack.
- Restore drill, alert routing test, rollback rehearsal.
- Council review; resolve conditions.
- Human production approval; staged go-live; hypercare.
- Handover documentation and ownership register; maintenance retainer starts.

## Agent rollout (test before trusting)

| Priority | Roles | Next test |
| --- | --- | --- |
| 1 | Requirements Analyst, QA, Security | Real project artifact review |
| 2 | Architect, Financial, Devil's Advocate | Architecture/estimate challenge |
| 3 | Backend, Database, Integration | Sandbox implementation slice |
| 4 | Frontend, UI/UX, Performance | Journey build + load plan |
| 5 | DevOps, Documentation, Maintenance | Deploy/handover/runbook exercise |
| 6 | BD, Estimation, Support | Human-supervised client work only |

A role is not "operational" because its file exists. It needs repeated, reviewed task evidence.

## Missing capabilities to build

1. **Dedicated project repository** and branch protection.
2. **Test/CI stack** (Node runner, Playwright/axe, Semgrep/Trivy, secret scan).
3. **Approval/audit UI or log** with named approvers and timestamps (currently Markdown).
4. **Scheduler** for maintenance checks and renewal reminders (no autonomous production actions).
5. **Shared project memory** beyond files (searchable index when projects grow).
6. **Cost tracking** for model/tool usage (free tier now; no billing dashboard).
7. **Human on-call/incident process** and professional security/legal review.
8. **Client-owned infrastructure** accounts and credentials transfer process.

## Risks to the roadmap

- No signed budget/revenue; work stops if the owner cannot invest.
- Client KYC/content delays.
- Free-tier model limits or provider policy changes.
- Over-reliance on AI output without human review.
- Temptation to skip security/testing to hit a date.

## Success measures

- Client signs a bounded Phase 1 with explicit exclusions.
- No unauthorized production/spend/external action.
- All release claims backed by executed tests.
- Estimate variance tracked; support scope priced.
- Approved frontend preserved through launch.

## Next decision required from the human owner

Approve Phase 0/discovery, nominate the client decision maker, confirm asset licences and budget, and authorize (or reject) the Phase 1 scope. Until then, no production work, paid tools or client commitments.
