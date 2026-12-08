---
title: "Whoships vs. Gitify: GitHub in der Mac-Menüleiste"
h1: Whoships vs. Gitify
short: Whoships vs. Gitify
description: "Gitify ist eine kostenlose Menüleisten-App für GitHub-Benachrichtigungen auf Mac, Windows und Linux. Whoships zeigt PRs, CI und Metriken in Widgets."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Was macht Gitify?", "Gitify zeigt deine Benachrichtigungen von GitHub sowie von GitLab, Gitea, Forgejo, Codeberg und Bitbucket in der Menüleiste oder im System-Tray, mit nativen Mitteilungen. Es ist kostenlos und Open Source."]
  - ["Ersetzt Whoships GitHub-Benachrichtigungen?", "Nicht ganz. Whoships zeigt den aktuellen Stand dessen, was dich braucht, nicht jedes Ereignis. Erwähnungen und Kommentare in Diskussionen kommen weiter als GitHub-Benachrichtigungen."]
  - ["Welche läuft unter Windows?", "Gitify läuft auf macOS, Windows und Linux. Whoships gibt es nur für den Mac."]
---
<p class="answer">Gitify und Whoships sitzen beide in der Mac-Menüleiste, aber Gitify ist ein Client für Benachrichtigungen und Whoships ein Dashboard für eine Organisation. Gitify zeigt deine ungelesenen GitHub-Benachrichtigungen, kostenlos und auf jeder Desktop-Plattform. Whoships zeigt, was in einer GitHub-Organisation noch auf dich wartet, dazu CI, Flow, DORA und Sicherheit der ganzen Organisation, in Widgets und auf dem Schreibtisch.</p>

<p class="small">Fakten zu Gitify geprüft auf gitify.io und in seinem GitHub-Repository am 20. November 2026.</p>

## Auf einen Blick

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| Was es zeigt | Deine Benachrichtigungen (Ereignisse) | Aktueller Stand: was dich braucht und wie es der Organisation geht |
| Plattformen für Code | GitHub (auch Enterprise Server), GitLab, Gitea, Forgejo, Codeberg, Bitbucket | GitHub.com |
| Accounts | Mehrere gleichzeitig | Eine Organisation zur Zeit |
| Betriebssysteme | macOS, Windows, Linux | Mac (macOS 26+) |
| Wo es erscheint | Menüleiste oder Tray, Systemmitteilungen | Widgets, Menüleiste, Schreibtisch-Dashboard, Mitteilungen |
| Grund für CI-Fehler | Nein | Ja |
| Metriken und Sicherheit | Nein | Flow-Gesundheit, DORA, CI-Gesundheit, Sicherheitswarnungen |
| Preis | Kostenlos, Open Source (MIT) | 14 Tage kostenlos, dann einmalig €19.99 |

</div>

## Benachrichtigungen vs. Stand

Eine Benachrichtigung hält fest, dass etwas passiert ist: Ein Review wurde angefordert, ein Check ist fehlgeschlagen, jemand hat kommentiert. Sie bleibt, bis du sie als erledigt markierst, egal ob die Arbeit fertig ist. Whoships liest stattdessen den aktuellen Stand: Eine Review-Anfrage verschwindet aus der Liste, wenn du reviewt hast, ein fehlgeschlagener Check, wenn die CI durchläuft. Damit ist Whoships eine To-do-Liste und Gitify ein Posteingang.

## Wann Gitify die bessere Wahl ist

- Du willst **jede Benachrichtigung**, auch Erwähnungen, Kommentare in Issues und Diskussionen.
- Du nutzt **GitLab, Bitbucket oder GitHub Enterprise Server**, mehrere Accounts oder Windows und Linux.
- Du willst ein **kostenloses Open-Source-Tool**.

## Wann Whoships die bessere Wahl ist

- Du willst sehen, **was noch offen ist**, keinen Feed: ausstehende Reviews, deine PRs, die an der CI hängen, samt Grund, Konflikte, PRs, die bereit zum Mergen sind.
- Du leitest ein Team und willst **Signale aus der ganzen Organisation**: rotes `main`, Force-Pushes, liegengebliebene PRs, [DORA-Metriken](/de/watchers/dora-metrics/), [Sicherheitswarnungen](/de/watchers/security-alerts/), [flaky Workflows](/de/watchers/github-actions-failures/).
- Du willst **Widgets und ein Schreibtisch-Dashboard**.

Viele nutzen beides: Gitify für Gespräche, Whoships für den Stand. Siehe auch [Whoships vs. Trailer](/de/compare/whoships-vs-trailer/).
