---
title: "Fare lo standup dalla dashboard GitHub sulla scrivania"
h1: Fai lo standup dalla tua dashboard GitHub
short: Standup da una dashboard GitHub
description: "Standup più brevi con i dati di GitHub: su cosa lavora ognuno, cosa è uscito, cosa è bloccato in revisione e cosa va a fuoco, pronto prima della riunione."
updated: 2026-12-08
order: 7
faqItems:
  - ["Uno standup può essere del tutto asincrono con i dati di GitHub?", "In parte. Branch, pull request e merge mostrano su cosa lavorano le persone e cosa è stato rilasciato. Non mostrano piani, preoccupazioni o lavoro fuori da GitHub, quindi per quelli tieni un breve aggiornamento scritto o a voce."]
  - ["Da dove vengono le chiavi dei ticket?", "Whoships trova chiavi come ENG-123 nei nomi dei branch e nei titoli delle pull request, con lo schema in Impostazioni › Regole, così le chiavi di Jira e Linear compaiono senza collegare nessuno dei due strumenti."]
  - ["Conviene mostrare la dashboard su uno schermo condiviso?", "In riunione funziona bene: attiva la dashboard della scrivania sul Mac che condivide lo schermo. La riga di ogni persona contiene le stesse informazioni che chiunque nell’organizzazione può vedere su GitHub."]
---
<p class="answer">Gran parte di ciò che copre uno standup è già in GitHub: su cosa lavora ogni persona, cosa ha rilasciato ieri e quali pull request aspettano una revisione. Guardalo prima della riunione, o condividilo sullo schermo, e lo standup può parlare dei blocchi invece che dello stato. Whoships raccoglie tutto in un’unica vista sulla scrivania del Mac.</p>

## Cosa sa già GitHub di ieri e di oggi

<div class="table">

| Domanda dello standup | Dove si trova su GitHub | In Whoships |
|---|---|---|
| Cosa hai fatto ieri? | Pull request unite e push | [Chi lavora su cosa](/it/watchers/who-is-working-on-what/): rilasciato nelle ultime 48 ore |
| Cosa fai oggi? | Branch con push questa settimana, pull request aperte | Chi lavora su cosa: branch, PR aperta, chiavi dei ticket |
| Cosa ti blocca? | Pull request in attesa di revisione o della CI | [Salute del flusso](/it/watchers/pull-request-cycle-time/) e lo [Sto aspettando](/it/watchers/my-pull-requests-waiting-on-review/) di ogni persona |
| Si è rotto qualcosa? | CI in rosso su `main`, hotfix | [Attenzione](/it/watchers/red-ci-force-pushes/) |

</div>

## Uno standup di dieci minuti in tre passi

1. **Due minuti prima, guarda la dashboard.** Attiva la [dashboard della scrivania](/it/github-dashboard-mac/) dalla barra dei menu. Chi lavora su cosa elenca per ogni persona i branch, la pull request aperta e le chiavi dei ticket, e ciò che ha unito nelle ultime 48 ore.
2. **Inizia da ciò che va a fuoco.** Se Attenzione mostra CI in rosso su `main` o un hotfix, si parte da lì.
3. **Poi fai il giro solo sui blocchi.** Salute del flusso elenca le pull request senza revisione dopo un giorno, le pull request ferme e i revisori con tre o più richieste in sospeso. Chiedi di quelle, e lascia che le persone aggiungano ciò che GitHub non può mostrare.

## Senza Whoships

Puoi ricavare gran parte di queste informazioni direttamente da GitHub:

- Pull request unite da ieri: cerca `is:pr is:merged org:your-org merged:>=2026-12-07`.
- Pull request aperte per persona: `is:pr is:open org:your-org author:LOGIN`.
- Pull request in attesa di una prima revisione: `is:pr is:open org:your-org review:none draft:false`.

Servono alcune ricerche per persona, ed è per questo che la maggior parte dei team non lo fa. È il lavoro che Whoships fa in background ogni 15 minuti.

## Resta corretto

Chi lavora su cosa mostra l’attività su GitHub, non l’impegno o il valore. Chi lavora in coppia, fa revisioni, scrive documentazione o fa debug in produzione potrebbe non avere nessun branch nuovo. Usa la vista per avviare conversazioni, non per giudicare. Maggiori dettagli in [Whoships per engineering manager](/it/for/engineering-managers/).
