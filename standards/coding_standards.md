# Coding Standards

Version 1.0 · Default stack: Node.js 20+, vanilla frontend or approved framework, PostgreSQL when persistence is needed.

## 1. General

- Solve the requirement with the smallest maintainable change.
- Prefer clarity over cleverness; name things for what they mean.
- No dead code, commented-out blocks or mystery TODOs. File a ticket instead.
- Every non-obvious decision gets a comment or ADR explaining **why**.
- Keep functions small and single-purpose; avoid deep nesting.
- Fail loudly in development, gracefully in production.
- Never silently swallow errors.

## 2. JavaScript / Node

- `"use strict"` or ESM; no implicit globals.
- `const` by default, `let` when reassigned, never `var`.
- Async/await over raw promise chains; handle rejections.
- Validate all external input at the boundary; never trust request bodies.
- Use `crypto.randomUUID()` / `crypto.randomInt()` for identifiers and tokens — not `Math.random()`.
- Avoid blocking the event loop; stream or chunk large work.
- Zero-dependency is a feature: justify every new package (purpose, size, licence, maintenance, security).
- Pin dependency versions; commit the lockfile.
- `npm run check` (syntax), tests and lint must pass before merge.

## 3. Naming and structure

- Files: `kebab-case.js`; variables/functions: `camelCase`; classes: `PascalCase`; constants: `UPPER_SNAKE`.
- Routes: plural nouns (`/api/orders`), HTTP verbs for actions.
- Database: `snake_case`, plural tables, explicit foreign keys.
- One module = one responsibility; avoid circular imports.
- Configuration via environment variables, validated at startup.

## 4. Errors and validation

- Distinguish expected user errors (4xx) from system faults (5xx).
- Error payloads: stable shape `{ ok: false, error, code? }`; no stack traces.
- Validate: required, type, length, range, enum, format; reject unknown fields where practical.
- Use idempotency keys or natural constraints for retryable writes.
- Transactions for multi-step invariants (stock + order + payment record).

## 5. Security in code

- Never concatenate SQL; use parameters.
- Escape output by context; avoid `innerHTML` with untrusted data.
- No secrets, tokens or personal data in code, tests, fixtures, logs or comments.
- Authorise on the server for every object access.
- Use prepared statements, safe URL handling and allow-lists.

## 6. Frontend

- Semantic HTML first; ARIA only when necessary.
- Keyboard operable; visible focus; 44×44px touch targets.
- Respect `prefers-reduced-motion`.
- Progressive enhancement; usable without JS where practical.
- No layout shift from un-sized media; optimise images (WebP/AVIF, responsive sizes).
- The owner-approved Kshatriya Foods frontend is frozen; propose changes separately.

## 7. Git and review

- Small commits with imperative messages: `fix: validate pincode on checkout`.
- One logical change per PR; describe what, why, risk and rollback.
- No secrets, build artifacts or `node_modules` committed.
- At least one reviewer for normal changes; two for auth/payment/destructive changes.
- Do not force-push shared branches; do not rewrite others' history.

## 8. Comments and docs

- Explain intent and constraints, not syntax.
- Public functions/modules: short purpose + inputs/outputs.
- Update README and API docs in the same change.
- Record known limitations next to the code or in the project docs.

## 9. Definition of done for code

Builds; checks pass; tests added/updated; reviewed; no new critical security finding; docs updated; rollback considered; no unexplained warnings.
