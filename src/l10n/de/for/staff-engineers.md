---
title: "Whoships für Staff Engineers: Reviews und rote CI"
h1: Whoships für Staff Engineers
short: Für Staff Engineers
description: "Wie Staff Engineers Whoships nutzen: Reviews, die auf dich warten, rote CI auf main und Force-Pushes in der Org und hängende PRs, auf dem Mac."
updated: 2026-12-08
order: 1
faqItems:
  - ["Lohnt sich Whoships, wenn ich niemanden führe?", "Ja. Was ein Staff Engineer beobachtet, sind meist nicht Personen, sondern Code in Bewegung: Reviews, die auf dich warten, deine eigenen Pull Requests, rote CI auf main und Pull Requests, die im Review hängen. Das sind Braucht mich, Achtung und Flow-Gesundheit."]
  - ["Kann ich nur den Repositorys folgen, die ich verantworte?", "Ja. Unter Einstellungen › Repositorys wählst du, welche Repositorys Whoships beobachtet. Die Wächter für die ganze Organisation schauen dann nur auf diese."]
  - ["Benachrichtigt es mich über alles?", "Nein. Mitteilungen gibt es standardmäßig für neue Einträge ab der Stufe Warnung, und du kannst diese Stufe anheben oder senken. Die erste Aktualisierung nach dem Start spielt keine alten Warnungen erneut ab."]
---
<p class="answer">Staff Engineers reviewen mehr Code, als sie schreiben, und merken als Erste, wenn <code>main</code> rot wird oder eine riskante Änderung landet. Whoships hält diese Signale auf deinem Mac-Schreibtisch: jedes Review, das von dir oder deinen Teams angefordert ist, deine eigenen Pull Requests und warum ihre CI fehlschlug, und Warnungen aus der ganzen Organisation wie rote CI, Force-Pushes und Merges ohne Review.</p>

## Was muss ein Staff Engineer sehen?

<div class="table">

| Frage | Wächter | Aktualisierung |
|---|---|---|
| Welche Reviews warten auf mich? | [Braucht mich](/de/watchers/pull-requests-waiting-for-my-review/) | 3 Minuten |
| Welche meiner PRs hängen, und an wem? | [Ich warte auf](/de/watchers/my-pull-requests-waiting-on-review/) | 3 Minuten |
| Brennt etwas? Rotes `main`, Force-Pushes, Merges ohne Review | [Achtung](/de/watchers/red-ci-force-pushes/) | 15 Minuten |
| Welche Pull Requests stecken fest, und wer ist der Engpass? | [Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) | 15 Minuten |
| Welche Workflows sind flaky oder werden langsamer? | [CI-Gesundheit](/de/watchers/github-actions-failures/) | 60 Minuten |

</div>

## Ein Schreibtisch-Layout, das funktioniert

- Ein **extragroßes Widget** mit Braucht mich und Achtung nebeneinander: links deine Warteschlange, rechts, wo es in der Organisation brennt.
- Darunter ein **mittleres Widget mit Flow-Gesundheit** für liegengebliebene Pull Requests und Review-Engpässe.
- Die Zahl in der **Menüleiste** für den Fall, dass Fenster den Schreibtisch verdecken. Ihr Popover zeigt Braucht mich, Ich warte auf und Achtung.

Wenn dir eine einzige Ansicht lieber ist, schalte stattdessen das [Schreibtisch-Dashboard](/de/github-dashboard-mac/) ein: jeder Wächter als Karte hinter deinen Fenstern, das Dringendste zuerst.

## Warum der Grund für den CI-Fehler zählt

Schlagen die Checks deines Pull Requests fehl, zeigt Whoships warum, ermittelt aus dem fehlgeschlagenen Schritt und dem Ende des Job-Logs: Tests, Lint, Type-Check, Build, Timeout, Speicherplatz voll, Arbeitsspeicher voll, Netzwerk, Zugriff verweigert und mehr. Du siehst auf einen Blick, ob es an deinem Code oder am Runner liegt, ohne das Log zu öffnen. Mehr in [Warum ist mein GitHub-Actions-Lauf fehlgeschlagen?](/de/guides/why-github-actions-failed/)

## In fünf Minuten eingerichtet

1. [Lade Whoships](/download) und klicke auf **Mit Beispieldaten testen**, um jeden Wächter mit einer erfundenen Organisation zu sehen.
2. Melde dich mit GitHub an und wähle die Organisation. Schränkt sie OAuth-Apps ein, genehmigt ein Owner Whoships einmalig; siehe [OAuth-App in der Organisation genehmigen lassen](/de/guides/github-org-approve-oauth-app/).
3. Wähle unter Einstellungen › Repositorys die Repositorys, die dir wichtig sind.
4. Füge die Widgets hinzu ([GitHub-Widgets hinzufügen](/de/guides/add-github-widgets-mac/)) und schalte Einstellungen › Allgemein › Beim Anmelden öffnen ein.

Deine eigene Organisation beobachtest du 14 Tage kostenlos, danach einmalig €19.99.
