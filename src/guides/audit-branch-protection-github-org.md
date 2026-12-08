---
title: "Audit Branch Protection Across a GitHub Org"
h1: Audit branch protection across your GitHub organization
short: Audit branch protection
description: "How to check which repositories in a GitHub organization leave main unprotected: branch protection rules, rulesets, what each plan supports, and the APIs."
updated: 2026-12-08
order: 14
faqItems:
  - ["What's the difference between branch protection rules and rulesets?", "Both protect branches. Several rulesets can apply to one branch at once and can be turned off without deleting them; only one branch protection rule applies per branch. When both apply, the most restrictive setting wins."]
  - ["Can I protect every repository at once?", "Yes, with organization rulesets, available on GitHub Team since June 2025 and on Enterprise. One ruleset can target the default branch of many repositories."]
  - ["Which plan do I need to protect private repositories?", "Branch protection and rulesets on private repositories need GitHub Pro, Team or Enterprise. GitHub Free covers public repositories."]
---
<p class="answer">To audit branch protection across a GitHub organization, check each repository's default branch for an active ruleset or branch protection rule that requires a pull request review and status checks and blocks force pushes and deletion. GitHub has no single page that lists unprotected branches across an organization, so either query the API per repository or use a tool that does it for you.</p>

<p class="small">GitHub facts checked in GitHub Docs and the GitHub changelog on 8 December 2026.</p>

## What "protected" should mean

<div class="table">

| Setting | Why |
|---|---|
| Require a pull request with at least one approval | No unreviewed code on `main` |
| Require status checks to pass | No red builds merged |
| Block force pushes | History can't be rewritten |
| Block deletion | The branch can't disappear |
| Apply to administrators | No quiet exceptions |

</div>

## Rulesets or branch protection?

- **Branch protection rules** are per repository; one rule applies to a branch.
- **Repository rulesets** can stack, can be disabled without deleting them, and anyone with read access can see them.
- **Organization rulesets** target many repositories at once. They're on GitHub Team (since June 2025) and Enterprise, so you can protect every default branch with one ruleset.
- When a ruleset and a branch protection rule both apply, GitHub combines them and the most restrictive setting wins.
- **Rule insights** (Settings › Rules, generally available since August 2026) shows how rules were evaluated and which repositories bypass them most.

## Check with the API

- `GET /orgs/{org}/rulesets` lists the organization's rulesets.
- `GET /repos/{owner}/{repo}/rules/branches/{branch}` returns every rule that applies to a branch, from any ruleset.
- `GET /repos/{owner}/{repo}/branches/{branch}/protection` returns a classic branch protection rule.

There's no single call for the whole organization: list the repositories, then check each default branch.

## Keep gaps visible

Whoships's [Security watcher](/watchers/security-alerts/) checks the default branch of each watched repository every hour, for both classic rules and rulesets. It lists unprotected default branches, and protected ones with gaps: no required review, no required checks, force pushes allowed, deletion allowed, or admins exempt. It also lists pull requests merged without approval and new outside collaborators. If your account can't read a repository's rules, the card says so.
