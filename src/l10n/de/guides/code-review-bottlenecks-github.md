---
title: "Code-Review-Engpässe in einer GitHub-Org finden"
h1: Code-Review-Engpässe in deiner GitHub-Organisation finden
short: Code-Review-Engpässe
description: "Wo Code-Reviews in einer GitHub-Org hängen: überlastete Reviewer, Team-Anfragen ohne Abnehmer, große PRs und GitHub-Einstellungen, die helfen."
updated: 2026-12-08
order: 9
faqItems:
  - ["Wie sehe ich, wie viele Reviews bei einer Person offen sind?", "Suche nach <code>is:pr is:open org:your-org review-requested:LOGIN</code>. Der Wächter Flow-Gesundheit von Whoships listet automatisch jeden Reviewer mit drei oder mehr offenen Anfragen."]
  - ["Was ist der Unterschied zwischen Round robin und Load balance?", "Beides sind Einstellungen für die Review-Zuweisung von GitHub-Teams. Round robin wählt, wer am längsten keine Anfrage bekommen hat; Load balance strebt über 30 Tage gleich viele Reviews pro Person an und zählt offene mit."]
  - ["Verursachen CODEOWNERS Engpässe?", "Das kann passieren. Owner werden automatisch angefragt, wenn sich ihre Dateien ändern, also bekommt eine kleine Gruppe, der ein viel bearbeiteter Bereich gehört, die meisten Anfragen. Verteile die Zuständigkeit oder mach ein Team zum Owner, mit Zuweisung per Load balance."]
---
<p class="answer">Code-Reviews hängen an ein paar vorhersehbaren Stellen: eine Person, die bei allem angefragt wird, Team-Anfragen, die niemand übernimmt, und Pull Requests, die zu groß für ein Review sind. Um sie zu finden, zähl die offenen Review-Anfragen pro Person und such nach Pull Requests, die einen Tag nach dem Öffnen noch kein Review haben. Der Wächter Flow-Gesundheit von Whoships zeigt beides auf deinem Mac-Schreibtisch.</p>

## Die vier üblichen Engpässe

<div class="table">

| Engpass | Anzeichen | Lösung |
|---|---|---|
| Ein überlasteter Reviewer | Dieselbe Person hat viele offene Anfragen | Team-Zuweisung per Load balance, mehr Owner |
| Team-Anfrage ohne Verantwortlichen | PRs, die von einem Team angefordert sind, bleiben ohne Review | Automatisch Einzelne aus dem Team zuweisen |
| Zu große Pull Requests | Große PRs warten am längsten und bekommen oberflächliche Reviews | Um kleinere PRs bitten; PRs über einer Größe markieren |
| Reviews in einer anderen Zeitzone | Das erste Review kommt immer am nächsten Tag | Reviewer in der Zeitzone des Autors oder PR-Beschreibungen, die asynchron funktionieren |

</div>

## Mit der GitHub-Suche finden

- Die Warteschlange einer Person: `is:pr is:open org:your-org review-requested:LOGIN`
- Pull Requests ohne Review: `is:pr is:open org:your-org review:none draft:false`
- Die Warteschlange eines Teams: `is:pr is:open team-review-requested:your-org/team-name`

Führe die erste Suche für jeden Reviewer aus, dann siehst du, wer die Last trägt.

## GitHub-Einstellungen, die helfen

- **Team review assignment** (Team-Einstellungen › Code review): Wird ein Team angefragt, weist GitHub stattdessen bestimmte Mitglieder zu. *Round robin* wählt, wer am längsten keine Anfrage hatte; *Load balance* strebt über 30 Tage gleich viele Reviews an und zählt offene mit. Mitglieder, die ihren Status auf beschäftigt gesetzt haben, werden übersprungen.
- **CODEOWNERS**: Owner werden automatisch angefragt, wenn sich ihre Dateien ändern. Mach lieber ein Team mit Load balance zum Owner als eine einzelne Person.
- **Scheduled reminders** (GitHub Team): schicken offene Reviews zu festen Zeiten an Slack oder Teams.

## Die Engpässe sichtbar halten

Der [Wächter Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) von Whoships aktualisiert sich alle 15 Minuten und listet:

- Reviewer mit drei oder mehr offenen Anfragen (eine Warnung ab sechs);
- Pull Requests ohne Review einen Tag nach dem Öffnen;
- Pull Requests mit mehr als 1.000 geänderten Zeilen;
- den Median der [Zeit bis zum ersten Review](/de/glossary/time-to-first-review/) und der [Zykluszeit](/de/glossary/pull-request-cycle-time/).

Jeder Reviewer sieht seine eigene Warteschlange in [Braucht mich](/de/watchers/pull-requests-waiting-for-my-review/), und jeder Autor sieht in [Ich warte auf](/de/watchers/my-pull-requests-waiting-on-review/), auf wen er wartet.
