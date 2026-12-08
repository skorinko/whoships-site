---
title: "What Is Deployment Frequency? DORA Metric Explained"
h1: Deployment frequency
short: Deployment frequency
description: "Deployment frequency is how often a team ships to production, one of the DORA metrics. How it's counted from GitHub, and what the trend tells you."
updated: 2026-12-08
order: 1
faqItems:
  - ["What counts as a deployment?", "A change reaching production. From GitHub data that's a deployment to a production environment, a published release, or a merge into a production branch, depending on how the repository ships."]
  - ["Is deploying more often always better?", "More frequent, smaller deploys usually mean less risk per deploy and faster feedback. It's a signal about batch size and pipeline health, not a target to game."]
  - ["Per repository or per team?", "Both are useful. Per repository shows which services ship rarely; the organization total shows the overall pace."]
---
<p class="answer">Deployment frequency is how often a team deploys to production, counted over a period such as deploys per week. It's one of the DORA metrics for software delivery throughput. Teams that deploy often tend to ship smaller changes, which are easier to review, test and roll back.</p>

## How is it calculated?

**Number of production deployments ÷ length of the period.** DORA's own guide also allows measuring it as the time between deployments.

The hard part is deciding what a deployment is. From GitHub data:

<div class="table">

| How the repository ships | What to count |
|---|---|
| Deploys from GitHub Actions with `environment: production` | Deployments to that environment |
| Publishes GitHub releases | Releases |
| Continuous deployment from `main` | Merges into the production branch |

</div>

## How does Whoships measure it?

The [Delivery (DORA) watcher](/watchers/dora-metrics/) checks each repository in that order, Deployments first, and shows which source it used. It counts deploys over the last 30 days, per repository and for the organization, with the change against the period before. Production branch and environment names are in Settings › Rules. Step by step in [measuring DORA metrics from GitHub](/guides/dora-metrics-github/).

Whoships labels the result with a band: **Elite** at 7 or more deploys a week, **High** at 1 or more, **Medium** at one every four weeks or more, **Low** below that. Treat the band as a rough guide and the trend as the real signal.

## Related

- [Lead time for changes](/glossary/lead-time-for-changes/)
- [Track deploys with GitHub Deployments](/guides/github-deployments-production/)
