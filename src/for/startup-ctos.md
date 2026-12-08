---
title: "Whoships for Startup CTOs: Delivery Without a Platform"
h1: Whoships for startup CTOs
short: For startup CTOs
description: "How startup CTOs use Whoships to see delivery, security alerts, CI and who is shipping what across the GitHub org, without buying a metrics platform."
updated: 2026-12-08
order: 3
faqItems:
  - ["Do I need to install anything in our repositories or CI?", "No. Whoships reads GitHub's API with your own sign-in. There is no GitHub App to install, no webhook and no pipeline change."]
  - ["Does every engineer need a license?", "Only the people who use Whoships. A license is personal and covers the Macs that person uses. Many teams start with the CTO or tech lead."]
  - ["Can Whoships see security alerts?", "Yes, if your account can: GitHub shows Dependabot, code scanning and secret scanning alerts to admins and security managers, and only where the features are on. Whoships lists what it couldn't read."]
---
<p class="answer">A startup CTO wants to know whether the team is shipping, whether anything is broken, and whether there's a security problem, without paying per seat for a metrics platform or setting one up. Whoships shows all three from GitHub on your Mac: DORA delivery metrics, red CI and risky pushes, and Dependabot, code scanning and branch protection gaps, for a one-time €19.99.</p>

## The three questions a CTO asks every day

<div class="table">

| Question | Watcher |
|---|---|
| Are we shipping? Deploys per week, lead time, failures | [Delivery (DORA)](/watchers/dora-metrics/) |
| Is anything broken? Red `main`, force pushes, unreviewed merges, hotfixes | [Attention](/watchers/red-ci-force-pushes/) |
| Are we exposed? Critical alerts, unprotected `main`, new outside collaborators | [Security](/watchers/security-alerts/) |

</div>

Add [CI health](/watchers/github-actions-failures/) if CI minutes or flaky builds are a cost, and [Who's on what](/watchers/who-is-working-on-what/) if you want to see what each person is shipping without asking.

## Why not a metrics platform yet?

Platforms like LinearB and Swarmia are built for many teams and leadership reporting. They're priced per developer per month and installed as a GitHub App with organization-wide access. For a team of five to thirty, that's often more process than you need. Whoships needs no installation in your organization, keeps the data on your Mac, and costs €19.99 once per person. When you outgrow it, the [comparison with metrics platforms](/compare/whoships-vs-engineering-metrics-platforms/) explains what you'd gain.

## Setup

1. [Download Whoships](/download) and sign in with GitHub. If your organization restricts OAuth apps, as an owner you can grant Whoships access yourself when you authorize it.
2. Choose the organization. In “all repositories” mode Whoships watches up to 100 repositories, skipping those with no pushes for 60 days.
3. Turn on the [desktop dashboard](/github-dashboard-mac/) from the menu bar, or add an extra large widget with Delivery and Security.
4. If your production branch or environment isn't `main` or `production`, set it in Settings › Rules so DORA metrics count the right deploys. See [measuring DORA metrics from GitHub](/guides/dora-metrics-github/).
