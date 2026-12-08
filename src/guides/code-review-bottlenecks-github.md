---
title: "Spot Code Review Bottlenecks in a GitHub Org"
h1: Spot code review bottlenecks in your GitHub organization
short: Code review bottlenecks
description: "Where code review gets stuck in a GitHub organization: overloaded reviewers, team requests nobody picks up, big PRs, and GitHub settings that help."
updated: 2026-12-08
order: 9
faqItems:
  - ["How do I see how many reviews one person has pending?", "Search <code>is:pr is:open org:your-org review-requested:LOGIN</code>. Whoships's Flow health watcher lists every reviewer with three or more pending requests automatically."]
  - ["What's the difference between round robin and load balance?", "Both are GitHub team review assignment settings. Round robin picks whoever has gone longest without a request; load balance aims for an equal number of reviews per person over 30 days, counting outstanding ones."]
  - ["Do CODEOWNERS cause bottlenecks?", "They can. Owners are requested automatically when their files change, so a small group that owns a busy area gets most requests. Spread ownership or use a team as the owner with load-balanced assignment."]
---
<p class="answer">Code review gets stuck in a few predictable places: one person who is requested on everything, team requests that nobody picks up, and pull requests too big to review. To find them, count pending review requests per person and look for pull requests with no review a day after opening. Whoships's Flow health watcher shows both on your Mac desktop.</p>

## The four usual bottlenecks

<div class="table">

| Bottleneck | Sign | Fix |
|---|---|---|
| One overloaded reviewer | Same person has many pending requests | Load-balanced team assignment, more owners |
| Team request nobody owns | PRs requested from a team sit unreviewed | Assign individuals from the team automatically |
| Pull requests too big | Large PRs wait longest and get shallow reviews | Ask for smaller PRs; flag ones over a size |
| Reviews in another time zone | First review always next day | Reviewers in the author's time zone, or async-friendly PR descriptions |

</div>

## Find them with GitHub search

- A person's queue: `is:pr is:open org:your-org review-requested:LOGIN`
- Unreviewed pull requests: `is:pr is:open org:your-org review:none draft:false`
- A team's queue: `is:pr is:open team-review-requested:your-org/team-name`

Run the first one for each reviewer and you'll see who carries the load.

## GitHub settings that help

- **Team review assignment** (team settings › Code review): when a team is requested, GitHub assigns specific members instead. *Round robin* picks whoever has gone longest without a request; *load balance* aims for an equal number of reviews over 30 days and counts outstanding ones. Members who set their status to busy are skipped.
- **CODEOWNERS**: owners are requested automatically when their files change. Use a team as owner, with load balancing, rather than one person.
- **Scheduled reminders** (GitHub Team): post pending reviews to Slack or Teams at set times.

## Keep the bottlenecks visible

Whoships's [Flow health watcher](/watchers/pull-request-cycle-time/) refreshes every 15 minutes and lists:

- reviewers with three or more pending requests (a warning at six);
- pull requests with no review a day after opening;
- pull requests over 1,000 changed lines;
- the median [time to first review](/glossary/time-to-first-review/) and [cycle time](/glossary/pull-request-cycle-time/).

Each reviewer sees their own queue in [Needs me](/watchers/pull-requests-waiting-for-my-review/), and each author sees who they're waiting for in [I'm waiting on](/watchers/my-pull-requests-waiting-on-review/).
