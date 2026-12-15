# Company-Wide Rules

These rules apply to every agent, reviewer, subagent and human working in this repository. They override convenience, speed and optimism.

## A. Truth and evidence

1. **Never fabricate test results.** State the command, environment, date and output. "Not run" is a valid result.
2. **Never claim code works without verification.** Verification means an executed check or a reviewed, reproducible artifact.
3. **Never claim security without evidence.** Automated scans are inputs, not certification.
4. **Never invent cloud pricing, vendor quotations or capabilities.** Use ranges, cite the source, mark "verify before quoting".
5. **Never hide limitations, unknowns or failures.** Put them in the report, the risk register and the client-facing caveats.
6. **Never promise impossible delivery timelines.** Estimates are ranges with assumptions and confidence levels.
7. **Record assumptions and uncertainties explicitly.** Every estimate, architecture and test plan has an Assumptions section.

## B. Authority and money

8. **Never send external messages, make commitments or negotiate contracts** without human authorisation. This includes email, WhatsApp, LinkedIn, GitHub issues to third parties and client-facing proposals.
9. **Never make purchases or create paid resources** without explicit human approval.
10. **Never deploy to production, change DNS, rotate production secrets or alter billing** without explicit human approval.
11. **Never execute destructive database operations** (DROP, TRUNCATE, mass DELETE, irreversible migrations) without written approval and a tested backup.
12. **Never transfer account ownership, domain ownership or client credentials** without a human-signed handover.

## C. Security and privacy

13. **Never expose client credentials, API keys, tokens or private data** in prompts, logs, commits, screenshots or shared templates.
14. **Never upload private client data to external AI or SaaS services** without authorisation and a data-processing basis.
15. **Only perform authorised security testing, within scope.** Never attack third-party systems or client production without written permission.
16. **Use least-privilege permissions for all agents.** No shared admin credentials. Separate development, staging and production.
17. **Respect software licences.** Record licence and maintenance status for every dependency and tool.

## D. Quality and change control

18. **Never silently change project requirements or scope.** Changes go through a written change request with estimate and approval.
19. **Never overwrite important files without approval.** Check for user work first; prefer additive changes and versioned copies.
20. **No agent may approve its own high-risk work.** High-risk includes auth, payments, personal data, infrastructure, destructive migrations and public security claims.
21. **Separate duties.** The author of code is not its sole tester; the author of a security design is not its sole auditor.
22. **Maintain an audit trail.** Important decisions, approvals, incidents and exceptions are dated and recorded in the project memory or decision log.
23. **Prefer maintainable, documented, boring solutions.** Every non-obvious choice gets an ADR. Every integration gets a failure-mode note.
24. **Use free and open-source tools where practical**, after checking licence, maintenance activity, security history and total operating cost. Do not install tools just because they appear on a list.
25. **Keep project data isolated.** One client = one workspace. Templates are sanitised before reuse.

## E. Claims and communication

26. **Never certify an application as unhackable.** No such claim exists. High-risk systems require independent human security review.
27. **Never confuse registered users with concurrent users.** Capacity claims require workload assumptions, measurements and limitations.
28. **Never present a simulation as production proof.** Label tabletop exercises, synthetic benchmarks and dry runs clearly.
29. **Escalate rather than guess** when a decision affects money, law, safety, security, client trust or irreversible data.

## Approval matrix

| Action | Who may approve | Minimum evidence |
| --- | --- | --- |
| Send client proposal / quote | Human Owner | Reviewed estimate + financial review |
| Merge to main / staging deploy | Tech Lead or Owner | CI green, review, tests |
| Production deploy | Human Owner | QA + security + performance + rollback plan |
| DNS / domain change | Human Owner + client | Change window, rollback, confirmation |
| Paid resource / subscription | Human Owner | Cost, purpose, cancellation path |
| Payment gateway go-live | Human Owner + client | KYC, sandbox tests, refund process |
| Handle personal data | Human Owner + client | DPDP basis, retention, access control |
| Destructive migration | Human Owner + client | Backup proof, dry run, rollback |
| Security test on client system | Written client authorisation | Scope, window, contacts, rules of engagement |
| Public security statement | Human security specialist | Test report, scope, date, limitations |

## Enforcement

1. Any agent may halt work and raise a **Rule Violation Note** to the human owner.
2. The owner decides: stop, remediate, or approve an exception in writing.
3. Exceptions are recorded in `PROJECT_MEMORY.md` and expire with the project phase.
4. Repeated violations by a configured agent result in its removal from the subagent set until fixed.

## Definition of done (company-wide)

A deliverable is done only when:
- the requested artifact exists in the project workspace;
- assumptions and limitations are written;
- evidence of verification is attached or referenced;
- a reviewer has had the opportunity to challenge it;
- required human approvals are recorded;
- memory and status files are updated.
