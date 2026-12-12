---
name: agent-doctor
description: Diagnose Codex setup problems, missing or duplicate skills, stale plugins, unavailable MCP tools and hook trust. Use for a read-only environment check.
---

# Check the agent environment

Start with the affected client and project. For a general check, cover each area below. For a specific symptom, follow that dependency until you can identify the first broken step. Keep changes, upgrades and trust decisions out of the diagnosis.

## Collect evidence

Run `node "<skill directory>/inventory.cjs"` from the affected project, substituting the directory containing this file. The helper reads the Codex CLI inventory and reports only selected fields. It checks local MCP executable availability without starting servers. If the CLI is unavailable, use the client's visible settings and mark missing evidence as unchecked.

- **Discovery.** Compare the skills offered in the current session with installed and enabled packages. Check the relevant user and project skill directories for standalone copies. Match by declared skill name, then compare source paths and instruction bodies. A shared name is only a lead. Count a duplicate only when both copies reach the same client and implement the same behavior.
- **Marketplace.** Compare the installed version and source with the registered catalog. For an authorized Git source, compare its snapshot revision with the same upstream ref. A newer commit may affect another plugin. Check the specific package before recommending an update. Leave freshness unknown when offline.
- **MCP.** Separate configuration, executable availability, tool discovery and working authorization. Check the active client's tool list. When permitted, use a minimal read-only probe such as an account identity check. A successful handshake alone cannot prove browser control or repository access. Never test access with a write.
- **Hooks and dependencies.** Inspect the client's hook list for the event, enabled state and trust status. Check the executable in that client's environment. For an LSP, a successful hover on a temporary in-memory document is stronger evidence than a version string. Leave unfamiliar commands unexecuted.
- **Instructions.** Check applicable user and project overrides for a concrete conflict that explains the symptom. Distinguish a running session with cached settings from a fresh client.

## Report

Lead with the issue blocking the user's task. For each affected component, give its client, observed evidence, impact and smallest corrective action. Separate confirmed failures, warnings and unchecked items. Never print raw configuration, environment values, headers or private endpoint URLs. State which live checks were skipped and why.
