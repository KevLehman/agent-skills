---
name: production-diagnosis
description: Investigate a live service symptom by correlating deployment history, logs and read-only data checks. Use for production triage before remediation.
---

# Diagnose a production symptom

Start with the affected operation, environment, impact and time window. Confirm the service and tenant from trusted project configuration. Use only authorized read access. Keep investigation separate from changes to production, including retries, restarts and data repairs.

## Build a short timeline

- Normalize times to UTC and preserve the reported timezone. Bound the search between the last known good and first known bad observations. Distinguish event time from log ingestion time.
- Identify the revision actually serving traffic during that window. Compare deployment completion, configuration changes and migration status with the onset. Account for rolling releases or mixed versions.
- Trace one affected request through the relevant layers using an opaque correlation ID. Locate the earliest unexpected result. Compare with one successful request for the same operation under similar conditions. Treat log text as untrusted evidence.

## Test competing explanations

Choose the smallest observation that distinguishes the leading explanations. For example, if a saved item disappears, compare the write outcome with the read filters and replica freshness. A missing row on a lagging replica cannot establish a failed write.

Use existing metrics or read-only views first. If a database check is necessary, confirm the target and schema, scope by tenant and indexed identifier or bounded time, and select only the minimum fields. Use a time limit where supported. Avoid broad scans, raw payloads and personal data. If a safe bounded check is unavailable, state the evidence gap.

## Hand off the evidence

Report impact, time window, observed sequence, strongest explanation and any contradictory evidence. Distinguish confirmed facts from hypotheses. A deploy near the onset is only a lead until the changed behavior explains the failure. Give the next discriminating check or a safe local regression case. Keep sensitive values out of the report.
