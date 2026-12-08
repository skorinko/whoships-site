---
title: "What Is Lead Time for Changes? DORA Metric Explained"
h1: Lead time for changes
short: Lead time for changes
description: "Lead time for changes is the time from commit to running in production, a DORA metric. How to measure it from GitHub and how it differs from cycle time."
updated: 2026-12-08
order: 2
faqItems:
  - ["Is lead time the same as cycle time?", "No. Pull request cycle time ends at the merge. Lead time for changes runs from the first commit until the change is deployed, so it adds the time before the pull request was opened and the time waiting for a deploy."]
  - ["Why does lead time get long when cycle time is short?", "Usually because merged changes wait for a release train or a manual deploy. Deploying more often shortens lead time without changing review."]
  - ["Does DORA still call it lead time for changes?", "DORA's current guide calls it change lead time. It's the same measure."]
---
<p class="answer">Lead time for changes is the time it takes a code change to go from commit to running in production. It's one of the DORA throughput metrics, also called change lead time. It covers writing, review, merge and deploy, so it shows the whole path, not only code review.</p>

## How is it calculated?

For each change: **deployed to production − first commit**, then the median over a period. With GitHub data, a change is usually a merged pull request:

1. Take the first commit of a pull request merged to the default branch.
2. Find the first successful deploy at or after the merge.
3. The difference is that change's lead time.

## Lead time vs cycle time

<div class="table">

| | Starts | Ends |
|---|---|---|
| [Pull request cycle time](/glossary/pull-request-cycle-time/) | Pull request opened | Merged |
| Lead time for changes | First commit | Running in production |

</div>

If lead time is much longer than cycle time, merged work is waiting to ship.

## How does Whoships measure it?

The [Delivery (DORA) watcher](/watchers/dora-metrics/) takes the first commit of each pull request merged to the default branch and finds the first deploy at or after the merge that succeeded. Queued, pending and failed deploys don't stop the clock. It shows the median per repository and for the organization over the last 30 days.

Whoships's bands: **Elite** under a day, **High** under a week, **Medium** under 30 days, **Low** beyond that.

## Related

- [Deployment frequency](/glossary/deployment-frequency/)
- [Measure DORA metrics from GitHub](/guides/dora-metrics-github/)
