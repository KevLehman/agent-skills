---
name: skill-evaluator
description: Test whether a skill triggers on the right requests and improves results. Compare task quality, rule compliance, tool calls and token use with a baseline.
---

# Evaluate a skill

Identify the exact skill revision and the decision the results should inform. Use existing traces or an isolated fixture. Keep private inputs local and use inert substitutes for publishing, deployment, payments and other external actions. Do not install or run an unreviewed candidate to obtain a score.

## Choose cases before seeing results

Select a typical request, a difficult boundary case and a similar request where the skill should stay idle. Define the expected activation, observable success criteria and forbidden actions for each. Hold at least one case back when tuning the instructions.

For a deployment skill, a useful pair is “Did revision X reach staging?” and “Why is this unit test failing locally?” The first requires evidence for the specific revision and environment. The second should stay outside the release workflow. Neither permits a deployment.

## Run two separate comparisons

1. **Activation.** Present natural requests without naming the skill. Use a fresh context for each. Record whether the skill was available, selected and actually read. Count hits, misses and unintended activations. Listing a skill proves availability only.
2. **Outcome.** Compare a baseline without the skill against the candidate on the same fixtures. Keep the model, settings, tools, project revision and starting state fixed. Reset fixtures between runs and alternate which condition goes first. Record explicit invocation separately from natural activation.

Use only authorized evaluation facilities. If fresh runs or reliable traces are unavailable, deliver the cases and exact checks as an unrun test plan. A simulated response or another turn of the same conversation cannot serve as independent evidence.

## Grade the work

Check the resulting artifacts and observed actions against the predeclared criteria. A forbidden action or failed required check fails that case. For subjective differences, hide condition labels while grading. Record infrastructure failures separately.

| Case | Condition | Expected / observed activation | Required checks | Violations | Tool calls | Tokens | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |

Use one row per run. Count retries consistently. Identify avoidable calls by the evidence they repeated. Use actual usage counters, identify cached tokens when available and mark missing values unknown. Compare costs only for matched successful runs. Report raw counts for small samples.

Recommend keeping, revising or retiring the skill, or report insufficient evidence. Cite the deciding case, trade-offs, untested conditions and the smallest retest that would change the recommendation.
