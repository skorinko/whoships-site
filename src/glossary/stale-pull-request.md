---
title: "What Is a Stale Pull Request? Meaning | Whoships"
h1: Stale pull request
short: Stale pull request
description: "A stale pull request is an open PR nobody has updated for a while. What counts as stale, why it matters, and how to find stale PRs across a GitHub org."
updated: 2026-12-08
order: 8
faqItems:
  - ["How many days until a pull request is stale?", "There's no standard. Whoships uses 3 days without an update by default and raises it to a warning after 9 days; you can change it in Settings › Rules. Bots that close stale pull requests often use 30 to 60 days."]
  - ["Does a draft count as stale?", "Whoships tracks drafts separately: a draft older than 7 days is listed as an aging draft rather than a stale pull request."]
  - ["Is a stale pull request always a problem?", "Not always. Some wait on purpose, for a release or a decision. But each one is either work someone is blocked on or work that should be closed."]
---
<p class="answer">A stale pull request is an open pull request that nobody has updated for a while: no new commits, reviews or comments. It's usually waiting on a reviewer or its author, or it's been forgotten. Stale pull requests hide finished work that isn't shipping and tend to collect merge conflicts the longer they wait.</p>

## What counts as stale?

Teams pick a threshold that fits their pace. In Whoships, an open, non-draft pull request is **stale after 3 days without an update**, and becomes a warning after 9 days. Drafts are tracked separately as aging drafts after 7 days. Both thresholds are in Settings › Rules.

## Why stale pull requests matter

- **Blocked people.** The author has moved on and will pay to get back into the context.
- **Merge conflicts.** The longer a branch waits, the more `main` drifts away from it.
- **Hidden work in progress.** Many open pull requests make the team look busier than it is and slow everything down.

## How to find them

On GitHub, search `is:pr is:open org:your-org updated:<DATE sort:updated-asc`. Whoships's [Flow health watcher](/watchers/pull-request-cycle-time/) keeps the list on your Mac desktop, together with pull requests unreviewed after a day and oversized pull requests. Step by step in [finding stale pull requests](/guides/find-stale-pull-requests-github/).

## Related

- [Time to first review](/glossary/time-to-first-review/)
- [Pull request cycle time](/glossary/pull-request-cycle-time/)
