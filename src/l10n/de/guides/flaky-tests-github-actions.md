---
title: "Flaky Tests in GitHub Actions finden und beheben"
h1: Flaky Tests in GitHub Actions
short: Flaky Tests in GitHub Actions
description: "Wie du in GitHub Actions einen flaky Test von einem echten Fehler unterscheidest, die unzuverlässigsten Tests findest und sie behebst oder isolierst."
updated: 2026-12-08
order: 11
faqItems:
  - ["Erkennt GitHub Actions flaky Tests?", "Nicht als Funktion: GitHub Actions hat keinen eingebauten Bericht über flaky Tests. Du kannst fehlgeschlagene Jobs neu starten und vergleichen oder ein Tool nutzen, das Läufe über die Zeit verfolgt, etwa den Wächter CI-Gesundheit von Whoships."]
  - ["Wie oft kann ich einen Workflow neu starten?", "Bis zu 50 Mal pro Lauf, innerhalb von 30 Tagen nach dem ursprünglichen Lauf."]
  - ["Sollte ich flaky Tests automatisch wiederholen?", "Nur als Notlösung. Wiederholungen verstecken das Problem und machen die CI langsamer. Behebe den Test oder verschiebe ihn in einen isolierten Job, der Merges nicht blockiert."]
---
<p class="answer">Ein flaky Test in GitHub Actions ist einer, der auf demselben Commit ohne jede Änderung erst fehlschlägt und dann durchläuft. Um das zu bestätigen, nutze <strong>Re-run failed jobs</strong>: Läuft der neue Versuch durch, war der Fehler flaky. GitHub meldet flaky Tests nicht von selbst. Verfolge also, welche Workflows erst beim erneuten Versuch durchlaufen, und behebe oder isoliere dann die verantwortlichen Tests.</p>

<p class="small">Fakten zu GitHub geprüft in GitHub Docs am 8. Dezember 2026.</p>

## Bestätigen, dass es flaky ist

1. Öffne den fehlgeschlagenen Lauf und klicke auf **Re-run jobs › Re-run failed jobs** (oder `gh run rerun RUN_ID --failed`).
2. Läuft er ohne Änderungen durch, notiere den Test, der beim ersten Mal fehlschlug.
3. Sieh dir frühere Fehlschläge desselben Workflows an: Meist erklären dieselben wenigen Tests die meisten davon.

Neustarts sind bis zu 30 Tage nach dem ursprünglichen Lauf möglich, höchstens 50 Mal pro Lauf.

## Häufige Ursachen in der CI

- **Timing:** feste Wartezeiten, zu knappe Timeouts für einen ausgelasteten Runner, Race Conditions.
- **Geteilter Zustand:** Tests, die von der Reihenfolge, einer gemeinsamen Datenbank oder zurückgelassenen Dateien abhängen.
- **Externe Dienste:** echte Netzwerkaufrufe, Paket-Registrys, Rate Limits.
- **Runner:** zu wenig Arbeitsspeicher oder Speicherplatz auf gehosteten Runnern; laute Nachbarn auf Self-hosted Runnern.
- **Datum und Zeitzonen:** Tests, die um Mitternacht UTC oder am Monatsersten brechen.

## Beheben oder isolieren

1. **Behebe ihn**, wenn die Ursache klar ist: auf Bedingungen warten statt schlafen, Zustand isolieren, das Netzwerk mocken.
2. **Isoliere ihn**, wenn nicht: Verschiebe den Test in einen eigenen Job, der läuft, aber das Mergen nicht blockiert, und verfolge ihn.
3. **Lass Wiederholungen nicht zum Dauerzustand werden.** Automatische Wiederholungen machen die CI langsamer und verstecken neue flaky Tests.

## Flaky Workflows in der ganzen Organisation verfolgen

Der [Wächter CI-Gesundheit](/de/watchers/github-actions-failures/) von Whoships aktualisiert sich jede Stunde und markiert einen Workflow als flaky, wenn innerhalb einer Woche mindestens zwei Läufe erst nach einem Fehlschlag durchliefen: Derselbe Commit schlug fehl und lief dann durch, oder ein erneuter Lauf lief durch. Ab fünf wird daraus eine Warnung. Er zeigt außerdem die Erfolgsquote der Organisation, Läufe, die erst beim erneuten Versuch durchliefen, langsamer gewordene Workflows und die [Wartezeit auf Runner](/de/guides/slow-github-actions-runner-queue/). Siehe auch [Flaky Test](/de/glossary/flaky-test/) im Glossar.
