---
name: project-memory
description: Record, retrieve or reconcile durable project decisions and their rationale across sessions. Use when asked to remember a convention, explain a past choice or update project memory.
---

# Maintain project decisions

For recall, search the project's existing decision records, documentation and relevant history. Answer with source paths and current status. Leave files unchanged for a lookup.

## Decide what belongs

Keep decisions that will change a future implementation choice, such as a compatibility constraint, a data invariant or the reason for a deployment convention. Skip temporary progress, logs, personal details, credentials and facts obvious from a single command.

Verify the decision against the current implementation, tests or an explicit owner decision. Cite the source of the rationale. If only the behavior is known, leave its motivation unknown. When intent and implementation differ, name both and identify the unresolved question.

## Save a requested decision

1. Follow the repository's existing convention. Prefer updating the authoritative record in place. For immutable decision records, link a superseding entry. Avoid duplicating a decision across files.
2. If shared project memory was requested and no convention exists, use `docs/project-memory.md`. Keep private notes in an explicitly designated private location. Do not turn a historical note into standing agent instructions.
3. Record the decision, its scope, why it matters, the supporting path or commit and when to revisit it. Include a date when it helps distinguish versions. Keep the entry short enough to answer a future question directly.
4. Check referenced paths and the final diff. Preserve unrelated edits. Report where the decision lives and any unresolved conflict.

Example question for checking the entry — “If we remove this fallback, which supported client breaks, and what evidence would let us remove it safely?”
