---
title: "DORA-Metriken aus GitHub messen, ohne Plattform"
h1: DORA-Metriken aus GitHub messen, ganz ohne Metrik-Plattform
short: DORA-Metriken aus GitHub
description: "So misst du Deployment-Häufigkeit, Durchlaufzeit, Change-Failure-Rate und Wiederherstellungszeit nur mit GitHub-Daten, und wo die Schätzung endet."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Zeigt GitHub selbst DORA-Metriken an?", "Nicht als fertigen Bericht für die vier DORA-Metriken. Die Daten sind da (Deployments, Releases, Pull Requests und Merges), also können Tools und Skripte sie berechnen."]
  - ["Was zählt als Deploy, wenn wir keine GitHub Deployments nutzen?", "Ein Release oder ein Merge in einen Produktions-Branch wie main. Whoships nutzt Deployments, wenn ein Repository sie hat, dann Releases, dann Merges."]
  - ["Wie erkennt man an GitHub-Daten, dass ein Deploy fehlgeschlagen ist?", "An der Korrektur, die darauf folgt. Whoships zählt einen Deploy als fehlgeschlagen, wenn innerhalb von 24 Stunden ein Hotfix oder Revert landet, und misst die Wiederherstellungszeit bis zur Auslieferung dieser Korrektur."]
  - ["Taugen diese Zahlen, um Teams zu vergleichen?", "Nein. DORA-Metriken sind dafür da, dass ein Team seinen eigenen Trend sieht. Repositorys deployen auf unterschiedliche Weise, deshalb führt ein Vergleich von Teams anhand dieser Zahlen in die Irre."]
---
<p class="answer">Du kannst alle vier DORA-Metriken allein aus GitHub messen. Deploys kommen aus GitHub Deployments, Releases oder Merges in einen Produktions-Branch. Die Durchlaufzeit läuft vom ersten Commit eines Pull Requests bis zum Deploy, der ihn ausgeliefert hat, und ein Hotfix oder Revert kurz nach einem Deploy markiert ihn als fehlgeschlagen. Whoships macht das auf deinem Mac für eine ganze Organisation, ohne Server und ohne Änderungen an der Pipeline.</p>

## Die vier DORA-Metriken

DORA (DevOps Research and Assessment) beschreibt die Software-Auslieferung mit vier Kennzahlen:

<div class="table">

| Metrik | Frage | Aus GitHub-Daten |
|---|---|---|
| Deployment-Häufigkeit | Wie oft liefern wir in Produktion aus? | Produktions-Deploys pro Woche zählen |
| Durchlaufzeit für Änderungen | Wie lange vom Commit bis in Produktion? | Erster Commit eines gemergten PRs → der Deploy, der ihn enthielt |
| Change-Failure-Rate | Wie oft braucht ein Deploy eine Korrektur? | Deploys mit folgendem Hotfix oder Revert ÷ alle Deploys |
| Wiederherstellungszeit | Wie lange, bis ein fehlgeschlagener Deploy behoben ist? | Fehlgeschlagener Deploy → Deploy der Korrektur |

</div>

Neuere DORA-Berichte nennen die letzte Metrik „failed deployment recovery time“. Sie misst dasselbe.

## Schritt 1: Festlegen, was ein Deploy ist

Das ist die wichtigste Entscheidung. Jedes Repository passt meist zu einem von drei Mustern:

1. **GitHub Deployments.** Wenn deine Workflows Deployments in ein Environment namens `production` anlegen (GitHub Actions tut das, wenn ein Job `environment: production` setzt), sind das deine Deploys. Das ist die genaueste Quelle.
2. **Releases.** Wenn du auslieferst, indem du ein GitHub Release veröffentlichst, ist jedes Release ein Deploy.
3. **Merges in einen Produktions-Branch.** Bei Continuous Deployment aus `main` ist jeder Merge in `main` ein Deploy.

Whoships prüft die Quellen in dieser Reihenfolge, pro Repository, und der [Delivery-Wächter](/de/watchers/dora-metrics/) zeigt, welche es genutzt hat. Die Namen der Produktions-Branches (`main`, `master`, `production`, `prod`, `release/*`) und der Environments (`production`, `prod`, `live`) lassen sich unter Einstellungen › Regeln ändern.

## Schritt 2: Festlegen, was ein Fehlschlag ist

GitHub weiß nichts von Incidents, sieht aber, wie Teams sie beheben. Ein Deploy gilt sinnvollerweise als „Fehlschlag“, wenn das Team innerhalb eines Tages Folgendes ausliefert:

- einen Revert (einen PR, dessen Titel mit „Revert“ beginnt);
- einen Hotfix-Branch, etwa `hotfix/*`;
- einen PR mit dem Label `hotfix`, `incident`, `sev1` oder `sev2`.

Whoships nutzt standardmäßig ein Fenster von 24 Stunden und diese Muster. Wenn dein Team Incidents anders kennzeichnet, passe die Muster an, damit die Change-Failure-Rate etwas aussagt.

## Schritt 3: Den Trend lesen, nicht die Stufe

Jede Metrik fällt in eine DORA-Leistungsstufe, von Low bis Elite. Die Stufen sind als grobe Orientierung nützlich, aber aussagekräftig ist der Trend: eine Durchlaufzeit, die von einem auf vier Tage steigt, oder mehr Fehlschläge nach einem großen Refactoring. Whoships zeigt jede Metrik mit ihrer Veränderung zum vorherigen Zeitraum, pro Repository und für die ganze Organisation.

## Wo DORA-Metriken nur aus GitHub an Grenzen stoßen

- **Incidents, die keine Code-Änderungen sind.** Ein Rollback durch erneutes Deployen eines alten Builds, ein umgelegtes Feature-Flag oder eine Konfigurationsänderung außerhalb von GitHub erscheinen nicht als Fehlschlag.
- **Monorepos mit vielen Services.** Merges in `main` zählen als ein einziger Strom von Deploys, außer jeder Service deployt in sein eigenes GitHub-Environment.
- **Manuelle Deploys.** Wenn Leute von ihren Laptops deployen, sieht GitHub das nie. Lege in deinem Deploy-Skript ein GitHub Deployment an, dann ist das gelöst.

Wenn du Incident-Daten aus PagerDuty oder Jira brauchst oder Zahlen pro Team für viele Teams, kann eine eigene Plattform das besser. Siehe [Whoships vs. Plattformen für Engineering-Metriken](/de/compare/whoships-vs-engineering-metrics-platforms/).

## Probiere es mit deiner Organisation aus

[Lade Whoships](/download), wähle **Mit Beispieldaten testen**, um die Delivery-Karte mit einer erfundenen Organisation zu sehen, und melde dich dann mit GitHub an. Deine eigene Organisation beobachtest du 14 Tage kostenlos.
