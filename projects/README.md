# Project Workspaces

One folder per engagement. This is the isolation boundary for code, documents, data and decisions.

## Index

| Folder | Client | Status | Notes |
| --- | --- | --- | --- |
| `kshatriya-foods-storefront/` | Kshatriya Foods, Bhimavaram | Discovery / audit | Approved frontend frozen; upgrade roadmap |
| `simulated-ecommerce/` | Hypothetical simulation | Tabletop complete; council FAIL for release | Not a real client; paid discovery only, no production artifacts |

## Rules

1. **Never mix clients.** No copying code, credentials, databases, customer records or private documents between folders.
2. **No secrets.** Store credentials in an approved password manager; project files hold references only.
3. **One source of truth.** Each project has `README.md`, `DECISIONS.md` and `STATUS.md`; major artifacts live here.
4. **Evidence, not claims.** Test reports name build, environment, commands and results.
5. **Templates are sanitised.** Remove all client data before reusing a document.
6. **Retention.** Define retention/deletion at onboarding; never keep data "just in case".
7. **Approval record.** Production, spend, external messages and credential changes are recorded with approver and date.

## Recommended project skeleton

```
projects/<client-slug>/
  README.md            # context, contacts (no secrets), scope, status
  DECISIONS.md         # dated decisions and approvals
  STATUS.md            # current phase, blockers, next action
  ACCESS_REGISTER.md   # asset/account owner + vault reference, no values
  01-discovery/        # questionnaire, notes, current-state audit
  02-requirements/     # SRS, stories, RTM, risks
  03-architecture/     # ADRs, diagrams, data model
  04-design/           # journeys, specs, tokens
  05-build/            # implementation notes/links; code lives in its repo
  06-verification/     # QA, security, performance reports
  07-release/          # deployment/rollback records
  08-handover/         # manuals, ownership, training, checklist
  09-support/          # runbooks, incidents, renewals
  reviews/             # independent council findings
```

Do not create empty folders just to match the skeleton. Add them when there is real content.

## Current engagement

**Kshatriya Foods:** see `kshatriya-foods-storefront/README.md`. The existing storefront in `../kshatriya-foods/` is the approved frontend and remains unchanged.
