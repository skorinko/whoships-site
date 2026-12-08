---
title: "Cos’è il cycle time delle pull request? | Whoships"
h1: Cycle time delle pull request
short: Cycle time delle pull request
description: "Il cycle time di una pull request è il tempo dall’apertura al merge. Come si calcola, qual è un buon valore e come misurarlo da GitHub."
updated: 2026-12-08
order: 5
faqItems:
  - ["Il cycle time delle PR è uguale al lead time delle modifiche?", "No. Il cycle time si ferma al merge. Il lead time delle modifiche, una metrica DORA, va dal primo commit fino a quando la modifica è in produzione, quindi include anche il tempo prima della pull request e il tempo per il deploy."]
  - ["Perché usare la mediana invece della media?", "Una sola pull request lasciata aperta per settimane fa salire molto la media. La mediana mostra cosa vive una pull request tipica."]
  - ["Le bozze vanno contate?", "Di solito no, finché sono bozze. Whoships misura le pull request unite dal momento in cui sono state aperte; molti team preferiscono far partire il cronometro quando una bozza viene segnata come pronta per la revisione."]
---
<p class="answer">Il cycle time (tempo di ciclo) di una pull request è il tempo che passa dalla sua apertura al merge. Mostra quanto velocemente il codice attraversa la revisione; come metrica di team, usa la mediana sulle pull request unite di recente, così una pull request dimenticata non la falsa. Un cycle time in crescita di solito significa che le revisioni stanno diventando il collo di bottiglia.</p>

## Come si calcola?

Per ogni pull request unita: **momento del merge − momento dell’apertura**. Poi prendi la mediana su un periodo, per esempio le ultime due settimane.

Alcuni team lo dividono in parti per vedere dove va il tempo:

<div class="table">

| Parte | Da | A |
|---|---|---|
| Tempo alla prima revisione | Apertura | Prima revisione di qualcuno che non sia l’autore |
| Tempo di revisione | Prima revisione | Approvazione |
| Tempo di merge | Approvazione | Merge |

</div>

## Qual è un buon cycle time?

Non esiste un numero universale; dipende dalla dimensione del team, dai fusi orari e da quanto sono grandi le pull request. Molti team puntano a unire la maggior parte delle pull request entro un giorno o due. Conta più la tendenza del valore: se la mediana continua a salire, guarda prima il [tempo alla prima revisione](/it/glossary/time-to-first-review/) e la dimensione delle pull request.

## Come lo misura Whoships?

Il [monitor Salute del flusso](/it/watchers/pull-request-cycle-time/) di Whoships mostra il cycle time mediano delle pull request unite negli ultimi 14 giorni nei repository monitorati, insieme al tempo mediano alla prima revisione, alla quota di pull request che hanno ricevuto una revisione e alle pull request bloccate in questo momento: [ferme](/it/glossary/stale-pull-request/), senza revisione dopo un giorno o con più di 1.000 righe modificate. Viene calcolato sul tuo Mac dall’API di GitHub.

## Voci correlate

- [Lead time delle modifiche](/it/glossary/lead-time-for-changes/)
- [Colli di bottiglia nella code review](/it/guides/code-review-bottlenecks-github/)
