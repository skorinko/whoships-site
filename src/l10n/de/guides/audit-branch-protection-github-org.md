---
title: "Branch-Schutz in einer GitHub-Org prüfen"
h1: Branch-Schutz in deiner ganzen GitHub-Organisation prüfen
short: Branch-Schutz prüfen
description: "So prüfst du, welche Repositorys einer GitHub-Organisation main ungeschützt lassen: Branch-Schutzregeln, Rulesets, was jeder Plan kann, und die APIs."
updated: 2026-12-08
order: 14
faqItems:
  - ["Was ist der Unterschied zwischen Branch-Schutzregeln und Rulesets?", "Beide schützen Branches. Auf einen Branch können mehrere Rulesets gleichzeitig wirken, und sie lassen sich abschalten, ohne sie zu löschen; pro Branch gilt nur eine Branch-Schutzregel. Gelten beide, gewinnt die strengste Einstellung."]
  - ["Kann ich alle Repositorys auf einmal schützen?", "Ja, mit Organisations-Rulesets, verfügbar in GitHub Team seit Juni 2025 und in Enterprise. Ein Ruleset kann den Standard-Branch vieler Repositorys abdecken."]
  - ["Welchen Plan brauche ich, um private Repositorys zu schützen?", "Branch-Schutz und Rulesets in privaten Repositorys brauchen GitHub Pro, Team oder Enterprise. GitHub Free deckt öffentliche Repositorys ab."]
---
<p class="answer">Um den Branch-Schutz in einer GitHub-Organisation zu prüfen, schau beim Standard-Branch jedes Repositorys nach einem aktiven Ruleset oder einer Branch-Schutzregel, die ein Review im Pull Request und Status-Checks verlangt und Force-Pushes und Löschen blockiert. GitHub hat keine Seite, die ungeschützte Branches der ganzen Organisation auflistet. Frag also die API pro Repository ab oder nutze ein Tool, das das für dich erledigt.</p>

<p class="small">Fakten zu GitHub geprüft in GitHub Docs und im GitHub Changelog am 8. Dezember 2026.</p>

## Was „geschützt“ bedeuten sollte

<div class="table">

| Einstellung | Warum |
|---|---|
| Pull Request mit mindestens einer Genehmigung verlangen | Kein Code ohne Review auf `main` |
| Bestandene Status-Checks verlangen | Keine roten Builds gemergt |
| Force-Pushes blockieren | Die Historie lässt sich nicht umschreiben |
| Löschen blockieren | Der Branch kann nicht verschwinden |
| Auch für Administratoren | Keine stillen Ausnahmen |

</div>

## Rulesets oder Branch-Schutz?

- **Branch-Schutzregeln** gelten pro Repository; auf einen Branch wirkt eine Regel.
- **Repository-Rulesets** lassen sich stapeln, können abgeschaltet werden, ohne sie zu löschen, und jeder mit Lesezugriff kann sie sehen.
- **Organisations-Rulesets** decken viele Repositorys auf einmal ab. Es gibt sie in GitHub Team (seit Juni 2025) und Enterprise, du kannst also jeden Standard-Branch mit einem einzigen Ruleset schützen.
- Gelten ein Ruleset und eine Branch-Schutzregel gleichzeitig, kombiniert GitHub sie, und die strengste Einstellung gewinnt.
- **Rule insights** (Settings › Rules, seit August 2026 allgemein verfügbar) zeigt, wie Regeln ausgewertet wurden und welche Repositorys sie am häufigsten umgehen.

## Mit der API prüfen

- `GET /orgs/{org}/rulesets` listet die Rulesets der Organisation.
- `GET /repos/{owner}/{repo}/rules/branches/{branch}` liefert jede Regel, die auf einen Branch wirkt, aus allen Rulesets.
- `GET /repos/{owner}/{repo}/branches/{branch}/protection` liefert eine klassische Branch-Schutzregel.

Einen einzigen Aufruf für die ganze Organisation gibt es nicht: Liste die Repositorys auf und prüfe dann jeden Standard-Branch.

## Lücken sichtbar halten

Der [Wächter Sicherheit](/de/watchers/security-alerts/) von Whoships prüft jede Stunde den Standard-Branch jedes beobachteten Repositorys, sowohl klassische Regeln als auch Rulesets. Er listet ungeschützte Standard-Branches und geschützte mit Lücken: kein vorgeschriebenes Review, keine vorgeschriebenen Checks, Force-Pushes erlaubt, Löschen erlaubt oder Admins ausgenommen. Außerdem listet er Pull Requests, die ohne Genehmigung gemergt wurden, und neue externe Collaborators. Kann dein Account die Regeln eines Repositorys nicht lesen, sagt die Karte das.
