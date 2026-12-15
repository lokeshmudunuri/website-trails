# Security Audit Report — Template

**Project:** [name] · **Audit ID:** SEC-[YYYY]-[NN] · **Date:** [date]
**Tester:** Agent 11 · **Independent reviewer:** R03 · **Scope authorised by:** [name, date]
**Environment:** Dev / Staging / Production-read-only · **Build/commit:** [id]

> Automated scans are inputs. This report is not a certification. High-risk systems require independent human review.

## 1. Scope and limitations

- In scope: ...
- Out of scope: ...
- Testing window: ...
- Constraints (no production exploitation, no real customer data, etc.).
- What could not be tested and why.

## 2. System overview

- Architecture and trust boundaries (link diagram).
- Data classification and flows.
- Auth model and roles.
- External dependencies.

## 3. Methodology

- Threat model / abuse cases.
- Manual review areas.
- Tools and versions (SAST/DAST/dependency/secret).
- Manual verification of scanner findings.

## 4. Findings summary

| Severity | Count | Fixed | Accepted | Open |
| --- | --- | --- | --- | --- |
| Critical | | | | |
| High | | | | |
| Medium | | | | |
| Low | | | | |

## 5. Findings

### SEC-001 — [Title]

- **Severity:** Critical / High / Medium / Low (CVSS or rationale)
- **Area:** Auth / AuthZ / Data / Config / Dependency / Secrets
- **Evidence:** request/response, file:line, screenshot, scan ID
- **Impact:** what an attacker could do, preconditions
- **Affected versions:** ...
- **Remediation:** concrete fix
- **Owner / deadline:** ...
- **Retest:** date, result, evidence

## 6. Controls reviewed

| Control area | Status | Notes |
| --- | --- | --- |
| Authentication | ... | ... |
| Authorisation/IDOR | ... | ... |
| Session management | ... | ... |
| Input/output | ... | ... |
| Secrets | ... | ... |
| Dependencies | ... | ... |
| Encryption/TLS | ... | ... |
| Headers/CORS | ... | ... |
| Infrastructure/IAM | ... | ... |
| Backups | ... | ... |
| Incident response | ... | ... |

## 7. Release assessment

- Verdict: PASS / CONDITIONAL / FAIL
- Blocking issues: ...
- Residual risk: ...
- Required human review: ...
- Conditions and expiry: ...

## 8. Evidence index

- Scan outputs, logs, screenshots, retest records, authorisation.

## 9. Sign-off

| Role | Name | Date | Verdict |
| --- | --- | --- | --- |
| Security Engineer | ... | ... | ... |
| Independent Auditor (R03) | ... | ... | ... |
| Human security specialist (if required) | ... | ... | ... |
