# Security Standards

Version 1.0 · Applies to every project, agent and environment.

## 1. Principles

- Least privilege, deny by default, defence in depth, secure defaults.
- Never trust the client for price, role, stock or total.
- Minimise data: collect only what the business needs.
- Secrets never live in code, prompts, screenshots, docs or logs.
- Security is verified by tests and independent review, not by intent.

## 2. Authentication

- Use a maintained library or provider; never custom crypto.
- Password hashing: Argon2id or bcrypt (cost reviewed); no MD5/SHA-1.
- Enforce strong session/token expiry, rotation and revocation.
- Password reset tokens: single-use, short-lived, hashed at rest.
- MFA required for admin and production access where supported.
- Rate-limit login, reset and OTP endpoints; generic error messages.
- Session cookies: `HttpOnly`, `Secure`, `SameSite=Lax/Strict`, scoped path/domain.

## 3. Authorisation

- Server-side checks on every protected route and object.
- Test object-level access with two different users (IDOR).
- Roles are coarse; permissions/ownership are explicit.
- Admin routes separate and audited; no "hidden UI" security.
- Tenant/project isolation enforced in queries, not only in controllers.

## 4. Input and output

- Validate type, length, range, format and allowed values at the boundary.
- Parameterised queries only; no string-built SQL.
- Encode output by context; sanitise rich text with an allow-list.
- File uploads: type/size limits, generated names, out-of-web-root storage, malware scan where available.
- SSRF protection for user-supplied URLs; allow-list schemes/hosts.
- Return generic server errors; log details internally with a correlation ID.

## 5. Secrets and configuration

- `.env` locally, environment/secret manager in deployed environments.
- `.env.example` documents keys without values.
- Separate secrets per environment; rotate on staff change or suspicion.
- Scan commits and history for secrets; if leaked, rotate first, then clean history.
- No production secrets on laptops or in CI logs.

## 6. Data protection (India DPDP Act 2023 context)

- Classify data: public, internal, personal, sensitive.
- Document purpose, basis, retention and deletion for personal data.
- Encrypt in transit (TLS 1.2+) and at rest for personal data.
- Access is role-based and logged; exports are exceptional and approved.
- Breach notification path defined with the client; do not conceal.
- Client owns their data; the studio processes only as authorised.

## 7. Payments

- Prefer hosted checkout/redirect to minimise PCI scope.
- Never store card numbers, CVV or full track data.
- Verify amounts server-side; never trust client totals.
- Verify webhook signatures; make processing idempotent; reconcile daily.
- Refunds and payouts require human approval.

## 8. HTTP and infrastructure

- Security headers: CSP (tested), HSTS, `X-Content-Type-Options`, `Referrer-Policy`, frame-ancestors/`X-Frame-Options`.
- CORS allow-list; no `*` with credentials.
- TLS everywhere; auto-renew certificates; monitor expiry.
- Debug mode off in production; directory listing off; stack traces hidden.
- Separate dev/staging/production accounts and databases.
- Backups encrypted, access-controlled and restore-tested.

## 9. Logging and monitoring

- Log auth events, admin actions, payment state changes and errors.
- Never log passwords, tokens, full card data, or unnecessary personal data.
- Centralise logs with retention; protect integrity.
- Alert on auth anomalies, payment failure spikes and backup failure.

## 10. Security testing

- SAST, dependency scan and secret scan in CI (tools approved per project).
- DAST and manual verification for release candidates.
- OWASP ASVS 5.0 / Top 10 as reference checklists, not certificates.
- Active testing only with written authorisation and scope.
- High-risk systems require an independent human penetration test.

## 11. Claims

Never say "unhackable", "fully secure", "PCI compliant" (unless certified) or "no vulnerabilities". State scope, date, method and limitations.
