---
name: audit-agent-guidance
description: Audit repository instructions such as AGENTS.md, CLAUDE.md, editor rules, and skills for stale claims, duplicated guidance, and rules better enforced by CI. Use when pruning agent context or evaluating whether instructions improve task outcomes.
---

# Audit agent guidance

Start with the decision the user wants to make: correct a contradiction, move a rule into CI, or measure whether instructions help. A verified contradiction needs a correction; it doesn't need a model experiment.

1. **Inventory what each client sees.** Record the baseline commit, dirty files, paths, bytes, and audience. Distinguish automatically loaded instructions, imported text, discoverable skill descriptions, and documents opened on demand. Identical files in two clients' discovery directories may serve different readers. Bytes removed from disk are not measured token savings.
2. **Check each proposed deletion against its source of truth.** Compare claims with current build scripts, types, lint configuration (including overrides), tests, and the workflow that actually runs them. Keep one authoritative version of shared instructions when both clients can load it; preserve client-specific rules. Keep concise judgment calls, permission boundaries, and domain exceptions. A human runbook or historical spec may still be valuable even when it costs no default agent context.
3. **Prove enforcement before removing the prose.** Show a clean baseline passes and a deliberate violation fails in a disposable checkout. For a committed generated asset, verify that the output is tracked, rebuild from all real inputs, then compare to the committed output. Test a changed input and a missing output: a diff alone can miss an untracked replacement. Keep the local repair command discoverable.
4. **Report decisions and limits.** For each material change, name the claim, evidence, and disposition. Separate verified fixes from pruning hypotheses. Preserve unrelated working changes. An audit request alone does not authorize publishing patches or sending repo artifacts to an external judge.

If the user wants empirical evidence for pruning, use the [instruction comparison protocol](references/comparison.md). Otherwise stop when the verified changes answer the request.
