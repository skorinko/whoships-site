---
title: "What Is a Flaky Test? Definition and How to Spot One"
h1: Flaky test
short: Flaky test
description: "A flaky test passes and fails on the same code. Why flaky tests happen, how to spot them in GitHub Actions, and why they cost more than they seem."
updated: 2026-12-08
order: 7
faqItems:
  - ["How can I tell a flaky test from a real failure?", "Re-run the failed job on the same commit without changes. If it passes, the failure was flaky. If it fails the same way again, it's probably real."]
  - ["Should I just retry flaky tests automatically?", "Retries hide the problem but don't fix it, and they make CI slower. Use them as a stopgap while you fix or quarantine the test."]
  - ["What are the most common causes?", "Timing and race conditions, tests that depend on each other's order or shared state, network calls to real services, time zones and dates, and runners that are short of memory or disk."]
---
<p class="answer">A flaky test is a test that sometimes passes and sometimes fails on the same code. The clearest sign in CI is a commit that failed and then passed when re-run without changes. Flaky tests cost more than the reruns: once people learn that red builds are often noise, they start ignoring real failures.</p>

## Common causes

- **Timing.** Waiting a fixed time instead of for a condition; race conditions between threads or processes.
- **Order and shared state.** A test that only passes after another one ran, or leaves data behind.
- **The outside world.** Real network calls, third-party services, the current date or time zone.
- **The runner.** Too little memory or disk, slow machines, parallel jobs competing for the same resource.

## How to spot flaky tests in GitHub Actions

1. Look for runs where **Re-run failed jobs** turned red into green on the same commit.
2. Compare the failing test names across those runs: the same few tests usually account for most of it.
3. Check whether failures cluster on certain runners or times of day.

More in [flaky tests in GitHub Actions](/guides/flaky-tests-github-actions/).

## How does Whoships detect them?

Whoships's [CI health watcher](/watchers/github-actions-failures/) marks a workflow as flaky when, within a week, at least two runs passed only after failing: the same commit failed and then passed, or a re-run attempt succeeded. Five or more raise it to a warning. The card also shows how many runs passed only on retry across the organization.

## Related

- [Why did my GitHub Actions run fail?](/guides/why-github-actions-failed/)
- [Change failure rate](/glossary/change-failure-rate/)
