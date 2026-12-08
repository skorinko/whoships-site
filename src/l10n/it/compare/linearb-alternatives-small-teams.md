---
title: "Alternative a LinearB per piccoli team: DORA low cost"
h1: Alternative a LinearB per piccoli team
short: Alternative a LinearB
description: "LinearB parte da 50 utenti. Metriche DORA da GitHub per piccoli team: il piano gratuito di Swarmia, Apache DevLake o Whoships a €19.99 una tantum."
updated: 2026-12-08
order: 7
faqItems:
  - ["LinearB ha un piano gratuito?", "Non sulla sua pagina dei prezzi all’8 dicembre 2026: i piani partono da $29 per utente al mese, con fatturazione annuale e un minimo di 50 utenti, dopo una prova gratuita di 45 giorni."]
  - ["Four Keys di Google è ancora un’opzione?", "Google ha archiviato il progetto Four Keys a gennaio 2024 e dichiara che non è più mantenuto. Apache DevLake è l’opzione open source in sviluppo attivo."]
  - ["Qual è il modo più economico per avere le metriche DORA da GitHub?", "Per un piccolo team: il piano gratuito di Swarmia sotto i 10 sviluppatori, Apache DevLake in self-hosting, oppure Whoships a €19.99 una tantum a persona. Ognuna bilancia in modo diverso funzioni, configurazione e costi."]
---
<p class="answer">I piani di LinearB partono da 50 utenti, il che lo esclude per molti piccoli team. Le alternative che danno comunque le metriche DORA da GitHub: Swarmia, gratuito per le aziende con meno di 10 sviluppatori; Apache DevLake, open source e self-hosted; e Whoships, un’app per Mac che calcola le quattro metriche DORA da GitHub sul tuo Mac per €19.99 una tantum.</p>

<p class="small">Prezzi e funzioni verificati sul sito di ciascun fornitore l’8 dicembre 2026. I prezzi cambiano; controlla prima di acquistare.</p>

## A colpo d’occhio

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| Tipo | Piattaforma cloud | Piattaforma cloud | Self-hosted, open source | App per Mac |
| Prezzo d’ingresso | $29/utente/mese, annuale, minimo 50 utenti | Gratis sotto i 10 sviluppatori; poi $45/sviluppatore/mese, annuale | Gratis (hosting a tuo carico) | €19.99 una tantum a persona |
| Metriche DORA | Sì | Sì | Sì | Sì |
| Configurazione | GitHub App installata da un owner o admin dell’organizzazione | GitHub App installata da un owner dell’organizzazione | Docker Compose o Helm, più le connessioni | Accedi con il tuo account |
| Report per team e storico | Sì | Sì | Dashboard (Grafana) | No, una vista personale |
| Dati | Cloud del fornitore | Cloud del fornitore | I tuoi server | Il tuo Mac |
| Vista per il lavoro quotidiano | No | Integrazione con Slack | No | Widget: revisioni, CI in rosso, avvisi |

</div>

## Swarmia

Gratuito per le aziende con meno di 10 sviluppatori, con le funzioni del piano Standard tranne le integrazioni HR e l’AI; le metriche DORA sono incluse. Oltre quella soglia, $45 per sviluppatore al mese con fatturazione annuale. Adatto se vuoi una vera piattaforma e sei abbastanza piccolo per il piano gratuito, o pronto a pagare a postazione man mano che cresci.

## Apache DevLake

Un progetto open source di Apache che calcola frequenza di deploy, lead time, tasso di fallimento delle modifiche e tempo di ripristino da GitHub e da altri strumenti, con dashboard Grafana. Lo gestisci tu con Docker Compose o Helm e configuri le connessioni. Adatto se hai qualcuno che lo ospiti e lo mantenga. (Il vecchio progetto Four Keys di Google è stato archiviato a gennaio 2024.)

## Whoships

Un’app per Mac che legge GitHub con il tuo accesso e mostra le [metriche DORA](/it/watchers/dora-metrics/) per repository e in totale, accanto a ciò che controlli ogni giorno: [revisioni che ti aspettano](/it/watchers/pull-requests-waiting-for-my-review/), [CI in rosso su main](/it/watchers/red-ci-force-pushes/), [pull request ferme](/it/watchers/pull-request-cycle-time/) e [avvisi di sicurezza](/it/watchers/security-alerts/). Nessuna installazione nella tua organizzazione, nessun server, €19.99 una tantum.

## Quando LinearB resta la scelta migliore

Se hai 50 o più ingegneri, ti servono report per team per il management, automazione dei workflow, oppure GitLab, Bitbucket e Azure DevOps insieme a GitHub, LinearB (o i piani a pagamento di Swarmia) fa molto più di uno strumento personale. Vedi [Whoships vs piattaforme di metriche di engineering](/it/compare/whoships-vs-engineering-metrics-platforms/).

## Come Whoships misura le metriche DORA

I deploy vengono da GitHub Deployments verso la produzione, altrimenti dalle release, altrimenti dai merge in un branch di produzione; un deploy conta come fallito quando entro 24 ore lo segue un hotfix o un revert. Dettagli nella guida per [misurare le metriche DORA da GitHub](/it/guides/dora-metrics-github/).
