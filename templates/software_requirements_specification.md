# Software Requirements Specification (SRS) — Template

**Project:** [Client / Product] · **Version:** 0.1 · **Date:** [YYYY-MM-DD]
**Author:** Agent 02 · **Reviewers:** Architect, QA, Security · **Approvers:** [Client], [Owner]

## 1. Purpose and scope

- Business problem, product goal, expected outcome.
- In scope / out of scope (explicit).
- Assumptions and dependencies.

## 2. Business context

- Business model and revenue flow.
- Customers, geography, languages, devices.
- Seasonality and operating constraints.
- Success metrics.

## 3. Stakeholders and roles

| Role | Description | Key permissions | Signs off |
| --- | --- | --- | --- |
| Guest | ... | ... | No |
| Customer | ... | ... | No |
| Admin | ... | ... | Yes/No |

## 4. User journeys

| ID | Persona | Goal | Preconditions | Success |
| --- | --- | --- | --- | --- |
| UJ-01 | ... | ... | ... | ... |

## 5. Functional requirements

| ID | Requirement | Priority | Acceptance criteria (Given/When/Then) |
| --- | --- | --- | --- |
| FR-001 | ... | Must | Given ..., when ..., then ... |

## 6. Non-functional requirements

| ID | Category | Target | Measurement |
| --- | --- | --- | --- |
| NFR-001 | Performance | p95 < [x]ms at [load] | Load test |
| NFR-002 | Availability | [x]% monthly | Monitoring |
| NFR-003 | Accessibility | WCAG 2.2 AA | Audit |
| NFR-004 | Security | [standard] | Review/test |
| NFR-005 | Privacy | [retention] | Data audit |

## 7. Integrations

| Integration | Purpose | Direction | Auth | Owner | Failure mode |
| --- | --- | --- | --- | --- | --- |
| Payment | ... | ... | ... | ... | ... |

## 8. Data

- Entities and relationships (link data model).
- Personal data collected, purpose, retention, deletion.
- Compliance: DPDP Act 2023, PCI scope, GST, food labelling.

## 9. Constraints

- Budget, timeline, team, frozen systems, browser support, hosting region, language.

## 10. Exclusions

- Explicitly not included in this phase.

## 11. Open questions

| ID | Question | Owner | Due | Impact if unresolved |
| --- | --- | --- | --- | --- |

## 12. Risks

Link to the risk register. Include product, delivery, security, compliance and dependency risks.

## 13. Traceability

FR → design component → test case → release. Maintained in the RTM.

## 14. Approval

| Name | Role | Decision | Date |
| --- | --- | --- | --- |
| ... | Client | Approved / Rejected | ... |
| ... | Owner | Approved / Rejected | ... |

**Change control:** any change after baseline requires a written change request with effort, cost and timeline impact.
