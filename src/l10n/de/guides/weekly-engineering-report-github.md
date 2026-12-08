---
title: "Ein wöchentlicher Engineering-Bericht aus GitHub-Daten"
h1: Einen wöchentlichen Engineering-Bericht aus GitHub erstellen
short: Wöchentlicher Engineering-Bericht
description: "Was in einen wöchentlichen Engineering-Bericht gehört, woher jede Zahl in GitHub kommt und wie du alles in Minuten statt in einer Stunde Suche sammelst."
updated: 2026-12-08
order: 13
faqItems:
  - ["Hat GitHub eine Wochenzusammenfassung für eine Organisation?", "Nicht über eine ganze Organisation. Insights › Pulse zeigt in jedem Repository standardmäßig die letzten sieben Tage, und das Pull-Requests-Dashboard zeigt deine eigene Arbeit."]
  - ["Welche Zahlen gehören in einen Wochenbericht?", "Ein paar, die Flow und Stabilität zeigen: was ausgeliefert wurde, Deploys und Fehlschläge, Pull Requests, die im Review hängen, CI-Gesundheit und offene kritische Sicherheitswarnungen. Lass Zahlen pro Person weg."]
  - ["Kann Whoships den Bericht für mich verschicken?", "Nein. Whoships zeigt die Zahlen auf deinem Mac; du kopierst, was zählt, in deinen Bericht. Es hat keinen Server und verschickt nichts."]
---
<p class="answer">Ein nützlicher wöchentlicher Engineering-Bericht beantwortet vier Fragen: Was wurde ausgeliefert, wie läuft die Delivery, wo hängt Arbeit fest und was ist gefährdet. Alles davon kann aus GitHub kommen: gemergte Pull Requests, Deployments, Pull Requests, die auf ein Review warten, CI-Ergebnisse und Sicherheitswarnungen. GitHub hat keine Wochenzusammenfassung für die ganze Organisation. Du sammelst also Repository für Repository oder nutzt ein Tool, das die Daten schon hat.</p>

<p class="small">Fakten zu GitHub geprüft in GitHub Docs am 8. Dezember 2026.</p>

## Was hineingehört

<div class="table">

| Abschnitt | Zahlen | In GitHub | In Whoships |
|---|---|---|---|
| Ausgeliefert | Nennenswerte gemergte Pull Requests | `is:pr is:merged org:your-org merged:>=DATE` | [Wer macht was](/de/watchers/who-is-working-on-what/), [Aktive Repos](/de/watchers/active-repositories/) |
| Delivery | Deploys, Durchlaufzeit, Fehlschläge, Wiederherstellungszeit | Deployments-Seite pro Repository | [Delivery (DORA)](/de/watchers/dora-metrics/) |
| Flow | Veraltete PRs, Zeit bis zum ersten Review, Zykluszeit | Suchfilter | [Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) |
| Stabilität | Rotes `main`, Hotfixes, flaky Workflows | Actions-Tab pro Repository | [Achtung](/de/watchers/red-ci-force-pushes/), [CI-Gesundheit](/de/watchers/github-actions-failures/) |
| Risiko | Kritische Warnungen, ungeschützte Branches | Security-Tab der Organisation | [Sicherheit](/de/watchers/security-alerts/) |

</div>

## Wo GitHub hilft

- **Pulse** (Insights › Pulse eines Repositorys) fasst die letzten sieben Tage zusammen: geöffnete und gemergte Pull Requests, Issues und Commits. Jeweils für ein Repository.
- Das **Pull-Requests-Dashboard** unter github.com/pulls deckt deine eigenen Pull Requests über alle Organisationen ab.
- Die **Suche** mit `org:`-Qualifiern deckt die Organisation ab, eine Frage nach der anderen.

## Eine Routine in 15 Minuten

1. Öffne am Freitagmorgen das [Schreibtisch-Dashboard](/de/github-dashboard-mac/).
2. Kopiere die Delivery-Zahlen und ihren Trend.
3. Notiere die veralteten Pull Requests und Review-Engpässe aus Flow-Gesundheit, mit einer Zeile dazu, was du dagegen tust.
4. Liste rote Builds, Hotfixes und flaky Workflows aus Achtung und CI-Gesundheit auf.
5. Ergänze offene kritische Sicherheitswarnungen und Lücken im Branch-Schutz.

## Beim Team bleiben

Berichte über Flow und Stabilität, nicht über Einzelne. Die Zahl der Pull Requests pro Person sagt nichts über den Wert der Arbeit und lenkt das Verhalten in die falsche Richtung. [Aktive Personen](/de/watchers/team-activity/) in Whoships ist dafür gedacht, überlastete Reviewer zu erkennen, nicht für Berichte. Mehr in [Whoships für Engineering Manager](/de/for/engineering-managers/).
