---
title: "Whoships vs LinearB e Swarmia per le metriche DORA"
h1: Whoships vs piattaforme di metriche di engineering
short: Whoships vs LinearB e Swarmia
description: "LinearB e Swarmia sono piattaforme cloud per metriche DORA e di engineering, a prezzo per sviluppatore. Quando convengono e quando basta Whoships."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Quanto costano LinearB e Swarmia?", "Al 20 novembre 2026, LinearB indicava $29 per utente al mese (annuale, minimo 50 utenti) con una prova di 45 giorni e nessun piano gratuito. Swarmia era gratis fino a 9 sviluppatori, poi da $45 per sviluppatore al mese con fatturazione annuale."]
  - ["Serve un admin dell’organizzazione?", "Sì. Entrambe si installano come GitHub App sull’organizzazione, il che richiede i permessi di owner o admin. Whoships accede con il tuo account e al massimo ha bisogno che un owner approvi la sua app OAuth."]
  - ["Whoships può sostituire una piattaforma di metriche in una grande azienda?", "Di solito no. Whoships è una vista personale sul Mac di un’organizzazione. Le grandi aziende che riportano metriche per team al management hanno bisogno di una piattaforma."]
---
<p class="answer">LinearB e Swarmia sono piattaforme cloud che misurano le metriche DORA e altre metriche di engineering per intere aziende, con report per team, benchmark e integrazioni, a un prezzo per sviluppatore al mese. Whoships è un’app per Mac che calcola le quattro metriche DORA, la salute del flusso e la salute della CI di un’organizzazione GitHub sul tuo Mac, per €19.99 una tantum. Per un piccolo team o un singolo lead, spesso Whoships basta; per i report su molti team, una piattaforma è la scelta migliore.</p>

<p class="small">Dati su LinearB e Swarmia verificati sulle loro pagine dei prezzi e nella documentazione il 20 novembre 2026. I prezzi cambiano; controlla i loro siti.</p>

## A colpo d’occhio

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| Tipo | Piattaforma cloud | Piattaforma cloud | App per Mac, senza server |
| Metriche DORA | Frequenza di deploy, cycle time, tasso di fallimento delle modifiche, MTTR | Frequenza di deploy, lead time delle modifiche, tempo di deploy, tasso di fallimento delle modifiche, MTTR | Frequenza di deploy, lead time, tasso di fallimento delle modifiche, tempo di ripristino |
| Prezzo | $29 per utente al mese, annuale, minimo 50 utenti; Enterprise $59 | Gratis fino a 9 sviluppatori; Standard $45, Enterprise $55 per sviluppatore al mese, annuale | €19.99 una tantum a persona, dopo 14 giorni gratis |
| Configurazione | GitHub App installata da un owner o admin dell’organizzazione | GitHub App installata con permessi di admin | Accedi con il tuo account; un owner potrebbe dover approvare l’app OAuth |
| Dove vanno i tuoi dati | Nel loro cloud | Nel loro cloud | Restano sul tuo Mac |
| Report per team, benchmark, sondaggi | Sì | Sì | No |
| Dati da issue tracker e incidenti | Jira e altre integrazioni | Integrazioni e API | No (solo GitHub) |
| Sulla scrivania | No (web) | No (web, Slack) | Widget, barra dei menu, dashboard |
| Revisioni che ti aspettano, motivi dei fallimenti della CI | No | No | Sì |

</div>

## Quando una piattaforma è la scelta migliore

- Ti servono **metriche per team** su molti team, condivise con il management, con storico e benchmark.
- Vuoi misurare fallimenti e ripristini a partire dagli **incidenti** (PagerDuty, Jira) invece di dedurli da hotfix e revert.
- Usi **GitLab, Bitbucket o Azure DevOps** oltre a GitHub, oppure GitHub Enterprise Server.
- Vuoi **automazione dei workflow, sondaggi per gli sviluppatori** o report sugli investimenti.

## Quando basta Whoships

- Sei un **team lead, uno staff engineer o il CTO di una piccola azienda** e vuoi vedere tu stesso le tendenze della delivery, non farne report.
- Non puoi o non vuoi **installare una GitHub App** con accesso a tutta l’organizzazione, né inviare i metadati del tuo codice a un altro cloud.
- Vuoi i numeri **accanto al tuo lavoro quotidiano**: gli stessi widget mostrano le revisioni che ti aspettano, la CI in rosso su `main` e i workflow che falliscono.

## Come Whoships misura le metriche DORA

I deploy vengono da GitHub Deployments verso un ambiente di produzione, altrimenti dalle release, altrimenti dai merge in un branch di produzione. Un deploy conta come fallito quando entro 24 ore arriva un hotfix o un revert. Maggiori dettagli nel [monitor Delivery (DORA)](/it/watchers/dora-metrics/) e nella guida alle [metriche DORA da GitHub](/it/guides/dora-metrics-github/).
