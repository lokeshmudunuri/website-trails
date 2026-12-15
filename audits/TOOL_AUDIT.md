# Tool & Technology Audit

**Date:** 2026-12-14 · **Auditor:** OpenCode primary agent · **Rule:** candidates, not mandates. Nothing was installed during this audit.

## 1. Environment observed

| Tool | Status | Notes |
| --- | --- | --- |
| Node.js | Installed (v26.13.0 observed) | App declares Node ≥20; v26 is current here |
| npm | Installed (11.20.0) | No runtime dependencies in the project |
| Python | Installed (3.14) | Used by security tooling; not an app dependency |
| Git | Installed | Repo root is the user home directory — **no isolated project repo yet** |
| VS Code | Installed | Editor |
| Semgrep | Installed | Local SAST available; rules not downloaded/run |
| Trivy | Installed | Local SCA/config scanning; DB not downloaded/run |
| Docker | **Not found** | Container parity unavailable without install |
| Terraform | **Not found** | — |
| Gitleaks / ZAP / Playwright / GitHub CLI | **Not found** | — |
| OpenCode | Running | Current orchestration harness; 20 subagents configured |
| Antigravity | Present on machine | Not the current harness; capabilities not evaluated |

No cloud account, paid API, CI minutes or hosted service was created.

## 2. Evaluation matrix

Legend: **Adopt now** = use in current work; **Adopt Phase 1** = install with approval when build starts; **Trial** = limited pilot; **Defer** = revisit on a trigger; **Reject** = not justified now.

### Orchestration

| Tool | Fit | Licence/security | Maintenance | Cost/resources | Decision |
| --- | --- | --- | --- | --- | --- |
| **OpenCode** | Native to this environment; subagents, permissions, file workflows | Open source (verify version/licence); model data leaves machine to provider — policy needed | Active | Free app; model usage depends on provider | **Adopt now** |
| OpenHands | Full agent platform; needs Docker/sandbox |
 MIT (verify) | Active | Heavy RAM/containers; duplicate of OpenCode | **Defer** |
| LangGraph | Stateful graphs, human-in-loop | MIT | Active | Library + build effort; needs Python/JS service | **Defer** until a measured multi-step state machine is needed |
| CrewAI | Role-based crews | MIT (verify) | Active | Python; duplicates Markdown roles; less control | **Defer** |
| AutoGen | Research multi-agent conversations | MIT (verify) | Active | Experimental patterns; not production ops | **Defer** |
| Antigravity | Existing machine capability | Proprietary | Vendor-managed | Unknown integration; avoid coupling | **Defer** |
| Paid orchestration SaaS | Managed agents | Varies | Varies | Recurring fee + data processing | **Reject** without owner approval |

**Conclusion:** Do not add an orchestration framework now. OpenCode + explicit role docs + file-based memory covers current needs. Trigger for LangGraph: repeatable stateful workflow with retries/approvals that files cannot model. Trigger for a queue/worker: scheduled maintenance and long-running jobs.

### Coding agents

| Tool | Fit | Cost/privacy | Decision |
| --- | --- | --- | --- |
| OpenCode (current model) | Native, file tools, subagents | Free tier observed; provider data policy applies | **Adopt** |
| Claude Code | Strong coding agent | Paid API/plan; data leaves machine | **Defer** unless owner approves cost |
| Gemini CLI | Alternative agent | Free/paid tiers; data policy | **Defer** |
| Other coding agents | Duplicate workflows | Varies | **Reject** for now |

Never send client source, credentials or personal data to a model/provider without authorization and a data-processing basis. Prefer providers with no-training/retention controls.

### Browser automation and testing

| Tool | Fit | Licence | Cost/resources | Decision |
| --- | --- | --- | --- | --- |
| Playwright | Cross-browser E2E, traces, a11y via axe | Apache-2.0 | Browser downloads (~hundreds MB); needs Node | **Adopt Phase 1** |
| Browser automation MCP | Agent-driven browsing | Varies | Extra service/permissions | **Trial** if a real need appears; not required now |
| Node built-in test runner | Unit/integration; zero deps | MIT (Node) | None | **Adopt now** |
| Vitest | Fast unit tests with UI | MIT | Duplicates Node runner for current stack | **Defer** |
| Jest | Mature unit tests | MIT | Heavier; unnecessary | **Reject** for this stack |
| pytest | Python tests | MIT | Only for Python tooling/scripts | **Defer** |
| k6 | Load/stress testing | AGPL-3.0 (verify) | Script-based, low resource | **Adopt Phase 2** with authorisation |
| Accessibility (axe-core) | Automated a11y checks | MPL-2.0 | Runs in Playwright | **Adopt Phase 1** |

### Security

| Tool | Fit | Licence | Notes | Decision |
| --- | --- | --- | --- | --- |
| Semgrep | SAST, custom rules | LGPL-2.1 (CE) / rules vary | Installed; no rules downloaded. Triage required | **Adopt local scans** |
| Trivy | Dependencies, containers, IaC, secrets | Apache-2.0 | Installed; vulnerability DB download needed | **Adopt Phase 1** in CI |
| Gitleaks | Secret scanning (git history) | MIT | Not installed | **Adopt Phase 1** |
| OWASP ZAP | DAST | Apache-2.0 | Java, heavier; only authorised staging | **Adopt Phase 2** |
| npm audit | Dependency advisories | npm | Built-in; currently no dependencies | **Adopt now** |
| Burp Suite | Manual pen testing | Commercial/Community | Human specialist domain | **Defer** |
| TruffleHog | Secret scanning | AGPL-3.0 (verify) | Alternative to Gitleaks | **Defer** |

### Infrastructure

| Tool | Fit | Licence | Cost/resources | Decision |
| --- | --- | --- | --- | --- |
| Docker | Local parity, containers | Apache-2.0 (Docker Desktop terms differ) | WSL2/RAM; Docker Desktop licensing for larger orgs | **Defer** until build; prefer managed runtime or Linux VM |
| GitHub Actions | CI/CD | Proprietary service; free minutes with limits | Repo/account required | **Adopt Phase 1** after repo creation |
| Terraform | IaC | **BUSL-1.1** since 2023 (not OSI) | State/backend complexity | **Reject/Defer**; use OpenTofu (MPL-2.0) if IaC is chosen |
| OpenTofu | IaC | MPL-2.0 | Learning curve | **Trial Phase 2** |
| Prometheus | Metrics | Apache-2.0 | Self-host overhead | **Trial Phase 2** |
| Grafana | Dashboards | AGPL-3.0 (since 2021) | Self-host obligations; managed alternative | **Trial Phase 2** |
| OpenTelemetry | Traces/metrics standard | Apache-2.0 | Instrumentation effort | **Trial Phase 2** |
| Managed monitoring | Uptime/errors | Paid tiers; free limits | Vendor data processing | **Evaluate with owner** |

### Project management and documentation

| Tool | Fit | Cost | Decision |
| --- | --- | --- | --- |
| Markdown in repo | Durable, portable, agent-readable | Free | **Adopt now** |
| GitHub Issues | Ticket tracking with code | Free tier limits | **Adopt Phase 1** when repo exists |
| GitHub Projects | Simple board | Free tier | **Trial Phase 1** |
| Client PM tool | Depends on client | Varies | **Defer**; export CSVs if needed |

## 3. Cost and privacy implications

- Open-source licences are free but not cost-free: maintenance, upgrades, review and infrastructure.
- Free tiers have limits and can change; do not build a business SLA on them.
- AI model usage sends code/prompts to a provider. No client private data or credentials should be included without authorisation.
- Playwright browser downloads and Trivy DB downloads are large; schedule them deliberately, not every session.
- Terraform BUSL and Grafana AGPL are licence considerations, not just technical choices.

## 4. Recommended minimal stack (now)

1. OpenCode + role docs + Markdown memory.
2. Node built-in tests + `npm run check`.
3. Semgrep/Trivy local scans with triage (already installed).
4. Git + a dedicated project repository (not the home directory).
5. Playwright + axe when a real UI test target exists, with owner approval.

## 5. Explicit non-installs

Docker, Playwright browsers, ZAP, Gitleaks, Terraform, Prometheus, Grafana, CI pipelines and any paid service were **not** installed or configured. This avoids large downloads, duplicates and unapproved cost. Each has a trigger above.
