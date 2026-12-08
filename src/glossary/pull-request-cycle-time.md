---
title: "What Is Pull Request Cycle Time? Definition | Whoships"
h1: Pull request cycle time
short: Pull request cycle time
description: "Pull request cycle time is how long a PR takes from opening to merge. How it's calculated, what a good value is, and how to measure it from GitHub."
updated: 2026-12-08
order: 5
faqItems:
  - ["Is PR cycle time the same as lead time for changes?", "No. Cycle time stops at the merge. Lead time for changes, a DORA metric, runs from the first commit until the change is running in production, so it also includes time before the pull request and time to deploy."]
  - ["Why use the median rather than the average?", "One pull request left open for weeks pulls an average up sharply. The median shows what a typical pull request experiences."]
  - ["Should drafts count?", "Usually not while they're drafts. Whoships measures merged pull requests from when they were opened; many teams prefer to start the clock when a draft is marked ready for review."]
---
<p class="answer">Pull request cycle time is the time from opening a pull request to merging it. It shows how quickly code moves through review; as a team metric, use the median over recently merged pull requests so one forgotten pull request doesn't distort it. Rising cycle time usually means reviews are becoming the bottleneck.</p>

## How is it calculated?

For each merged pull request: **merged at − opened at**. Then take the median over a period, such as the last two weeks.

Some teams split it into parts to see where time goes:

<div class="table">

| Part | From | To |
|---|---|---|
| Time to first review | Opened | First review by someone other than the author |
| Review time | First review | Approval |
| Merge time | Approval | Merge |

</div>

## What is a good cycle time?

There's no universal number; it depends on team size, time zones and how big pull requests are. Many teams aim to merge most pull requests within a day or two. The trend matters more than the value: if the median keeps rising, look at [time to first review](/glossary/time-to-first-review/) and pull request size first.

## How does Whoships measure it?

Whoships's [Flow health watcher](/watchers/pull-request-cycle-time/) shows the median cycle time of pull requests merged in the last 14 days in the watched repositories, together with the median time to first review, the share of pull requests that got a review, and the pull requests that are stuck now: [stale](/glossary/stale-pull-request/), unreviewed after a day, or over 1,000 changed lines. It's computed on your Mac from GitHub's API.

## Related

- [Lead time for changes](/glossary/lead-time-for-changes/)
- [Code review bottlenecks](/guides/code-review-bottlenecks-github/)
