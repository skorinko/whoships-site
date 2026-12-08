---
title: "Whoships vs. Trailer: GitHub Pull Requests auf dem Mac"
h1: Whoships vs. Trailer
short: Whoships vs. Trailer
description: "Trailer ist eine kostenlose Open-Source-App für deine GitHub-PRs und Issues in der Menüleiste. Whoships zeigt eine ganze Org mit Widgets und DORA."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Ist Trailer kostenlos?", "Ja. Trailer ist kostenlos und Open Source unter der MIT-Lizenz. Die macOS-App lädst du von der Website, und sie aktualisiert sich selbst."]
  - ["Hat Trailer Mac-Widgets?", "Die Dokumentation von Trailer erwähnt keine macOS-Widgets; es lebt in der Menüleiste. Die iOS-App Pocket Trailer hat eine Heute-Ansicht und Komplikationen für die Apple Watch."]
  - ["Kann ich Trailer und Whoships zusammen nutzen?", "Ja. Sie lesen GitHub unabhängig voneinander. Manche nutzen Trailer für detaillierte Benachrichtigungen pro PR und Whoships für das Bild der ganzen Organisation auf dem Schreibtisch."]
---
<p class="answer">Trailer und Whoships bringen beide GitHub Pull Requests in die Mac-Menüleiste, beantworten aber unterschiedliche Fragen. Trailer ist ein kostenloser Open-Source-Client für die Pull Requests und Issues, an denen du beteiligt bist, über all deine Repositorys, mit Benachrichtigungen bei Kommentaren und Statusänderungen. Whoships beobachtet eine Organisation als Ganzes, in Widgets und auf dem Schreibtisch, und ergänzt Gründe für CI-Fehler, Flow-Gesundheit, DORA-Metriken und Sicherheitswarnungen.</p>

<p class="small">Fakten zu Trailer geprüft auf seiner Website, im GitHub-Repository und auf der App-Store-Seite am 20. November 2026.</p>

## Auf einen Blick

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| Was es verfolgt | Deine PRs und Issues: mine, participated, mentioned, merged, closed | Eine Organisation: was dich braucht, worauf du wartest, und wie es der ganzen Org geht |
| Wo es erscheint | Menüleiste; Apps für iPhone, iPad und Watch | Schreibtisch-Widgets, Menüleiste, Dashboard über den ganzen Schreibtisch |
| macOS-Widgets | Nicht erwähnt | Klein bis extragroß |
| CI | Status pro PR | Status plus Grund, warum ein Check fehlschlug |
| Sicht auf die ganze Organisation | Nein | Achtung, Wer macht was, Aktive Repos und Personen |
| Metriken | Keine | Flow-Gesundheit, DORA, CI-Gesundheit |
| Sicherheitswarnungen | Nein | Dependabot, Code- und Secret-Scanning, Branch-Schutz |
| GitHub Enterprise | GitHub Enterprise unterstützt | github.com (auch Enterprise Cloud); nicht Enterprise Server |
| Anmeldung | Personal Access Token | GitHub-Anmeldung oder Personal Access Token |
| Preis | Kostenlos, Open Source (MIT) | 14 Tage kostenlos, dann einmalig €19.99 |

</div>

## Wann Trailer die bessere Wahl ist

- Du willst **detaillierte Benachrichtigungen pro Pull Request**: neue Kommentare, Reviews, Merges und Statusänderungen, mit Bereichen, die du stummschalten und zurückstellen kannst.
- Du arbeitest in **vielen Organisationen oder mit GitHub Enterprise Server**.
- Du willst etwas **Kostenloses und Open Source**, oder du brauchst es auf iPhone und Apple Watch.

## Wann Whoships die bessere Wahl ist

- Du leitest ein Team und willst **die Organisation auf einen Blick**: rote CI auf `main`, Force-Pushes, liegengebliebene Pull Requests, Review-Engpässe, wer woran arbeitet.
- Du willst wissen, **warum die CI fehlschlug**, ohne das Log zu öffnen: Whoships liest den fehlgeschlagenen Schritt und das Ende des Job-Logs und sagt „Tests fehlgeschlagen“, „Timeout“ oder „Speicher voll“.
- Du willst **DORA-Metriken, Sicherheitswarnungen und CI-Gesundheit** ohne eigene Metrik-Plattform.
- Dir sind **Widgets und ein Schreibtisch-Dashboard** lieber als ein Menü.

## Probiere beide aus

Beide lesen GitHub mit deiner eigenen Anmeldung und behalten die Daten auf deinem Mac. Whoships hat einen [Modus mit Beispieldaten](/de/github-dashboard-mac/), der keinen Account braucht, so kannst du vergleichen, ohne dich anzumelden. Siehe auch [Whoships vs. Gitify](/de/compare/whoships-vs-gitify/) und den Überblick über [die besten GitHub-Apps für den Mac](/de/guides/best-github-apps-mac/).
