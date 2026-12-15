# Agent Status — Honest Capability Matrix

**Last updated:** 2026-12-14
**Legend:** Defined = role spec exists · Configured = OpenCode subagent file exists · Executable = launched successfully · Tested = completed a task with reviewed output · Autonomous = acts without human gates.

## Operational agents (15)

| # | Agent | Subagent ID | Defined | Configured | Executable | Tested | Autonomous |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Business Development | `company/business-development` | Yes | Yes | Not exercised | No | No |
| 02 | Client Requirements Analyst | `company/requirements-analyst` | Yes | Yes | Not exercised | No | No |
| 03 | Estimation & Proposal | `company/estimation-proposal` | Yes | Yes | Not exercised | No | No |
| 04 | Chief Software Architect | `company/software-architect` | Yes | Yes | Not exercised | No | No |
| 05 | UI/UX Designer | `company/uiux-designer` | Yes | Yes | Not exercised | No | No |
| 06 | Frontend Engineer | `company/frontend-engineer` | Yes | Yes | Not exercised | No | No |
| 07 | Backend Engineer | `company/backend-engineer` | Yes | Yes | Not exercised | No | No |
| 08 | Database Engineer | `company/database-engineer` | Yes | Yes | Not exercised | No | No |
| 09 | System Integration Engineer | `company/integration-engineer` | Yes | Yes | Not exercised | No | No |
| 10 | QA & Testing Engineer | `company/qa-engineer` | Yes | Yes | Not exercised | No | No |
| 11 | Application Security Engineer | `company/security-engineer` | Yes | Yes | Not exercised | No | No |
| 12 | Performance & Load Engineer | `company/performance-engineer` | Yes | Yes | Not exercised | No | No |
| 13 | DevOps & Cloud Engineer | `company/devops-engineer` | Yes | Yes | Not exercised | No | No |
| 14 | Documentation & Handover | `company/documentation-agent` | Yes | Yes | Not exercised | No | No |
| 15 | Maintenance & Support | `company/maintenance-agent` | Yes | Yes | Not exercised | No | No |

## Independent council (5)

| # | Reviewer | Subagent ID | Defined | Configured | Executable | Tested | Autonomous |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R01 | Technical Reality Checker | `company/technical-reviewer` | Yes | Yes | Yes | Yes (document review; verdict CONDITIONAL for supervised build) | No |
| R02 | Financial Reality Checker | `company/financial-reviewer` | Yes | Yes | Yes | Yes (document review; verdict CONDITIONAL) | No |
| R03 | Security Auditor | `company/security-reviewer` | Yes | Yes | Yes | Yes (document audit; verdict FAIL for release readiness) | No |
| R04 | Product Quality Auditor | `company/quality-reviewer` | Yes | Yes | Yes | Yes (document review; verdict FAIL for release readiness) | No |
| R05 | Devil's Advocate | `company/devils-advocate` | Yes | Yes | Yes | Yes (document review; verdict PROCEED WITH CONDITIONS) | No |

## Execution evidence

| Date | Session/task | Result |
| --- | --- | --- |
| 2026-12-14 | R03 security audit (simulation documents) | Completed; wrote `reviews/SECURITY_REVIEW.md`; verdict FAIL for release readiness; no live testing |
| 2026-12-14 | R02 financial review (simulation) | Completed; wrote `reviews/FINANCIAL_REVIEW.md`; verdict CONDITIONAL; found 30× payment-fee error |
| 2026-12-14 | R05 devil's advocate (simulation) | Completed; wrote `reviews/DEVILS_ADVOCATE_REVIEW.md`; verdict PROCEED WITH CONDITIONS (paid discovery only) |
| 2026-12-14 | R01 technical review (simulation) | Completed; wrote `reviews/TECHNICAL_REVIEW.md`; verdict CONDITIONAL for supervised build; found reservation-expiry oversell and workload contradiction |
| 2026-12-14 | R04 quality review (simulation) | Completed; wrote `reviews/QUALITY_REVIEW.md`; verdict FAIL for release readiness; payment-pending UX and accessibility blockers |

The 15 operational roles have not been exercised. Configuration alone is **not** proof of reliable operation.

## Orchestration truth

| Capability | Status |
| --- | --- |
| Primary orchestration | OpenCode primary session |
| Subagent definitions | 20 / 20 configured in `.opencode/agents/company/` |
| Parallel execution | Yes, background subagents (5 launched across the engagement) |
| Shared memory between subagents | **No** — each starts fresh; files are the handoff |
| Scheduler / recurring jobs | **No** |
| Approval workflow software | **No** — Markdown + human gates only |
| Cost tracking | **No** |
| Production access | **None** |
| Autonomous operation | **None** |

## Known limitations

1. Role files are prompts, not guarantees of correct judgment; outputs need human review.
2. Step limits can end a task before the deliverable is written (observed with R03); long tasks must be split.
3. Subagents cannot see the parent chat; every task needs explicit paths and scope.
4. Config changes are live but availability depends on the installed OpenCode version and model.
5. No agent can sign a contract, move money, deploy, or certify security.

## Next tests (in order)

1. Requirements Analyst on the Kshatriya Foods Phase 1 SRS (real client context).
2. QA Engineer on an actual build/test run — verify it distrusts developer claims.
3. Architect + Technical Reviewer on the Phase 1 architecture (paired challenge).
4. Financial Reviewer on a real owner-approved price.
5. Documentation Agent on handover after a staging deployment.

A role moves to "Tested" only when its output is reviewed, evidence is checked, and the result is recorded here.
