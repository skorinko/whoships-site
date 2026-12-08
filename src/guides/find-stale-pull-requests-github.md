---
title: "How to Find Stale Pull Requests in a GitHub Org"
h1: Find stale pull requests in your GitHub organization
short: Find stale pull requests
description: "Search filters to find stale and unreviewed pull requests across a GitHub organization, what to do with them, and how to keep the list on your Mac."
updated: 2026-12-08
order: 8
faqItems:
  - ["What is a stale pull request?", "An open pull request that nobody has updated for a while, often waiting on a review or its author. Whoships counts a pull request as stale after 3 days without an update, a threshold you can change."]
  - ["How do I search for old pull requests on GitHub?", "Use the updated qualifier with a date: <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> lists open pull requests not updated since that day. Add <code>sort:updated-asc</code> to see the oldest first."]
  - ["Should stale pull requests be closed automatically?", "It depends on the project. Bots that close stale pull requests keep lists short but can frustrate contributors. A list that people see every day usually works better than closing things silently."]
---
<p class="answer">To find stale pull requests in a GitHub organization, search for <code>is:pr is:open org:your-org updated:&lt;DATE</code> with a date a few days ago, sorted by <code>sort:updated-asc</code>. That lists open pull requests nobody has touched since. To see them without searching, Whoships's Flow health watcher flags pull requests idle for 3 days, and those with no review after a day, on your Mac desktop.</p>

## Search filters that find stuck pull requests

Replace `your-org` and the date:

<div class="table">

| What you want | Search |
|---|---|
| Open PRs not updated since a date | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| Open PRs with no review yet | `is:pr is:open org:your-org review:none draft:false` |
| PRs waiting for a re-review | `is:pr is:open org:your-org review:changes_requested` |
| Old drafts | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

These work in GitHub's search box and on the [Pull requests dashboard](https://github.com/pulls). They're snapshots: you have to run them again to see what changed.

## Why pull requests go stale

- **No reviewer.** Nobody was requested, or the request went to a team and everyone assumed someone else would take it.
- **One overloaded reviewer.** The same person is requested on everything. See [code review bottlenecks](/guides/code-review-bottlenecks-github/).
- **Too big to review.** Large pull requests wait longest. Whoships flags pull requests over 1,000 changed lines.
- **Blocked on CI or the author.** A failing check or requested changes the author hasn't addressed.

## What to do with a stale pull request

1. Ask the author whether it's still wanted. If not, close it with a note.
2. If it's waiting for review, request a specific person instead of a team.
3. If it's too big, ask for it to be split.
4. If it's blocked on CI, check [why the run failed](/guides/why-github-actions-failed/).

## Keep the list in view

Whoships's [Flow health watcher](/watchers/pull-request-cycle-time/) lists, every 15 minutes:

- stale pull requests: no update for 3 days (a warning after 9);
- pull requests with no review a day after opening;
- pull requests over 1,000 changed lines, and drafts older than 7 days;
- reviewers with three or more pending requests;
- branches with no commits for 30 days and no pull request.

All thresholds can be changed in Settings › Rules. See also [stale pull request](/glossary/stale-pull-request/) in the glossary.
