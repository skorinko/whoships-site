---
title: "Whoships for Engineering Managers: Team at a Glance"
h1: Whoships for engineering managers
short: For engineering managers
description: "How engineering managers use Whoships: who is working on what, review bottlenecks, cycle time and DORA delivery, from GitHub data, on the Mac desktop."
updated: 2026-12-08
order: 2
faqItems:
  - ["Is Whoships a developer productivity tracker?", "No. It shows the same branches, pull requests and runs everyone in the organization can see on GitHub. Active people counts activity, not performance, and Whoships keeps no history of individuals."]
  - ["Can I share the numbers with my team?", "Whoships is a personal view on your Mac. Many managers put the desktop dashboard on screen in a standup or retro instead of sending a report."]
  - ["Does it connect to Jira or Linear?", "No. Who's on what finds ticket keys such as ENG-123 in branch names and pull request titles, so they show up without connecting either tool."]
---
<p class="answer">An engineering manager needs to know where work is stuck and how delivery is trending, without asking for status updates or opening a metrics platform. Whoships shows it from GitHub on your Mac: who is working on what, which pull requests wait for review and on whom, cycle time, and the four DORA metrics, refreshed in the background.</p>

## What does an engineering manager need to see?

<div class="table">

| Question | Watcher | Refresh |
|---|---|---|
| What is everyone working on right now? | [Who's on what](/watchers/who-is-working-on-what/) | 15 minutes |
| Where is review stuck, and who has too many requests? | [Flow health](/watchers/pull-request-cycle-time/) | 15 minutes |
| How fast and how safely do we ship? | [Delivery (DORA)](/watchers/dora-metrics/) | 60 minutes |
| Is something on fire right now? | [Attention](/watchers/red-ci-force-pushes/) | 15 minutes |
| Who is carrying the reviews this week? | [Active people](/watchers/team-activity/) | 15 minutes |

</div>

## Use it in your routines

- **Before standup:** Who's on what lists each person's branches, open pull request, ticket keys and what they shipped in the last 48 hours. Standup can then be about blockers. See [running a standup from your desktop dashboard](/guides/standup-from-github-dashboard/).
- **In one-on-ones:** Flow health shows the pull requests that waited longest and the reviewers with three or more pending requests. It's a better starting point than “how's it going?”.
- **Monthly:** Delivery shows deploy frequency, lead time, change failure rate and time to restore, each with its trend. More in [measuring DORA metrics from GitHub](/guides/dora-metrics-github/).

## What Whoships deliberately doesn't do

It doesn't rank developers, track hours or keep a history of individuals. Active people is labelled as activity because counts of pull requests say nothing about the value of the work. Use it to spot overloaded reviewers and people who have gone quiet, then talk to them.

## Whoships or a metrics platform?

If you need numbers per team for many teams, reported upward with history and benchmarks, a platform such as LinearB or Swarmia is the better tool. If you lead one or a few teams and want the signals next to your daily work, Whoships is enough for €19.99 once. See [Whoships vs engineering-metrics platforms](/compare/whoships-vs-engineering-metrics-platforms/).

[Download Whoships](/download) and try it with sample data, no account needed.
