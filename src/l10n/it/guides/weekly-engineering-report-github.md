---
title: "Un report settimanale di engineering dai dati GitHub"
h1: Crea un report settimanale di engineering da GitHub
short: Report settimanale da GitHub
description: "Cosa mettere in un report settimanale di engineering, da dove viene ogni numero in GitHub e come raccoglierlo in minuti invece che in un’ora di ricerche."
updated: 2026-12-08
order: 13
faqItems:
  - ["GitHub ha un riepilogo settimanale per un’organizzazione?", "Non per un’intera organizzazione. Insights › Pulse di ogni repository mostra di default gli ultimi sette giorni, e la dashboard Pull requests mostra il tuo lavoro."]
  - ["Quali numeri vanno in un report settimanale?", "Pochi, che mostrino flusso e stabilità: cosa è stato rilasciato, deploy e fallimenti, pull request bloccate in revisione, salute della CI e avvisi di sicurezza critici aperti. Lascia fuori i conteggi per persona."]
  - ["Whoships può inviare il report al posto mio?", "No. Whoships mostra i numeri sul tuo Mac; tu copi nel report ciò che conta. Non ha server e non invia nulla."]
---
<p class="answer">Un report settimanale di engineering utile risponde a quattro domande: cosa è stato rilasciato, come va la delivery, dove il lavoro è bloccato e cosa è a rischio. Tutto può venire da GitHub: pull request unite, deployment, pull request in attesa di revisione, risultati della CI e avvisi di sicurezza. GitHub non ha un riepilogo settimanale per l’intera organizzazione, quindi o lo raccogli repository per repository o usi uno strumento che lo ha già.</p>

<p class="small">Dati su GitHub verificati in GitHub Docs l’8 dicembre 2026.</p>

## Cosa includere

<div class="table">

| Sezione | Numeri | In GitHub | In Whoships |
|---|---|---|---|
| Rilasciato | Pull request unite rilevanti | `is:pr is:merged org:your-org merged:>=DATE` | [Chi lavora su cosa](/it/watchers/who-is-working-on-what/), [Repo attivi](/it/watchers/active-repositories/) |
| Delivery | Deploy, lead time, fallimenti, tempo di ripristino | Pagina Deployments di ogni repository | [Delivery (DORA)](/it/watchers/dora-metrics/) |
| Flusso | PR ferme, tempo alla prima revisione, cycle time | Filtri di ricerca | [Salute del flusso](/it/watchers/pull-request-cycle-time/) |
| Stabilità | `main` in rosso, hotfix, workflow instabili | Scheda Actions di ogni repository | [Attenzione](/it/watchers/red-ci-force-pushes/), [Salute della CI](/it/watchers/github-actions-failures/) |
| Rischi | Avvisi critici, branch non protetti | Scheda Security dell’organizzazione | [Sicurezza](/it/watchers/security-alerts/) |

</div>

## Dove aiuta GitHub

- **Pulse** (Insights › Pulse di un repository) riassume gli ultimi sette giorni: pull request aperte e unite, issue e commit. Un repository alla volta.
- La **dashboard Pull requests** su github.com/pulls copre le tue pull request in tutte le organizzazioni.
- La **ricerca** con i qualificatori `org:` copre l’organizzazione, una domanda alla volta.

## Una routine da 15 minuti

1. Apri la [dashboard della scrivania](/it/github-dashboard-mac/) il venerdì mattina.
2. Copia i numeri di Delivery e la loro tendenza.
3. Annota le pull request ferme e i colli di bottiglia nelle revisioni da Salute del flusso, con una riga su cosa farai.
4. Elenca build rosse, hotfix e workflow instabili da Attenzione e Salute della CI.
5. Aggiungi gli avvisi di sicurezza critici aperti e le lacune nella protezione dei branch.

## Parla del team

Riporta flusso e stabilità, non le singole persone. Il numero di pull request per persona non dice nulla sul valore e spinge i comportamenti nella direzione sbagliata. [Persone attive](/it/watchers/team-activity/) di Whoships serve a notare i revisori sovraccarichi, non a fare report. Maggiori dettagli in [Whoships per engineering manager](/it/for/engineering-managers/).
