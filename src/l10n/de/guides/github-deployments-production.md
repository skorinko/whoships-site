---
title: "Produktions-Deploys mit GitHub Deployments erfassen"
h1: Produktions-Deploys mit GitHub Deployments erfassen
short: GitHub Deployments für Produktion
description: "Wie ein GitHub-Actions-Job mit environment: production Deployments aufzeichnet, wo du sie siehst, was jeder Plan erlaubt und warum DORA sie braucht."
updated: 2026-12-08
order: 12
faqItems:
  - ["Wie lege ich ein GitHub Deployment aus einem Workflow an?", "Füge dem Job, der deployt, <code>environment: production</code> hinzu. GitHub zeichnet dann ein Deployment für dieses Environment auf und aktualisiert seinen Status, während der Job läuft."]
  - ["Kann ich Environments in privaten Repositorys kostenlos nutzen?", "In GitHub Free funktionieren Environments nur in öffentlichen Repositorys. GitHub Pro und Team können sie für private Repositorys einrichten, aber Required reviewers und Wait timers in privaten Repositorys brauchen GitHub Enterprise."]
  - ["Brauche ich Deployments für DORA-Metriken?", "Nein, aber sie machen sie genauer. Ohne sie müssen Tools Deploys aus Releases oder Merges in einen Produktions-Branch erraten und sehen keine fehlgeschlagenen Deploys."]
---
<p class="answer">Um Produktions-Deploys auf GitHub zu erfassen, füge <code>environment: production</code> zu dem GitHub-Actions-Job hinzu, der deployt. GitHub zeichnet dann bei jedem Lauf des Jobs ein Deployment auf, mit einem Status, der dem Job folgt: in Arbeit, erfolgreich oder fehlgeschlagen. Die Deployments-Seite des Repositorys zeigt den Verlauf, und Tools, die DORA-Metriken messen, können echte Deploys zählen, statt sie aus Merges zu erraten.</p>

<p class="small">Fakten zu GitHub geprüft in GitHub Docs am 8. Dezember 2026.</p>

## Einrichten

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

Der erste Lauf legt das Environment `production` an, falls es noch nicht existiert. Du kannst es auch unter **Settings › Environments** anlegen, um Schutzregeln und Secrets hinzuzufügen.

## Was GitHub aufzeichnet

- Ein **Deployment** für das Environment bei jedem Lauf des Jobs.
- **Deployment-Status**, während der Job fortschreitet: queued, in progress, success, failure, error oder inactive.
- Den Commit, den Workflow-Lauf und die URL des Environments, falls du eine angibst.

Du findest sie auf der Startseite des Repositorys unter **Deployments** in der rechten Seitenleiste: aktive Deployments, eine Zeitleiste pro Environment und den vollständigen Verlauf.

## Environment-Schutz nach Plan

<div class="table">

| Funktion | Free | Pro / Team | Enterprise |
|---|---|---|---|
| Environments in privaten Repositorys | Nein | Ja | Ja |
| Regeln für Deployment-Branches und -Tags | Öffentliche Repos | Ja | Ja |
| Secrets und Variablen pro Environment | Öffentliche Repos | Ja | Ja |
| Required reviewers, Wait timers (private Repos) | Nein | Nein | Ja |

</div>

## Warum das für DORA-Metriken wichtig ist

[Deployment-Häufigkeit](/de/glossary/deployment-frequency/), [Durchlaufzeit](/de/glossary/lead-time-for-changes/), [Change-Failure-Rate](/de/glossary/change-failure-rate/) und [Wiederherstellungszeit](/de/glossary/time-to-restore/) hängen alle davon ab, zu wissen, wann sich die Produktion geändert hat. Releases und Merges in `main` sind Vermutungen; ein Deployment nach `production` ist eine Tatsache, auch wenn es fehlgeschlagen ist.

Der [Wächter Delivery (DORA)](/de/watchers/dora-metrics/) von Whoships nutzt zuerst Deployments in ein Produktions-Environment, wenn ein Repository sie hat, dann Releases, dann Merges in einen Produktions-Branch, und zeigt, welche Quelle jedes Repository nutzt. Welche Environment-Namen als Produktion zählen (standardmäßig `production`, `prod`, `live`), legst du unter Einstellungen › Regeln fest.
