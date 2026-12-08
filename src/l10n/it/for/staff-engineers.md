---
title: "Whoships per staff engineer: revisioni e CI in rosso"
h1: Whoships per staff engineer
short: Per staff engineer
description: "Come gli staff engineer usano Whoships: revisioni che ti aspettano, CI in rosso su main e force push nell’org e PR bloccate, sul Mac."
updated: 2026-12-08
order: 1
faqItems:
  - ["Whoships è utile se non gestisco nessuno?", "Sì. Gran parte di ciò che segue uno staff engineer non sono persone ma codice in movimento: revisioni che ti aspettano, le tue pull request, CI in rosso su main e pull request bloccate in revisione. Sono Tocca a me, Attenzione e Salute del flusso."]
  - ["Posso seguire solo i repository di cui sono responsabile?", "Sì. In Impostazioni › Repository scegli quali repository monitora Whoships. I monitor sull’intera organizzazione guardano allora solo quelli."]
  - ["Mi avviserà di tutto?", "No. Di default le notifiche riguardano i nuovi elementi dal livello avviso in su, e puoi alzare o abbassare quel livello. Il primo aggiornamento dopo l’avvio non ripete i vecchi avvisi."]
---
<p class="answer">Gli staff engineer revisionano più codice di quanto ne scrivano, e sono i primi ad accorgersi quando <code>main</code> diventa rosso o arriva una modifica rischiosa. Whoships tiene questi segnali sulla scrivania del Mac: ogni revisione richiesta a te o ai tuoi team, le tue pull request e il motivo per cui la loro CI è fallita, e avvisi su tutta l’organizzazione come CI in rosso, force push e merge che hanno saltato la revisione.</p>

## Cosa deve vedere uno staff engineer?

<div class="table">

| Domanda | Monitor | Aggiornamento |
|---|---|---|
| Quali revisioni mi aspettano? | [Tocca a me](/it/watchers/pull-requests-waiting-for-my-review/) | 3 minuti |
| Quali mie PR sono bloccate, e da chi? | [Sto aspettando](/it/watchers/my-pull-requests-waiting-on-review/) | 3 minuti |
| C’è qualcosa che va a fuoco? `main` in rosso, force push, merge senza revisione | [Attenzione](/it/watchers/red-ci-force-pushes/) | 15 minuti |
| Quali pull request sono bloccate, e chi è il collo di bottiglia? | [Salute del flusso](/it/watchers/pull-request-cycle-time/) | 15 minuti |
| Quali workflow sono instabili o stanno rallentando? | [Salute della CI](/it/watchers/github-actions-failures/) | 60 minuti |

</div>

## Un layout della scrivania che funziona

- Un **widget extra large** con Tocca a me e Attenzione affiancati: la tua coda a sinistra, gli incendi dell’organizzazione a destra.
- Un widget **medio Salute del flusso** sotto, per le PR ferme e i colli di bottiglia nelle revisioni.
- Il contatore nella **barra dei menu** per quando la scrivania è coperta dalle finestre. Il suo popover mostra Tocca a me, Sto aspettando e Attenzione.

Se preferisci un’unica vista, attiva invece la [dashboard della scrivania](/it/github-dashboard-mac/): ogni monitor come scheda dietro le tue finestre, prima i più urgenti.

## Perché conta il motivo del fallimento della CI

Quando i check della tua pull request falliscono, Whoships mostra il perché, ricavato dallo step fallito e dalla fine del log del job: test, lint, controllo dei tipi, build, timeout, disco pieno, memoria esaurita, rete, accesso negato e altro. Capisci a colpo d’occhio se è colpa del tuo codice o del runner, senza aprire il log. Maggiori dettagli in [perché è fallita la mia esecuzione di GitHub Actions?](/it/guides/why-github-actions-failed/)

## Configuralo in cinque minuti

1. [Scarica Whoships](/download) e fai clic su **Prova con dati di esempio** per vedere ogni monitor con un’organizzazione inventata.
2. Accedi con GitHub e scegli l’organizzazione. Se limita le app OAuth, un owner approva Whoships una volta; vedi [come far approvare un’app OAuth a un’organizzazione](/it/guides/github-org-approve-oauth-app/).
3. In Impostazioni › Repository, scegli i repository che ti interessano.
4. Aggiungi i widget ([come aggiungere widget GitHub](/it/guides/add-github-widgets-mac/)) e attiva Impostazioni › Generali › Apri al login.

Monitorare la tua organizzazione è gratis per 14 giorni, poi costa €19.99 una tantum.
