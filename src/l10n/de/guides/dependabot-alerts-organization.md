---
title: "Dependabot-Warnungen einer ganzen GitHub-Organisation"
h1: Dependabot-Warnungen für eine ganze Organisation
short: Dependabot-Warnungen einer Organisation
description: "Wo du Dependabot-Warnungen aller Repositorys einer GitHub-Organisation siehst: Security Overview, Filter, wer sie sehen darf, und die API."
updated: 2026-12-08
order: 10
faqItems:
  - ["Wer sieht die Dependabot-Warnungen der ganzen Organisation?", "Owner der Organisation und Security Manager sehen Warnungen für alle Repositorys. Andere Mitglieder sehen Warnungen nur für Repositorys, in denen sie Zugriff auf Sicherheitswarnungen haben."]
  - ["Gibt es eine API für Dependabot-Warnungen einer Organisation?", "Ja: <code>GET /orgs/{org}/dependabot/alerts</code>. Wer sie aufruft, muss Owner oder Security Manager sein, und ein klassisches Token braucht den Scope <code>security_events</code>."]
  - ["Warum sagt Whoships, dass manche Warnungen nicht gelesen werden konnten?", "GitHub liefert nur Warnungen, die der angemeldete Account sehen darf, und nur dort, wo Dependabot eingeschaltet ist. Whoships listet die Repositorys, die es nicht lesen konnte, in den Hinweisen der Karte Sicherheit."]
---
<p class="answer">Um Dependabot-Warnungen für alle Repositorys einer GitHub-Organisation zu sehen, öffne den Tab <strong>Security</strong> der Organisation: Die Security Overview listet Warnungen über alle Repositorys, mit Filtern für Schweregrad, Ökosystem, Paket und Repository. Owner der Organisation und Security Manager sehen alles. Um die kritischen im Blick zu behalten, ohne GitHub zu öffnen, zeigt der Wächter Sicherheit von Whoships sie auf deinem Mac-Schreibtisch.</p>

<p class="small">Fakten zu GitHub geprüft in GitHub Docs am 8. Dezember 2026.</p>

## Wo du sie auf GitHub findest

1. Öffne deine Organisation auf github.com und klicke auf den Tab **Security** (bei neueren Accounts heißt er Security and quality).
2. Wähle **Dependabot**, um Warnungen über alle Repositorys zu listen.
3. Filtere, zum Beispiel mit `severity:critical,high is:open has:patch` für ernste Warnungen, für die es schon eine Korrektur gibt.

Im Bereich Insights gibt es außerdem ein **Dependabot dashboard** mit einem Trichter zur Priorisierung, der Warnungen standardmäßig auf solche mit Patch, kritischem oder hohem Schweregrad und einem EPSS-Wert von 1 % oder mehr eingrenzt.

## Nützliche Filter

<div class="table">

| Filter | Zeigt |
|---|---|
| `severity:critical,high` | Die ernsten |
| `has:patch` | Warnungen, die ein Versions-Upgrade behebt |
| `ecosystem:npm` | Ein Paket-Ökosystem |
| `repo:NAME` / `team:NAME` / `topic:NAME` | Ein Repository, Team oder Topic |
| `scope:runtime` | Keine Entwicklungsabhängigkeiten |

</div>

## Wer was sieht

- **Owner und Security Manager:** alle Repositorys.
- **Mitglieder:** nur Repositorys, in denen sie Sicherheitswarnungen sehen dürfen, meist als Admins dieser Repositorys.

Die detaillierteren Ansichten der Security Overview gehören zu den kostenpflichtigen Sicherheitsprodukten von GitHub für die Pläne Team und Enterprise.

## Mit der API

`GET /orgs/{org}/dependabot/alerts` liefert die Warnungen der Organisation, filterbar nach `state`, `severity`, `ecosystem`, `package` und `scope`, bis zu 100 pro Seite. Wer sie aufruft, muss Owner oder Security Manager sein; ein klassisches Token braucht `security_events`.

## Kritische Warnungen auf dem Schreibtisch behalten

Der [Wächter Sicherheit](/de/watchers/security-alerts/) von Whoships aktualisiert sich jede Stunde und zeigt hohe und kritische Warnungen von Dependabot, Code Scanning und Secret Scanning, zusammen mit Lücken im Branch-Schutz, Merges ohne Genehmigung und neuen externen Collaborators. Er liest, was dein Account sehen kann, und vermerkt, was er nicht lesen konnte. Siehe auch [Branch-Schutz in einer ganzen Organisation prüfen](/de/guides/audit-branch-protection-github-org/).
