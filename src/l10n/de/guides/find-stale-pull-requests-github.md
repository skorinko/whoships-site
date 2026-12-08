---
title: "Veraltete Pull Requests in einer GitHub-Org finden"
h1: Veraltete Pull Requests in deiner GitHub-Organisation finden
short: Veraltete Pull Requests finden
description: "Suchfilter für veraltete Pull Requests und PRs ohne Review in einer GitHub-Organisation, was du mit ihnen tust und wie die Liste auf deinem Mac bleibt."
updated: 2026-12-08
order: 8
faqItems:
  - ["Was ist ein veralteter Pull Request?", "Ein offener Pull Request, den eine Weile niemand aktualisiert hat, oft weil er auf ein Review oder seinen Autor wartet. Whoships zählt einen Pull Request nach 3 Tagen ohne Aktualisierung als veraltet; die Schwelle kannst du ändern."]
  - ["Wie suche ich auf GitHub nach alten Pull Requests?", "Nutze den Qualifier updated mit einem Datum: <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> listet offene Pull Requests, die seit diesem Tag nicht aktualisiert wurden. Füge <code>sort:updated-asc</code> hinzu, um die ältesten zuerst zu sehen."]
  - ["Sollten veraltete Pull Requests automatisch geschlossen werden?", "Das hängt vom Projekt ab. Bots, die veraltete Pull Requests schließen, halten Listen kurz, können aber Mitwirkende frustrieren. Eine Liste, die alle jeden Tag sehen, funktioniert meist besser, als Dinge stillschweigend zu schließen."]
---
<p class="answer">Um veraltete Pull Requests in einer GitHub-Organisation zu finden, suche nach <code>is:pr is:open org:your-org updated:&lt;DATE</code> mit einem Datum von vor ein paar Tagen, sortiert mit <code>sort:updated-asc</code>. Das listet offene Pull Requests, die seitdem niemand angefasst hat. Willst du sie ohne Suche sehen, markiert der Wächter Flow-Gesundheit von Whoships auf deinem Mac-Schreibtisch Pull Requests, die seit 3 Tagen ruhen, und solche, die nach einem Tag noch kein Review haben.</p>

## Suchfilter für festgefahrene Pull Requests

Ersetze `your-org` und das Datum:

<div class="table">

| Was du willst | Suche |
|---|---|
| Offene PRs, die seit einem Datum nicht aktualisiert wurden | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| Offene PRs, die noch kein Review haben | `is:pr is:open org:your-org review:none draft:false` |
| PRs, die auf ein erneutes Review warten | `is:pr is:open org:your-org review:changes_requested` |
| Alte Entwürfe | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

Diese Suchen funktionieren im Suchfeld von GitHub und im [Pull-Requests-Dashboard](https://github.com/pulls). Sie sind Momentaufnahmen: Du musst sie erneut ausführen, um zu sehen, was sich geändert hat.

## Warum Pull Requests veralten

- **Kein Reviewer.** Niemand wurde angefragt, oder die Anfrage ging an ein Team, und alle dachten, jemand anderes übernimmt.
- **Ein überlasteter Reviewer.** Dieselbe Person wird bei allem angefragt. Siehe [Code-Review-Engpässe](/de/guides/code-review-bottlenecks-github/).
- **Zu groß für ein Review.** Große Pull Requests warten am längsten. Whoships markiert Pull Requests mit mehr als 1.000 geänderten Zeilen.
- **Blockiert durch CI oder den Autor.** Ein fehlschlagender Check oder angeforderte Änderungen, um die sich der Autor nicht gekümmert hat.

## Was du mit einem veralteten Pull Request tust

1. Frag den Autor, ob er noch gebraucht wird. Wenn nicht, schließ ihn mit einer kurzen Notiz.
2. Wartet er auf ein Review, frag eine bestimmte Person an statt eines Teams.
3. Ist er zu groß, bitte darum, ihn aufzuteilen.
4. Hängt er an der CI, prüfe, [warum der Lauf fehlgeschlagen ist](/de/guides/why-github-actions-failed/).

## Die Liste im Blick behalten

Der [Wächter Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) von Whoships listet alle 15 Minuten:

- veraltete Pull Requests: seit 3 Tagen keine Aktualisierung (eine Warnung nach 9);
- Pull Requests ohne Review einen Tag nach dem Öffnen;
- Pull Requests mit mehr als 1.000 geänderten Zeilen und Entwürfe, die älter als 7 Tage sind;
- Reviewer mit drei oder mehr offenen Anfragen;
- Branches ohne Commits seit 30 Tagen und ohne Pull Request.

Alle Schwellen lassen sich unter Einstellungen › Regeln ändern. Siehe auch [veralteter Pull Request](/de/glossary/stale-pull-request/) im Glossar.
