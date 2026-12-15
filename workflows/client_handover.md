# Workflow — Client Handover

**Owner:** 14 Documentation & Handover Agent · **Approver:** Human Owner + Client

## Trigger

Production release accepted and stable; handover phase begins.

## Preconditions

- Release evidence pack complete.
- Documentation drafted and verified against the running system.
- Ownership register assembled (domain, DNS, hosting, repo, vendors, billing).
- Credential-transfer procedure approved by the human owner.
- Client acceptance criteria agreed.

## Steps

1. **Documentation audit** — user guide, admin guide, deployment/runbook, architecture, integrations, troubleshooting, support process.
2. **Verify every operational step** — run the runbook on a clean environment or staging; fix drift.
3. **Ownership review** — every asset has an owner, account email, renewal date and payer. Flag anything in the studio's name.
4. **Credential transfer** — via approved password manager/shared vault with least privilege; never email or paste secrets into docs.
5. **Billing and renewals** — document what recurs, how much (verified), who pays, when, and what happens on non-payment.
6. **Training** — walkthrough for admin staff; record questions; provide quick-reference guide.
7. **Support transition** — support hours, channels, severity definitions, escalation contacts, maintenance scope.
8. **Handover checklist** — signed item-by-item; exceptions documented with owner and date.
9. **Client acceptance** — client confirms the system and documentation meet the agreed scope.
10. **Warranty/support start** — record dates and boundaries; no unlimited free scope.

## Outputs

- Complete documentation pack (versioned, last-verified date).
- Ownership and renewal register.
- Training notes and quick reference.
- Handover checklist with signatures.
- Support/maintenance agreement reference.
- Known issues and roadmap.

## Rules

- No credential or ownership transfer without human approval and identity verification.
- No secrets in Markdown, screenshots, tickets or chat.
- Document limitations honestly; do not overstate security or scale.
- Do not mark handover complete because documents exist; verify the client can operate.

## Failure handling

- Asset registered to a third party/former developer → escalate; recovery may require provider support.
- Client unavailable for training → reschedule; handover incomplete.
- Credential missing → document and escalate; never guess.

## Definition of done

Checklist complete; credentials transferred securely; training delivered; client acceptance recorded; support ownership clear; documentation verified.
