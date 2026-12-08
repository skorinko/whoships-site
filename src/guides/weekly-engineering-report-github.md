---
title: "A Weekly Engineering Report from GitHub Data"
h1: Build a weekly engineering report from GitHub
short: Weekly engineering report from GitHub
description: "What to put in a weekly engineering report, where each number comes from in GitHub, and how to gather it in minutes instead of an hour of searching."
updated: 2026-12-08
order: 13
faqItems:
  - ["Does GitHub have a weekly summary for an organization?", "Not across a whole organization. Each repository's Insights › Pulse shows the last seven days by default, and the Pull requests dashboard shows your own work."]
  - ["Which numbers belong in a weekly report?", "A few that show flow and stability: what shipped, deploys and failures, pull requests stuck in review, CI health and open critical security alerts. Leave out per-person counts."]
  - ["Can Whoships send the report for me?", "No. Whoships shows the numbers on your Mac; you copy what matters into your report. It has no server and sends nothing."]
---
<p class="answer">A useful weekly engineering report answers four questions: what shipped, how delivery is going, where work is stuck, and what's at risk. All of it can come from GitHub: merged pull requests, deployments, pull requests waiting for review, CI results and security alerts. GitHub has no organization-wide weekly summary, so you either gather it repository by repository or use a tool that already has it.</p>

<p class="small">GitHub facts checked in GitHub Docs on 8 December 2026.</p>

## What to include

<div class="table">

| Section | Numbers | In GitHub | In Whoships |
|---|---|---|---|
| Shipped | Notable merged pull requests | `is:pr is:merged org:your-org merged:>=DATE` | [Who's on what](/watchers/who-is-working-on-what/), [Active repos](/watchers/active-repositories/) |
| Delivery | Deploys, lead time, failures, time to restore | Deployments page per repository | [Delivery (DORA)](/watchers/dora-metrics/) |
| Flow | Stale PRs, time to first review, cycle time | Search filters | [Flow health](/watchers/pull-request-cycle-time/) |
| Stability | Red `main`, hotfixes, flaky workflows | Actions tab per repository | [Attention](/watchers/red-ci-force-pushes/), [CI health](/watchers/github-actions-failures/) |
| Risk | Critical alerts, unprotected branches | Organization Security tab | [Security](/watchers/security-alerts/) |

</div>

## Where GitHub helps

- **Pulse** (a repository's Insights › Pulse) summarizes the last seven days: pull requests opened and merged, issues and commits. One repository at a time.
- The **Pull requests dashboard** at github.com/pulls covers your own pull requests across organizations.
- **Search** with `org:` qualifiers covers the organization, one question at a time.

## A 15-minute routine

1. Open the [desktop dashboard](/github-dashboard-mac/) on Friday morning.
2. Copy the Delivery numbers and their trend.
3. Note the stale pull requests and review bottlenecks from Flow health, with one line on what you'll do about them.
4. List red builds, hotfixes and flaky workflows from Attention and CI health.
5. Add open critical security alerts and branch protection gaps.

## Keep it about the team

Report flow and stability, not individuals. Counts of pull requests per person say nothing about value and change behaviour the wrong way. Whoships's [Active people](/watchers/team-activity/) is meant for spotting overloaded reviewers, not for reports. More in [Whoships for engineering managers](/for/engineering-managers/).
