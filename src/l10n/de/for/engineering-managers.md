---
title: "Whoships für Engineering Manager: das Team im Blick"
h1: Whoships für Engineering Manager
short: Für Engineering Manager
description: "Wie Engineering Manager Whoships nutzen: wer woran arbeitet, Review-Engpässe, Zykluszeit und DORA-Delivery, aus GitHub-Daten, auf dem Mac-Schreibtisch."
updated: 2026-12-08
order: 2
faqItems:
  - ["Ist Whoships ein Tool zur Messung der Entwicklerproduktivität?", "Nein. Es zeigt dieselben Branches, Pull Requests und Läufe, die alle in der Organisation auf GitHub sehen können. Aktive Personen zählt Aktivität, keine Leistung, und Whoships speichert keinen Verlauf zu einzelnen Personen."]
  - ["Kann ich die Zahlen mit meinem Team teilen?", "Whoships ist eine persönliche Ansicht auf deinem Mac. Viele Manager zeigen das Schreibtisch-Dashboard im Standup oder in der Retro auf dem Bildschirm, statt einen Bericht zu verschicken."]
  - ["Verbindet es sich mit Jira oder Linear?", "Nein. Wer macht was findet Ticket-Keys wie ENG-123 in Branch-Namen und Titeln von Pull Requests, so erscheinen sie, ohne eines der beiden Tools zu verbinden."]
---
<p class="answer">Ein Engineering Manager muss wissen, wo Arbeit feststeckt und wie sich die Delivery entwickelt, ohne nach Statusberichten zu fragen oder eine Metrik-Plattform zu öffnen. Whoships zeigt das aus GitHub auf deinem Mac: wer woran arbeitet, welche Pull Requests auf ein Review warten und auf wen, die Zykluszeit und die vier DORA-Metriken, im Hintergrund aktualisiert.</p>

## Was muss ein Engineering Manager sehen?

<div class="table">

| Frage | Wächter | Aktualisierung |
|---|---|---|
| Woran arbeiten alle gerade? | [Wer macht was](/de/watchers/who-is-working-on-what/) | 15 Minuten |
| Wo hängen Reviews, und wer hat zu viele Anfragen? | [Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) | 15 Minuten |
| Wie schnell und wie sicher liefern wir aus? | [Delivery (DORA)](/de/watchers/dora-metrics/) | 60 Minuten |
| Brennt gerade etwas? | [Achtung](/de/watchers/red-ci-force-pushes/) | 15 Minuten |
| Wer stemmt diese Woche die Reviews? | [Aktive Personen](/de/watchers/team-activity/) | 15 Minuten |

</div>

## Nutze es in deinen Routinen

- **Vor dem Standup:** Wer macht was listet für jede Person die Branches, den offenen Pull Request, die Ticket-Keys und was sie in den letzten 48 Stunden ausgeliefert hat. Im Standup geht es dann um Blocker. Siehe [Standup mit dem Schreibtisch-Dashboard](/de/guides/standup-from-github-dashboard/).
- **In Einzelgesprächen:** Flow-Gesundheit zeigt die Pull Requests, die am längsten gewartet haben, und die Reviewer mit drei oder mehr offenen Anfragen. Ein besserer Einstieg als „Wie läuft's?“.
- **Monatlich:** Delivery zeigt Deployment-Häufigkeit, Durchlaufzeit, Change-Failure-Rate und Wiederherstellungszeit, jeweils mit Trend. Mehr in [DORA-Metriken aus GitHub messen](/de/guides/dora-metrics-github/).

## Was Whoships bewusst nicht tut

Es erstellt keine Rangliste von Entwicklern, erfasst keine Stunden und speichert keinen Verlauf zu einzelnen Personen. Aktive Personen ist als Aktivität gekennzeichnet, weil die Zahl von Pull Requests nichts über den Wert der Arbeit sagt. Nutze es, um überlastete Reviewer und Personen zu bemerken, die still geworden sind, und sprich dann mit ihnen.

## Whoships oder eine Metrik-Plattform?

Brauchst du Zahlen pro Team für viele Teams, nach oben berichtet, mit Verlauf und Benchmarks, ist eine Plattform wie LinearB oder Swarmia das bessere Werkzeug. Leitest du ein oder wenige Teams und willst die Signale neben deiner täglichen Arbeit, reicht Whoships für einmalig €19.99. Siehe [Whoships vs. Plattformen für Engineering-Metriken](/de/compare/whoships-vs-engineering-metrics-platforms/).

[Lade Whoships](/download) und teste es mit Beispieldaten, ganz ohne Account.
