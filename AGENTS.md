# Persistent Company Instructions — Read This First

This repository contains two things:

1. `kshatriya-foods/` — the **existing, working storefront** for Kshatriya Foods, Bhimavaram. It is **frozen**: do not edit `public/`, `server.js`, or `data/` unless the human owner explicitly asks for a frontend change.
2. Everything else — the persistent operating system of an AI-augmented software studio: agent roles, reviewers, workflows, standards, templates, audits, project memory and simulations.

Any AI session that opens this folder must treat this file as the entry point.

## Mandatory read order for every new session

1. `company/PROJECT_MEMORY.md` — current state, decisions, verified facts, next actions.
2. `company/AGENT_STATUS.md` — which roles are defined / configured / executable / tested / autonomous.
3. `company/COMPANY_RULES.md` — non-negotiable rules and approval gates.
4. `company/COMPANY_OPERATING_MODEL.md` — how the company is organised and how work flows.
5. The role file for the task at hand (see `company/README.md` for the map).
6. The relevant project folder under `projects/`.

Do not answer from memory alone. Read the files, then act.

## Hard constraints (summary)

- **Never** deploy to production, change DNS, create paid resources, send external messages, make purchases, publish content, or perform destructive data operations without explicit human approval.
- **Never** expose credentials, client private data, or `.env` contents. Do not upload client data to external AI services without authorisation.
- **Never** fabricate test results, security assurance, cloud prices, vendor capabilities or delivery dates.
- The storefront in `kshatriya-foods/` is the owner-approved frontend. Keep it unchanged unless told otherwise. Improvements go into a separate proposal, branch or project folder first.
- All security testing must be authorised and scoped. Never attack third-party systems.
- Record assumptions, uncertainties and evidence. If it was not run, say it was not run.

## Status vocabulary (never blur these)

| Label | Meaning |
| --- | --- |
| **Defined** | A complete role specification exists as Markdown. |
| **Configured** | An OpenCode subagent definition exists in `.opencode/agents/company/`. |
| **Executable** | The subagent can actually be launched by the OpenCode `subagent` tool. |
| **Tested** | The role completed a real task and its output was reviewed. |
| **Autonomous** | The role acts without human gates. **Currently none do.** |

## How to use the configured subagents

The 20 company roles are defined under `.opencode/agents/company/`. Each file is a thin wrapper that points to the authoritative role document in `agents/` or `reviewers/`. Launch one by name with the subagent tool, for example:

- `company/business-development`
- `company/requirements-analyst`
- `company/software-architect`
- `company/qa-engineer`
- `company/security-engineer`
- `company/financial-reviewer`

Give each subagent explicit file paths, the project slug, the approval state, and the exact deliverable. Subagents start with fresh context and cannot see this chat.

## Memory update protocol

After any meaningful decision or completed milestone:

1. Append a dated entry to `company/PROJECT_MEMORY.md` (never delete history).
2. Update `company/AGENT_STATUS.md` only when the status evidence actually changed.
3. Update the project's own `DECISIONS.md` if one exists.
4. Record evidence (commands, outputs, links) — not claims.

## Client context in one paragraph

Kshatriya Foods is a Bhimavaram-based Andhra food brand (pickles, podis, masalas, sweets, vadiyalu), operating since 1985, selling pan-India. Its live site (`https://www.kshatriyafoodsbhimavaram.com/`) is a Next.js + Supabase storefront. Our owner-approved frontend in `kshatriya-foods/` is a premium, zero-dependency upgrade that must not be copied from or confused with the live site. The client is asking for an upgrade, not a clone. See `projects/kshatriya-foods-storefront/`.
