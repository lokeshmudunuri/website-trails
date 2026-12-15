# Company Knowledge Base

An AI-augmented software studio that can eventually serve paying clients — with explicit human control, evidence-based claims and isolated project workspaces.

This is **not** a claim that 20 autonomous employees are running. See `AGENT_STATUS.md` for the truth.

## Start here

| File | Purpose |
| --- | --- |
| `PROJECT_MEMORY.md` | Persistent state, decisions and next actions. Read first in every session. |
| `AGENT_STATUS.md` | Defined / configured / executable / tested / autonomous status for every role. |
| `COMPANY_OPERATING_MODEL.md` | Org chart, delivery lifecycle, gates, orchestration architecture, human roles. |
| `COMPANY_RULES.md` | Non-negotiable rules, approvals, evidence and red lines. |
| `../AGENTS.md` | Entry-point instructions for any AI session. |

## Map

```
company/                     operating model, rules, memory, status
agents/                      15 operational role specifications
  sales/                     business development, requirements, estimation
  architecture/              software architect, UI/UX designer
  engineering/               frontend, backend, database, integration
  quality_security/          QA, security, performance
  infrastructure/            DevOps & cloud
  operations/                documentation & handover, maintenance & support
reviewers/                   5 independent audit roles (not developers)
workflows/                   gated end-to-end delivery procedures
standards/                   security, coding, architecture, testing, documentation
templates/                   reusable client-safe document templates
audits/                      audits of this repo, agents, tools, security, finances, roadmap
projects/                    isolated client and simulation workspaces
  kshatriya-foods-storefront/ live client context and upgrade plan
  simulated-ecommerce/       Part 9 tabletop simulation and review council output
```

## Operating principles

1. **Human authority is real.** Production, money, contracts, external messages and irreversible data actions require a named human approval.
2. **Evidence over assertion.** A claim without a command, artefact or review is an opinion.
3. **Least privilege.** Agents get the minimum tools and data needed for the task.
4. **Client isolation.** One project = one folder. No credentials or private data in shared templates.
5. **Maintainability over cleverness.** Prefer boring, documented, replaceable technology.
6. **Cost honesty.** Every recurring cost is identified; prices are ranges with a "verify before quoting" marker, never invented quotes.
7. **Independent review.** No agent approves its own high-risk work. Reviewers may disagree with anyone.

## Quick start for a delivery

1. Create `projects/<client-slug>/` from the templates.
2. Run `workflows/client_onboarding.md` → `requirements_analysis.md` → `project_estimation.md`.
3. Get human approval on scope, quote and architecture.
4. Execute `software_development.md` → `quality_assurance.md` → `security_audit.md` → `performance_audit.md`.
5. Run the independent council (`reviewers/`) against the evidence pack.
6. Human release approval → `deployment.md` → `client_handover.md` → `maintenance.md`.
7. Append decisions to `PROJECT_MEMORY.md`.

## Current engagement

**Kshatriya Foods, Bhimavaram** — premium storefront upgrade. The owner-approved frontend is preserved unchanged in `kshatriya-foods/`. Current technical state and honest gaps: `audits/PROJECT_AUDIT.md`. Upgrade sequence: `projects/kshatriya-foods-storefront/UPGRADE_ROADMAP.md`.

## What this knowledge base is not

- Not a legal entity, contract, tax registration or insurance policy.
- Not a security certification.
- Not proof of production scale. The Part 9 simulation is a tabletop exercise, clearly labelled.
- Not a replacement for human accountability, on-call engineers, accountants or lawyers.
