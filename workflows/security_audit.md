# Workflow — Security Audit

**Owner:** 11 Application Security Engineer · **Independent auditor:** R03 Security Auditor

## Trigger

A release candidate exists, or a material security-relevant change is made (auth, payments, personal data, infrastructure).

## Preconditions

- Written authorisation and scope for any active testing.
- Architecture/data-flow diagrams and asset classification.
- Test environment and scoped accounts; no real customer data needed.
- Incident contacts and rules of engagement.

## Steps

1. **Threat model** — assets, actors, trust boundaries, entry points, abuse cases.
2. **Define scope** — in scope, out of scope, test window, prohibited actions.
3. **Configuration review** — headers, CORS, cookies, TLS, debug modes, error pages, directory exposure.
4. **AuthN review** — login, MFA (if required), password reset, session fixation, lockout, token expiry.
5. **AuthZ review** — role checks, object-level access, admin routes, tenant isolation; test with multiple accounts.
6. **Input/output review** — validation, encoding, file upload, SSRF, injection paths.
7. **Data protection** — classification, minimisation, encryption, retention, logs, backups.
8. **Secret scan** — repo, history, CI, logs, frontend bundles.
9. **Dependency scan** — known vulnerabilities, licences, unmaintained packages; assess exploitability.
10. **SAST** — run approved static analysis; triage findings manually.
11. **DAST** — run approved dynamic scans in scope; validate results.
12. **Infrastructure review** — least privilege, network exposure, CI permissions, environment separation.
13. **Backup/incident review** — restore access, ransomware exposure, notification path.
14. **Report and prioritise** — severity, evidence, impact, remediation, owner, deadline.
15. **Retest fixes** — independently verify; do not accept "fixed" without evidence.
16. **Independent audit** — R03 challenges scope, methodology and gaps.

## Severity and release

- Critical/High exploitable → block release.
- Medium → fix or owner-accepted risk with compensating control.
- Low → backlog with rationale.
- Any active compromise → stop, preserve evidence, owner + incident response.

## Outputs

- Threat model and test plan.
- Scan/triage results.
- Vulnerability report and retest log.
- Security release assessment with scope, date, tester and limitations.
- Residual-risk statement.

## Rules

- Only authorised testing; never attack third parties.
- Never access more data than needed for proof.
- Never claim "secure" or "unhackable".
- Automated scans alone never certify security.
- High-risk systems require independent human security review.

## Definition of done

Scope and limitations documented; findings triaged; critical/high resolved or release blocked; R03 verdict recorded; remediation retested.
