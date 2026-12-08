---
title: "Was ist die Zeit bis zum ersten Review? PR-Metrik"
h1: Zeit bis zum ersten Review
short: Zeit bis zum ersten Review
description: "Die Zeit bis zum ersten Review: wie lange ein Pull Request wartet, bis jemand außer dem Autor ihn reviewt. So misst und verbesserst du sie mit GitHub."
updated: 2026-12-08
order: 6
faqItems:
  - ["Zählen Kommentare als erstes Review?", "In Whoships zählt ein auf GitHub abgeschicktes Review: genehmigen, Änderungen anfordern oder als Review kommentieren. Normale Kommentare in der Unterhaltung zählen nicht."]
  - ["Was ist mit Reviews von Bots?", "Whoships zählt jedes abgeschickte Review eines anderen Accounts als dem des Autors. Ein Review-Bot, der Reviews abschickt, zählt also als erstes Review. Wenn dein Team einen nutzt, lies die Zahl mit diesem Wissen."]
  - ["Wie senke ich die Zeit bis zum ersten Review?", "Fordere eine bestimmte Person als Reviewer an statt nur ein Team, halte Pull Requests klein, verteile die Review-Last und mach wartende Pull Requests sichtbar, etwa in einem Schreibtisch-Widget."]
---
<p class="answer">Die Zeit bis zum ersten Review gibt an, wie lange ein Pull Request nach dem Öffnen wartet, bis jemand anderes als sein Autor ihn reviewt. Sie ist der Teil der Zykluszeit, der am häufigsten unbemerkt wächst, denn der Autor ist blockiert, während sich niemand zuständig fühlt. Nimm den Median über die letzten Pull Requests als Kennzahl fürs Team.</p>

## Wie wird sie berechnet?

Für jeden Pull Request: **erstes Review durch jemand anderen als den Autor − geöffnet am**, dann der Median über einen Zeitraum. Pull Requests, die noch kein Review hatten, verfolgst du besser als Liste statt als Zahl: Sie sind die, die gerade warten.

## Warum sie zählt

Ein Pull Request, der auf sein erstes Review wartet, blockiert seinen Autor, der mit etwas anderem anfängt und den Kontext verliert. Lange Wartezeiten bis zum ersten Review machen Pull Requests außerdem größer, weil Leute Änderungen bündeln, um nicht zweimal zu warten.

## Wie misst Whoships sie?

Der [Wächter Flow-Gesundheit](/de/watchers/pull-request-cycle-time/) zeigt den Median der Zeit bis zum ersten Review für Pull Requests, die in den letzten 14 Tagen in den beobachteten Repositorys geöffnet wurden, und listet die, die jetzt Aufmerksamkeit brauchen:

- Pull Requests ohne Review einen Tag nach dem Öffnen;
- Reviewer mit drei oder mehr offenen Review-Anfragen, der übliche Engpass.

Wer wartet, sieht seine Seite in [Ich warte auf](/de/watchers/my-pull-requests-waiting-on-review/), mit der Person, auf die er wartet, und wie lange schon.

## Verwandte Begriffe

- [Zykluszeit eines Pull Requests](/de/glossary/pull-request-cycle-time/)
- [Code-Review-Engpässe erkennen](/de/guides/code-review-bottlenecks-github/)
- [Jeden Pull Request sehen, der auf dein Review wartet](/de/guides/pull-requests-waiting-for-review-github/)
