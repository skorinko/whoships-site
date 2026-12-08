---
title: "Was ist die Zykluszeit eines Pull Requests? | Whoships"
h1: Zykluszeit eines Pull Requests
short: Zykluszeit eines Pull Requests
description: "Die Zykluszeit eines Pull Requests ist die Zeit vom Öffnen bis zum Merge. Wie sie berechnet wird, was ein guter Wert ist und wie du sie aus GitHub misst."
updated: 2026-12-08
order: 5
faqItems:
  - ["Ist die PR-Zykluszeit dasselbe wie die Durchlaufzeit für Änderungen?", "Nein. Die Zykluszeit endet beim Merge. Die Durchlaufzeit für Änderungen, eine DORA-Metrik, läuft vom ersten Commit, bis die Änderung in Produktion läuft; sie umfasst also auch die Zeit vor dem Pull Request und die Zeit bis zum Deploy."]
  - ["Warum der Median statt des Durchschnitts?", "Ein einziger Pull Request, der wochenlang offen bleibt, treibt einen Durchschnitt stark nach oben. Der Median zeigt, was ein typischer Pull Request erlebt."]
  - ["Sollten Entwürfe zählen?", "Meist nicht, solange sie Entwürfe sind. Whoships misst gemergte Pull Requests ab dem Öffnen; viele Teams starten die Uhr lieber, wenn ein Entwurf als bereit fürs Review markiert wird."]
---
<p class="answer">Die Zykluszeit eines Pull Requests ist die Zeit vom Öffnen bis zum Merge. Sie zeigt, wie schnell Code durchs Review kommt. Als Team-Metrik nimmst du den Median über die kürzlich gemergten Pull Requests, damit ein vergessener Pull Request sie nicht verzerrt. Steigt die Zykluszeit, werden meist die Reviews zum Engpass.</p>

## Wie wird sie berechnet?

Für jeden gemergten Pull Request: **gemergt am − geöffnet am**. Dann nimmst du den Median über einen Zeitraum, etwa die letzten zwei Wochen.

Manche Teams teilen sie in Abschnitte auf, um zu sehen, wo die Zeit bleibt:

<div class="table">

| Abschnitt | Von | Bis |
|---|---|---|
| Zeit bis zum ersten Review | Geöffnet | Erstes Review durch jemand anderen als den Autor |
| Review-Zeit | Erstes Review | Genehmigung |
| Merge-Zeit | Genehmigung | Merge |

</div>

## Was ist eine gute Zykluszeit?

Es gibt keine allgemeingültige Zahl; sie hängt von Teamgröße, Zeitzonen und der Größe der Pull Requests ab. Viele Teams wollen die meisten Pull Requests innerhalb von ein, zwei Tagen mergen. Der Trend zählt mehr als der Wert: Steigt der Median immer weiter, schau dir zuerst die [Zeit bis zum ersten Review](/de/glossary/time-to-first-review/) und die Größe der Pull Requests an.

## Wie misst Whoships sie?

Der [Wächter Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) von Whoships zeigt den Median der Zykluszeit der Pull Requests, die in den letzten 14 Tagen in den beobachteten Repositorys gemergt wurden, zusammen mit dem Median der Zeit bis zum ersten Review, dem Anteil der Pull Requests mit Review und den Pull Requests, die gerade feststecken: [veraltet](/de/glossary/stale-pull-request/), nach einem Tag ohne Review oder mit mehr als 1.000 geänderten Zeilen. Berechnet wird alles auf deinem Mac aus der API von GitHub.

## Verwandte Begriffe

- [Durchlaufzeit für Änderungen](/de/glossary/lead-time-for-changes/)
- [Code-Review-Engpässe](/de/guides/code-review-bottlenecks-github/)
