---
title: "GitHub Actions lento? Coda dei runner e durata dei job"
h1: Perché GitHub Actions è lento? Tempo in coda e tempo di esecuzione
short: GitHub Actions lento
description: "La CI è lenta perché i job aspettano un runner o perché durano tanto? Come capirlo, i limiti di concorrenza per piano e cosa correggere prima."
updated: 2026-12-08
order: 15
faqItems:
  - ["Quanti job possono girare insieme sui runner ospitati da GitHub?", "Sui runner standard: 20 su Free, 40 su Pro, 60 su Team e 500 su Enterprise, con 5 job macOS alla volta su Free, Pro e Team e 50 su Enterprise. I job oltre il limite aspettano in coda."]
  - ["Dove vedo il tempo in coda?", "Negli Insights della tua organizzazione o del repository, le metriche Actions performance mostrano il tempo medio in coda, il tempo di esecuzione e il tasso di fallimento dei job, suddivisi per workflow, job, tipo di runner e sistema operativo."]
  - ["Qual è il timeout predefinito di un job?", "360 minuti (6 ore) per un job sui runner ospitati da GitHub. Imposta un <code>timeout-minutes</code> più basso perché i job bloccati falliscano in fretta."]
---
<p class="answer">GitHub Actions sembra lento per uno di due motivi: i job aspettano in coda un runner libero, oppure i job stessi durano a lungo. Il tempo in coda cresce quando raggiungi il limite di concorrenza del tuo piano o quando i runner self-hosted sono occupati o offline; il tempo di esecuzione cresce con test, build e cache. Guarda le metriche Actions performance di GitHub per capire quale dei due è prima di cambiare qualcosa.</p>

<p class="small">Dati su GitHub verificati in GitHub Docs e nel changelog di GitHub l’8 dicembre 2026.</p>

## Tempo in coda o tempo di esecuzione?

<div class="table">

| Sintomo | Causa probabile | Prima correzione |
|---|---|---|
| I job restano “Queued” per minuti | Limite di concorrenza raggiunto, o runner self-hosted occupati o offline | Meno job paralleli per push, più runner, `concurrency` per annullare le esecuzioni superate |
| I job macOS partono particolarmente lenti | Bassa concorrenza macOS (5 nella maggior parte dei piani) | Esegui su macOS solo ciò che ne ha bisogno |
| Esecuzioni lunghe che prima erano brevi | Test o build cresciuti, cache mancate | Metti in cache le dipendenze, dividi i test, controlla cosa è cambiato |
| Esecuzioni lunghe a caso | Rete, registry, runner rumorosi | Nuovi tentativi per i download, timeout, runner più grandi |

</div>

## Limiti di concorrenza per piano

<div class="table">

| Piano | Job simultanei | macOS alla volta |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

I runner più grandi consentono fino a 1.000 job simultanei su Team ed Enterprise. Un job sui runner ospitati da GitHub può durare al massimo 6 ore, il `timeout-minutes` predefinito è 360, e i job per i runner self-hosted aspettano in coda fino a 24 ore.

## Dove guardare su GitHub

- **Actions performance metrics** (Insights dell’organizzazione o del repository, tutti i piani GitHub Cloud): tempo medio in coda, tempo medio di esecuzione e tasso di fallimento dei job, per workflow, job, repository, sistema operativo e tipo di runner, con fino a un anno di storico.
- **Settings › Actions › Runners**: i runner self-hosted come Idle, Active o Offline.

## Taglia prima le esecuzioni inutili

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Così si annulla l’esecuzione più vecchia di un branch quando arriva un nuovo push, che spesso è il modo più economico per accorciare le code.

## Tienilo d’occhio

Il [monitor Salute della CI](/it/watchers/github-actions-failures/) di Whoships si aggiorna ogni ora e mostra il tasso di successo su 7 giorni, la durata mediana delle esecuzioni e il tempo in coda dei runner (90° percentile), segnalando i repository in cui i job aspettano più di 5 minuti, i workflow le cui esecuzioni recenti sono diventate più lente del 30%, i runner self-hosted offline (con accesso admin all’organizzazione) e dove va il tempo di CI. Vedi anche [i test instabili in GitHub Actions](/it/guides/flaky-tests-github-actions/).
