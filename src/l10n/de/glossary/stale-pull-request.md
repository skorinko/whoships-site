---
title: "Was ist ein veralteter Pull Request? | Whoships"
h1: Veralteter Pull Request (Stale PR)
short: Veralteter Pull Request
description: "Ein veralteter Pull Request ist ein offener PR, den länger niemand aktualisiert hat. Was als veraltet gilt, warum es zählt und wie du solche PRs findest."
updated: 2026-12-08
order: 8
faqItems:
  - ["Nach wie vielen Tagen ist ein Pull Request veraltet?", "Einen Standard gibt es nicht. Whoships nimmt standardmäßig 3 Tage ohne Aktualisierung und macht nach 9 Tagen eine Warnung daraus; das änderst du unter Einstellungen › Regeln. Bots, die veraltete Pull Requests schließen, nutzen oft 30 bis 60 Tage."]
  - ["Zählt ein Entwurf als veraltet?", "Whoships verfolgt Entwürfe getrennt: Ein Entwurf, der älter als 7 Tage ist, erscheint als alter Entwurf statt als veralteter Pull Request."]
  - ["Ist ein veralteter Pull Request immer ein Problem?", "Nicht immer. Manche warten absichtlich, auf ein Release oder eine Entscheidung. Aber jeder ist entweder Arbeit, an der jemand hängt, oder Arbeit, die geschlossen werden sollte."]
---
<p class="answer">Ein veralteter Pull Request ist ein offener Pull Request, den seit einer Weile niemand aktualisiert hat: keine neuen Commits, Reviews oder Kommentare. Meist wartet er auf einen Reviewer oder seinen Autor, oder er wurde vergessen. Veraltete Pull Requests verstecken fertige Arbeit, die nicht ausgeliefert wird, und sammeln umso mehr Merge-Konflikte, je länger sie warten.</p>

## Was gilt als veraltet?

Teams wählen eine Schwelle, die zu ihrem Tempo passt. In Whoships ist ein offener Pull Request, der kein Entwurf ist, **nach 3 Tagen ohne Aktualisierung veraltet** und wird nach 9 Tagen zur Warnung. Entwürfe werden getrennt verfolgt und gelten nach 7 Tagen als alte Entwürfe. Beide Schwellen findest du unter Einstellungen › Regeln.

## Warum veraltete Pull Requests zählen

- **Blockierte Personen.** Der Autor ist längst bei etwas anderem und muss sich mühsam wieder in den Kontext einarbeiten.
- **Merge-Konflikte.** Je länger ein Branch wartet, desto weiter entfernt sich `main` davon.
- **Versteckte laufende Arbeit.** Viele offene Pull Requests lassen das Team beschäftigter wirken, als es ist, und bremsen alles.

## So findest du sie

Suche auf GitHub nach `is:pr is:open org:your-org updated:<DATE sort:updated-asc`. Der [Wächter Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) von Whoships hält die Liste auf deinem Mac-Schreibtisch, zusammen mit Pull Requests ohne Review nach einem Tag und zu großen Pull Requests. Schritt für Schritt in [veraltete Pull Requests finden](/de/guides/find-stale-pull-requests-github/).

## Verwandte Begriffe

- [Zeit bis zum ersten Review](/de/glossary/time-to-first-review/)
- [Zykluszeit eines Pull Requests](/de/glossary/pull-request-cycle-time/)
