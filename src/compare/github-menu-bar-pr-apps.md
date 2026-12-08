---
title: "GitHub Pull Request Menu Bar Apps for Mac Compared"
h1: GitHub pull request menu bar apps compared
short: GitHub menu bar PR apps
description: "PullBar Pro, GitBar, Git Glance, PRs MenuBar, PullRequestMenu and Whoships compared: what each lists, GitHub Enterprise, accounts, privacy and price."
updated: 2026-12-08
order: 6
faqItems:
  - ["Which menu bar app supports GitHub Enterprise?", "PullBar Pro and PullRequestMenu say they work with GitHub Enterprise. Whoships works with organizations on github.com, including Enterprise Cloud, but not Enterprise Server."]
  - ["Which ones work with GitLab too?", "GitBar (GitHub, GitLab, Azure DevOps), Git Glance (GitHub and GitLab) and PRs MenuBar (GitHub, GitLab, Gitea and Forgejo)."]
  - ["Do any of them have desktop widgets?", "None of the listings mentions widgets. Whoships has desktop widgets from small to extra large and a full-desktop dashboard."]
---
<p class="answer">Several Mac menu bar apps list your GitHub pull requests: PullBar Pro, GitBar, Git Glance, PRs MenuBar and PullRequestMenu, most of them free. They focus on your own queue: pull requests waiting for your review and the ones you opened. Whoships also has a menu bar count, but watches a whole organization and adds widgets, CI failure reasons and team-level metrics.</p>

<p class="small">Facts checked on each app's Mac App Store listing on 8 December 2026. Versions and prices change; check the listings.</p>

## At a glance

<div class="table">

| App | Lists | Forges | GitHub Enterprise | Price | Privacy label |
|---|---|---|---|---|---|
| PullBar Pro | Your PRs in tabs: review requested, assigned, created, mentioned, reviewed | GitHub | Yes | Free, $3.99 to unlock tabs | Data Not Collected |
| GitBar | PRs with a Needs You tab, snooze, one-click merge | GitHub, GitLab, Azure DevOps | Not stated | Free | Data Not Linked to You |
| Git Glance | PRs awaiting your review and created by you, coloured by age | GitHub, GitLab | Not stated | Free | Data Not Collected |
| PRs MenuBar | Count of PRs awaiting your review | GitHub, GitLab, Gitea, Forgejo | Not stated | Free | Data Not Collected |
| PullRequestMenu | Count of your PRs, with links | GitHub | Yes | Free | Data Not Collected |
| Whoships | What needs you, what you're waiting on, org-wide attention | GitHub.com | Enterprise Cloud, not Server | 14 days free, then €19.99 once | Optional anonymous usage statistics |

</div>

## What the free apps do well

- **A light, personal queue.** One click shows the pull requests waiting for you.
- **Several forges and accounts.** GitBar and PRs MenuBar cover GitLab and others, with several accounts.
- **GitHub Enterprise Server.** PullBar Pro and PullRequestMenu work with Enterprise installations.
- **Merging from the menu bar.** GitBar can merge in one click.

## What Whoships adds

- **Why CI failed** on your pull requests, from the failed step and job log, not just a red mark.
- **Team review requests** alongside personal ones, in [Needs me](/watchers/pull-requests-waiting-for-my-review/).
- **The organization's state:** [red CI on main and force pushes](/watchers/red-ci-force-pushes/), [stale pull requests and bottlenecks](/watchers/pull-request-cycle-time/), [DORA metrics](/watchers/dora-metrics/), [security alerts](/watchers/security-alerts/) and [CI health](/watchers/github-actions-failures/).
- **Widgets and a desktop dashboard,** not only a menu.

It's read-only: no merging or commenting from Whoships.

## Which to pick

If you want a free list of your own pull requests, any of these apps is a good start; pick by forge and Enterprise support. If you're responsible for more than your own queue, Whoships covers what they don't. See also [Whoships vs Trailer](/compare/whoships-vs-trailer/) and [Whoships vs Gitify](/compare/whoships-vs-gitify/).
