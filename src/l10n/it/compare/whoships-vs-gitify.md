---
title: "Whoships vs Gitify: GitHub nella barra dei menu del Mac"
h1: Whoships vs Gitify
short: Whoships vs Gitify
description: "Gitify è un’app gratuita per le notifiche GitHub nella barra dei menu su Mac, Windows e Linux. Whoships mostra PR, CI e metriche di un’org nei widget."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Cosa fa Gitify?", "Gitify mostra le tue notifiche di GitHub, e di GitLab, Gitea, Forgejo, Codeberg e Bitbucket, nella barra dei menu o nell’area di notifica, con notifiche native. È gratuito e open source."]
  - ["Whoships sostituisce le notifiche di GitHub?", "Non del tutto. Whoships mostra lo stato attuale di ciò che ha bisogno di te, non ogni evento. Menzioni e commenti nelle discussioni arrivano ancora come notifiche di GitHub."]
  - ["Quale funziona su Windows?", "Gitify funziona su macOS, Windows e Linux. Whoships è solo per Mac."]
---
<p class="answer">Gitify e Whoships stanno entrambi nella barra dei menu del Mac, ma Gitify è un client di notifiche e Whoships è una dashboard dell’organizzazione. Gitify mostra le tue notifiche GitHub non lette, gratis e su ogni piattaforma desktop. Whoships mostra cosa ti aspetta ancora in un’organizzazione GitHub, più CI, flusso, DORA e sicurezza dell’intera organizzazione, nei widget e sulla scrivania.</p>

<p class="small">Dati su Gitify verificati su gitify.io e sul suo repository GitHub il 20 novembre 2026.</p>

## A colpo d’occhio

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| Cosa mostra | Le tue notifiche (eventi) | Lo stato attuale: cosa ha bisogno di te e la salute dell’organizzazione |
| Piattaforme Git | GitHub (incl. Enterprise Server), GitLab, Gitea, Forgejo, Codeberg, Bitbucket | GitHub.com |
| Account | Più account insieme | Un’organizzazione alla volta |
| Sistemi | macOS, Windows, Linux | Mac (macOS 26+) |
| Dove appare | Barra dei menu o area di notifica, notifiche di sistema | Widget, barra dei menu, dashboard della scrivania, notifiche |
| Motivo del fallimento della CI | No | Sì |
| Metriche e sicurezza | No | Salute del flusso, DORA, salute della CI, avvisi di sicurezza |
| Prezzo | Gratis, open source (MIT) | 14 giorni gratis, poi €19.99 una tantum |

</div>

## Notifiche e stato

Una notifica registra che è successo qualcosa: è stata richiesta una revisione, un check è fallito, qualcuno ha commentato. Resta lì finché non la segni come fatta, che il lavoro sia finito o no. Whoships invece legge lo stato attuale: una richiesta di revisione esce dall’elenco quando hai fatto la revisione, un check fallito esce quando la CI passa. Questo fa di Whoships una lista di cose da fare e di Gitify una inbox.

## Quando Gitify è la scelta migliore

- Vuoi **ogni notifica**, comprese menzioni, commenti alle issue e discussioni.
- Usi **GitLab, Bitbucket o GitHub Enterprise Server**, più account, oppure Windows e Linux.
- Vuoi uno strumento **gratuito e open source**.

## Quando Whoships è la scelta migliore

- Vuoi **ciò che è ancora in sospeso**, non un flusso: revisioni da fare, le tue PR bloccate dalla CI con il motivo, conflitti, PR pronte per il merge.
- Guidi un team e vuoi **segnali su tutta l’organizzazione**: `main` in rosso, force push, PR ferme, [metriche DORA](/it/watchers/dora-metrics/), [avvisi di sicurezza](/it/watchers/security-alerts/), [workflow instabili](/it/watchers/github-actions-failures/).
- Vuoi **widget e una dashboard della scrivania**.

Molte persone li usano entrambi: Gitify per le conversazioni, Whoships per lo stato. Vedi anche [Whoships vs Trailer](/it/compare/whoships-vs-trailer/).
