---
title: "Trovare e correggere i test instabili in GitHub Actions"
h1: Test instabili in GitHub Actions
short: Test instabili in GitHub Actions
description: "Distinguere un test instabile da un vero errore in GitHub Actions, trovare i più instabili e correggerli prima che le build rosse vengano ignorate."
updated: 2026-12-08
order: 11
faqItems:
  - ["GitHub Actions rileva i test instabili?", "Non come funzione: GitHub Actions non ha un report integrato dei test instabili. Puoi rieseguire i job falliti e confrontare, oppure usare uno strumento che segue le esecuzioni nel tempo, come il monitor Salute della CI di Whoships."]
  - ["Quante volte posso rieseguire un workflow?", "Fino a 50 volte per esecuzione, entro 30 giorni dall’esecuzione originale."]
  - ["Devo ripetere automaticamente i test instabili?", "Solo come soluzione temporanea. I nuovi tentativi nascondono il problema e rallentano la CI. Correggi il test o spostalo in un job in quarantena che non blocca i merge."]
---
<p class="answer">Un test instabile in GitHub Actions è un test che fallisce e poi passa sullo stesso commit senza alcuna modifica. Per averne conferma, usa <strong>Re-run failed jobs</strong>: se la riesecuzione passa, il fallimento era instabile. GitHub non segnala da solo i test instabili, quindi tieni traccia dei workflow che passano solo al nuovo tentativo, poi correggi o metti in quarantena i test responsabili.</p>

<p class="small">Dati su GitHub verificati in GitHub Docs l’8 dicembre 2026.</p>

## Conferma che è instabile

1. Apri l’esecuzione fallita e fai clic su **Re-run jobs › Re-run failed jobs** (oppure `gh run rerun RUN_ID --failed`).
2. Se passa senza modifiche, annota il test che era fallito la prima volta.
3. Guarda i fallimenti precedenti dello stesso workflow: di solito pochi test spiegano la maggior parte dei casi.

Le riesecuzioni sono possibili fino a 30 giorni dopo l’esecuzione originale, al massimo 50 volte per esecuzione.

## Cause comuni nella CI

- **Tempi:** attese fisse, timeout troppo stretti per un runner carico, race condition.
- **Stato condiviso:** test che dipendono dall’ordine, da un database condiviso o da file lasciati in giro.
- **Servizi esterni:** chiamate di rete reali, registry di pacchetti, rate limit.
- **Runner:** troppa poca memoria o disco sui runner ospitati; vicini rumorosi su quelli self-hosted.
- **Date e fusi orari:** test che si rompono a mezzanotte UTC o il primo del mese.

## Correggi o metti in quarantena

1. **Correggilo** se la causa è chiara: aspetta le condizioni invece di fare sleep, isola lo stato, simula la rete.
2. **Mettilo in quarantena** se non lo è: sposta il test in un job separato che viene eseguito ma non blocca il merge, e tienilo d’occhio.
3. **Non lasciare che i nuovi tentativi diventino permanenti.** I tentativi automatici rallentano la CI e nascondono le nuove instabilità.

## Segui i workflow instabili in tutta l’organizzazione

Il [monitor Salute della CI](/it/watchers/github-actions-failures/) di Whoships si aggiorna ogni ora e segna un workflow come instabile quando, in una settimana, almeno due esecuzioni sono passate solo dopo essere fallite: lo stesso commit è fallito e poi passato, oppure una riesecuzione è passata. Da cinque in su diventa un avviso. Mostra anche il tasso di successo dell’organizzazione, le esecuzioni passate solo al nuovo tentativo, i workflow più lenti e il [tempo in coda dei runner](/it/guides/slow-github-actions-runner-queue/). Vedi anche [test instabile](/it/glossary/flaky-test/) nel glossario.
