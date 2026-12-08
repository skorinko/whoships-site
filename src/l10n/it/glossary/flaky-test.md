---
title: "Cos’è un test instabile (flaky test) e come riconoscerlo"
h1: Test instabile (flaky test)
short: Test instabile
description: "Un test instabile passa e fallisce sullo stesso codice. Perché succede, come riconoscerlo in GitHub Actions e perché costa più di quanto sembri."
updated: 2026-12-08
order: 7
faqItems:
  - ["Come distinguo un test instabile da un fallimento reale?", "Riesegui il job fallito sullo stesso commit senza modifiche. Se passa, il fallimento era instabile. Se fallisce di nuovo allo stesso modo, probabilmente è reale."]
  - ["Devo semplicemente ripetere in automatico i test instabili?", "I nuovi tentativi nascondono il problema ma non lo risolvono, e rallentano la CI. Usali come soluzione temporanea mentre correggi o metti in quarantena il test."]
  - ["Quali sono le cause più comuni?", "Tempistiche e race condition, test che dipendono dall’ordine di esecuzione o da uno stato condiviso, chiamate di rete a servizi reali, fusi orari e date, e runner a corto di memoria o di disco."]
---
<p class="answer">Un test instabile (flaky test) è un test che sullo stesso codice a volte passa e a volte fallisce. Il segnale più chiaro nella CI è un commit che è fallito e poi è passato quando è stato rieseguito senza modifiche. I test instabili costano più delle riesecuzioni: quando le persone imparano che le build rosse sono spesso rumore, iniziano a ignorare anche i fallimenti reali.</p>

## Cause comuni

- **Tempistiche.** Attendere un tempo fisso invece di una condizione; race condition tra thread o processi.
- **Ordine e stato condiviso.** Un test che passa solo dopo che ne è stato eseguito un altro, o che lascia dati in giro.
- **Il mondo esterno.** Chiamate di rete reali, servizi di terze parti, la data corrente o il fuso orario.
- **Il runner.** Troppa poca memoria o disco, macchine lente, job paralleli che si contendono la stessa risorsa.

## Come riconoscere i test instabili in GitHub Actions

1. Cerca le esecuzioni in cui **Re-run failed jobs** ha trasformato il rosso in verde sullo stesso commit.
2. Confronta i nomi dei test falliti in quelle esecuzioni: di solito gli stessi pochi test spiegano la maggior parte dei casi.
3. Controlla se i fallimenti si concentrano su certi runner o in certe ore del giorno.

Maggiori dettagli in [test instabili in GitHub Actions](/it/guides/flaky-tests-github-actions/).

## Come li rileva Whoships?

Il [monitor Salute della CI](/it/watchers/github-actions-failures/) di Whoships segna un workflow come instabile quando, in una settimana, almeno due esecuzioni sono passate solo dopo essere fallite: lo stesso commit è fallito e poi è passato, o una riesecuzione è riuscita. Da cinque in su diventa un avviso. La scheda mostra anche quante esecuzioni sono passate solo al nuovo tentativo in tutta l’organizzazione.

## Voci correlate

- [Perché è fallita la mia esecuzione di GitHub Actions?](/it/guides/why-github-actions-failed/)
- [Tasso di fallimento delle modifiche](/it/glossary/change-failure-rate/)
