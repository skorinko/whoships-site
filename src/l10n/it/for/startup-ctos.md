---
title: "Whoships per CTO di startup: delivery senza piattaforme"
h1: Whoships per CTO di startup
short: Per CTO di startup
description: "Come i CTO di startup usano Whoships per vedere delivery, avvisi di sicurezza, CI e chi rilascia cosa su GitHub, senza una piattaforma di metriche."
updated: 2026-12-08
order: 3
faqItems:
  - ["Devo installare qualcosa nei nostri repository o nella CI?", "No. Whoships legge l’API di GitHub con il tuo accesso. Non c’è nessuna GitHub App da installare, nessun webhook e nessuna modifica alla pipeline."]
  - ["Ogni ingegnere ha bisogno di una licenza?", "Solo le persone che usano Whoships. Una licenza è personale e copre i Mac che quella persona usa. Molti team iniziano dal CTO o dal tech lead."]
  - ["Whoships vede gli avvisi di sicurezza?", "Sì, se li vede il tuo account: GitHub mostra gli avvisi di Dependabot, code scanning e secret scanning ad admin e security manager, e solo dove le funzioni sono attive. Whoships elenca ciò che non ha potuto leggere."]
---
<p class="answer">Il CTO di una startup vuole sapere se il team sta rilasciando, se qualcosa è rotto e se c’è un problema di sicurezza, senza pagare a postazione una piattaforma di metriche né doverla configurare. Whoships mostra tutte e tre le cose da GitHub sul tuo Mac: metriche di delivery DORA, CI in rosso e push rischiosi, e avvisi di Dependabot, code scanning e lacune nella protezione dei branch, per €19.99 una tantum.</p>

## Le tre domande che un CTO si fa ogni giorno

<div class="table">

| Domanda | Monitor |
|---|---|
| Stiamo rilasciando? Deploy a settimana, lead time, fallimenti | [Delivery (DORA)](/it/watchers/dora-metrics/) |
| Qualcosa è rotto? `main` in rosso, force push, merge senza revisione, hotfix | [Attenzione](/it/watchers/red-ci-force-pushes/) |
| Siamo esposti? Avvisi critici, `main` non protetto, nuovi collaboratori esterni | [Sicurezza](/it/watchers/security-alerts/) |

</div>

Aggiungi [Salute della CI](/it/watchers/github-actions-failures/) se i minuti di CI o le build instabili sono un costo, e [Chi lavora su cosa](/it/watchers/who-is-working-on-what/) se vuoi vedere cosa rilascia ognuno senza chiederlo.

## Perché non ancora una piattaforma di metriche?

Piattaforme come LinearB e Swarmia sono pensate per molti team e per i report al management. Hanno un prezzo per sviluppatore al mese e si installano come GitHub App con accesso a tutta l’organizzazione. Per un team da cinque a trenta persone, spesso è più processo di quanto serva. Whoships non richiede installazioni nella tua organizzazione, tiene i dati sul tuo Mac e costa €19.99 una tantum a persona. Quando ti andrà stretto, il [confronto con le piattaforme di metriche](/it/compare/whoships-vs-engineering-metrics-platforms/) spiega cosa ci guadagneresti.

## Configurazione

1. [Scarica Whoships](/download) e accedi con GitHub. Se la tua organizzazione limita le app OAuth, come owner puoi concedere tu stesso l’accesso a Whoships quando lo autorizzi.
2. Scegli l’organizzazione. In modalità «Tutti i repository» Whoships monitora fino a 100 repository, saltando quelli senza push da 60 giorni.
3. Attiva la [dashboard della scrivania](/it/github-dashboard-mac/) dalla barra dei menu, oppure aggiungi un widget extra large con Delivery e Sicurezza.
4. Se il tuo branch o ambiente di produzione non è `main` o `production`, impostalo in Impostazioni › Regole perché le metriche DORA contino i deploy giusti. Vedi [misurare le metriche DORA da GitHub](/it/guides/dora-metrics-github/).
