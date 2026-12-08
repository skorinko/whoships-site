---
title: "Lead time delle modifiche: la metrica DORA spiegata"
h1: Lead time delle modifiche (lead time for changes)
short: Lead time delle modifiche
description: "Il lead time delle modifiche è il tempo dal commit alla produzione, una metrica DORA. Come misurarlo da GitHub e in cosa differisce dal cycle time."
updated: 2026-12-08
order: 2
faqItems:
  - ["Il lead time è uguale al cycle time?", "No. Il cycle time delle pull request finisce con il merge. Il lead time delle modifiche va dal primo commit fino al deploy della modifica, quindi aggiunge il tempo prima dell’apertura della pull request e l’attesa del deploy."]
  - ["Perché il lead time si allunga quando il cycle time è breve?", "Di solito perché le modifiche unite aspettano un treno di rilascio o un deploy manuale. Fare deploy più spesso accorcia il lead time senza cambiare nulla nelle revisioni."]
  - ["DORA lo chiama ancora lead time for changes?", "La guida attuale di DORA lo chiama change lead time. È la stessa misura."]
---
<p class="answer">Il lead time delle modifiche (lead time for changes) è il tempo che una modifica al codice impiega per passare dal commit all’esecuzione in produzione. È una delle metriche DORA sul throughput, chiamata anche change lead time. Comprende scrittura, revisione, merge e deploy, quindi mostra l’intero percorso, non solo la code review.</p>

## Come si calcola?

Per ogni modifica: **deploy in produzione − primo commit**, poi la mediana su un periodo. Con i dati di GitHub, una modifica di solito è una pull request unita:

1. Prendi il primo commit di una pull request unita nel branch predefinito.
2. Trova il primo deploy riuscito al momento del merge o dopo.
3. La differenza è il lead time di quella modifica.

## Lead time e cycle time

<div class="table">

| | Inizia | Finisce |
|---|---|---|
| [Cycle time delle pull request](/it/glossary/pull-request-cycle-time/) | Pull request aperta | Unita |
| Lead time delle modifiche | Primo commit | In esecuzione in produzione |

</div>

Se il lead time è molto più lungo del cycle time, il lavoro unito sta aspettando di essere rilasciato.

## Come lo misura Whoships?

Il [monitor Delivery (DORA)](/it/watchers/dora-metrics/) prende il primo commit di ogni pull request unita nel branch predefinito e trova il primo deploy riuscito al momento del merge o dopo. I deploy in coda, in attesa o falliti non fermano il cronometro. Mostra la mediana per repository e per l’organizzazione negli ultimi 30 giorni.

Le fasce di Whoships: **Elite** sotto un giorno, **High** sotto una settimana, **Medium** sotto i 30 giorni, **Low** oltre.

## Voci correlate

- [Frequenza di deploy](/it/glossary/deployment-frequency/)
- [Misura le metriche DORA da GitHub](/it/guides/dora-metrics-github/)
