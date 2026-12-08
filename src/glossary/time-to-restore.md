---
title: "What Is Time to Restore (Failed Deployment Recovery)?"
h1: Time to restore
short: Time to restore
description: "Time to restore, now failed deployment recovery time in DORA, is how long recovery from a failed deployment takes. How to measure it from GitHub."
updated: 2026-12-08
order: 4
faqItems:
  - ["Is time to restore the same as MTTR?", "Close. DORA used to call it time to restore service (often written MTTR). Since 2023 it measures recovery from failed deployments specifically, as failed deployment recovery time, and leaves out outages not caused by a change."]
  - ["Why use the median?", "A single long incident can dominate an average. The median shows how long a typical recovery takes."]
  - ["How do I shorten it?", "Make rollbacks and hotfixes fast: small deploys, a quick path to production for fixes, and feature flags to switch off a change without a deploy."]
---
<p class="answer">Time to restore is how long it takes to recover after a deployment fails, until users have working software again. DORA now calls it failed deployment recovery time and counts only failures caused by a change, not unrelated outages. It's the stability counterpart to lead time: how fast you can fix, not only how fast you can ship.</p>

## How is it calculated?

For each failed deployment: **time the fix reached production − time of the failed deployment**, then the median over a period.

From GitHub data, the fix is usually:

- the hotfix or revert that followed the failed deploy, or
- the next deploy that succeeded.

## How does Whoships measure it?

The [Delivery (DORA) watcher](/watchers/dora-metrics/) marks a deploy as failed when a hotfix or revert lands within 24 hours, or when the deployment failed, and measures the time until that fix or the next good deploy. Recent failed deploys appear in the list with a “Restored in” chip. The median covers the last 30 days.

Whoships's bands: **Elite** under an hour, **High** under a day, **Medium** under a week, **Low** beyond that.

## Related

- [Change failure rate](/glossary/change-failure-rate/)
- [Measure DORA metrics from GitHub](/guides/dora-metrics-github/)
