# Architecture Standards

Version 1.0

## 1. Default posture

- **Modular monolith first.** Split services only for a measured, documented constraint (independent scaling, team ownership, regulatory isolation).
- Boring, well-supported technology over novelty.
- Managed services are acceptable when total cost, lock-in and exit path are documented.
- Every component must have an owner, a failure mode and an operational cost.

## 2. Requirements and evidence

- Architecture maps to every in-scope FR/NFR; no orphan components.
- Capacity claims state workload assumptions and a test plan.
- Registered users are not concurrent users; concurrent users are not requests/second.
- Reliability claims name the failure model, redundancy and recovery objective.
- Third-party capabilities are verified from current documentation, not memory.

## 3. Reference architecture (e-commerce)

```
CDN / WAF
  → stateless app (Node/Next) behind load balancer
  → PostgreSQL (primary + backups; read replica when measured)
  → Redis (sessions/rate limits/cache) only when needed
  → object storage + image optimisation
  → queue/worker for email, webhooks, exports
  → payment gateway (hosted checkout) + verified webhooks
  → observability (logs, metrics, traces, uptime)
```

Start smaller if the workload supports it. Do not add Redis, queues or microservices without a measured reason.

## 4. Data

- One source of truth per entity; explicit ownership.
- Foreign keys and constraints in the database, not only in application code.
- Money stored as integer paise (or decimal), never floats.
- Timestamps in UTC; display in the user's timezone.
- Soft delete only with a retention policy; hard delete for legal erasure requests.
- Migrations are versioned, reviewed, reversible or forward-fixable, and tested on a copy.
- Backups are encrypted and restore-tested; an untested backup is a hypothesis.

## 5. APIs

- Version breaking changes (`/api/v1`); additive changes preferred.
- Consistent envelope, error codes, pagination and idempotency for writes.
- AuthN/AuthZ documented per route; rate limits on public and auth endpoints.
- OpenAPI (or equivalent) maintained with the code.
- Webhooks: signature verification, replay protection, idempotent handlers.

## 6. Frontend

- The approved Kshatriya Foods frontend is the design baseline; changes require explicit approval.
- Performance budget defined before build (LCP, CLS, INP).
- Accessibility WCAG 2.2 AA is the default target.
- No client-side secrets; no trust in client totals or roles.

## 7. Operations

- Dev/staging/production separated; infrastructure as code where practical.
- Health endpoints, structured logs, metrics and alerts from day one.
- Rollback plan for every deploy; feature flags for risky changes.
- Single points of failure identified and accepted explicitly, not accidentally.
- Cost monitoring: budget alerts and a monthly review.

## 8. Decisions

Every material decision gets an ADR:

```
ADR-NNNN: Title
Status: proposed | accepted | superseded
Context: forces and constraints
Options: at least two, with trade-offs
Decision: chosen option
Consequences: benefits, costs, risks, follow-ups
```

Diagrams: system context, containers, key data flows, deployment. Keep them current or mark them stale.

## 9. Build vs buy

Evaluate: requirement fit, licence, security history, maintenance activity, data location, cost at 10×, exit/export path, support. Never adopt a tool because it is popular or on a list.

## 10. Review

R01 Technical Reality Checker reviews architecture before G2 and before release. R03 reviews trust boundaries and data flows. No architect approves their own high-risk design.
