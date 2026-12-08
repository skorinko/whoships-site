---
title: "See Dependabot Alerts for a Whole GitHub Organization"
h1: Dependabot alerts for a whole organization
short: Dependabot alerts for an organization
description: "Where to see Dependabot alerts across every repository in a GitHub organization: the security overview, filters, who can see them, and the API."
updated: 2026-12-08
order: 10
faqItems:
  - ["Who can see Dependabot alerts for the whole organization?", "Organization owners and security managers see alerts for all repositories. Other members see alerts only for repositories where they have access to security alerts."]
  - ["Is there an API for organization Dependabot alerts?", "Yes: <code>GET /orgs/{org}/dependabot/alerts</code>. The caller must be an owner or security manager, and a classic token needs the <code>security_events</code> scope."]
  - ["Why does Whoships say some alerts couldn't be read?", "GitHub only returns alerts the signed-in account is allowed to see, and only where Dependabot is enabled. Whoships lists the repositories it couldn't read in the Security card's notes."]
---
<p class="answer">To see Dependabot alerts for every repository in a GitHub organization, open the organization's <strong>Security</strong> tab: the security overview lists alerts across repositories, with filters for severity, ecosystem, package and repository. Organization owners and security managers see everything. To keep the critical ones in view without opening GitHub, Whoships's Security watcher shows them on your Mac desktop.</p>

<p class="small">GitHub facts checked in GitHub Docs on 8 December 2026.</p>

## Where to find them on GitHub

1. Open your organization on github.com and click the **Security** tab (shown as Security and quality on newer accounts).
2. Choose **Dependabot** to list alerts across repositories.
3. Filter, for example `severity:critical,high is:open has:patch` for serious alerts that already have a fix.

The Insights section also has a **Dependabot dashboard** with an alert prioritization funnel, which by default narrows alerts to those with a patch, critical or high severity, and an EPSS score of 1% or more.

## Useful filters

<div class="table">

| Filter | Shows |
|---|---|
| `severity:critical,high` | The serious ones |
| `has:patch` | Alerts that a version upgrade fixes |
| `ecosystem:npm` | One package ecosystem |
| `repo:NAME` / `team:NAME` / `topic:NAME` | One repository, team or topic |
| `scope:runtime` | Not development dependencies |

</div>

## Who can see what

- **Owners and security managers:** all repositories.
- **Members:** only repositories where they can see security alerts, usually as admins of those repositories.

The more detailed security overview views come with GitHub's paid security products for Team and Enterprise plans.

## With the API

`GET /orgs/{org}/dependabot/alerts` returns alerts for the organization, filterable by `state`, `severity`, `ecosystem`, `package` and `scope`, up to 100 per page. The caller must be an owner or security manager; a classic token needs `security_events`.

## Keep critical alerts on your desktop

Whoships's [Security watcher](/watchers/security-alerts/) refreshes every hour and shows high and critical Dependabot, code scanning and secret scanning alerts together with branch protection gaps, merges without approval and new outside collaborators. It reads what your account can see and notes what it couldn't. See also [auditing branch protection across an organization](/guides/audit-branch-protection-github-org/).
