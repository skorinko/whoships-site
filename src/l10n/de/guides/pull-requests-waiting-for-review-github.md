---
title: "Alle PRs, die auf dein Review warten, in einer GitHub-Org"
h1: Jeden Pull Request sehen, der in einer Organisation auf dein Review wartet
short: PRs, die auf dein Review warten
description: "Vier Wege, jeden GitHub Pull Request zu finden, der in einer Organisation auf dein Review wartet, auch Team-Anfragen: von Suchfiltern bis zum Mac-Widget."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Wie finde ich auf GitHub Pull Requests, bei denen mein Review angefordert ist?", "Suche nach <code>is:pr is:open review-requested:@me</code> oder öffne github.com/pulls/review-requested. Füge <code>org:your-org</code> hinzu, um auf eine Organisation einzugrenzen."]
  - ["Enthält review-requested:@me auch Anfragen an mein Team?", "Ja. <code>review-requested:@me</code> enthält Anfragen an Teams, zu denen du gehörst. Nutze <code>user-review-requested:@me</code> für Anfragen, die an dich persönlich gehen."]
  - ["Kann ich diese Review-Anfragen auf meinem Mac-Schreibtisch sehen?", "Ja. Whoships zeigt sie im Wächter Braucht mich, als Schreibtisch-Widget, in der Menüleiste und in einem Schreibtisch-Dashboard, alle 3 Minuten aktualisiert."]
---
<p class="answer">Um jeden Pull Request zu sehen, der in einer GitHub-Organisation auf dein Review wartet, suche auf GitHub nach <code>is:pr is:open review-requested:@me org:your-org</code>. Die Liste enthält Anfragen an dich und an deine Teams. Willst du sie ohne Browser-Tab im Blick behalten, zeigt eine Mac-App wie Whoships sie als Schreibtisch-Widget und in der Menüleiste.</p>

## 1. GitHubs Suchfilter nutzen

Die Pull-Request-Suche von GitHub versteht, von wem ein Review angefordert ist. Füge eine dieser Suchen in das Suchfeld oben auf github.com ein und ersetze `your-org`:

<div class="table">

| Was du willst | Suche |
|---|---|
| Alles, was auf dich oder deine Teams wartet | `is:pr is:open review-requested:@me org:your-org` |
| Nur Anfragen an dich persönlich | `is:pr is:open user-review-requested:@me org:your-org` |
| Anfragen an ein bestimmtes Team | `is:pr is:open team-review-requested:your-org/team-name` |
| PRs, die du reviewt hast und die noch nicht genehmigt sind | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

Setz ein Lesezeichen auf die Suche, die du am häufigsten nutzt. Die Liste stimmt beim Laden, aktualisiert sich aber nicht und sagt dir nicht, wenn etwas Neues kommt.

## 2. Das Pull-Requests-Dashboard nutzen

GitHubs [Pull-Requests-Dashboard](https://github.com/pulls), seit Juli 2026 allgemein verfügbar, hat einen Posteingang mit Review-Anfragen, deinen Pull Requests, die etwas brauchen (etwa fehlgeschlagene CI oder neue Kommentare), und denen, die bereit zum Mergen sind, dazu Filter wie **Review requested**. Es umfasst alle Organisationen, zu denen du gehörst, also füge einen `org:`-Filter hinzu, wenn dich nur eine interessiert. Es ist die beste kostenlose Ansicht, solange du es in einem Browser-Tab offen hältst und neu lädst.

## 3. Auf Benachrichtigungen setzen

GitHub schickt für jede Review-Anfrage eine Benachrichtigung, und du kannst den Posteingang mit `reason:review-requested` filtern. Benachrichtigungen halten fest, dass etwas passiert ist, nicht was noch offen ist: Eine Anfrage bleibt im Posteingang, nachdem der PR gemergt wurde, und verschwindet, wenn du sie als erledigt markierst, auch wenn das Review noch aussteht. Als Hinweis funktionieren sie gut, als To-do-Liste weniger.

## 4. Die Liste auf den Schreibtisch holen

[Whoships](/de/github-widgets-mac/) ist eine Mac-App, die dir die Liste vor Augen hält. Sein [Wächter Braucht mich](/de/watchers/pull-requests-waiting-for-my-review/) zeigt für die Organisation, die du wählst:

- Pull Requests, bei denen dein Review oder das deines Teams angefordert ist;
- deine eigenen Pull Requests mit fehlgeschlagener CI, samt Grund (Tests, Lint, Build, Timeout, Speicherplatz voll und mehr);
- deine Pull Requests mit Merge-Konflikten oder angeforderten Änderungen und die, die bereit zum Mergen sind.

Er aktualisiert sich alle 3 Minuten und erscheint als Schreibtisch-Widget, als Zahl in der [Menüleiste](/de/github-menu-bar-app-mac/) und als Karte im [Schreibtisch-Dashboard](/de/github-dashboard-mac/). Erledigte Einträge verschwinden aus der Liste, weil Whoships den aktuellen Stand von GitHub liest statt eines Feeds von Ereignissen. Es liest nur; es genehmigt, kommentiert und mergt nie.

## Was solltest du nutzen?

<div class="table">

| | Suchfilter | Pull-Requests-Dashboard | Benachrichtigungen | Whoships |
|---|---|---|---|---|
| Team-Anfragen | Ja | Ja | Ja | Ja |
| Nur eine Organisation | Mit `org:` | Mit einem Filter | Mit einem Filter | Ja |
| Aktualisiert sich selbst | Nein | Nein | Ja | Alle 3 Minuten |
| Verschwindet, wenn erledigt | Ja | Ja | Nein | Ja |
| Deine PRs mit fehlgeschlagener CI | Nein | Ja | Teilweise | Ja, mit Grund |
| Außerhalb des Browsers | Nein | Nein | Mobile App | Widget, Menüleiste, Schreibtisch |
| Preis | Kostenlos | Kostenlos | Kostenlos | 14 Tage kostenlos, dann einmalig €19.99 |

</div>

Wenn du zweimal am Tag nach Reviews schaust, reicht eine Suche als Lesezeichen. Wenn Reviews ein großer Teil deiner Arbeit sind, etwa als Staff Engineer oder Teamlead, spart dir eine Liste, die auf dem Bildschirm bleibt und sich selbst aktualisiert, die ständigen Umwege.
