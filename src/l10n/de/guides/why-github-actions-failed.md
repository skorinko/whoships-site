---
title: "Warum ist mein GitHub-Actions-Lauf fehlgeschlagen?"
h1: Warum ist mein GitHub-Actions-Lauf fehlgeschlagen?
short: Warum GitHub Actions fehlschlug
description: "Schnell finden, warum ein GitHub-Actions-Lauf fehlschlug: fehlgeschlagenen Schritt und Logende lesen, Timeouts, vollen Speicher und Flaky Tests erkennen."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Wo steht der Fehler in einem GitHub-Actions-Log?", "Öffne den fehlgeschlagenen Lauf, klicke auf den fehlgeschlagenen Job und klappe den Schritt mit dem roten Kreuz auf. Der Fehler steht fast immer in den letzten 20 bis 50 Zeilen dieses Schritts."]
  - ["Warum ist mein Job ohne Fehlermeldung fehlgeschlagen?", "Meist wurde der Runner gestoppt: Der Job hat sein Timeout erreicht, der Lauf wurde abgebrochen, oder dem Runner ging der Arbeitsspeicher oder der Speicherplatz aus. Die Zusammenfassung oder die Annotations des Jobs sagen, was davon."]
  - ["Woran erkenne ich, ob ein Test flaky ist?", "Starte nur die fehlgeschlagenen Jobs neu. Läuft derselbe Commit ohne Änderung durch, war der Fehler flaky. Whoships markiert Workflows, bei denen das zweimal oder öfter in einer Woche passiert."]
---
<p class="answer">Um herauszufinden, warum ein GitHub-Actions-Lauf fehlgeschlagen ist, öffne den Lauf, klicke auf den fehlgeschlagenen Job und klappe den Schritt mit dem roten Kreuz auf: Der Grund steht fast immer in den letzten Zeilen des Logs dieses Schritts. Schon der Name des Schritts (Test, Lint, Build) verrät die Art des Fehlers, bevor du irgendetwas liest. Meldungen wie Timeouts, Abbrüche oder „no space left on device“ deuten auf den Runner, nicht auf deinen Code.</p>

## Den Fehler in drei Schritten lesen

1. **Schau dir das Ergebnis des Checks an.** Ein Check, der im Pull Request *Cancelled* oder *Timed out* zeigt, ist aus einem anderen Grund fehlgeschlagen als einer mit *Failure*. Cancelled heißt meist, dass ein neuerer Push den Lauf ersetzt hat.
2. **Schau dir den Namen des fehlgeschlagenen Schritts an.** Öffne den Job. Der erste Schritt mit rotem Kreuz ist der fehlgeschlagene: `Run tests`, `Lint`, `Build`, `Deploy`, `Migrate database`. Das sagt dir schon, wessen Problem es ist.
3. **Lies das Ende des Logs dieses Schritts.** Scrolle ans Ende des fehlgeschlagenen Schritts. Test-Runner geben dort eine Zusammenfassung der Fehler aus; Compiler geben den ersten Fehler etwas weiter oben aus. Ist das Log lang, durchsuche es (das Feld oben rechts in der Log-Ansicht) nach `error`, `FAIL` oder `Error:`.

## Häufige Ursachen und wie sie aussehen

<div class="table">

| Ursache | Typische Log-Zeile | Was tun |
|---|---|---|
| Fehlschlagende Tests | `FAIL`, `AssertionError`, `1 failed` | Test oder Code korrigieren; neu starten, wenn er als flaky bekannt ist |
| Lint oder Typen | `error  'x' is defined but never used`, `TS2322` | Linter oder Type-Checker lokal ausführen |
| Build-Fehler | `error:`, `cannot find module`, `exit code 1` vom Compiler | Abhängigkeiten und Lockfile prüfen |
| Timeout | `The job running on runner … has exceeded the maximum execution time` | `timeout-minutes` erhöhen oder den Job beschleunigen |
| Speicherplatz voll | `No space left on device` | Caches oder Docker-Images aufräumen oder einen größeren Runner nutzen |
| Arbeitsspeicher voll | `Killed`, `exit code 137`, `JavaScript heap out of memory` | Parallelität senken oder Speicherlimits erhöhen |
| Netzwerk | `ETIMEDOUT`, `Could not resolve host`, `429 Too Many Requests` | Neu versuchen, Abhängigkeiten cachen oder den Status der Registry prüfen |
| Berechtigungen | `Resource not accessible by integration`, `403` | `permissions:` für das `GITHUB_TOKEN` setzen oder Secrets prüfen |
| Ungültiger Workflow | `Invalid workflow file` | YAML korrigieren; GitHub zeigt die Zeile |
| Wartet auf Genehmigung | Der Lauf wartet auf ein Environment | Ein Reviewer genehmigt das Deployment |

</div>

Prüfe auch [githubstatus.com](https://www.githubstatus.com): Wenn GitHub Actions einen Incident hat, schlagen viele Läufe gleichzeitig fehl, aus Gründen, die nichts mit deinem Code zu tun haben.

## Ist es flaky?

Klicke auf **Re-run jobs › Re-run failed jobs**. Läuft derselbe Commit ohne Änderung durch, war der Fehler flaky. Ein einzelner flaky Lauf ist Rauschen. Wenn derselbe Workflow mehrmals pro Woche erst beim erneuten Versuch durchläuft, lohnt es sich, das zu beheben, denn sonst gewöhnen sich alle daran, rote Builds zu ignorieren.

## Den Grund sehen, ohne das Log zu öffnen

[Whoships](/de/watchers/github-actions-failures/) liest Fehler für dich. Für deine eigenen Pull Requests zeigt sein Wächter Braucht mich direkt im Widget, warum ein Check fehlgeschlagen ist: Tests, Lint, Type-Check, Build, Sicherheitsscan, Deploy, Migrationen, Timeout, abgebrochen, Speicherplatz voll, Arbeitsspeicher voll, Netzwerk, Merge-Konflikt, Zugriff verweigert, ungültiger Workflow, Freigabe nötig oder Runner-Problem. Es ermittelt das aus dem Ergebnis des Checks, dem Namen des fehlgeschlagenen Schritts und dem Ende des Job-Logs und liest jedes Log nur einmal.

Für die ganze Organisation listet der [Wächter CI-Gesundheit](/de/watchers/github-actions-failures/) Workflows, die oft fehlschlagen, flaky Workflows, Workflows, die 30 % langsamer geworden sind, Wartezeit auf Runner und Self-hosted Runner, die offline sind, und der [Wächter Achtung](/de/watchers/red-ci-force-pushes/) warnt, wenn `main` rot wird.
