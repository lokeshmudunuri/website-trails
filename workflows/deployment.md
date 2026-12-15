# Workflow — Deployment

**Owner:** 13 DevOps & Cloud Engineer · **Approver:** Human Project Owner (production only)

## Trigger

Release candidate passed QA, security and performance gates; council conditions resolved or accepted.

## Preconditions

- Human production approval recorded (who, what, when).
- Build artifact identified and immutable.
- Rollback plan and tested backup for data changes.
- Monitoring/alerts active; on-call contact named.
- Change window agreed with the client if customer-facing.
- DNS/SSL changes separately approved.

## Steps

1. **Pre-deploy checklist** — CI green, tests passed, secrets present in the environment (not repo), config diff reviewed, dependencies pinned.
2. **Backup** — database/config backup completed; restore path verified; record timestamp.
3. **Migration dry-run** — run on a copy/staging; measure locking/time; prepare forward-fix.
4. **Deploy to staging first** — same artifact, same config shape; smoke test.
5. **Production deploy** — use the documented pipeline; no manual edits on the server. Record start time and operator.
6. **Smoke tests** — health, homepage, search, cart, checkout sandbox, admin login, key APIs.
7. **Observe** — error rate, latency, logs, queues, payment callbacks for the agreed window.
8. **Verify data** — no duplicate orders, correct stock, correct totals, emails/notifications.
9. **Communicate** — internal release note; client note if approved.
10. **Close or roll back** — if SLO breach or critical error, execute rollback and notify.
11. **Post-deploy record** — version, time, changes, evidence, incidents, follow-ups.

## Rollback

- Application: redeploy previous immutable artifact.
- Database: prefer forward-fix; restore only with owner approval and data-loss assessment.
- DNS/SSL: revert record/certificate; allow TTL.
- Feature flags: disable the risky capability first.
- Never delete logs or evidence during rollback.

## Prohibited without explicit approval

- Production deploy or restart.
- DNS, domain, SSL or email-record changes.
- Paid resource creation/resizing.
- Account ownership or billing changes.
- Destructive migration or data deletion.

## Outputs

- Deployment record and evidence.
- Updated runbook and environment inventory.
- Monitoring confirmation.
- Release note and known issues.
- Rollback test/result if used.

## Definition of done

Production verified by smoke tests and monitoring; approval recorded; rollback available; documentation updated; no unexplained errors; client informed if required.
