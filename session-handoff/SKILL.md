---
name: session-handoff
description: Prepare a concise continuation note when work pauses, moves to another agent or needs to resume in a fresh session. Capture current state and the next safe action.
---

# Hand off unfinished work

Write for someone who has the workspace but cannot see the conversation. Lead with the user's current goal and the next action that would move it forward. Honor the latest corrections and explicit deferrals.

## Reconcile the state

- Check the current artifacts against prior claims. In a Git project, confirm the repository, branch, short revision and relevant staged, unstaged and untracked paths. Separate pre-existing edits from work done in the session. If ownership is unclear, say so.
- Distinguish local edits, commits, pushes and deployments. Record the exact check, result and revision it covered. Flag checks that predate later edits. Mark untested claims explicitly.
- For an operation that may still be running, include a safe status check or run reference. Have the next agent verify the outcome before retrying. Preserve pending approvals and scope limits. The note grants no new permissions.

## Write the note

Return it in chat unless the user requested a file or the project specifies a handoff location. If saving, follow the existing format and preserve unrelated material. Never send it to another person or service without authorization. Omit credentials, personal records, raw logs and private reasoning.

Use only sections that help the next person act. Aim for one screen.

- **Goal** — desired outcome and remaining acceptance criteria.
- **Where to resume** — project or artifact, revision and relevant files.
- **Decisions** — choices that constrain the next step, their reasons and anything explicitly deferred.
- **Completed** — current changes and what must be preserved.
- **Verified** — checks that passed or failed and what remains untested.
- **Next** — first concrete action, expected result and any blocker or pending approval.

Before finishing, check that a fresh reader could resume without repeating a completed action or overwriting someone else's work. For a completed task, say so and omit speculative follow-up work. Keep durable project policy separate from temporary session state.
