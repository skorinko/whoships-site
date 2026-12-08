---
title: "LinearB-Alternativen für kleine Teams: DORA günstig"
h1: LinearB-Alternativen für kleine Teams
short: LinearB-Alternativen
description: "LinearB beginnt bei 50 Nutzern. DORA-Metriken aus GitHub für kleine Teams: die Gratisstufe von Swarmia, Apache DevLake oder Whoships für einmalig €19.99."
updated: 2026-12-08
order: 7
faqItems:
  - ["Hat LinearB einen kostenlosen Tarif?", "Laut Preisseite am 8. Dezember 2026 nicht: Die Tarife beginnen bei $29 pro Nutzer und Monat, jährlich abgerechnet, mit mindestens 50 Nutzern, nach einem kostenlosen Test über 45 Tage."]
  - ["Ist Googles Four Keys noch eine Option?", "Google hat das Projekt Four Keys im Januar 2024 archiviert und sagt, dass es nicht mehr gepflegt wird. Apache DevLake ist die aktiv entwickelte Open-Source-Option."]
  - ["Was ist der günstigste Weg zu DORA-Metriken aus GitHub?", "Für ein kleines Team: die Gratisstufe von Swarmia unter 10 Entwicklern, Apache DevLake selbst hosten oder Whoships für einmalig €19.99 pro Person. Jede Option wägt Funktionen gegen Einrichtung oder Kosten anders ab."]
---
<p class="answer">Die Tarife von LinearB beginnen bei 50 Nutzern, damit fällt es für viele kleine Teams weg. Alternativen, die dir trotzdem DORA-Metriken aus GitHub liefern: Swarmia, kostenlos für Unternehmen mit weniger als 10 Entwicklern; Apache DevLake, Open Source und selbst gehostet; und Whoships, eine Mac-App, die die vier DORA-Metriken aus GitHub auf deinem eigenen Mac berechnet, für einmalig €19.99.</p>

<p class="small">Preise und Funktionen geprüft auf der Website jedes Anbieters am 8. Dezember 2026. Preise ändern sich; prüfe sie vor dem Kauf.</p>

## Auf einen Blick

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| Art | Cloud-Plattform | Cloud-Plattform | Selbst gehostet, Open Source | Mac-App |
| Einstiegspreis | $29/Nutzer/Monat, jährlich, mindestens 50 Nutzer | Kostenlos unter 10 Entwicklern; danach $45/Entwickler/Monat, jährlich | Kostenlos (dein Hosting) | Einmalig €19.99 pro Person |
| DORA-Metriken | Ja | Ja | Ja | Ja |
| Einrichtung | GitHub App durch einen Owner oder Admin der Org | GitHub App durch einen Owner der Org | Docker Compose oder Helm, plus Verbindungen | Anmeldung als du selbst |
| Team-Berichte und Verlauf | Ja | Ja | Dashboards (Grafana) | Nein, eine persönliche Ansicht |
| Daten | Cloud des Anbieters | Cloud des Anbieters | Deine Server | Dein Mac |
| Ansicht für die tägliche Arbeit | Nein | Slack-Integration | Nein | Widgets: Reviews, rote CI, Warnungen |

</div>

## Swarmia

Kostenlos für Unternehmen mit weniger als 10 Entwicklern, mit den Standard-Funktionen außer HR-Integrationen und KI; DORA-Metriken sind enthalten. Darüber $45 pro Entwickler und Monat bei jährlicher Abrechnung. Passt gut, wenn du eine echte Plattform willst und klein genug für die Gratisstufe bist, oder bereit, beim Wachsen pro Platz zu zahlen.

## Apache DevLake

Ein Open-Source-Projekt der Apache Foundation, das Deployment-Häufigkeit, Durchlaufzeit, Change-Failure-Rate und Wiederherstellungszeit aus GitHub und anderen Tools berechnet, mit Grafana-Dashboards. Du betreibst es selbst mit Docker Compose oder Helm und richtest die Verbindungen ein. Passt gut, wenn jemand da ist, der es hostet und pflegt. (Googles älteres Projekt Four Keys wurde im Januar 2024 archiviert.)

## Whoships

Eine Mac-App, die GitHub mit deiner eigenen Anmeldung liest und [DORA-Metriken](/de/watchers/dora-metrics/) pro Repository und insgesamt zeigt, neben dem, was du täglich prüfst: [Reviews, die auf dich warten](/de/watchers/pull-requests-waiting-for-my-review/), [rote CI auf main](/de/watchers/red-ci-force-pushes/), [liegengebliebene Pull Requests](/de/watchers/pull-request-cycle-time/) und [Sicherheitswarnungen](/de/watchers/security-alerts/). Keine Installation in deiner Organisation, kein Server, einmalig €19.99.

## Wann LinearB trotzdem die bessere Wahl ist

Hast du 50 oder mehr Engineers und brauchst Berichte pro Team für die Leitung, Workflow-Automatisierung oder GitLab, Bitbucket und Azure DevOps neben GitHub, dann kann LinearB (oder ein bezahlter Tarif von Swarmia) weit mehr als ein persönliches Tool. Siehe [Whoships vs. Plattformen für Engineering-Metriken](/de/compare/whoships-vs-engineering-metrics-platforms/).

## Wie Whoships DORA misst

Deploys kommen aus GitHub Deployments in Produktion, sonst aus Releases, sonst aus Merges in einen Produktions-Branch; ein Deploy zählt als fehlgeschlagen, wenn innerhalb von 24 Stunden ein Hotfix oder Revert folgt. Details in [DORA-Metriken aus GitHub messen](/de/guides/dora-metrics-github/).
