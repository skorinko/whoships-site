---
title: "Whoships für Open-Source-Maintainer auf GitHub"
h1: Whoships für Open-Source-Maintainer
short: Für Open-Source-Maintainer
description: "Wie Maintainer einer Open-Source-Organisation auf GitHub Whoships nutzen: Review-Anfragen, PRs ohne Review, rote CI und Dependabot-Warnungen."
updated: 2026-12-08
order: 4
faqItems:
  - ["Funktioniert Whoships mit persönlichen Repositorys?", "Nein. Es beobachtet eine Organisation. Liegt dein Projekt unter deinem persönlichen Account, müsstest du es in eine Organisation verschieben, damit Whoships es sieht."]
  - ["Kann es mehrere Open-Source-Organisationen beobachten?", "Eine nach der anderen. Du kannst die Organisation in den Einstellungen wechseln; dabei werden die Daten gelöscht und neu geladen."]
  - ["Zeigt Whoships Issues?", "Nicht als Liste. Whoships konzentriert sich auf Pull Requests, Reviews, CI, Delivery und Sicherheit. Ticket-Keys in Branch-Namen und PR-Titeln erscheinen in Wer macht was."]
---
<p class="answer">Maintainer eines Open-Source-Projekts auf GitHub jonglieren mit Review-Anfragen, Pull Requests von Mitwirkenden, die tagelang auf einen ersten Blick warten, und CI, die auf <code>main</code> kaputtgeht. Liegt das Projekt in einer GitHub-Organisation, zeigt Whoships all das auf deinem Mac: Reviews, die von dir angefordert sind, Pull Requests ohne Review nach einem Tag, rote CI, flaky Workflows und Dependabot-Warnungen.</p>

## Was für Maintainer zählt

<div class="table">

| Frage | Wächter |
|---|---|
| Für welche Pull Requests wurde mein Review angefordert? | [Braucht mich](/de/watchers/pull-requests-waiting-for-my-review/) |
| Welche PRs von Mitwirkenden haben seit einem Tag kein Review oder sind liegengeblieben? | [Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) |
| Ist `main` rot, oder hat jemand direkt darauf gepusht? | [Achtung](/de/watchers/red-ci-force-pushes/) |
| Welche Workflows schlagen zufällig fehl? | [CI-Gesundheit](/de/watchers/github-actions-failures/) |
| Welche Abhängigkeiten haben bekannte Schwachstellen? | [Sicherheit](/de/watchers/security-alerts/) |

</div>

## Erste Reviews schnell halten

Am ersten Pull Request entscheidet sich, ob ein Projekt Mitwirkende gewinnt oder verliert. Flow-Gesundheit markiert jeden Pull Request, der einen Tag nach dem Öffnen noch kein Review hat, und Pull Requests, die seit 3 Tagen nicht aktualisiert wurden, damit nichts durchrutscht. Die Schwellen lassen sich unter Einstellungen › Regeln ändern. Siehe [liegengebliebene Pull Requests finden](/de/guides/find-stale-pull-requests-github/).

## Aktive Projekte und das API-Limit

Whoships aktualisiert innerhalb des Limits von GitHub von 5.000 API-Punkten pro Stunde und verbraucht bei einer typischen Organisation etwa 400. Im Modus „Alle Repositorys“ hört es bei 100 Repositorys auf und überspringt die ohne Push seit 60 Tagen. Wähle in einer großen Organisation unter Einstellungen › Repositorys die Repositorys, die du pflegst.

## Was Whoships nicht tut

Es liest; es kommentiert, labelt, genehmigt und mergt nie. Es zeigt Pull Requests und CI statt Issue-Triage, und es hebt Erstbeitragende noch nicht eigens hervor. Für Benachrichtigungen zu jedem Kommentar und jeder Erwähnung funktioniert ein Client wie [Gitify](/de/compare/whoships-vs-gitify/) gut neben Whoships.

[Lade Whoships](/download) und teste es zuerst mit Beispieldaten.
