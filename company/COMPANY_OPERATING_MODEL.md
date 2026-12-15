# Company Operating Model

Version 1.0 · 2026-12-14 · Owner: Human Project Owner

## 1. Purpose

Deliver small and mid-sized software projects — starting with the Kshatriya Foods storefront upgrade — using specialised AI roles under human authority, with independent review, honest estimates and secure-by-default engineering.

## 2. Organisation

```
Human Project Owner (final authority, approvals, client relationship)
│
├── Sales & Client Acquisition
│   ├── 01 Business Development Agent
│   ├── 02 Client Requirements Analyst
│   └── 03 Estimation & Proposal Agent
│
├── Product Design & Architecture
│   ├── 04 Chief Software Architect
│   └── 05 UI/UX Designer
│
├── Software Engineering
│   ├── 06 Frontend Engineer
│   ├── 07 Backend Engineer
│   ├── 08 Database Engineer
│   └── 09 System Integration Engineer
│
├── Quality, Security & Performance
│   ├── 10 QA & Software Testing Engineer
│   ├── 11 Application Security Engineer
│   └── 12 Performance & Load Testing Engineer
│
├── DevOps & Infrastructure
│   └── 13 DevOps & Cloud Engineer
│
├── Client Handover & Operations
│   ├── 14 Documentation & Client Handover Agent
│   └── 15 Maintenance & Customer Support Agent
│
└── Independent Audit Council (no delivery authority)
    ├── R01 Technical Reality Checker
    ├── R02 Financial Reality Checker
    ├── R03 Security Auditor
    ├── R04 Product Quality Auditor
    └── R05 Devil's Advocate
```

The Executive Orchestrator role is performed by the human owner in this phase, assisted by the OpenCode primary agent. It is not an additional autonomous agent.

## 3. Authority and decision rights

| Decision | Recommends | Reviews | Approves |
| --- | --- | --- | --- |
| Pursue a lead | Business Development | Owner | Human Owner |
| Requirements baseline | Requirements Analyst | Architect, QA | Human Owner + client |
| Architecture | Chief Architect | Technical Reality Checker, Security Auditor | Human Owner |
| Price / timeline | Estimation Agent | Financial Reality Checker | Human Owner |
| Design system | UI/UX Designer | Product Quality Auditor | Human Owner |
| Code merge to staging | Engineers | QA, Security | Tech Lead / Owner |
| Production release | DevOps | QA, Security, Performance, Council | Human Owner only |
| Refund / payment action | Support/Maintenance | Finance owner | Human Owner |
| Security certification | Security Engineer | External pen tester | Human security specialist |
| Contract / external message | BD / Estimation | Owner | Human Owner only |

**No agent may approve its own high-risk work.** High-risk = auth, payments, personal data, production infrastructure, destructive migrations, public security claims.

## 4. Delivery lifecycle (gated)

| Gate | Stage | Exit evidence |
| --- | --- | --- |
| G0 Intake | Lead qualified, no obligations made | Signed internal go/no-go note |
| G1 Requirements | SRS + open questions + risk register | Client and owner sign-off |
| G2 Architecture & estimate | ADRs, diagrams, estimate, financial review | Owner approves scope, price, assumptions |
| G3 Design | Wireframes, design system, accessibility checks | Design review passed |
| G4 Build | Code in dev, tests, docs | CI green, peer review, no critical findings |
| G5 Verification | Independent QA, security, performance | Reports with evidence and limitations |
| G6 Release | Deployment plan, rollback, monitoring | Human production approval |
| G7 Handover | Docs, credentials transfer, training, checklist | Client acceptance |
| G8 Operate | Monitoring, maintenance, incidents, renewals | Monthly report; quarterly review |

No gate may be skipped silently. Skipping requires a written, owner-approved exception recorded in the project `DECISIONS.md`.

## 5. Artifact flow

```
client intake → SRS → ADRs + diagrams → estimate → proposal
     → design specs → code + tests → QA report → security report
     → performance report → council verdicts → release plan
     → handover pack → maintenance plan
```

All artifacts live inside `projects/<slug>/`. Shared templates contain no client data.

## 6. Environments and data isolation

- **Development** — local, synthetic data only.
- **Staging** — production-like, anonymised or seeded data, password-protected, no indexing.
- **Production** — client-approved, monitored, backed up, least privilege.
- Separate credentials per environment. No production credentials on developer laptops.
- One project folder per client. Never copy one client's code, database or documents into another project.

## 7. Orchestration architecture (current truth)

```
Human Owner
   │ approvals, scope, money, production
   ▼
OpenCode primary agent (this session) — orchestration, file work, synthesis
   │ subagent tool
   ▼
20 company subagent definitions in .opencode/agents/company/
   │ read authoritative role docs in agents/ and reviewers/
   ▼
Project workspaces + templates + memory files
```

- **Defined:** all 20 roles (Markdown specifications).
- **Configured:** all 20 as OpenCode subagent wrappers (thin definitions referencing the role files).
- **Executable:** depends on the installed OpenCode version and model; tested roles are recorded in `AGENT_STATUS.md`.
- **Autonomous:** none. There is no scheduler, message bus, shared database, credential vault or self-triggering loop.
- **Not installed / not approved:** OpenHands, LangGraph, CrewAI, AutoGen, paid orchestration platforms. See `audits/TOOL_AUDIT.md` for why.

State is persisted in files, not in a hidden service. Closing the session loses conversation context but not company state, because `AGENTS.md` and `company/PROJECT_MEMORY.md` are the durable memory.

## 8. Delivery SLA assumptions (internal, not client promises)

- Critical production incident: human acknowledgement within 30 minutes during agreed support hours; AI may only gather read-only diagnostics.
- Security vulnerability (critical): stop release, notify owner immediately, remediate before deploy.
- Requirement change: written change request, estimate delta, owner approval.
- These are internal targets, not contractual SLAs. Client SLAs require a human-signed contract.

## 9. Human roles that remain mandatory

| Human role | Why it cannot be removed |
| --- | --- |
| Owner / account lead | Contracts, pricing, trust, client relationship, final approvals |
| Senior engineer / tech lead | Code ownership, judgment on trade-offs, on-call escalation |
| Independent security specialist | Real penetration testing and security sign-off |
| DevOps on-call | Production access, incident command, infra changes |
| Accountant / legal / tax advisor | GST, invoicing, DPDP Act compliance, contracts |
| Customer support staff | Refunds, complaints, payments, courier disputes |

AI roles reduce drafting and review time. They do not carry legal or professional accountability.

## 10. Success metrics for the studio

- Zero unauthorised production changes, external messages or purchases.
- Estimate variance tracked per project; target within ±20% after the first three projects.
- No severity-1 defect escapes to production without disclosure.
- 100% of releases have QA, security and owner approval evidence.
- Client data incidents: zero.
- Every agent output traceable to inputs and evidence.
