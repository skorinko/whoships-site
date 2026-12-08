---
title: "Whoships vs dashboard e notifiche di GitHub"
h1: Whoships vs la dashboard e le notifiche di GitHub
short: Whoships vs gli strumenti di GitHub
description: "Cosa fanno già gratis la dashboard Pull requests, le notifiche e GitHub Desktop, e cosa aggiunge Whoships sul Mac per un’intera organizzazione."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub ha una dashboard per le mie pull request?", "Sì. La dashboard Pull requests su github.com/pulls, disponibile per tutti da luglio 2026, mostra le richieste di revisione, le tue PR da sistemare e quelle pronte per il merge."]
  - ["GitHub mostra le metriche DORA?", "Non come report integrato. GitHub ha i dati di base (deployment, release, merge), e strumenti come Whoships ne ricavano le quattro metriche DORA."]
  - ["GitHub Desktop mostra le pull request?", "GitHub Desktop elenca le pull request del repository aperto e ti avvisa quando i check falliscono sul tuo branch. Non ha widget né una vista sull’intera organizzazione."]
---
<p class="answer">Gli strumenti di GitHub coprono già molto, gratis: la dashboard Pull requests elenca le revisioni richieste a te, le tue pull request da sistemare e quelle pronte per il merge, e le notifiche ti dicono quando succede qualcosa. Quello che GitHub non offre è una vista sulla scrivania del Mac, un quadro dell’intera organizzazione, i motivi dei fallimenti della CI a colpo d’occhio o le metriche DORA. È il vuoto che colma Whoships.</p>

<p class="small">Dati su GitHub verificati in GitHub Docs, nel changelog di GitHub e sull’App Store il 20 novembre 2026.</p>

## Cosa ti dà GitHub

- **Dashboard Pull requests** ([github.com/pulls](https://github.com/pulls)): una inbox con richieste di revisione, PR da sistemare (per esempio per CI fallita o nuovi commenti) e PR pronte per il merge, con filtri come Authored by me e Review requested. Solo sul web, per le tue pull request.
- **Notifiche**: ogni richiesta di revisione, menzione ed esecuzione fallita, filtrabili per motivo, repository e organizzazione, sul web, via email e in GitHub Mobile.
- **GitHub Desktop**: un client Git gratuito per macOS e Windows. Elenca le pull request del repository aperto e ti avvisa quando i check falliscono sul tuo branch.
- **Insights**: grafici per repository e metriche di utilizzo e prestazioni di Actions.

## Cosa aggiunge Whoships

<div class="table">

| | GitHub (gratis) | Whoships |
|---|---|---|
| Revisioni richieste a te e ai tuoi team | Sì, sul web | Sì, widget e barra dei menu, ogni 3 minuti |
| Le tue PR con CI fallita | Sì | Sì, con il motivo (test, lint, timeout, disco pieno…) |
| Sta sulla scrivania del Mac | No | Widget, barra dei menu, dashboard su tutta la scrivania |
| CI in rosso su main, force push, merge senza revisione in tutta l’organizzazione | Nessuna vista unica | [Attenzione](/it/watchers/red-ci-force-pushes/) |
| Chi lavora su cosa | No | [Chi lavora su cosa](/it/watchers/who-is-working-on-what/) |
| PR ferme, colli di bottiglia nelle revisioni, cycle time | No | [Salute del flusso](/it/watchers/pull-request-cycle-time/) |
| Metriche DORA | No | [Delivery (DORA)](/it/watchers/dora-metrics/) |
| Avvisi di sicurezza in tutta l’organizzazione | Per repository, o nella security overview | [Sicurezza](/it/watchers/security-alerts/) in una scheda |
| Workflow instabili e più lenti | No | [Salute della CI](/it/watchers/github-actions-failures/) |
| Prezzo | Gratis | 14 giorni gratis, poi €19.99 una tantum |

</div>

## Quando basta GitHub

Se ti serve soprattutto la tua coda di revisioni e ti va bene tenere aperta una scheda del browser, la dashboard Pull requests è ottima e gratuita. Aggiungi una ricerca salvata come `is:pr is:open review-requested:@me org:your-org` per una sola organizzazione. Vedi [come vedere ogni PR in attesa della tua revisione](/it/guides/pull-requests-waiting-for-review-github/).

## Quando Whoships è utile

Quando la vuoi **senza una scheda del browser**, quando sei responsabile di **più delle tue pull request**, o quando vuoi **delivery, sicurezza e salute della CI** senza configurare una piattaforma di metriche. Whoships legge gli stessi dati di GitHub con il tuo accesso, dal tuo Mac, in sola lettura.
