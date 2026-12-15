# Workflow — Client Onboarding

**Owner:** 14 Documentation & Handover Agent · **Approver:** Human Project Owner

## Trigger

A qualified lead (Agent 01) receives human go-ahead to explore an engagement.

## Preconditions

- No contract, NDA or external commitment has been made by an AI agent.
- The owner has approved the time/effort to pursue the lead.
- The client has a named human contact.

## Steps

1. **Qualify the opportunity** — problem, decision maker, budget signal, timeline, fit with our capabilities. Record source links.
2. **Issue/agree NDA and engagement terms** — human owner only. Never let an agent accept terms.
3. **Create an isolated workspace** — `projects/<client-slug>/` with `README.md`, `DECISIONS.md`, `STATUS.md`, `ACCESS_REGISTER.md`.
4. **Send the client questionnaire** (`templates/client_questionnaire.md`) — human-approved message.
5. **Hold a kickoff call** — agenda: business model, goals, users, current systems, constraints, approvals, communication channels.
6. **Map stakeholders and roles** — who signs off, who supplies content, who operates the system, who pays.
7. **Record access and data rules** — what we may access, where credentials live (password manager), retention, deletion.
8. **Capture baseline facts** — current site, traffic claims, catalogue size, order volume, tools, vendors, renewal dates.
9. **Identify red flags** — illegal requests, data misuse, unrealistic timeline, payment risk, third-party ownership problems.
10. **Produce the onboarding brief** — scope hypothesis, unknowns, risks, next step to requirements.

## Outputs

- Project workspace and onboarding brief.
- Completed questionnaire (or gaps listed).
- Stakeholder/role map and communication plan.
- Access register (references only, never secret values).
- Initial risk and assumption list.
- Signed engagement evidence (owner-controlled).

## Approval gates

- Any contract, NDA, deposit, data-processing agreement: human owner.
- Access to client production systems: written client authorisation.
- Handling personal data: documented basis and minimisation.

## Failure handling

- Client cannot name a decision maker → pause; do not build on a maybe.
- Client refuses data/ownership clarity → record risk; do not proceed to production design.
- Suspicious or illegal request → stop, owner + legal guidance.

## Definition of done

Workspace exists, client contact confirmed, engagement authorised, questionnaire gaps explicit, next requirements session booked, no secrets stored in project files.
