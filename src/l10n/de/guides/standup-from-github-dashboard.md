---
title: "Standup mit deinem GitHub-Dashboard auf dem Schreibtisch"
h1: Das Standup mit deinem GitHub-Dashboard führen
short: Standup mit einem GitHub-Dashboard
description: "Kürzere Standups mit GitHub-Daten: woran jede Person arbeitet, was ausgeliefert wurde, was im Review hängt und wo es brennt, fertig vor dem Meeting."
updated: 2026-12-08
order: 7
faqItems:
  - ["Kann ein Standup mit GitHub-Daten komplett asynchron laufen?", "Teilweise. Branches, Pull Requests und Merges zeigen, woran Leute arbeiten und was ausgeliefert wurde. Pläne, Sorgen und Arbeit außerhalb von GitHub zeigen sie nicht, also behalte dafür ein kurzes schriftliches oder mündliches Update bei."]
  - ["Woher kommen die Ticket-Keys?", "Whoships findet Keys wie ENG-123 in Branch-Namen und Titeln von Pull Requests, mit dem Muster unter Einstellungen › Regeln. So erscheinen Keys von Jira und Linear, ohne eines der beiden Tools zu verbinden."]
  - ["Sollte ich das Dashboard auf einem geteilten Bildschirm zeigen?", "Im Meeting funktioniert das gut: Schalte das Schreibtisch-Dashboard auf dem Mac ein, der seinen Bildschirm teilt. Die Zeile jeder Person enthält dieselben Informationen, die jeder in der Organisation auf GitHub sehen kann."]
---
<p class="answer">Das meiste, worum es im Standup geht, steht schon in GitHub: woran jede Person arbeitet, was sie gestern ausgeliefert hat und welche Pull Requests auf ein Review warten. Schau dir das vor dem Meeting an oder teile es auf dem Bildschirm, dann kann es im Standup um Blocker gehen statt um den Stand. Whoships sammelt alles auf deinem Mac-Schreibtisch in einer Ansicht.</p>

## Was GitHub über gestern und heute schon weiß

<div class="table">

| Frage im Standup | Wo es auf GitHub steht | In Whoships |
|---|---|---|
| Was hast du gestern gemacht? | Gemergte Pull Requests und Pushes | [Wer macht was](/de/watchers/who-is-working-on-what/): ausgeliefert in den letzten 48 Stunden |
| Was machst du heute? | Diese Woche gepushte Branches, offene Pull Requests | Wer macht was: Branches, offener PR, Ticket-Keys |
| Was blockiert dich? | Pull Requests, die auf Review oder CI warten | [Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) und [Ich warte auf](/de/watchers/my-pull-requests-waiting-on-review/) jeder Person |
| Ist etwas kaputt? | Rote CI auf `main`, Hotfixes | [Achtung](/de/watchers/red-ci-force-pushes/) |

</div>

## Ein Standup in zehn Minuten, in drei Schritten

1. **Zwei Minuten vorher aufs Dashboard schauen.** Schalte das [Schreibtisch-Dashboard](/de/github-dashboard-mac/) in der Menüleiste ein. Wer macht was listet die Branches, den offenen Pull Request und die Ticket-Keys jeder Person und was sie in den letzten 48 Stunden gemergt hat.
2. **Mit dem anfangen, was brennt.** Zeigt Achtung rote CI auf `main` oder einen Hotfix, kommt das zuerst.
3. **Dann reihum nur nach Blockern fragen.** Flow-Gesundheit listet Pull Requests ohne Review nach einem Tag, veraltete Pull Requests und Reviewer mit drei oder mehr offenen Anfragen. Frag danach und lass die Leute ergänzen, was GitHub nicht zeigen kann.

## Ohne Whoships

Das meiste davon bekommst du auch direkt von GitHub:

- Seit gestern gemergte Pull Requests: suche nach `is:pr is:merged org:your-org merged:>=2026-12-07`.
- Offene Pull Requests pro Person: `is:pr is:open org:your-org author:LOGIN`.
- Pull Requests, die auf ein erstes Review warten: `is:pr is:open org:your-org review:none draft:false`.

Das sind ein paar Suchen pro Person, und deshalb machen es die meisten Teams nicht. Genau diese Arbeit erledigt Whoships alle 15 Minuten im Hintergrund.

## Fair bleiben

Wer macht was zeigt Aktivität auf GitHub, nicht Aufwand oder Wert. Wer im Pair arbeitet, Reviews macht, Dokumentation schreibt oder Produktionsfehler sucht, hat vielleicht keinen neuen Branch. Nutze die Ansicht, um Gespräche anzustoßen, nicht um Leute zu beurteilen. Mehr dazu in [Whoships für Engineering Manager](/de/for/engineering-managers/).
