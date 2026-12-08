---
title: "Whoships für Startup-CTOs: Delivery ohne Plattform"
h1: Whoships für Startup-CTOs
short: Für Startup-CTOs
description: "Wie Startup-CTOs mit Whoships Delivery, Sicherheitswarnungen, CI und Ausgeliefertes jeder Person in der GitHub-Org sehen, ohne Metrik-Plattform."
updated: 2026-12-08
order: 3
faqItems:
  - ["Muss ich etwas in unseren Repositorys oder unserer CI installieren?", "Nein. Whoships liest die API von GitHub mit deiner eigenen Anmeldung. Es gibt keine GitHub App zu installieren, keinen Webhook und keine Änderung an der Pipeline."]
  - ["Braucht jeder Engineer eine Lizenz?", "Nur die Personen, die Whoships nutzen. Eine Lizenz ist persönlich und gilt für die Macs, die diese Person nutzt. Viele Teams beginnen mit dem CTO oder Tech Lead."]
  - ["Sieht Whoships Sicherheitswarnungen?", "Ja, wenn dein Account sie sehen kann: GitHub zeigt Dependabot-, Code-Scanning- und Secret-Scanning-Warnungen Admins und Security Managern, und nur dort, wo die Funktionen eingeschaltet sind. Whoships listet, was es nicht lesen konnte."]
---
<p class="answer">Ein Startup-CTO will wissen, ob das Team ausliefert, ob etwas kaputt ist und ob es ein Sicherheitsproblem gibt, ohne pro Platz für eine Metrik-Plattform zu zahlen oder eine einzurichten. Whoships zeigt alle drei aus GitHub auf deinem Mac: DORA-Delivery-Metriken, rote CI und riskante Pushes sowie Dependabot, Code Scanning und Lücken im Branch-Schutz, für einmalig €19.99.</p>

## Die drei Fragen, die ein CTO jeden Tag stellt

<div class="table">

| Frage | Wächter |
|---|---|
| Liefern wir aus? Deploys pro Woche, Durchlaufzeit, Fehlschläge | [Delivery (DORA)](/de/watchers/dora-metrics/) |
| Ist etwas kaputt? Rotes `main`, Force-Pushes, Merges ohne Review, Hotfixes | [Achtung](/de/watchers/red-ci-force-pushes/) |
| Sind wir angreifbar? Kritische Warnungen, ungeschütztes `main`, neue externe Collaborators | [Sicherheit](/de/watchers/security-alerts/) |

</div>

Nimm [CI-Gesundheit](/de/watchers/github-actions-failures/) dazu, wenn CI-Minuten oder flaky Builds Geld kosten, und [Wer macht was](/de/watchers/who-is-working-on-what/), wenn du sehen willst, was jede Person ausliefert, ohne zu fragen.

## Warum noch keine Metrik-Plattform?

Plattformen wie LinearB und Swarmia sind für viele Teams und Berichte an die Leitung gebaut. Sie kosten pro Entwickler und Monat und werden als GitHub App mit Zugriff auf die ganze Organisation installiert. Für ein Team von fünf bis dreißig Leuten ist das oft mehr Prozess als nötig. Whoships braucht keine Installation in deiner Organisation, behält die Daten auf deinem Mac und kostet einmalig €19.99 pro Person. Wenn du herauswächst, erklärt der [Vergleich mit Metrik-Plattformen](/de/compare/whoships-vs-engineering-metrics-platforms/), was du gewinnen würdest.

## Einrichtung

1. [Lade Whoships](/download) und melde dich mit GitHub an. Schränkt deine Organisation OAuth-Apps ein, kannst du als Owner Whoships beim Autorisieren selbst Zugriff gewähren.
2. Wähle die Organisation. Im Modus „Alle Repositorys“ beobachtet Whoships bis zu 100 Repositorys und überspringt die ohne Push seit 60 Tagen.
3. Schalte das [Schreibtisch-Dashboard](/de/github-dashboard-mac/) in der Menüleiste ein oder füge ein extragroßes Widget mit Delivery und Sicherheit hinzu.
4. Heißt dein Produktions-Branch oder -Environment nicht `main` oder `production`, lege ihn unter Einstellungen › Regeln fest, damit die DORA-Metriken die richtigen Deploys zählen. Siehe [DORA-Metriken aus GitHub messen](/de/guides/dora-metrics-github/).
