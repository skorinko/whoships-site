---
title: "Come trovare le pull request ferme in un’org GitHub"
h1: Trova le pull request ferme nella tua organizzazione GitHub
short: Trovare le pull request ferme
description: "Filtri di ricerca per trovare le pull request ferme e senza revisione in un’organizzazione GitHub, cosa farne e come tenere l’elenco sul Mac."
updated: 2026-12-08
order: 8
faqItems:
  - ["Cos’è una pull request ferma?", "Una pull request aperta che nessuno aggiorna da un po’, spesso in attesa di una revisione o del suo autore. Whoships considera ferma una pull request dopo 3 giorni senza aggiornamenti, una soglia che puoi cambiare."]
  - ["Come cerco le pull request vecchie su GitHub?", "Usa il qualificatore updated con una data: <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> elenca le pull request aperte non aggiornate da quel giorno. Aggiungi <code>sort:updated-asc</code> per vedere prima le più vecchie."]
  - ["Le pull request ferme vanno chiuse automaticamente?", "Dipende dal progetto. I bot che chiudono le pull request ferme tengono corti gli elenchi ma possono frustrare chi contribuisce. Un elenco che le persone vedono ogni giorno di solito funziona meglio che chiudere le cose in silenzio."]
---
<p class="answer">Per trovare le pull request ferme in un’organizzazione GitHub, cerca <code>is:pr is:open org:your-org updated:&lt;DATE</code> con una data di qualche giorno fa, ordinando con <code>sort:updated-asc</code>. Così elenchi le pull request aperte che nessuno ha toccato da allora. Per vederle senza cercarle, il monitor Salute del flusso di Whoships segnala sulla scrivania del Mac le pull request inattive da 3 giorni e quelle senza revisione dopo un giorno.</p>

## Filtri di ricerca per trovare le pull request bloccate

Sostituisci `your-org` e la data:

<div class="table">

| Cosa vuoi | Ricerca |
|---|---|
| PR aperte non aggiornate da una certa data | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| PR aperte ancora senza revisione | `is:pr is:open org:your-org review:none draft:false` |
| PR in attesa di una nuova revisione | `is:pr is:open org:your-org review:changes_requested` |
| Bozze vecchie | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

Funzionano nella casella di ricerca di GitHub e nella [dashboard Pull requests](https://github.com/pulls). Sono istantanee: devi eseguirle di nuovo per vedere cosa è cambiato.

## Perché le pull request si fermano

- **Nessun revisore.** Non è stato richiesto nessuno, oppure la richiesta è andata a un team e tutti hanno pensato che se ne sarebbe occupato qualcun altro.
- **Un solo revisore sovraccarico.** La stessa persona viene richiesta su tutto. Vedi [i colli di bottiglia nelle code review](/it/guides/code-review-bottlenecks-github/).
- **Troppo grandi da revisionare.** Le pull request grandi aspettano più a lungo. Whoships segnala le pull request con più di 1.000 righe modificate.
- **Bloccate dalla CI o dall’autore.** Un check che fallisce o modifiche richieste che l’autore non ha ancora fatto.

## Cosa fare con una pull request ferma

1. Chiedi all’autore se serve ancora. Se no, chiudila con una nota.
2. Se aspetta una revisione, richiedila a una persona precisa invece che a un team.
3. Se è troppo grande, chiedi di dividerla.
4. Se è bloccata dalla CI, controlla [perché l’esecuzione è fallita](/it/guides/why-github-actions-failed/).

## Tieni l’elenco in vista

Il [monitor Salute del flusso](/it/watchers/pull-request-cycle-time/) di Whoships elenca, ogni 15 minuti:

- le pull request ferme: nessun aggiornamento da 3 giorni (un avviso dopo 9);
- le pull request senza revisione un giorno dopo l’apertura;
- le pull request con più di 1.000 righe modificate, e le bozze più vecchie di 7 giorni;
- i revisori con tre o più richieste in sospeso;
- i branch senza commit da 30 giorni e senza pull request.

Tutte le soglie si possono cambiare in Impostazioni › Regole. Vedi anche [pull request ferma](/it/glossary/stale-pull-request/) nel glossario.
