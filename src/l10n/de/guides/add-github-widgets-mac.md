---
title: "GitHub-Widgets auf dem Mac-Schreibtisch hinzufügen"
h1: GitHub-Widgets auf deinen Mac-Schreibtisch holen
short: GitHub-Widgets auf dem Mac
description: "Schritt für Schritt: Pull Requests, Reviews und CI von GitHub als Widgets auf den Mac-Schreibtisch holen, Inhalte wählen, plus drei Layouts je Rolle."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Hat GitHub ein Widget für den Mac?", "Nein. GitHubs eigene Mac-App, GitHub Desktop, ist ein Git-Client ohne Widgets. Whoships bringt Mac-Widgets für eine GitHub-Organisation."]
  - ["Wo kann ich die Widgets platzieren?", "Auf dem Schreibtisch oder in der Mitteilungszentrale. Seit macOS Sonoma können Widgets direkt auf dem Schreibtisch liegen."]
  - ["Warum sehen meine Widgets blass aus?", "macOS dunkelt Schreibtisch-Widgets ab, solange ein App-Fenster im Vordergrund ist. Das schaltest du unter Systemeinstellungen › Schreibtisch & Dock › Widgets auf dem Schreibtisch abdunkeln ab."]
---
<p class="answer">GitHub hat keine Widgets für den Mac, Whoships liefert sie nach. Installiere Whoships, melde dich mit GitHub an, klicke dann bei gedrückter Control-Taste auf den Schreibtisch, wähle „Widgets bearbeiten“, suche nach Whoships und zieh ein Widget auf den Schreibtisch. Jedes Widget zeigt einen Wächter, etwa Reviews, die auf dich warten, oder die CI-Gesundheit, und aktualisiert sich von selbst.</p>

## Schritt für Schritt

1. **Installiere Whoships.** [Lade es](/download) (macOS 26 oder neuer), öffne das Disk-Image und zieh Whoships in den Ordner „Programme“.
2. **Melde dich an.** Öffne Whoships und klicke auf **Mit GitHub anmelden**, oder wähle **Mit Beispieldaten testen**, um zuerst alles mit einer erfundenen Organisation einzurichten.
3. **Wähle die Organisation**, die du beobachten willst.
4. **Füge ein Widget hinzu.** Klicke bei gedrückter Control-Taste auf eine freie Stelle des Schreibtischs und wähle **Widgets bearbeiten**. Suche nach **Whoships** und zieh die gewünschte Größe auf den Schreibtisch.
5. **Wähle, was es zeigt.** Klicke das Widget bei gedrückter Control-Taste an und wähle **„Whoships“ bearbeiten**. Wähle einen Wächter oder **Am dringendsten**: Dann folgt es dem Wächter mit dem schwersten Eintrag.
6. **Halte es aktuell.** Schalte Einstellungen › Allgemein › **Beim Anmelden öffnen** ein. Widgets aktualisieren sich, wenn Whoships aktualisiert.

## Welche Größe für welchen Wächter?

<div class="table">

| Größe | Am besten für |
|---|---|
| Klein | Eine Zahl auf einen Blick: wie viele PRs dich brauchen, CI-Erfolgsquote |
| Mittel | Die obersten Zeilen einer Liste, mit den wichtigsten Zahlen |
| Groß | Eine volle Liste: bis zu sechs Zeilen mit Gründen und Chips |
| Extragroß | Zwei Wächter nebeneinander, etwa Braucht mich und Achtung |

</div>

## Drei Layouts, die funktionieren

**Für Entwickler.** Ein großes Widget mit [Braucht mich](/de/watchers/pull-requests-waiting-for-my-review/) und ein mittleres mit [Ich warte auf](/de/watchers/my-pull-requests-waiting-on-review/). Du siehst anstehende Reviews und auf wen du wartest, ohne die App zu wechseln.

**Für Teamleads und Staff Engineers.** Ein extragroßes Widget mit Braucht mich und [Achtung](/de/watchers/red-ci-force-pushes/), dazu ein mittleres mit [Flow-Gesundheit](/de/watchers/pull-request-cycle-time/). Damit hast du deine eigene Warteschlange, alles, was brennt, und wo Reviews hängen.

**Für CTOs und Engineering Manager.** Mittlere Widgets für [Delivery (DORA)](/de/watchers/dora-metrics/), [Sicherheit](/de/watchers/security-alerts/) und [CI-Gesundheit](/de/watchers/github-actions-failures/) und ein kleines mit **Am dringendsten**. Oder du verzichtest auf Widgets und schaltest das [Schreibtisch-Dashboard](/de/github-dashboard-mac/) ein, das alle Karten auf einmal hinter deinen Fenstern zeigt.

## Arbeiten mit einem Widget

- Klicke auf eine Zeile, um den Pull Request, den Lauf oder die Warnung auf GitHub zu öffnen.
- Die runde Taste oben rechts schaltet das Widget zum nächsten Wächter.
- Die Glocke stellt einen Eintrag für einen Tag zurück.

Mehr über [GitHub-Widgets für den Mac](/de/github-widgets-mac/).
