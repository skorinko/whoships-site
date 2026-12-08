---
title: "Run a Standup from Your GitHub Desktop Dashboard"
h1: Run a standup from your GitHub dashboard
short: Standup from a GitHub dashboard
description: "Shorter standups from GitHub data: what each person is working on, what shipped, what's blocked in review and what's on fire, ready before the meeting."
updated: 2026-12-08
order: 7
faqItems:
  - ["Can a standup be fully async with GitHub data?", "Partly. Branches, pull requests and merges show what people are working on and what shipped. They don't show plans, worries or work outside GitHub, so keep a short written or spoken update for those."]
  - ["Where do the ticket keys come from?", "Whoships finds keys like ENG-123 in branch names and pull request titles, using the pattern in Settings › Rules, so Jira and Linear keys appear without connecting either tool."]
  - ["Should I show the dashboard on a shared screen?", "It works well in a meeting: turn on the desktop dashboard on the Mac that shares its screen. Each person's row is the same information anyone in the organization can see on GitHub."]
---
<p class="answer">Most of what a standup covers is already in GitHub: what each person is working on, what they shipped yesterday, and which pull requests wait for review. Look at that before the meeting, or share it on screen, and the standup can be about blockers instead of status. Whoships gathers it on your Mac desktop in one view.</p>

## What GitHub already knows about yesterday and today

<div class="table">

| Standup question | Where it is on GitHub | In Whoships |
|---|---|---|
| What did you do yesterday? | Merged pull requests and pushes | [Who's on what](/watchers/who-is-working-on-what/): shipped in the last 48 hours |
| What are you doing today? | Branches pushed this week, open pull requests | Who's on what: branches, open PR, ticket keys |
| What's blocking you? | Pull requests waiting for review or CI | [Flow health](/watchers/pull-request-cycle-time/) and each person's [I'm waiting on](/watchers/my-pull-requests-waiting-on-review/) |
| Is anything broken? | Red CI on `main`, hotfixes | [Attention](/watchers/red-ci-force-pushes/) |

</div>

## A ten-minute standup in three steps

1. **Two minutes before, look at the dashboard.** Turn on the [desktop dashboard](/github-dashboard-mac/) from the menu bar. Who's on what lists each person's branches, open pull request and ticket keys, and what they merged in the last 48 hours.
2. **Start with what's on fire.** If Attention shows red CI on `main` or a hotfix, that comes first.
3. **Then go round for blockers only.** Flow health lists pull requests with no review after a day, stale pull requests and reviewers with three or more pending requests. Ask about those, and let people add what GitHub can't show.

## Without Whoships

You can get most of this from GitHub directly:

- Merged pull requests since yesterday: search `is:pr is:merged org:your-org merged:>=2026-12-07`.
- Open pull requests by person: `is:pr is:open org:your-org author:LOGIN`.
- Pull requests waiting for a first review: `is:pr is:open org:your-org review:none draft:false`.

It takes a few searches per person, which is why most teams don't do it. That's the work Whoships does in the background every 15 minutes.

## Keep it fair

Who's on what shows activity on GitHub, not effort or value. Someone pairing, reviewing, writing docs or debugging production may have no new branch. Use the view to start conversations, not to judge them. More on this in [Whoships for engineering managers](/for/engineering-managers/).
