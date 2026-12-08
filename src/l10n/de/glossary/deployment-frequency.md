---
title: "Was ist Deployment-Häufigkeit? DORA-Metrik erklärt"
h1: Deployment-Häufigkeit
short: Deployment-Häufigkeit
description: "Die Deployment-Häufigkeit sagt, wie oft ein Team in Produktion ausliefert. So zählst du sie mit GitHub-Daten, und was der Trend dir verrät."
updated: 2026-12-08
order: 1
faqItems:
  - ["Was zählt als Deployment?", "Eine Änderung, die in Produktion ankommt. In GitHub-Daten ist das ein Deployment in ein Produktions-Environment, ein veröffentlichtes Release oder ein Merge in einen Produktions-Branch, je nachdem, wie das Repository ausliefert."]
  - ["Ist öfter deployen immer besser?", "Häufigere, kleinere Deploys bedeuten meist weniger Risiko pro Deploy und schnelleres Feedback. Die Zahl ist ein Signal für Batch-Größe und den Zustand der Pipeline, kein Ziel, das man schönrechnen sollte."]
  - ["Pro Repository oder pro Team?", "Beides ist nützlich. Pro Repository siehst du, welche Services selten ausliefern; die Summe für die Organisation zeigt das Gesamttempo."]
---
<p class="answer">Die Deployment-Häufigkeit gibt an, wie oft ein Team in Produktion deployt, gezählt über einen Zeitraum, etwa als Deploys pro Woche. Sie ist eine der DORA-Metriken für den Durchsatz der Software-Auslieferung. Teams, die oft deployen, liefern meist kleinere Änderungen aus, und die lassen sich leichter reviewen, testen und zurückrollen.</p>

## Wie wird sie berechnet?

**Anzahl der Produktions-Deployments ÷ Länge des Zeitraums.** Der DORA-Leitfaden erlaubt auch, sie als Zeit zwischen Deployments zu messen.

Schwierig ist die Entscheidung, was ein Deployment ist. Aus GitHub-Daten:

<div class="table">

| Wie das Repository ausliefert | Was zählen |
|---|---|
| Deployt aus GitHub Actions mit `environment: production` | Deployments in dieses Environment |
| Veröffentlicht GitHub Releases | Releases |
| Continuous Deployment aus `main` | Merges in den Produktions-Branch |

</div>

## Wie misst Whoships sie?

Der [Wächter Delivery (DORA)](/de/watchers/dora-metrics/) prüft jedes Repository in dieser Reihenfolge, Deployments zuerst, und zeigt, welche Quelle er genutzt hat. Er zählt Deploys der letzten 30 Tage, pro Repository und für die Organisation, mit der Veränderung zum Zeitraum davor. Die Namen von Produktions-Branches und Environments findest du unter Einstellungen › Regeln. Schritt für Schritt in [DORA-Metriken aus GitHub messen](/de/guides/dora-metrics-github/).

Whoships ordnet das Ergebnis einer Stufe zu: **Elite** ab 7 Deploys pro Woche, **Hoch** ab 1, **Mittel** ab einem alle vier Wochen, **Niedrig** darunter. Nimm die Stufe als grobe Orientierung und den Trend als das eigentliche Signal.

## Verwandte Begriffe

- [Durchlaufzeit für Änderungen](/de/glossary/lead-time-for-changes/)
- [Deploys mit GitHub Deployments erfassen](/de/guides/github-deployments-production/)
