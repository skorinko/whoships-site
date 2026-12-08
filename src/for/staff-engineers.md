---
title: "Whoships for Staff Engineers: Reviews and Red CI"
h1: Whoships for staff engineers
short: For staff engineers
description: "How staff engineers use Whoships: reviews waiting for you, red CI on main and force pushes across the org, and stuck pull requests, on the Mac desktop."
updated: 2026-12-08
order: 1
faqItems:
  - ["Is Whoships useful if I don't manage anyone?", "Yes. Most of what a staff engineer watches is not people but code moving: reviews waiting for you, your own pull requests, red CI on main and pull requests stuck in review. Those are Needs me, Attention and Flow health."]
  - ["Can I follow only the repositories I own?", "Yes. Settings › Repositories chooses which repositories Whoships watches. The organization-wide watchers then only look at those."]
  - ["Will it notify me about everything?", "No. Notifications are for new items at warning level and above by default, and you can raise or lower that level. The first refresh after launch doesn't replay old alerts."]
---
<p class="answer">Staff engineers review more code than they write, and they are the first to notice when <code>main</code> turns red or a risky change lands. Whoships keeps those signals on your Mac desktop: every review requested from you or your teams, your own pull requests and why their CI failed, and organization-wide alerts like red CI, force pushes and merges that skipped review.</p>

## What does a staff engineer need to see?

<div class="table">

| Question | Watcher | Refresh |
|---|---|---|
| Which reviews are waiting for me? | [Needs me](/watchers/pull-requests-waiting-for-my-review/) | 3 minutes |
| Which of my PRs are blocked, and on whom? | [I'm waiting on](/watchers/my-pull-requests-waiting-on-review/) | 3 minutes |
| Is anything on fire? Red `main`, force pushes, unreviewed merges | [Attention](/watchers/red-ci-force-pushes/) | 15 minutes |
| Which pull requests are stuck, and who is the bottleneck? | [Flow health](/watchers/pull-request-cycle-time/) | 15 minutes |
| Which workflows are flaky or getting slower? | [CI health](/watchers/github-actions-failures/) | 60 minutes |

</div>

## A desktop layout that works

- An **extra large widget** with Needs me and Attention side by side: your queue on the left, the organization's fires on the right.
- A **medium Flow health** widget below it, for stale pull requests and review bottlenecks.
- The **menu bar** count for when the desktop is covered by windows. Its popover shows Needs me, I'm waiting on and Attention.

If you prefer one view, turn on the [desktop dashboard](/github-dashboard-mac/) instead: every watcher as a card behind your windows, most urgent first.

## Why the CI failure reason matters

When your pull request's checks fail, Whoships shows why, worked out from the failed step and the end of the job log: tests, lint, type check, build, timeout, out of disk, out of memory, network, access denied and more. You can tell at a glance whether it's your code or the runner, without opening the log. More in [why did my GitHub Actions run fail?](/guides/why-github-actions-failed/)

## Set it up in five minutes

1. [Download Whoships](/download) and click **Try with sample data** to see every watcher with a made-up organization.
2. Sign in with GitHub and choose the organization. If it restricts OAuth apps, an owner approves Whoships once; see [getting an organization to approve an OAuth app](/guides/github-org-approve-oauth-app/).
3. In Settings › Repositories, pick the repositories you care about.
4. Add the widgets ([how to add GitHub widgets](/guides/add-github-widgets-mac/)) and turn on Settings › General › Open at login.

Watching your own organization is free for 14 days, then €19.99 once.
