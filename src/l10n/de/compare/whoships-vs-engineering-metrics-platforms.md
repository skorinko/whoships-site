---
title: "Whoships vs. LinearB und Swarmia für DORA-Metriken"
h1: Whoships vs. Plattformen für Engineering-Metriken
short: Whoships vs. LinearB und Swarmia
description: "LinearB und Swarmia sind Cloud-Plattformen für DORA- und Engineering-Metriken mit Preis pro Entwickler. Wann sie besser passen und wann Whoships reicht."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Was kosten LinearB und Swarmia?", "Am 20. November 2026 nannte LinearB $29 pro Nutzer und Monat (jährlich, mindestens 50 Nutzer) mit 45 Tagen Testzeit und ohne kostenlose Stufe. Swarmia war bis 9 Entwickler kostenlos, danach ab $45 pro Entwickler und Monat bei jährlicher Abrechnung."]
  - ["Brauchen sie einen Admin der Organisation?", "Ja. Beide werden als GitHub App in der Organisation installiert, wofür Owner- oder Admin-Rechte nötig sind. Whoships meldet sich als du an und braucht höchstens die Genehmigung seiner OAuth-App durch einen Owner."]
  - ["Kann Whoships eine Metrik-Plattform in einem großen Unternehmen ersetzen?", "Meist nicht. Whoships ist eine persönliche Mac-Ansicht einer Organisation. Große Unternehmen, die der Leitung Metriken pro Team berichten, brauchen eine Plattform."]
---
<p class="answer">LinearB und Swarmia sind Cloud-Plattformen, die DORA- und andere Engineering-Metriken für ganze Unternehmen messen, mit Team-Berichten, Benchmarks und Integrationen, zu einem Preis pro Entwickler und Monat. Whoships ist eine Mac-App, die die vier DORA-Metriken, Flow-Gesundheit und CI-Gesundheit für eine GitHub-Organisation auf deinem eigenen Mac berechnet, für einmalig €19.99. Für ein kleines Team oder einen einzelnen Lead reicht Whoships oft aus; für Berichte über viele Teams ist eine Plattform die bessere Wahl.</p>

<p class="small">Fakten zu LinearB und Swarmia geprüft auf ihren Preisseiten und in ihrer Dokumentation am 20. November 2026. Preise ändern sich; schau auf ihren Websites nach.</p>

## Auf einen Blick

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| Art | Cloud-Plattform | Cloud-Plattform | Mac-App, kein Server |
| DORA-Metriken | Deployment-Häufigkeit, Zykluszeit, Change-Failure-Rate, MTTR | Deployment-Häufigkeit, Durchlaufzeit für Änderungen, Zeit bis zum Deploy, Change-Failure-Rate, MTTR | Deployment-Häufigkeit, Durchlaufzeit, Change-Failure-Rate, Wiederherstellungszeit |
| Preis | $29 pro Nutzer und Monat, jährlich, mindestens 50 Nutzer; Enterprise $59 | Kostenlos bis 9 Entwickler; Standard $45, Enterprise $55 pro Entwickler und Monat, jährlich | Einmalig €19.99 pro Person, nach 14 Tagen kostenlos |
| Einrichtung | GitHub App, installiert von einem Owner oder Admin der Org | GitHub App, installiert mit Admin-Rechten | Anmeldung als du selbst; ein Owner muss eventuell die OAuth-App genehmigen |
| Wohin deine Daten gehen | In ihre Cloud | In ihre Cloud | Bleiben auf deinem Mac |
| Team-Berichte, Benchmarks, Umfragen | Ja | Ja | Nein |
| Daten aus Issue-Tracker und Incidents | Jira und andere Integrationen | Integrationen und API | Nein (nur GitHub) |
| Auf deinem Schreibtisch | Nein (Web) | Nein (Web, Slack) | Widgets, Menüleiste, Dashboard |
| Reviews, die auf dich warten, Gründe für CI-Fehler | Nein | Nein | Ja |

</div>

## Wann eine Plattform die bessere Wahl ist

- Du brauchst **Metriken pro Team** für viele Teams, geteilt mit der Leitung, mit Verlauf und Benchmarks.
- Du willst Fehlschläge und Wiederherstellungen aus **Incidents** (PagerDuty, Jira) messen, statt sie aus Hotfixes und Reverts abzuleiten.
- Du nutzt neben GitHub auch **GitLab, Bitbucket oder Azure DevOps**, oder GitHub Enterprise Server.
- Du willst **Workflow-Automatisierung, Entwicklerumfragen** oder Berichte zu Investitionen.

## Wann Whoships reicht

- Du bist **Teamlead, Staff Engineer oder CTO eines kleinen Unternehmens** und willst Delivery-Trends selbst sehen, nicht berichten.
- Du kannst oder willst **keine GitHub App** mit Zugriff auf die ganze Organisation installieren oder die Metadaten deines Codes in eine weitere Cloud schicken.
- Du willst die Zahlen **neben deiner täglichen Arbeit**: Dieselben Widgets zeigen die Reviews, die auf dich warten, rote CI auf `main` und fehlschlagende Workflows.

## Wie Whoships DORA misst

Deploys kommen aus GitHub Deployments in ein Produktions-Environment, sonst aus Releases, sonst aus Merges in einen Produktions-Branch. Ein Deploy zählt als fehlgeschlagen, wenn innerhalb von 24 Stunden ein Hotfix oder Revert landet. Mehr beim [Wächter Delivery (DORA)](/de/watchers/dora-metrics/) und in der Anleitung zu [DORA-Metriken aus GitHub](/de/guides/dora-metrics-github/).
