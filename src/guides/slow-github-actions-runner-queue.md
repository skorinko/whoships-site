---
title: "Why Are GitHub Actions Slow? Runner Queue and Run Time"
h1: Why are GitHub Actions slow? Queue time vs run time
short: Slow GitHub Actions
description: "Is CI slow because jobs wait for a runner or because they run long? How to tell in GitHub Actions, the concurrency limits per plan, and what to fix first."
updated: 2026-12-08
order: 15
faqItems:
  - ["How many jobs can run at once on GitHub-hosted runners?", "On standard runners: 20 on Free, 40 on Pro, 60 on Team and 500 on Enterprise, with 5 macOS jobs at once on Free, Pro and Team and 50 on Enterprise. Jobs beyond the limit wait in the queue."]
  - ["Where do I see queue time?", "In your organization's or repository's Insights, Actions performance metrics show average queue time, run time and job failure rate, broken down by workflow, job, runner type and OS."]
  - ["What's the default job timeout?", "360 minutes (6 hours) for a job on GitHub-hosted runners. Set a lower <code>timeout-minutes</code> so stuck jobs fail fast."]
---
<p class="answer">GitHub Actions feels slow for one of two reasons: jobs wait in the queue for a free runner, or the jobs themselves run long. Queue time grows when you hit your plan's concurrency limit or self-hosted runners are busy or offline; run time grows with tests, builds and caches. Check GitHub's Actions performance metrics to see which one it is before changing anything.</p>

<p class="small">GitHub facts checked in GitHub Docs and the GitHub changelog on 8 December 2026.</p>

## Queue time or run time?

<div class="table">

| Symptom | Likely cause | First fix |
|---|---|---|
| Jobs show “Queued” for minutes | Concurrency limit reached, or self-hosted runners busy or offline | Fewer parallel jobs per push, more runners, `concurrency` to cancel outdated runs |
| macOS jobs especially slow to start | Low macOS concurrency (5 on most plans) | Run only what needs macOS on macOS |
| Long runs that used to be short | Tests or build grew, cache misses | Cache dependencies, split tests, check what changed |
| Random long runs | Network, registries, noisy runners | Retries for downloads, timeouts, larger runners |

</div>

## Concurrency limits per plan

<div class="table">

| Plan | Concurrent jobs | macOS at once |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

Larger runners allow up to 1,000 concurrent jobs on Team and Enterprise. A job on GitHub-hosted runners can run for at most 6 hours, the default `timeout-minutes` is 360, and jobs for self-hosted runners wait in the queue for up to 24 hours.

## Where to look on GitHub

- **Actions performance metrics** (organization or repository Insights, all GitHub Cloud plans): average queue time, average run time and job failure rate, by workflow, job, repository, OS and runner type, with up to a year of history.
- **Settings › Actions › Runners**: self-hosted runners as Idle, Active or Offline.

## Cut wasted runs first

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

This cancels a branch's older run when a new push arrives, which is often the cheapest way to shorten queues.

## Keep an eye on it

Whoships's [CI health watcher](/watchers/github-actions-failures/) refreshes every hour and shows the 7-day success rate, median run time, runner queue time (90th percentile), flagging repositories where jobs wait more than 5 minutes, workflows whose recent runs got 30% slower, offline self-hosted runners (with organization admin access) and where CI time goes. See also [flaky tests in GitHub Actions](/guides/flaky-tests-github-actions/).
