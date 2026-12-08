---
title: "Tempo di ripristino (failed deployment recovery time)"
h1: Tempo di ripristino (time to restore)
short: Tempo di ripristino
description: "Il tempo di ripristino, oggi failed deployment recovery time in DORA, è quanto serve per riprendersi da un deploy fallito. Come misurarlo da GitHub."
updated: 2026-12-08
order: 4
faqItems:
  - ["Il tempo di ripristino è uguale all’MTTR?", "Quasi. DORA lo chiamava time to restore service (spesso scritto MTTR). Dal 2023 misura in modo specifico il ripristino dopo deploy falliti, come failed deployment recovery time, ed esclude i disservizi non causati da una modifica."]
  - ["Perché usare la mediana?", "Un solo incidente lungo può dominare una media. La mediana mostra quanto dura un ripristino tipico."]
  - ["Come lo accorcio?", "Rendi rapidi rollback e hotfix: deploy piccoli, una strada veloce verso la produzione per le correzioni e feature flag per disattivare una modifica senza un deploy."]
---
<p class="answer">Il tempo di ripristino (time to restore) è quanto serve per riprendersi dopo un deploy fallito, finché gli utenti non hanno di nuovo un software funzionante. DORA oggi lo chiama failed deployment recovery time e conta solo i fallimenti causati da una modifica, non i disservizi non correlati. È il corrispettivo del lead time sul fronte della stabilità: quanto in fretta riesci a correggere, non solo a rilasciare.</p>

## Come si calcola?

Per ogni deploy fallito: **momento in cui la correzione arriva in produzione − momento del deploy fallito**, poi la mediana su un periodo.

Dai dati di GitHub, la correzione di solito è:

- l’hotfix o il revert che ha seguito il deploy fallito, oppure
- il deploy successivo andato a buon fine.

## Come lo misura Whoships?

Il [monitor Delivery (DORA)](/it/watchers/dora-metrics/) segna un deploy come fallito quando entro 24 ore arriva un hotfix o un revert, o quando il deployment è fallito, e misura il tempo fino a quella correzione o al deploy riuscito successivo. I deploy falliti di recente compaiono nell’elenco con l’etichetta “Ripristinato in”. La mediana copre gli ultimi 30 giorni.

Le fasce di Whoships: **Elite** sotto un’ora, **High** sotto un giorno, **Medium** sotto una settimana, **Low** oltre.

## Voci correlate

- [Tasso di fallimento delle modifiche](/it/glossary/change-failure-rate/)
- [Misura le metriche DORA da GitHub](/it/guides/dora-metrics-github/)
