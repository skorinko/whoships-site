---
title: "Tempo alla prima revisione: la metrica delle PR"
h1: Tempo alla prima revisione (time to first review)
short: Tempo alla prima revisione
description: "Il tempo alla prima revisione è quanto aspetta una pull request prima che la riveda qualcuno che non sia l’autore. Come misurarlo da GitHub e migliorarlo."
updated: 2026-12-08
order: 6
faqItems:
  - ["I commenti contano come prima revisione?", "In Whoships conta una revisione inviata su GitHub: approvazione, richiesta di modifiche o commento inviato come revisione. I normali commenti nella conversazione no."]
  - ["E le revisioni dei bot?", "Whoships conta qualsiasi revisione inviata da un account diverso da quello dell’autore, quindi un bot che invia revisioni conta come prima revisione. Se il tuo team ne usa uno, leggi il numero tenendone conto."]
  - ["Come riduco il tempo alla prima revisione?", "Richiedi un revisore specifico invece che solo un team, tieni piccole le pull request, distribuisci il carico di revisioni e rendi visibili le pull request in attesa, per esempio in un widget della scrivania."]
---
<p class="answer">Il tempo alla prima revisione (time to first review) è quanto aspetta una pull request dalla sua apertura finché qualcuno che non sia l’autore la revisiona. È la parte del cycle time che più spesso cresce senza che nessuno se ne accorga, perché l’autore è bloccato mentre nessuno si sente responsabile. Come misura di team, usa la mediana sulle pull request recenti.</p>

## Come si calcola?

Per ogni pull request: **prima revisione di qualcuno che non sia l’autore − momento dell’apertura**, poi la mediana su un periodo. Le pull request che non hanno ancora ricevuto una revisione si seguono meglio come elenco che come numero: sono quelle che aspettano in questo momento.

## Perché conta

Una pull request in attesa della prima revisione blocca il suo autore, che inizia qualcos’altro e perde il contesto. Tempi lunghi alla prima revisione rendono anche le pull request più grandi, perché le persone accumulano modifiche per non dover aspettare due volte.

## Come lo misura Whoships?

Il [monitor Salute del flusso](/it/watchers/pull-request-cycle-time/) mostra il tempo mediano alla prima revisione delle pull request aperte negli ultimi 14 giorni nei repository monitorati, ed elenca quelle che richiedono attenzione adesso:

- pull request senza revisione un giorno dopo l’apertura;
- revisori con tre o più richieste di revisione in sospeso, il solito collo di bottiglia.

Chi aspetta vede la sua parte in [Sto aspettando](/it/watchers/my-pull-requests-waiting-on-review/), con chi sta aspettando e da quanto tempo.

## Voci correlate

- [Cycle time delle pull request](/it/glossary/pull-request-cycle-time/)
- [Individua i colli di bottiglia nella code review](/it/guides/code-review-bottlenecks-github/)
- [Vedi ogni pull request in attesa della tua revisione](/it/guides/pull-requests-waiting-for-review-github/)
