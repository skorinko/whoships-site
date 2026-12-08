---
title: "What Is Change Failure Rate? DORA Metric Explained"
h1: Change failure rate
short: Change failure rate
description: "Change failure rate is the share of deployments that need a fix, rollback or hotfix. How it's measured from GitHub data, and where that falls short."
updated: 2026-12-08
order: 3
faqItems:
  - ["What counts as a failed change?", "A deployment that needed immediate intervention, such as a rollback, a hotfix or a patch. A bug found weeks later is usually not counted."]
  - ["How can GitHub know a deploy failed?", "By what follows it. A revert or hotfix merged soon after a deploy, or a deployment GitHub reports as failed, marks it. That misses incidents fixed outside GitHub, such as a feature flag switch."]
  - ["Is a 0% change failure rate good?", "Over a long period it usually means failures aren't being detected or labelled. Check that hotfixes and reverts follow the patterns your tool looks for."]
---
<p class="answer">Change failure rate is the percentage of deployments to production that need immediate intervention, such as a rollback or a hotfix. It's one of the DORA metrics for delivery stability. Read it together with deployment frequency: shipping more often is only progress if changes don't fail more often.</p>

## How is it calculated?

**Deployments that needed a fix ÷ all deployments**, over a period.

GitHub doesn't know about incidents, but it sees how teams fix them. A deployment is counted as failed when, within a short window after it:

- a revert is merged (a pull request whose title starts with “Revert”);
- a hotfix is merged (a `hotfix/*` branch, or a label such as `hotfix`, `incident`, `sev1`, `sev2`);
- or GitHub reports the deployment itself as failed.

## How does Whoships measure it?

The [Delivery (DORA) watcher](/watchers/dora-metrics/) counts a deploy as failed when a hotfix or revert lands within 24 hours after it, or when the deployment failed. Branch, label and title patterns for hotfixes are in Settings › Rules, so you can match your team's habits. It shows the rate over the last 30 days per repository and overall, and lists recent failed deploys with how long they took to fix.

Whoships's bands: **Elite** at 5% or less, **High** up to 10%, **Medium** up to 15%, **Low** above.

## Where the estimate falls short

Rollbacks done by redeploying an old build, feature-flag switches and config changes outside GitHub don't show up. If your incidents are tracked elsewhere, a platform that reads your incident tool measures this more precisely; see [Whoships vs engineering-metrics platforms](/compare/whoships-vs-engineering-metrics-platforms/).

## Related

- [Time to restore](/glossary/time-to-restore/)
- [Deployment frequency](/glossary/deployment-frequency/)
