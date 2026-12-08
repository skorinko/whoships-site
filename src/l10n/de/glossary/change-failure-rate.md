---
title: "Was ist die Change-Failure-Rate? DORA-Metrik erklärt"
h1: Change-Failure-Rate
short: Change-Failure-Rate
description: "Die Change-Failure-Rate ist der Anteil der Deployments, die eine Korrektur, einen Rollback oder Hotfix brauchen. So misst du sie mit GitHub-Daten."
updated: 2026-12-08
order: 3
faqItems:
  - ["Was zählt als fehlgeschlagene Änderung?", "Ein Deployment, das sofortiges Eingreifen brauchte, etwa einen Rollback, einen Hotfix oder einen Patch. Ein Bug, der Wochen später auffällt, zählt meist nicht."]
  - ["Woher weiß GitHub, dass ein Deploy fehlgeschlagen ist?", "An dem, was darauf folgt. Ein Revert oder Hotfix, der kurz nach einem Deploy gemergt wird, oder ein Deployment, das GitHub als fehlgeschlagen meldet, markiert ihn. Incidents, die außerhalb von GitHub behoben werden, etwa durch ein umgelegtes Feature-Flag, fehlen dabei."]
  - ["Ist eine Change-Failure-Rate von 0 % gut?", "Über einen langen Zeitraum heißt das meist, dass Fehlschläge nicht erkannt oder nicht gekennzeichnet werden. Prüfe, ob Hotfixes und Reverts den Mustern folgen, nach denen dein Tool sucht."]
---
<p class="answer">Die Change-Failure-Rate ist der Prozentsatz der Deployments in Produktion, die sofortiges Eingreifen brauchen, etwa einen Rollback oder einen Hotfix. Sie ist eine der DORA-Metriken für die Stabilität der Auslieferung. Lies sie zusammen mit der Deployment-Häufigkeit: Öfter ausliefern ist nur ein Fortschritt, wenn Änderungen nicht öfter fehlschlagen.</p>

## Wie wird sie berechnet?

**Deployments, die eine Korrektur brauchten ÷ alle Deployments**, über einen Zeitraum.

GitHub weiß nichts von Incidents, sieht aber, wie Teams sie beheben. Ein Deployment zählt als fehlgeschlagen, wenn kurz danach:

- ein Revert gemergt wird (ein Pull Request, dessen Titel mit „Revert“ beginnt);
- ein Hotfix gemergt wird (ein Branch `hotfix/*` oder ein Label wie `hotfix`, `incident`, `sev1`, `sev2`);
- oder GitHub das Deployment selbst als fehlgeschlagen meldet.

## Wie misst Whoships sie?

Der [Wächter Delivery (DORA)](/de/watchers/dora-metrics/) zählt einen Deploy als fehlgeschlagen, wenn innerhalb von 24 Stunden danach ein Hotfix oder Revert landet oder wenn das Deployment fehlgeschlagen ist. Die Muster für Branches, Labels und Titel von Hotfixes findest du unter Einstellungen › Regeln, damit du sie an die Gewohnheiten deines Teams anpassen kannst. Er zeigt die Rate der letzten 30 Tage pro Repository und insgesamt und listet die letzten fehlgeschlagenen Deploys mit der Zeit bis zur Behebung.

Die Stufen in Whoships: **Elite** bei 5 % oder weniger, **Hoch** bis 10 %, **Mittel** bis 15 %, **Niedrig** darüber.

## Wo die Schätzung an Grenzen stößt

Rollbacks durch erneutes Deployen eines alten Builds, umgelegte Feature-Flags und Konfigurationsänderungen außerhalb von GitHub erscheinen nicht. Wenn deine Incidents woanders erfasst werden, misst eine Plattform, die dein Incident-Tool liest, das genauer; siehe [Whoships vs. Plattformen für Engineering-Metriken](/de/compare/whoships-vs-engineering-metrics-platforms/).

## Verwandte Begriffe

- [Wiederherstellungszeit](/de/glossary/time-to-restore/)
- [Deployment-Häufigkeit](/de/glossary/deployment-frequency/)
