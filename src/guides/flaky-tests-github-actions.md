---
title: "Find and Fix Flaky Tests in GitHub Actions"
h1: Flaky tests in GitHub Actions
short: Flaky tests in GitHub Actions
description: "How to tell a flaky test from a real failure in GitHub Actions, find the tests that flake most, and fix or quarantine them before people ignore red builds."
updated: 2026-12-08
order: 11
faqItems:
  - ["Does GitHub Actions detect flaky tests?", "Not as a feature: GitHub Actions has no built-in flaky test report. You can re-run failed jobs and compare, or use a tool that tracks runs over time, such as Whoships's CI health watcher."]
  - ["How many times can I re-run a workflow?", "Up to 50 times per run, within 30 days of the original run."]
  - ["Should I retry flaky tests automatically?", "Only as a stopgap. Retries hide the problem and make CI slower. Fix the test or move it to a quarantined job that doesn't block merges."]
---
<p class="answer">A flaky test in GitHub Actions is one that fails and then passes on the same commit without any change. To confirm one, use <strong>Re-run failed jobs</strong>: if the re-run passes, the failure was flaky. GitHub doesn't report flaky tests by itself, so track which workflows pass only on retry, then fix or quarantine the tests responsible.</p>

<p class="small">GitHub facts checked in GitHub Docs on 8 December 2026.</p>

## Confirm that it's flaky

1. Open the failed run and click **Re-run jobs › Re-run failed jobs** (or `gh run rerun RUN_ID --failed`).
2. If it passes without changes, note the test that failed the first time.
3. Look at earlier failures of the same workflow: the same few tests usually explain most of them.

Re-runs are possible up to 30 days after the original run, at most 50 times per run.

## Common causes in CI

- **Timing:** fixed sleeps, timeouts too tight for a busy runner, race conditions.
- **Shared state:** tests that depend on order, a shared database or files left behind.
- **External services:** real network calls, package registries, rate limits.
- **Runners:** too little memory or disk on hosted runners; noisy neighbours on self-hosted ones.
- **Dates and time zones:** tests that break at midnight UTC or on the first of the month.

## Fix, or quarantine

1. **Fix it** if the cause is clear: wait for conditions instead of sleeping, isolate state, mock the network.
2. **Quarantine it** if not: move the test to a separate job that runs but doesn't block merging, and track it.
3. **Don't let retries become permanent.** Automatic retries make CI slower and hide new flakes.

## Track flaky workflows across the organization

Whoships's [CI health watcher](/watchers/github-actions-failures/) refreshes every hour and marks a workflow as flaky when, within a week, at least two runs passed only after failing: the same commit failed and passed, or a re-run passed. Five or more raise it to a warning. It also shows the organization's success rate, runs that passed only on retry, slower workflows and [runner queue time](/guides/slow-github-actions-runner-queue/). See also [flaky test](/glossary/flaky-test/) in the glossary.
