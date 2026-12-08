---
title: "Whoships vs. GitHubs Dashboard und Benachrichtigungen"
h1: Whoships vs. GitHubs eigenes Dashboard und Benachrichtigungen
short: Whoships vs. GitHubs eigene Tools
description: "Was GitHubs Pull-Requests-Dashboard, Benachrichtigungen und GitHub Desktop kostenlos können und was Whoships auf dem Mac für eine ganze Org ergänzt."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Hat GitHub ein Dashboard für meine Pull Requests?", "Ja. Das Pull-Requests-Dashboard unter github.com/pulls, seit Juli 2026 allgemein verfügbar, zeigt Review-Anfragen, deine PRs, die etwas brauchen, und die, die bereit zum Mergen sind."]
  - ["Zeigt GitHub DORA-Metriken?", "Nicht als eingebauten Bericht. GitHub hat die zugrunde liegenden Daten (Deployments, Releases, Merges), und Tools wie Whoships berechnen daraus die vier DORA-Metriken."]
  - ["Zeigt GitHub Desktop Pull Requests?", "GitHub Desktop listet Pull Requests für das geöffnete Repository und benachrichtigt dich, wenn Checks auf deinem Branch fehlschlagen. Es hat keine Widgets und keine Sicht über die ganze Organisation."]
---
<p class="answer">GitHubs eigene Tools decken kostenlos eine Menge ab: Das Pull-Requests-Dashboard listet Reviews, die von dir angefordert sind, deine Pull Requests, die etwas brauchen, und die, die bereit zum Mergen sind, und Benachrichtigungen sagen dir, wenn etwas passiert. Was GitHub nicht bietet, ist eine Ansicht auf dem Mac-Schreibtisch, ein Bild der ganzen Organisation, die Gründe für CI-Fehler auf einen Blick oder DORA-Metriken. Diese Lücke füllt Whoships.</p>

<p class="small">Fakten zu GitHub geprüft in GitHub Docs, im GitHub Changelog und im App Store am 20. November 2026.</p>

## Was GitHub dir bietet

- **Pull-Requests-Dashboard** ([github.com/pulls](https://github.com/pulls)): ein Posteingang mit Review-Anfragen, PRs, die etwas brauchen (etwa CI-Fehler oder neue Kommentare), und PRs, die bereit zum Mergen sind, mit Filtern wie Authored by me und Review requested. Nur im Web und nur für deine eigenen Pull Requests.
- **Benachrichtigungen**: jede Review-Anfrage, jede Erwähnung und jeder fehlgeschlagene Lauf, filterbar nach Grund, Repository und Organisation, im Web, per E-Mail und in GitHub Mobile.
- **GitHub Desktop**: ein kostenloser Git-Client für macOS und Windows. Er listet Pull Requests für das geöffnete Repository und benachrichtigt dich, wenn Checks auf deinem Branch fehlschlagen.
- **Insights**: Diagramme pro Repository und Metriken zu Nutzung und Leistung von Actions.

## Was Whoships ergänzt

<div class="table">

| | GitHub (kostenlos) | Whoships |
|---|---|---|
| Reviews, die von dir und deinen Teams angefordert sind | Ja, im Web | Ja, Widget und Menüleiste, alle 3 Minuten |
| Deine PRs mit fehlgeschlagener CI | Ja | Ja, mit Grund (Tests, Lint, Timeout, Speicherplatz voll …) |
| Lebt auf dem Mac-Schreibtisch | Nein | Widgets, Menüleiste, Dashboard über den ganzen Schreibtisch |
| Rote CI auf main, Force-Pushes, Merges ohne Review in der ganzen Org | Keine gemeinsame Ansicht | [Achtung](/de/watchers/red-ci-force-pushes/) |
| Wer woran arbeitet | Nein | [Wer macht was](/de/watchers/who-is-working-on-what/) |
| Liegengebliebene PRs, Review-Engpässe, Zykluszeit | Nein | [Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) |
| DORA-Metriken | Nein | [Delivery (DORA)](/de/watchers/dora-metrics/) |
| Sicherheitswarnungen der ganzen Org | Pro Repository oder in der Security Overview | [Sicherheit](/de/watchers/security-alerts/) in einer Karte |
| Flaky und langsamer gewordene Workflows | Nein | [CI-Gesundheit](/de/watchers/github-actions-failures/) |
| Preis | Kostenlos | 14 Tage kostenlos, dann einmalig €19.99 |

</div>

## Wann GitHub allein reicht

Wenn du vor allem deine eigene Review-Warteschlange brauchst und gern einen Browser-Tab offen hältst, ist das Pull-Requests-Dashboard hervorragend und kostenlos. Ergänze für eine Organisation eine Suche als Lesezeichen, etwa `is:pr is:open review-requested:@me org:your-org`. Siehe [wie du jeden PR siehst, der auf dein Review wartet](/de/guides/pull-requests-waiting-for-review-github/).

## Wann Whoships hilft

Wenn du das alles **ohne Browser-Tab** willst, wenn du für **mehr als deine eigenen Pull Requests** verantwortlich bist oder wenn du **Delivery, Sicherheit und CI-Gesundheit** willst, ohne eine Metrik-Plattform einzurichten. Whoships liest dieselben GitHub-Daten mit deiner eigenen Anmeldung, von deinem Mac aus, nur lesend.
