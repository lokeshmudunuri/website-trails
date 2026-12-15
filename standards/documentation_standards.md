# Documentation Standards

Version 1.0 · Structure follows Diataxis: tutorial, how-to, reference, explanation.

## 1. Rules

- Write for the reader's task, not the author's org chart.
- Verify steps against the running system; mark anything unverified.
- Date and version every operational document.
- No secrets, tokens, personal data or internal-only commentary in client docs.
- Link to the source of truth (ADR, SRS, runbook) instead of duplicating.
- Keep one canonical document per topic; delete or redirect stale copies.
- Use plain language; define jargon on first use.

## 2. Required project documents

| Document | Audience | Must contain |
| --- | --- | --- |
| `README.md` | Developers | Purpose, run commands, env vars, structure, tests, known limits |
| `SRS.md` | Client + team | Scope, FR/NFR, roles, integrations, exclusions, acceptance |
| `ARCHITECTURE.md` | Engineers + reviewers | Context, containers, data flow, failure modes, ADR index |
| `API.md` / OpenAPI | Integrators | Auth, endpoints, errors, examples, rate limits |
| `RUNBOOK.md` | Operations | Deploy, rollback, backup/restore, alerts, contacts |
| `SECURITY.md` | Team | Threat model, controls, reporting path, known gaps |
| `TEST_REPORT.md` | Owner + client | Build, environment, results, defects, residual risk |
| `HANDOVER.md` | Client | Ownership, renewals, support, credentials process |
| `CHANGELOG.md` | All | Dated user-visible changes |
| `DECISIONS.md` / ADRs | All | Context, options, decision, consequences |

## 3. README minimum

Project name and one-line purpose; prerequisites; install/run; environment variables (names only); test/build commands; folder map; data/storage notes; deployment pointer; licence/ownership; known limitations.

## 4. ADR format

Title, status, date, context, options considered, decision, consequences (positive/negative), follow-ups. One decision per ADR. Supersede rather than rewrite history.

## 5. API documentation

Auth requirements per endpoint; request/response schema; error codes and meanings; idempotency; pagination; rate limits; webhook signature verification; example curl. Keep in sync with code; version breaking changes.

## 6. Runbooks

Trigger, preconditions, step-by-step commands, expected output, rollback, escalation contacts, evidence to capture. Test the runbook; a runbook that has never been executed is a draft.

## 7. Handover documents

Ownership register (asset, account email, owner, renewal date, payer), support process, severity definitions, credential-transfer procedure, training notes, known issues. No secret values — only vault references.

## 8. Writing style

- Active voice, short sentences, numbered steps for procedures.
- Consistent product terminology; match the client's terms where clearer.
- Screenshots: current, cropped, redacted, alt text.
- Tables for parameters, costs and roles.
- Callouts for warnings, destructive actions and approvals.

## 9. Maintenance

- Update docs in the same change as the behaviour.
- Quarterly doc review; mark stale sections immediately.
- Documentation drift is a defect, not cosmetic debt.
- Documentation Agent audits against the running system before handover and after major releases.
