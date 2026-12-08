---
title: "Whoships per engineering manager: il team a colpo d’occhio"
h1: Whoships per engineering manager
short: Per engineering manager
description: "Come gli engineering manager usano Whoships: chi lavora su cosa, colli di bottiglia nelle revisioni, cycle time e DORA, da GitHub, sul Mac."
updated: 2026-12-08
order: 2
faqItems:
  - ["Whoships è uno strumento per misurare la produttività degli sviluppatori?", "No. Mostra gli stessi branch, pull request ed esecuzioni che chiunque nell’organizzazione vede su GitHub. Persone attive conta l’attività, non il rendimento, e Whoships non conserva alcuno storico delle singole persone."]
  - ["Posso condividere i numeri con il mio team?", "Whoships è una vista personale sul tuo Mac. Molti manager mostrano la dashboard della scrivania sullo schermo durante uno standup o una retrospettiva invece di inviare un report."]
  - ["Si collega a Jira o Linear?", "No. Chi lavora su cosa trova chiavi dei ticket come ENG-123 nei nomi dei branch e nei titoli delle pull request, così compaiono senza collegare nessuno dei due strumenti."]
---
<p class="answer">Un engineering manager deve sapere dove si blocca il lavoro e come va la delivery, senza chiedere aggiornamenti di stato né aprire una piattaforma di metriche. Whoships lo mostra da GitHub sul tuo Mac: chi lavora su cosa, quali pull request aspettano una revisione e da chi, il cycle time e le quattro metriche DORA, aggiornati in background.</p>

## Cosa deve vedere un engineering manager?

<div class="table">

| Domanda | Monitor | Aggiornamento |
|---|---|---|
| Su cosa sta lavorando ognuno in questo momento? | [Chi lavora su cosa](/it/watchers/who-is-working-on-what/) | 15 minuti |
| Dove si bloccano le revisioni, e chi ha troppe richieste? | [Salute del flusso](/it/watchers/pull-request-cycle-time/) | 15 minuti |
| Quanto velocemente e con quanta sicurezza rilasciamo? | [Delivery (DORA)](/it/watchers/dora-metrics/) | 60 minuti |
| C’è qualcosa che va a fuoco adesso? | [Attenzione](/it/watchers/red-ci-force-pushes/) | 15 minuti |
| Chi si sta caricando le revisioni questa settimana? | [Persone attive](/it/watchers/team-activity/) | 15 minuti |

</div>

## Usalo nelle tue routine

- **Prima dello standup:** Chi lavora su cosa elenca per ogni persona i branch, la pull request aperta, le chiavi dei ticket e ciò che ha rilasciato nelle ultime 48 ore. Lo standup può così concentrarsi sui blocchi. Vedi [come fare lo standup dalla dashboard della scrivania](/it/guides/standup-from-github-dashboard/).
- **Nei one-on-one:** Salute del flusso mostra le pull request che hanno aspettato di più e i revisori con tre o più richieste in sospeso. È un punto di partenza migliore di «come va?».
- **Ogni mese:** Delivery mostra frequenza di deploy, lead time, tasso di fallimento delle modifiche e tempo di ripristino, ciascuno con la sua tendenza. Maggiori dettagli in [misurare le metriche DORA da GitHub](/it/guides/dora-metrics-github/).

## Cosa Whoships di proposito non fa

Non stila classifiche degli sviluppatori, non conta le ore e non conserva lo storico delle singole persone. Persone attive è etichettato come attività perché il numero di pull request non dice nulla sul valore del lavoro. Usalo per notare revisori sovraccarichi e persone sparite dai radar, poi parla con loro.

## Whoships o una piattaforma di metriche?

Se ti servono numeri per team su molti team, da riportare al management con storico e benchmark, una piattaforma come LinearB o Swarmia è lo strumento migliore. Se guidi uno o pochi team e vuoi i segnali accanto al tuo lavoro quotidiano, Whoships basta, per €19.99 una tantum. Vedi [Whoships vs piattaforme di metriche di engineering](/it/compare/whoships-vs-engineering-metrics-platforms/).

[Scarica Whoships](/download) e provalo con dati di esempio, senza bisogno di un account.
