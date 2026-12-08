---
title: "Trovare i colli di bottiglia nelle code review su GitHub"
h1: Trova i colli di bottiglia nelle code review della tua organizzazione GitHub
short: Colli di bottiglia nelle revisioni
description: "Dove si blocca la code review in un’organizzazione GitHub: revisori sovraccarichi, richieste al team ignorate, PR enormi e impostazioni GitHub utili."
updated: 2026-12-08
order: 9
faqItems:
  - ["Come vedo quante revisioni ha in sospeso una persona?", "Cerca <code>is:pr is:open org:your-org review-requested:LOGIN</code>. Il monitor Salute del flusso di Whoships elenca automaticamente ogni revisore con tre o più richieste in sospeso."]
  - ["Che differenza c’è tra round robin e load balance?", "Sono entrambe impostazioni di assegnazione delle revisioni ai team di GitHub. Round robin sceglie chi è rimasto più a lungo senza richieste; load balance punta a un numero uguale di revisioni a persona in 30 giorni, contando quelle in sospeso."]
  - ["I CODEOWNERS creano colli di bottiglia?", "Possono crearli. I proprietari vengono richiesti automaticamente quando cambiano i loro file, quindi un piccolo gruppo che possiede un’area molto attiva riceve la maggior parte delle richieste. Distribuisci la proprietà o usa come proprietario un team con assegnazione bilanciata."]
---
<p class="answer">La code review si blocca in pochi punti prevedibili: una persona richiesta su tutto, richieste al team che nessuno prende in carico e pull request troppo grandi per essere revisionate. Per trovarli, conta le richieste di revisione in sospeso per persona e cerca le pull request senza revisione un giorno dopo l’apertura. Il monitor Salute del flusso di Whoships mostra entrambe le cose sulla scrivania del Mac.</p>

## I quattro colli di bottiglia tipici

<div class="table">

| Collo di bottiglia | Segnale | Soluzione |
|---|---|---|
| Un revisore sovraccarico | La stessa persona ha molte richieste in sospeso | Assegnazione bilanciata nel team, più proprietari |
| Richiesta al team senza responsabile | Le PR richieste a un team restano senza revisione | Assegna automaticamente singole persone del team |
| Pull request troppo grandi | Le PR grandi aspettano di più e ricevono revisioni superficiali | Chiedi PR più piccole; segnala quelle oltre una certa dimensione |
| Revisioni in un altro fuso orario | La prima revisione arriva sempre il giorno dopo | Revisori nel fuso orario dell’autore, o descrizioni delle PR adatte al lavoro asincrono |

</div>

## Trovali con la ricerca di GitHub

- La coda di una persona: `is:pr is:open org:your-org review-requested:LOGIN`
- Pull request senza revisione: `is:pr is:open org:your-org review:none draft:false`
- La coda di un team: `is:pr is:open team-review-requested:your-org/team-name`

Esegui la prima per ogni revisore e vedrai chi porta il carico.

## Impostazioni di GitHub che aiutano

- **Team review assignment** (impostazioni del team › Code review): quando viene richiesto un team, GitHub assegna invece membri specifici. *Round robin* sceglie chi è rimasto più a lungo senza richieste; *load balance* punta a un numero uguale di revisioni in 30 giorni e conta quelle in sospeso. I membri che impostano lo stato su occupato vengono saltati.
- **CODEOWNERS**: i proprietari vengono richiesti automaticamente quando cambiano i loro file. Usa come proprietario un team, con il bilanciamento del carico, invece di una sola persona.
- **Scheduled reminders** (GitHub Team): pubblicano le revisioni in sospeso su Slack o Teams a orari stabiliti.

## Tieni i colli di bottiglia in vista

Il [monitor Salute del flusso](/it/watchers/pull-request-cycle-time/) di Whoships si aggiorna ogni 15 minuti ed elenca:

- i revisori con tre o più richieste in sospeso (un avviso da sei);
- le pull request senza revisione un giorno dopo l’apertura;
- le pull request con più di 1.000 righe modificate;
- il [tempo alla prima revisione](/it/glossary/time-to-first-review/) mediano e il [cycle time](/it/glossary/pull-request-cycle-time/).

Ogni revisore vede la propria coda in [Tocca a me](/it/watchers/pull-requests-waiting-for-my-review/), e ogni autore vede chi sta aspettando in [Sto aspettando](/it/watchers/my-pull-requests-waiting-on-review/).
