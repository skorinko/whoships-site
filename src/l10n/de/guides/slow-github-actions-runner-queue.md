---
title: "Langsame GitHub Actions: Wartezeit oder Laufzeit?"
h1: Warum ist GitHub Actions langsam? Wartezeit vs. Laufzeit
short: Langsame GitHub Actions
description: "Ist die CI langsam, weil Jobs auf einen Runner warten oder weil sie lange laufen? So erkennst du es, die Limits pro Plan und was du zuerst behebst."
updated: 2026-12-08
order: 15
faqItems:
  - ["Wie viele Jobs können auf GitHub-gehosteten Runnern gleichzeitig laufen?", "Auf Standard-Runnern: 20 bei Free, 40 bei Pro, 60 bei Team und 500 bei Enterprise, dazu 5 macOS-Jobs gleichzeitig bei Free, Pro und Team und 50 bei Enterprise. Jobs über dem Limit warten in der Warteschlange."]
  - ["Wo sehe ich die Wartezeit?", "In den Insights deiner Organisation oder deines Repositorys zeigen die Actions performance metrics die durchschnittliche Wartezeit, Laufzeit und Fehlerquote der Jobs, aufgeschlüsselt nach Workflow, Job, Runner-Typ und Betriebssystem."]
  - ["Was ist das Standard-Timeout für Jobs?", "360 Minuten (6 Stunden) für einen Job auf GitHub-gehosteten Runnern. Setze ein niedrigeres <code>timeout-minutes</code>, damit hängende Jobs schnell fehlschlagen."]
---
<p class="answer">GitHub Actions wirkt aus einem von zwei Gründen langsam: Jobs warten in der Warteschlange auf einen freien Runner, oder die Jobs selbst laufen lange. Die Wartezeit wächst, wenn du das Parallelitätslimit deines Plans erreichst oder Self-hosted Runner beschäftigt oder offline sind; die Laufzeit wächst mit Tests, Builds und Caches. Prüfe die Actions performance metrics von GitHub, um zu sehen, was es ist, bevor du etwas änderst.</p>

<p class="small">Fakten zu GitHub geprüft in GitHub Docs und im GitHub Changelog am 8. Dezember 2026.</p>

## Wartezeit oder Laufzeit?

<div class="table">

| Symptom | Wahrscheinliche Ursache | Erste Maßnahme |
|---|---|---|
| Jobs zeigen minutenlang „Queued“ | Parallelitätslimit erreicht oder Self-hosted Runner beschäftigt oder offline | Weniger parallele Jobs pro Push, mehr Runner, `concurrency`, um veraltete Läufe abzubrechen |
| Vor allem macOS-Jobs starten langsam | Geringe Parallelität für macOS (5 bei den meisten Plänen) | Nur auf macOS laufen lassen, was macOS braucht |
| Lange Läufe, die früher kurz waren | Tests oder Build gewachsen, Cache-Fehltreffer | Abhängigkeiten cachen, Tests aufteilen, prüfen, was sich geändert hat |
| Zufällig lange Läufe | Netzwerk, Registrys, ausgelastete Runner | Wiederholungen für Downloads, Timeouts, größere Runner |

</div>

## Parallelitätslimits pro Plan

<div class="table">

| Plan | Gleichzeitige Jobs | macOS gleichzeitig |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

Larger Runners erlauben bei Team und Enterprise bis zu 1.000 gleichzeitige Jobs. Ein Job auf GitHub-gehosteten Runnern kann höchstens 6 Stunden laufen, das Standard-`timeout-minutes` ist 360, und Jobs für Self-hosted Runner warten bis zu 24 Stunden in der Warteschlange.

## Wo du auf GitHub nachsiehst

- **Actions performance metrics** (Insights der Organisation oder des Repositorys, alle GitHub-Cloud-Pläne): durchschnittliche Wartezeit, durchschnittliche Laufzeit und Fehlerquote der Jobs, nach Workflow, Job, Repository, Betriebssystem und Runner-Typ, mit bis zu einem Jahr Verlauf.
- **Settings › Actions › Runners**: Self-hosted Runner als Idle, Active oder Offline.

## Zuerst überflüssige Läufe streichen

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Das bricht den älteren Lauf eines Branches ab, wenn ein neuer Push kommt, und ist oft der günstigste Weg, Warteschlangen zu verkürzen.

## Im Auge behalten

Der [Wächter CI-Gesundheit](/de/watchers/github-actions-failures/) von Whoships aktualisiert sich jede Stunde und zeigt die Erfolgsquote über 7 Tage, den Median der Laufzeit, die Wartezeit auf Runner (90. Perzentil) und markiert Repositorys, in denen Jobs länger als 5 Minuten warten. Dazu zeigt er Workflows, deren letzte Läufe 30 % langsamer geworden sind, Self-hosted Runner, die offline sind (mit Admin-Zugriff auf die Organisation), und wohin die CI-Zeit geht. Siehe auch [Flaky Tests in GitHub Actions](/de/guides/flaky-tests-github-actions/).
