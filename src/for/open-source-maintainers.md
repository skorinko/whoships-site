---
title: "Whoships for Open-Source Maintainers on GitHub"
h1: Whoships for open-source maintainers
short: For open-source maintainers
description: "How maintainers of an open-source GitHub organization use Whoships: review requests, contributor PRs waiting without review, red CI and Dependabot alerts."
updated: 2026-12-08
order: 4
faqItems:
  - ["Does Whoships work with personal repositories?", "No. It watches one organization. If your project lives under your personal account, you'd need to move it to an organization for Whoships to see it."]
  - ["Can it watch several open-source organizations?", "One at a time. You can switch organizations in Settings, which clears the data and refreshes."]
  - ["Does Whoships show issues?", "Not as a list. Whoships focuses on pull requests, reviews, CI, delivery and security. Ticket keys in branch names and PR titles appear in Who's on what."]
---
<p class="answer">Maintainers of an open-source project on GitHub juggle review requests, pull requests from contributors who wait days for a first look, and CI that breaks on <code>main</code>. If the project lives in a GitHub organization, Whoships shows all of it on your Mac: reviews requested from you, pull requests with no review after a day, red CI, flaky workflows and Dependabot alerts.</p>

## What matters for a maintainer

<div class="table">

| Question | Watcher |
|---|---|
| Which pull requests did someone ask me to review? | [Needs me](/watchers/pull-requests-waiting-for-my-review/) |
| Which contributor PRs have had no review for a day, or gone stale? | [Flow health](/watchers/pull-request-cycle-time/) |
| Is `main` red, or did someone push to it directly? | [Attention](/watchers/red-ci-force-pushes/) |
| Which workflows fail at random? | [CI health](/watchers/github-actions-failures/) |
| Which dependencies have known vulnerabilities? | [Security](/watchers/security-alerts/) |

</div>

## Keep first reviews fast

A contributor's first pull request is where projects win or lose people. Flow health flags every pull request with no review a day after it was opened, and pull requests with no update for 3 days, so nothing slips. The thresholds can be changed in Settings › Rules. See [finding stale pull requests](/guides/find-stale-pull-requests-github/).

## Busy projects and the API limit

Whoships refreshes within GitHub's limit of 5,000 API points an hour, using about 400 for a typical organization. In “all repositories” mode it stops at 100 repositories and skips those with no pushes for 60 days. For a large organization, choose the repositories you maintain in Settings › Repositories.

## What Whoships doesn't do

It reads; it never comments, labels, approves or merges. It shows pull requests and CI rather than issue triage, and it doesn't yet single out first-time contributors. For notifications about every comment and mention, a notification client such as [Gitify](/compare/whoships-vs-gitify/) works well alongside Whoships.

[Download Whoships](/download) and try it with sample data first.
