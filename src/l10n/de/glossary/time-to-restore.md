---
title: "Was ist die Wiederherstellungszeit? DORA-Metrik erklärt"
h1: Wiederherstellungszeit (Time to Restore)
short: Wiederherstellungszeit
description: "Die Wiederherstellungszeit (bei DORA heute Failed Deployment Recovery Time) misst die Erholung nach einem fehlgeschlagenen Deploy, gemessen mit GitHub."
updated: 2026-12-08
order: 4
faqItems:
  - ["Ist die Wiederherstellungszeit dasselbe wie MTTR?", "Fast. DORA nannte sie früher Time to Restore Service (oft als MTTR geschrieben). Seit 2023 misst sie gezielt die Erholung nach fehlgeschlagenen Deployments, als Failed Deployment Recovery Time, und lässt Ausfälle weg, die keine Änderung verursacht hat."]
  - ["Warum der Median?", "Ein einziger langer Incident kann einen Durchschnitt dominieren. Der Median zeigt, wie lange eine typische Wiederherstellung dauert."]
  - ["Wie verkürze ich sie?", "Mach Rollbacks und Hotfixes schnell: kleine Deploys, ein kurzer Weg in Produktion für Korrekturen und Feature-Flags, um eine Änderung ohne Deploy abzuschalten."]
---
<p class="answer">Die Wiederherstellungszeit gibt an, wie lange es nach einem fehlgeschlagenen Deployment dauert, bis Nutzer wieder funktionierende Software haben. DORA nennt sie heute Failed Deployment Recovery Time und zählt nur Fehlschläge, die eine Änderung verursacht hat, keine anderen Ausfälle. Sie ist das Stabilitäts-Gegenstück zur Durchlaufzeit: wie schnell du reparieren kannst, nicht nur wie schnell du auslieferst.</p>

## Wie wird sie berechnet?

Für jedes fehlgeschlagene Deployment: **Zeitpunkt, an dem die Korrektur in Produktion ankam − Zeitpunkt des fehlgeschlagenen Deployments**, dann der Median über einen Zeitraum.

In GitHub-Daten ist die Korrektur meist:

- der Hotfix oder Revert, der auf den fehlgeschlagenen Deploy folgte, oder
- der nächste erfolgreiche Deploy.

## Wie misst Whoships sie?

Der [Wächter Delivery (DORA)](/de/watchers/dora-metrics/) markiert einen Deploy als fehlgeschlagen, wenn innerhalb von 24 Stunden ein Hotfix oder Revert landet oder wenn das Deployment fehlgeschlagen ist, und misst die Zeit bis zu dieser Korrektur oder zum nächsten guten Deploy. Die letzten fehlgeschlagenen Deploys erscheinen in der Liste mit einem Chip „Behoben in“. Der Median umfasst die letzten 30 Tage.

Die Stufen in Whoships: **Elite** unter einer Stunde, **Hoch** unter einem Tag, **Mittel** unter einer Woche, **Niedrig** darüber.

## Verwandte Begriffe

- [Change-Failure-Rate](/de/glossary/change-failure-rate/)
- [DORA-Metriken aus GitHub messen](/de/guides/dora-metrics-github/)
