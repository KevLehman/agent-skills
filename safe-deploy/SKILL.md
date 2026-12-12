---
name: safe-deploy
description: Ship an authorized change and verify the deployed revision, or check whether a specific release reached its environment. Use for deployments and release verification.
---

# Verify a release end to end

For a status check, go straight to verification. For a release, establish the target environment, intended change and existing authorization from the request and project rules. Read the actual deployment trigger and required checks before pushing. A branch update can itself start production deployment.

## Isolate the change

- Compare the release base with the proposed revision. Inspect the whole outgoing commit range as well as staged, unstaged and untracked files. A clean checkout can still contain unrelated commits.
- If work is mixed, assemble only the intended changes in a separate worktree from the correct base. Preserve the original checkout. Check for dependencies on excluded changes and inspect the resulting diff.
- Run the narrowest relevant tests and required project checks on the candidate. For a bug fix, retain the regression test and confirm it fails on the original and passes on the candidate. If the candidate changes, repeat affected checks.

## Release once

Follow the repository's release path. Check the current PR state before updating an existing branch. Use a fresh branch from the current base for a closed or merged PR. Create new PRs as drafts. Respect protected branches and approval gates. If the release exceeds existing authorization, report the specific decision needed.

Record the revision that actually triggers deployment. A squash merge can change the SHA. Check for an existing run before initiating another.

## Verify the outcome

1. Match workflow, environment and revision. For GitHub Actions, filter runs by workflow and commit, then inspect the selected run's deployment job and conclusion. Check the artifact revision separately if a workflow deploys an input ref.
2. Confirm the deployment job ran and succeeded. A skipped job or successful build alone leaves deployment unverified. Check whether a newer release superseded it.
3. Where available, compare the live version with the expected revision and exercise one safe, read-only path affected by the change. Distinguish workflow success, live version and observed behavior.

Report the environment, revision, run link and evidence for each check. On failure, identify the first failing step and what is currently live if known. Before any authorized retry, establish whether the first attempt already changed state. Leave rollback or irreversible recovery to the project's authorized procedure.
