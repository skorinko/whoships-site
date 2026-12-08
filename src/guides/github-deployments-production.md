---
title: "Track Production Deploys with GitHub Deployments"
h1: Track production deploys with GitHub Deployments
short: GitHub Deployments for production
description: "How a GitHub Actions job with environment: production records deployments, where to see them, what each plan allows, and why DORA needs them."
updated: 2026-12-08
order: 12
faqItems:
  - ["How do I create a GitHub deployment from a workflow?", "Add <code>environment: production</code> to the job that deploys. GitHub then records a deployment for that environment and updates its status as the job runs."]
  - ["Can I use environments on private repositories for free?", "On GitHub Free, environments work only in public repositories. GitHub Pro and Team can configure them for private repositories, but required reviewers and wait timers on private repositories need GitHub Enterprise."]
  - ["Do I need Deployments for DORA metrics?", "No, but they make them more accurate. Without them, tools have to guess deploys from releases or merges to a production branch, and can't see deploys that failed."]
---
<p class="answer">To track production deploys on GitHub, add <code>environment: production</code> to the GitHub Actions job that deploys. GitHub then records a deployment each time the job runs, with a status that follows the job: in progress, success or failure. The repository's Deployments page shows the history, and tools that measure DORA metrics can count real deploys instead of guessing from merges.</p>

<p class="small">GitHub facts checked in GitHub Docs on 8 December 2026.</p>

## Set it up

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

The first run creates the `production` environment if it doesn't exist. You can also create it under **Settings › Environments** to add protection rules and secrets.

## What GitHub records

- A **deployment** for the environment each time the job runs.
- **Deployment statuses** as the job progresses: queued, in progress, success, failure, error or inactive.
- The commit, the workflow run and the environment URL, if you set one.

You'll find them on the repository's home page under **Deployments** in the right sidebar: active deployments, a timeline per environment and the full history.

## Environment protection by plan

<div class="table">

| Feature | Free | Pro / Team | Enterprise |
|---|---|---|---|
| Environments in private repositories | No | Yes | Yes |
| Deployment branch and tag rules | Public repos | Yes | Yes |
| Environment secrets and variables | Public repos | Yes | Yes |
| Required reviewers, wait timers (private repos) | No | No | Yes |

</div>

## Why it matters for DORA metrics

[Deployment frequency](/glossary/deployment-frequency/), [lead time](/glossary/lead-time-for-changes/), [change failure rate](/glossary/change-failure-rate/) and [time to restore](/glossary/time-to-restore/) all depend on knowing when production changed. Releases and merges to `main` are guesses; a deployment to `production` is a fact, including when it failed.

Whoships's [Delivery (DORA) watcher](/watchers/dora-metrics/) uses Deployments to a production environment first when a repository has them, then releases, then merges to a production branch, and shows which source each repository uses. Environment names that count as production (`production`, `prod`, `live` by default) are in Settings › Rules.
