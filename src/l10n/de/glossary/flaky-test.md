---
title: "Was ist ein Flaky Test? Definition und Erkennung"
h1: Flaky Test
short: Flaky Test
description: "Ein Flaky Test besteht und scheitert mit demselben Code. Warum das passiert, wie du ihn in GitHub Actions erkennst und warum er teurer ist, als er wirkt."
updated: 2026-12-08
order: 7
faqItems:
  - ["Wie unterscheide ich einen Flaky Test von einem echten Fehler?", "Starte den fehlgeschlagenen Job auf demselben Commit ohne Änderungen neu. Läuft er durch, war der Fehler flaky. Schlägt er wieder genauso fehl, ist er wahrscheinlich echt."]
  - ["Sollte ich Flaky Tests einfach automatisch wiederholen?", "Wiederholungen verstecken das Problem, statt es zu beheben, und machen die CI langsamer. Nutze sie als Notlösung, während du den Test reparierst oder isolierst."]
  - ["Was sind die häufigsten Ursachen?", "Timing und Race Conditions, Tests, die von der Reihenfolge oder gemeinsamem Zustand abhängen, Netzwerkaufrufe an echte Dienste, Zeitzonen und Datumswerte sowie Runner, denen Arbeitsspeicher oder Speicherplatz fehlt."]
---
<p class="answer">Ein Flaky Test ist ein Test, der mit demselben Code mal besteht und mal scheitert. Das deutlichste Zeichen in der CI ist ein Commit, der fehlschlug und dann ohne Änderung beim erneuten Lauf durchlief. Flaky Tests kosten mehr als die Wiederholungen: Sobald alle gelernt haben, dass rote Builds oft nur Rauschen sind, übersehen sie auch echte Fehler.</p>

## Häufige Ursachen

- **Timing.** Eine feste Zeit warten statt auf eine Bedingung; Race Conditions zwischen Threads oder Prozessen.
- **Reihenfolge und gemeinsamer Zustand.** Ein Test, der nur besteht, nachdem ein anderer gelaufen ist, oder der Daten zurücklässt.
- **Die Außenwelt.** Echte Netzwerkaufrufe, Dienste von Drittanbietern, das aktuelle Datum oder die Zeitzone.
- **Der Runner.** Zu wenig Arbeitsspeicher oder Speicherplatz, langsame Maschinen, parallele Jobs, die um dieselbe Ressource konkurrieren.

## So erkennst du Flaky Tests in GitHub Actions

1. Such nach Läufen, bei denen **Re-run failed jobs** auf demselben Commit aus Rot Grün gemacht hat.
2. Vergleiche die Namen der fehlschlagenden Tests über diese Läufe: Meist sind es immer dieselben wenigen Tests.
3. Prüfe, ob sich die Fehler auf bestimmten Runnern oder zu bestimmten Tageszeiten häufen.

Mehr in [Flaky Tests in GitHub Actions](/de/guides/flaky-tests-github-actions/).

## Wie erkennt Whoships sie?

Der [Wächter CI-Gesundheit](/de/watchers/github-actions-failures/) von Whoships markiert einen Workflow als flaky, wenn innerhalb einer Woche mindestens zwei Läufe erst nach einem Fehlschlag durchliefen: Derselbe Commit schlug fehl und lief dann durch, oder ein erneuter Versuch war erfolgreich. Ab fünf wird daraus eine Warnung. Die Karte zeigt außerdem, wie viele Läufe in der ganzen Organisation erst beim erneuten Versuch durchliefen.

## Verwandte Begriffe

- [Warum ist mein GitHub-Actions-Lauf fehlgeschlagen?](/de/guides/why-github-actions-failed/)
- [Change-Failure-Rate](/de/glossary/change-failure-rate/)
