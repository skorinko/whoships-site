---
title: "Perché è fallito il mio run di GitHub Actions? Diagnosi"
h1: Perché è fallita la mia esecuzione di GitHub Actions?
short: Perché GitHub Actions è fallito
description: "Come scoprire in fretta perché un’esecuzione di GitHub Actions è fallita: step fallito, fine del log e cause comuni come timeout, disco e test instabili."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Dov’è l’errore in un log di GitHub Actions?", "Apri l’esecuzione fallita, fai clic sul job fallito ed espandi lo step con la croce rossa. L’errore è quasi sempre nelle ultime 20-50 righe di quello step."]
  - ["Perché il mio job è fallito senza messaggio di errore?", "Di solito il runner è stato fermato: il job ha raggiunto il timeout, l’esecuzione è stata annullata, oppure il runner ha esaurito memoria o disco. Il riepilogo o le annotazioni del job dicono quale."]
  - ["Come capisco se un test è instabile?", "Riesegui solo i job falliti. Se lo stesso commit passa senza modifiche, il fallimento era instabile. Whoships segnala i workflow in cui succede due o più volte in una settimana."]
---
<p class="answer">Per scoprire perché un’esecuzione di GitHub Actions è fallita, aprila, fai clic sul job fallito ed espandi lo step con la croce rossa: il motivo è quasi sempre nelle ultime righe del log di quello step. Il nome dello step (Test, Lint, Build) ti dice il tipo di errore prima ancora di leggere. Messaggi come timeout, annullamenti o “no space left on device” indicano il runner, non il tuo codice.</p>

## Leggi il fallimento in tre passi

1. **Guarda l’esito del check.** Nella pull request, un check che dice *Cancelled* o *Timed out* è fallito per un motivo diverso da uno che dice *Failure*. Cancelled di solito significa che un push più recente ha sostituito l’esecuzione.
2. **Guarda il nome dello step fallito.** Apri il job. Il primo step con la croce rossa è quello fallito: `Run tests`, `Lint`, `Build`, `Deploy`, `Migrate database`. Già questo ti dice di chi è il problema.
3. **Leggi la fine del log di quello step.** Scorri fino in fondo allo step fallito. I test runner stampano lì un riepilogo dei fallimenti; i compilatori stampano il primo errore poco sopra. Se il log è lungo, cerca (con la casella in alto a destra della vista del log) `error`, `FAIL` o `Error:`.

## Cause comuni e come si presentano

<div class="table">

| Causa | Riga tipica del log | Cosa fare |
|---|---|---|
| Test falliti | `FAIL`, `AssertionError`, `1 failed` | Correggi il test o il codice; riesegui se è noto come instabile |
| Lint o tipi | `error  'x' is defined but never used`, `TS2322` | Esegui il linter o il type checker in locale |
| Errore di build | `error:`, `cannot find module`, `exit code 1` dal compilatore | Controlla le dipendenze e il lockfile |
| Timeout | `The job running on runner … has exceeded the maximum execution time` | Aumenta `timeout-minutes` o velocizza il job |
| Disco pieno | `No space left on device` | Pulisci le cache o le immagini Docker, o usa un runner più grande |
| Memoria esaurita | `Killed`, `exit code 137`, `JavaScript heap out of memory` | Riduci il parallelismo o aumenta i limiti di memoria |
| Rete | `ETIMEDOUT`, `Could not resolve host`, `429 Too Many Requests` | Riprova, metti in cache le dipendenze o controlla lo stato del registry |
| Permessi | `Resource not accessible by integration`, `403` | Imposta `permissions:` per il `GITHUB_TOKEN`, o controlla i secret |
| Workflow non valido | `Invalid workflow file` | Correggi lo YAML; GitHub indica la riga |
| In attesa di approvazione | L’esecuzione aspetta un ambiente | Un revisore approva il deployment |

</div>

Controlla anche [githubstatus.com](https://www.githubstatus.com): quando GitHub Actions ha un incidente, molte esecuzioni falliscono insieme per motivi che non hanno nulla a che fare con il tuo codice.

## È instabile?

Fai clic su **Re-run jobs › Re-run failed jobs**. Se lo stesso commit passa senza modifiche, il fallimento era instabile. Un’esecuzione instabile è rumore. Lo stesso workflow che passa solo al secondo tentativo più volte a settimana è un problema da risolvere, perché le persone imparano a ignorare le build rosse.

## Vedi il motivo senza aprire il log

[Whoships](/it/watchers/github-actions-failures/) legge i fallimenti al posto tuo. Per le tue pull request, il monitor Tocca a me mostra direttamente nel widget il motivo per cui un check è fallito: test, lint, controllo dei tipi, build, scansione di sicurezza, deploy, migrazioni, timeout, annullato, disco pieno, memoria esaurita, rete, conflitto di merge, accesso negato, workflow non valido, serve approvazione o problema del runner. Lo ricava dall’esito del check, dal nome dello step fallito e dalla fine del log del job, leggendo ogni log una volta sola.

Per l’intera organizzazione, il [monitor Salute della CI](/it/watchers/github-actions-failures/) elenca i workflow che falliscono spesso, i workflow instabili, quelli diventati più lenti del 30%, il tempo in coda dei runner e i runner self-hosted offline, e il [monitor Attenzione](/it/watchers/red-ci-force-pushes/) ti avvisa quando `main` diventa rosso.
