# Agent Capability Audit

**Date:** 2026-12-14 · **Auditor:** OpenCode primary agent (self-audit, not independent)
**Scope:** The 20 configured company roles in `.opencode/agents/company/`, their wrapper permissions, orchestration capability, and execution evidence.
**Method:** File inspection of all 20 wrappers; review of role specs; observation of three real subagent launches (R02, R03, R05); review of R03's written output.
**Not performed:** Any independent human assessment, penetration test, model-quality benchmark, reliability test over repeated runs, or evaluation under production data.

> This audit grades **configuration and observed behaviour**, not the quality of every role's future judgment. A defined prompt is not a proven employee.

## 1. Inventory

| Layer | Count | Location | State |
| --- | --- | --- | --- |
| Operational role specifications | 15 | `agents/` | Written |
| Independent reviewer specifications | 5 | `reviewers/` | Written |
| OpenCode subagent wrappers | 20 | `.opencode/agents/company/` | Configured; valid YAML frontmatter |
| Launched at least once | 5 | R01, R02, R03, R04, R05 | All five produced written reports |
| Tested with reviewed output | 5 (simulation) | R01–R05 | Orchestrator reviewed; no human sign-off yet |
| Autonomous | 0 | — | None |

All 20 wrapper files were confirmed present on disk on 2026-12-14. No role was missing from the configured set.

## 2. Orchestration capability — observed

| Capability | Status | Evidence |
| --- | --- | --- |
| Launch a role by name | Works | `company/security-reviewer`, `company/financial-reviewer`, `company/devils-advocate` launched |
| Run roles in parallel | Works | Three subagents ran in background concurrently |
| Role reads repository files | Works | R03 read role, rules, standards and five project documents |
| Role writes scoped files | Works | R03 wrote `projects/simulated-ecommerce/reviews/SECURITY_REVIEW.md` |
| Step limit | Real constraint | R03 exhausted 14 steps during analysis and needed a second allowance to write |
| Parent conversation visibility | None | Each role starts fresh; explicit paths required |
| Shared memory between roles | None | Files are the only handoff |
| Agent-to-agent messaging | Not available | Subagents cannot call other subagents (wrappers deny it) |
| Approval workflow enforcement | None | Human gates exist only in Markdown; no software control |
| Scheduler / recurring checks | None | No cron, queue or trigger exists |
| Cost tracking | None | No token/cost accounting |
| Production access | None | No deployed system or credentials |

**Conclusion:** the orchestration layer is real but minimal. It is suitable for document work and supervised coding tasks. It is **not** an autonomous operations platform.

## 3. Role status matrix

**Status definitions:** Defined = spec exists · Configured = wrapper exists · Executable = launched successfully · Tested = completed a task with reviewed output · Autonomous = acts without human gates.

| # | Role | Wrapper | Defined | Configured | Executable | Tested | Autonomous |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | Business Development | `business-development` | Yes | Yes | Not exercised | No | No |
| 02 | Requirements Analyst | `requirements-analyst` | Yes | Yes | Not exercised | No | No |
| 03 | Estimation & Proposal | `estimation-proposal` | Yes | Yes | Not exercised | No | No |
| 04 | Software Architect | `software-architect` | Yes | Yes | Not exercised | No | No |
| 05 | UI/UX Designer | `uiux-designer` | Yes | Yes | Not exercised | No | No |
| 06 | Frontend Engineer | `frontend-engineer` | Yes | Yes | Not exercised | No | No |
| 07 | Backend Engineer | `backend-engineer` | Yes | Yes | Not exercised | No | No |
| 08 | Database Engineer | `database-engineer` | Yes | Yes | Not exercised | No | No |
| 09 | Integration Engineer | `integration-engineer` | Yes | Yes | Not exercised | No | No |
| 10 | QA Engineer | `qa-engineer` | Yes | Yes | Not exercised | No | No |
| 11 | Security Engineer | `security-engineer` | Yes | Yes | Not exercised | No | No |
| 12 | Performance Engineer | `performance-engineer` | Yes | Yes | Not exercised | No | No |
| 13 | DevOps Engineer | `devops-engineer` | Yes | Yes | Not exercised | No | No |
| 14 | Documentation Agent | `documentation-agent` | Yes | Yes | Not exercised | No | No |
| 15 | Maintenance Agent | `maintenance-agent` | Yes | Yes | Not exercised | No | No |
| R01 | Technical Reality Checker | `technical-reviewer` | Yes | Yes | Yes | Yes (simulation; CONDITIONAL for build) | No |
| R02 | Financial Reality Checker | `financial-reviewer` | Yes | Yes | Yes | Yes (simulation; CONDITIONAL for proposal) | No |
| R03 | Security Auditor | `security-reviewer` | Yes | Yes | Yes | Yes (simulation; FAIL for release) | No |
| R04 | Product Quality Auditor | `quality-reviewer` | Yes | Yes | Yes | Yes (simulation; FAIL for release) | No |
| R05 | Devil's Advocate | `devils-advocate` | Yes | Yes | Yes | Yes (simulation; PROCEED WITH CONDITIONS) | No |

**Honest summary:** 20/20 defined and configured; 5/20 launched; 5/20 completed a deliverable; 15 operational roles untested; 0/20 autonomous. All five completed roles are reviewers, not builders.

## 4. Wrapper permission audit

| Pattern | Roles | Assessment |
| --- | --- | --- |
| Edit denied globally, `projects/**` allowed | 15 operational roles | Prevents accidental edits to `kshatriya-foods/`, company rules and standards. However, `projects/**` is broader than "assigned project": isolation is enforced by prompt text, not by the permission engine. A misdirected agent could write into another client's folder. **Gap: per-project path scoping.** |
| Edit allowed only in `projects/simulated-ecommerce/reviews/**` | R01–R05 | Correct for reviews; prevents reviewers rewriting the design they judge. |
| Shell denied | Reviewers, BD, requirements, estimation, UI/UX, docs | Good for read-only/document roles. |
| Shell `ask` | Architect, engineers, QA, security engineer, performance, DevOps, maintenance | Sensible, but "ask" still permits any command once approved. No allow-list of safe commands. |
| Subagent spawning denied | All 20 | Prevents recursive orchestration and unreviewed delegation. |
| Step allowance 12–16 | All 20 | R03 proved a 14-step budget is too low for reading 6+ documents, analysing and writing. Tasks must be split or the allowance raised. |

**Additional gap:** permission rules protect the repository, not the wider machine. A shell-enabled agent could still read files outside the workspace if a human approves the command. The company's real control is human approval, not the permission file.

## 5. Behavioural observations

1. **Roles follow file-based context well.** R03 correctly found the role mandate, applied company rules, and produced a verdict with evidence, limitations and a residual-risk register.
2. **Independence is procedural, not guaranteed.** R03 was launched by the same orchestrator that produced the design. The wrapper prevents self-approval by an author-role, but the orchestrator selects prompts and can bias emphasis.
3. **Evidence integrity works when prompted.** R03 flagged missing cited files (`COUNCIL_REVIEW.md`, `FINAL_REPORT.md`, `AGENT_STATUS.md`, `PROJECT_MEMORY.md`) instead of accepting them. Two of those were created later in the same session; the review's annex is now partially stale but historically true.
4. **A step limit can silently prevent delivery.** R03 completed analysis but wrote nothing in pass 1. Without the second allowance, the audit would have looked "run" while producing no artifact. Any future "agent completed" claim must require an on-disk deliverable.
5. **Reviewers are harsh in the intended way.** R03 issued FAIL for release readiness despite a sound design direction, distinguishing "not designed" from "known exploitable". R04 independently issued FAIL for missing quality evidence. R02 and R05 independently found the same 30× payment-fee error, which is strong evidence that independent review adds real value. That is the correct posture.

## 6. Capability gaps ranked

| Rank | Gap | Impact | Fix |
| --- | --- | --- | --- |
| 1 | No approval enforcement in software | A human gate can be skipped and nothing detects it | Approval log with named approver, timestamp, artifact hash; CI/deploy checks the record |
| 2 | No per-project permission isolation | Cross-client write risk | One wrapper set per project or path-scoped permissions when supported |
| 3 | No scheduler/on-call | Maintenance and renewals are manual | External scheduler with read-only checks and human escalation |
| 4 | No shared memory/search | Each role re-reads files; context can drift | Curated project index + ADR/status files; semantic search only when volume justifies |
| 5 | No cost/usage tracking | Free tier can change; usage invisible | Log model/tool usage per task; budget alerts before paid adoption |
| 6 | Step limits truncate work | Silent non-delivery | Split tasks; require artifact existence check |
| 7 | No output quality benchmark | A role can sound right and be wrong | Golden-task evaluations with human-scored rubrics before client-facing use |
| 8 | No independent human review baked in | AI reviewing AI | Human specialist for security, legal, finance and final release |

## 7. What can and cannot be delegated today

| Safe to delegate (with review) | Not safe to delegate |
| --- | --- |
| Document drafting, audits of documents, test plans, checklists | Production deploys, DNS/SSL changes, paid resource creation |
| Code changes in an isolated repo with tests | Payment live mode, refunds, payouts, contract signing |
| Static analysis triage (human confirms) | Security certification or "safe to launch" judgments |
| Research over public sources | External messages, client commitments, price quotes |
| Test execution in approved environments | Access to real customer data or credentials |

## 8. Verdict

**CONFIGURED AND PARTIALLY EXERCISED — NOT OPERATIONAL.**

- The 20-role company is real as a configured orchestration layer.
- Five independent reviewers produced complete, evidence-based deliverables on the simulation.
- No operational role has been tested on a real task.
- No role is autonomous, and none should be treated as an employee replacement.
- The highest-value next step is not more roles; it is **approval enforcement, per-project isolation controlled by the runtime, and repeated supervised trials** of the roles that will touch client work.

## 9. Next tests (evidence required)

1. Requirements Analyst: produce a Phase 1 SRS for Kshatriya Foods from the questionnaire; human reviews for invented facts.
2. QA Engineer: run an actual test suite and report failures without trusting developer claims.
3. Architect + R01: design and independently challenge one real feature slice.
4. R02: review a real owner-approved price, not a simulation.
5. Documentation Agent: execute a handover checklist against a staging deployment.
6. Maintenance Agent: perform a read-only health check and escalate a simulated P1.

A role is marked **Tested** only when its artifact exists, its evidence is reproducible and a human has reviewed it.
