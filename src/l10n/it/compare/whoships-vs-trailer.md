---
title: "Whoships vs Trailer: pull request GitHub su Mac"
h1: Whoships vs Trailer
short: Whoships vs Trailer
description: "Trailer è un’app gratuita e open source per le tue PR e issue GitHub. Whoships monitora un’intera organizzazione con widget, motivi della CI e DORA."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Trailer è gratuito?", "Sì. Trailer è gratuito e open source con licenza MIT. La sua app per macOS si scarica dal sito e si aggiorna da sola."]
  - ["Trailer ha widget per Mac?", "La documentazione di Trailer non parla di widget per macOS; vive nella barra dei menu. La sua app iOS, Pocket Trailer, ha una vista Oggi e complicazioni per Apple Watch."]
  - ["Posso usare Trailer e Whoships insieme?", "Sì. Leggono GitHub in modo indipendente. Alcune persone usano Trailer per notifiche dettagliate su ogni PR e Whoships per il quadro dell’intera organizzazione sulla scrivania."]
---
<p class="answer">Trailer e Whoships portano entrambi le pull request di GitHub nella barra dei menu del Mac, ma rispondono a domande diverse. Trailer è un client gratuito e open source per le pull request e le issue in cui sei coinvolto, su tutti i tuoi repository, con notifiche su commenti e cambi di stato. Whoships monitora un’organizzazione nel suo insieme, nei widget e sulla scrivania, e aggiunge i motivi dei fallimenti della CI, la salute del flusso, le metriche DORA e gli avvisi di sicurezza.</p>

<p class="small">Dati su Trailer verificati sul suo sito, sul repository GitHub e sulla pagina App Store il 20 novembre 2026.</p>

## A colpo d’occhio

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| Cosa segue | Le tue PR e issue: mine, partecipate, menzionate, unite, chiuse | Un’organizzazione: cosa ha bisogno di te, cosa aspetti e la salute dell’organizzazione |
| Dove appare | Barra dei menu; app per iPhone, iPad e Watch | Widget della scrivania, barra dei menu, dashboard su tutta la scrivania |
| Widget per macOS | Non menzionati | Da piccolo a extra large |
| CI | Stato per PR | Stato più il motivo per cui un check è fallito |
| Vista sull’intera organizzazione | No | Attenzione, Chi lavora su cosa, Repo attivi e Persone attive |
| Metriche | Nessuna | Salute del flusso, DORA, salute della CI |
| Avvisi di sicurezza | No | Dependabot, code e secret scanning, protezione dei branch |
| GitHub Enterprise | GitHub Enterprise supportato | github.com (incl. Enterprise Cloud); non Enterprise Server |
| Accesso | Token di accesso personale | Accesso con GitHub o token di accesso personale |
| Prezzo | Gratis, open source (MIT) | 14 giorni gratis, poi €19.99 una tantum |

</div>

## Quando Trailer è la scelta migliore

- Vuoi **notifiche dettagliate per ogni pull request**: nuovi commenti, revisioni, merge e cambi di stato, con sezioni che puoi silenziare e rimandare.
- Lavori su **molte organizzazioni o su GitHub Enterprise Server**.
- Vuoi qualcosa di **gratuito e open source**, oppure ti serve su iPhone e Apple Watch.

## Quando Whoships è la scelta migliore

- Guidi un team e vuoi **l’organizzazione a colpo d’occhio**: CI in rosso su `main`, force push, pull request ferme, colli di bottiglia nelle revisioni, chi lavora su cosa.
- Vuoi sapere **perché la CI è fallita** senza aprire il log: Whoships legge lo step fallito e la fine del log del job e dice “Test falliti”, “Timeout” o “Disco pieno”.
- Vuoi **metriche DORA, avvisi di sicurezza e salute della CI** senza una piattaforma di metriche separata.
- Preferisci **widget e una dashboard della scrivania** a un menu.

## Provali entrambi

Entrambi leggono GitHub con il tuo accesso e tengono i dati sul tuo Mac. Whoships ha una [modalità con dati di esempio](/it/github-dashboard-mac/) che non richiede alcun account, così puoi confrontarli senza accedere. Vedi anche [Whoships vs Gitify](/it/compare/whoships-vs-gitify/) e la panoramica delle [migliori app GitHub per Mac](/it/guides/best-github-apps-mac/).
