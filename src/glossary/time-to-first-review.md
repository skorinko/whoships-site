---
title: "What Is Time to First Review? PR Metric Explained"
h1: Time to first review
short: Time to first review
description: "Time to first review is how long a pull request waits before someone other than the author reviews it. How to measure it from GitHub and improve it."
updated: 2026-12-08
order: 6
faqItems:
  - ["Do comments count as a first review?", "In Whoships, a review submitted on GitHub counts: approve, request changes or comment as a review. Ordinary conversation comments don't."]
  - ["What about reviews by bots?", "Whoships counts any submitted review by an account other than the author's, so a review bot that submits reviews counts as a first review. If your team uses one, read the number with that in mind."]
  - ["How do I lower time to first review?", "Request a specific reviewer rather than only a team, keep pull requests small, spread review load, and make waiting pull requests visible, for example in a desktop widget."]
---
<p class="answer">Time to first review is how long a pull request waits after it's opened until someone other than its author reviews it. It's the part of cycle time that most often grows unnoticed, because the author is blocked while nobody feels responsible. Use the median over recent pull requests as the team measure.</p>

## How is it calculated?

For each pull request: **first review by someone other than the author − opened at**, then the median over a period. Pull requests that haven't had a review yet are better tracked as a list than as a number: they're the ones waiting right now.

## Why it matters

A pull request waiting for a first review blocks its author, who starts something else and loses context. Long first-review times also make pull requests larger, because people batch changes to avoid waiting twice.

## How does Whoships measure it?

The [Flow health watcher](/watchers/pull-request-cycle-time/) shows the median time to first review for pull requests opened in the last 14 days in the watched repositories, and lists the ones that need attention now:

- pull requests with no review a day after opening;
- reviewers with three or more pending review requests, the usual bottleneck.

The person waiting sees their side in [I'm waiting on](/watchers/my-pull-requests-waiting-on-review/), with who they're waiting for and how long.

## Related

- [Pull request cycle time](/glossary/pull-request-cycle-time/)
- [Spot code review bottlenecks](/guides/code-review-bottlenecks-github/)
- [See every pull request waiting for your review](/guides/pull-requests-waiting-for-review-github/)
