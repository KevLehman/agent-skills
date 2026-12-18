# agent-skills

Skills for Claude Code (or any agent harness that reads `SKILL.md` files). Install by copying a skill's folder into `~/.claude/skills/`.

Browse the [skills marketplace](https://kevinaleman.com/skills/) to see what each skill does and when to use it.

## Codex

Add the marketplace once, then install the skills you want. For example, to review dashboards and reports, run

```sh
codex plugin marketplace add KevLehman/agent-skills
codex plugin add review-data-screens@kevinaleman
```

Replace `review-data-screens` with any skill name below. The marketplace also includes [Memory Tinder](https://github.com/KevLehman/memory-tinder).

## Skills

### [adapt-layout](adapt-layout/SKILL.md)

Adapt a screen across widths and input methods while preserving the task, reading order, and access to details.

### [agent-doctor](agent-doctor/SKILL.md)

Check Codex skills, plugins, MCP connections, hook trust and required tools without changing the setup.

### [audit-agent-guidance](audit-agent-guidance/SKILL.md)

Checks repository instructions against the code and CI, identifies duplicated or stale guidance, and explains how to test whether a proposed replacement helps on real tasks.

### [clarify-ui-copy](clarify-ui-copy/SKILL.md)

Rewrite labels, errors, and confirmations to explain the action, its outcome, and the next supported step.

### [design-first-use](design-first-use/SKILL.md)

Guide a new visitor from an empty screen to a useful result, distinguishing first use from a failed load or empty search.

### [filling-jira-tickets](filling-jira-tickets/SKILL.md)

Creates CORE Jira tickets and fills existing ones. Sets priority from the team's priority table, then fills the version and root-cause fields. For bugs and regressions it traces the introducing commit and PR, takes Root Cause from that PR (or "Since creation"), and takes Defect from from the first release containing it. It targets Fix versions from the PR's base branch. On existing tickets it only fills empty fields.

### [harden-screen](harden-screen/SKILL.md)

Review or fix misleading states when responses are slow, operations partially succeed, or data takes an unexpected shape.

### [managing-github-prs](managing-github-prs/SKILL.md)

Recipes for routine pull request work with the `gh` CLI. It covers moving your checkout onto a PR's branch without losing uncommitted work, and reading a PR's complete diff even when an output-compressing hook or the harness truncates it. It also covers listing unresolved review threads, then replying to and resolving them through GraphQL, as well as verifying a branch before it ships (build, typecheck, scoped lint, tests), picking the PR title prefix and deciding whether it needs a changeset, opening draft and stacked PRs, rebasing a stacked branch with `--onto` after its base is rewritten, and watching CI in the background. Each recipe lists the trap that tends to go wrong with it.

### [polish-screen](polish-screen/SKILL.md)

Refine a screen’s hierarchy, typography, and visual emphasis around the decision a visitor needs to make.

### [production-diagnosis](production-diagnosis/SKILL.md)

Trace a live symptom across deployments, request logs and scoped read-only data checks.

### [project-memory](project-memory/SKILL.md)

Record and reconcile durable project decisions, their rationale and the evidence behind them.

### [publish-devto](publish-devto/SKILL.md)

Publish or update an article on DEV Community, or prepare a draft for review. Read how I use it to cross-post from my blog in [English](https://kevinaleman.com/cross-posting-to-dev-with-an-agent-skill/) or [Spanish](https://kevinaleman.com/cross-posting-to-dev-with-an-agent-skill/?lang=es).

### [review-data-screens](review-data-screens/SKILL.md)

Review a dashboard or report by following a filter to an exact value and back. Covers missing data, zero totals, retry behavior, and keyboard access with the existing UI. Adapted from the [UI UX Pro Max design guidance](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/d13dcbe5d2ebc8c31b9bc140614fe3ca55e2634f/.claude/skills/ui-ux-pro-max/references).

### [reviewing-code](reviewing-code/SKILL.md)

Reviews a PR, branch, or local diff in two passes: the built-in `code-review` skill for correctness bugs, then a house checklist for what it doesn't catch — redundant endpoints, reinvented helpers, single-caller abstractions, queries or validation in the wrong layer, double awaits, narrating comments, tautological tests, out-of-scope hunks, and migrations in non-major releases. Every finding is confirmed against the code before it is reported.

### [rocketchat-uikit-message](rocketchat-uikit-message/SKILL.md)

Turns a report, status update or incident write-up into a Rocket.Chat message built from UIKit blocks (tags, cards, sortable tables, charts, plans, collapsible sections) and sends it to a room or DM on any Rocket.Chat server with a personal access token. It previews to your own DM first, and its block guide lists the limits and the rendering gotchas found by sending and looking.

![A release status message built with the skill](rocketchat-uikit-message/images/release-status.png)

### [root-cause-analysis](root-cause-analysis/SKILL.md)

Runs a 5-whys root cause analysis when you ask for the "root cause" of a bug, incident, or failure. Instead of stopping at the first plausible technical cause, it produces an explicit why-chain — each link labeled VERIFIED (with cited evidence) or ASSUMED (with the concrete check to run) — and keeps digging until it reaches a process or design gap that, if fixed, prevents the whole class of failure. Ends with a root-level fix, a symptom-level mitigation, and a confidence summary.

### [safari-visual-qa](safari-visual-qa/SKILL.md)

Check a user flow in Safari Technology Preview at desktop and phone widths and capture reproducible visual evidence.

### [safe-deploy](safe-deploy/SKILL.md)

Isolate an authorized release, run the relevant checks and verify the deployed revision and behavior.

### [security-audit](security-audit/SKILL.md)

Guides focused security reviews and full codebase audits, with attack-class references and validators for audit findings and coverage.

### [session-handoff](session-handoff/SKILL.md)

Prepare a short continuation note with the current goal, decisions, changes, verification and next step.

### [simplify-flow](simplify-flow/SKILL.md)

Remove repeated decisions and unnecessary steps from a user journey while preserving meaningful safeguards and recovery.

### [skill-evaluator](skill-evaluator/SKILL.md)

Compare skill activation, task outcomes, tool calls and token use against a controlled baseline.

### [teach-me](teach-me/SKILL.md)

Turns the agent into a tutor when you want to learn a topic rather than get a one-shot answer. It diagnoses what you know, negotiates a learning path, then teaches topic by topic with non-negotiable comprehension gates: application questions with plausible-misconception distractors, no answer reveals, no passing by elimination, and spaced recall of earlier topics. Progress persists to `~/.claude/teach-me/` so lessons resume across sessions exactly where they left off.

### [translate-article](translate-article/SKILL.md)

Translates articles while preserving the author’s intent and voice. Reviews the source first, uses Latin American Spanish by default, localizes jokes and code comments, and checks images and key references.
