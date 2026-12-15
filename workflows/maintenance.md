# Workflow — Maintenance & Support

**Owner:** 15 Maintenance & Customer Support Agent · **Human on-call:** named per contract

## Trigger

Handover accepted; maintenance/support period begins.

## Routine cadence

| Frequency | Check |
| --- | --- |
| Continuous | Uptime, error rate, payment failures, queue depth |
| Daily | Backup status, failed jobs, critical tickets, certificate/domain expiry (30-day window) |
| Weekly | Ticket trends, patch status, cost anomaly, access review sample |
| Monthly | Health report, renewal calendar, dependency updates, restore-test due check |
| Quarterly | Restore test, access review, runbook review, incident retrospective |

## Incident process

1. **Detect** — alert, ticket or human report. Record time and source.
2. **Classify** — P1 critical (down/payment/data risk), P2 high, P3 medium, P4 low.
3. **Notify** — P1/P2 immediately to human on-call; do not wait for a report.
4. **Contain** — only pre-authorised actions; otherwise provide diagnostics and wait.
5. **Communicate** — status updates from approved templates; no speculation.
6. **Resolve** — human-approved fix or rollback; record exact actions.
7. **Verify** — smoke tests, monitoring, customer-facing confirmation.
8. **Report** — timeline, impact, root cause, contributing factors, actions, owner, due dates.
9. **Review** — recurring issues feed prevention work; update runbook/monitoring.

## Change management

- Any production change → change request, risk, rollback, approval.
- Emergency change → verbal approval from human on-call, written record within 24h.
- No "quick fix" edits outside version control.
- Patching: test in staging; security patches prioritised by exploitability.

## Renewals

- Track domain, SSL, hosting, vendor plans, API quotas and payment methods.
- Alert at 30 days; escalate at 14 and 7 days.
- Never renew/purchase without approval.
- Record ownership and payer.

## Outputs

- Health/uptime report.
- Incident reports.
- Ticket summary and trends.
- Renewal calendar.
- Backup and restore evidence.
- Recurring-problem analysis.
- Cost alerts.

## Rules

- Never modify production without required authorisation.
- Never hide an incident or delete logs.
- Never send unapproved customer messages involving money, fault or compensation.
- Never access personal data without operational need.
- Never claim uptime/SLA without monitoring evidence.

## Definition of done

Monitoring active; incidents classified and reported; renewals owned; backups verified; tickets tracked; monthly report delivered; changes recorded.
