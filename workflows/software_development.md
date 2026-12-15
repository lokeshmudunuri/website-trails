# Workflow — Software Development

**Owner:** 04 Chief Architect / Human Tech Lead · **Implementers:** Agents 06–09 · **Verifier:** Agent 10

## Trigger

G2 approved: requirements, architecture and estimate accepted.

## Preconditions

- Approved SRS, ADRs, API/data contracts and design specs.
- Isolated project workspace and repository/branch strategy.
- Dev/staging environments; no production credentials.
- Definition of done and review rules agreed.

## Steps

1. **Set up the workspace** — branch, environment variables template (`.env.example`, no secrets), run instructions.
2. **Implement in thin vertical slices** — one user-visible capability at a time, including tests and docs.
3. **Follow standards** — `standards/coding_standards.md`, `architecture_standards.md`, `security_standards.md`.
4. **Write tests with the code** — unit for logic, integration for contracts, E2E for critical journeys.
5. **Self-check** — build, lint/type, tests, accessibility smoke, secret scan; record commands.
6. **Peer/architect review** — diff review for correctness, scope, coupling, security, operability.
7. **Integrate to staging** — CI must pass; migrations dry-run; feature flags if risk warrants.
8. **Update documentation** — component notes, API docs, ADRs, runbook deltas.
9. **File issues for known gaps** — never hide with TODOs only.
10. **Hand to QA** — build ID, change summary, test notes, known limitations.

## Review checklist

- Behaviour matches acceptance criteria; edge/failure states handled.
- Server enforces authorisation and pricing; client is not trusted.
- Inputs validated; outputs encoded; errors do not leak internals.
- No secrets, personal data or debug backdoors committed.
- Dependencies justified, licensed and minimal.
- Migrations reversible/tested; no destructive default.
- Logs/metrics are useful and privacy-safe.
- Rollback is possible.

## Issue loop

Defect found → documented issue (severity, steps, evidence) → responsible engineer fixes → adds regression test → QA independently verifies → close with evidence. S1/S2 blocks release.

## Failure handling

- Build red → fix before merge; no bypassing checks.
- Architecture drift → Architect review; ADR update if accepted.
- Dependency risk → Security review; prefer removal.
- Scope creep → change request, not silent work.

## Definition of done

Acceptance criteria met; tests executed and reported; review approved; docs updated; no S1/S2 open; staging deploy verified; QA has the evidence pack.
