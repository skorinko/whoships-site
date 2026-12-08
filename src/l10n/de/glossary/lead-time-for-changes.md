---
title: "Was ist die Durchlaufzeit für Änderungen? DORA erklärt"
h1: Durchlaufzeit für Änderungen (Lead Time for Changes)
short: Durchlaufzeit für Änderungen
description: "Durchlaufzeit für Änderungen: vom Commit bis in Produktion. So misst du diese DORA-Metrik mit GitHub, und so unterscheidet sie sich von der Zykluszeit."
updated: 2026-12-08
order: 2
faqItems:
  - ["Ist die Durchlaufzeit dasselbe wie die Zykluszeit?", "Nein. Die Zykluszeit eines Pull Requests endet beim Merge. Die Durchlaufzeit für Änderungen läuft vom ersten Commit, bis die Änderung deployt ist; sie umfasst also auch die Zeit, bevor der Pull Request geöffnet wurde, und die Wartezeit auf einen Deploy."]
  - ["Warum ist die Durchlaufzeit lang, obwohl die Zykluszeit kurz ist?", "Meist, weil gemergte Änderungen auf einen Release-Zug oder einen manuellen Deploy warten. Häufiger deployen verkürzt die Durchlaufzeit, ohne am Review etwas zu ändern."]
  - ["Heißt sie bei DORA noch Lead Time for Changes?", "Der aktuelle DORA-Leitfaden nennt sie Change Lead Time. Es ist dieselbe Kennzahl."]
---
<p class="answer">Die Durchlaufzeit für Änderungen ist die Zeit, die eine Code-Änderung vom Commit bis zum Lauf in Produktion braucht. Sie ist eine der DORA-Metriken für den Durchsatz, auch Change Lead Time genannt. Sie umfasst Schreiben, Review, Merge und Deploy und zeigt damit den ganzen Weg, nicht nur das Code-Review.</p>

## Wie wird sie berechnet?

Für jede Änderung: **in Produktion deployt − erster Commit**, dann der Median über einen Zeitraum. Mit GitHub-Daten ist eine Änderung meist ein gemergter Pull Request:

1. Nimm den ersten Commit eines Pull Requests, der in den Standard-Branch gemergt wurde.
2. Finde den ersten erfolgreichen Deploy zum Zeitpunkt des Merges oder danach.
3. Die Differenz ist die Durchlaufzeit dieser Änderung.

## Durchlaufzeit vs. Zykluszeit

<div class="table">

| | Beginnt | Endet |
|---|---|---|
| [Zykluszeit eines Pull Requests](/de/glossary/pull-request-cycle-time/) | Pull Request geöffnet | Gemergt |
| Durchlaufzeit für Änderungen | Erster Commit | Läuft in Produktion |

</div>

Ist die Durchlaufzeit viel länger als die Zykluszeit, wartet gemergte Arbeit auf die Auslieferung.

## Wie misst Whoships sie?

Der [Wächter Delivery (DORA)](/de/watchers/dora-metrics/) nimmt den ersten Commit jedes Pull Requests, der in den Standard-Branch gemergt wurde, und sucht den ersten erfolgreichen Deploy zum Zeitpunkt des Merges oder danach. Wartende, ausstehende und fehlgeschlagene Deploys halten die Uhr nicht an. Er zeigt den Median der letzten 30 Tage pro Repository und für die Organisation.

Die Stufen in Whoships: **Elite** unter einem Tag, **Hoch** unter einer Woche, **Mittel** unter 30 Tagen, **Niedrig** darüber.

## Verwandte Begriffe

- [Deployment-Häufigkeit](/de/glossary/deployment-frequency/)
- [DORA-Metriken aus GitHub messen](/de/guides/dora-metrics-github/)
