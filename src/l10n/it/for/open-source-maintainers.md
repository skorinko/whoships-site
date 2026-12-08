---
title: "Whoships per i maintainer open source su GitHub"
h1: Whoships per i maintainer open source
short: Per maintainer open source
description: "Come i maintainer di un’organizzazione GitHub open source usano Whoships: richieste di revisione, PR senza revisione, CI in rosso e Dependabot."
updated: 2026-12-08
order: 4
faqItems:
  - ["Whoships funziona con i repository personali?", "No. Monitora un’organizzazione. Se il tuo progetto è sotto il tuo account personale, dovresti spostarlo in un’organizzazione perché Whoships lo veda."]
  - ["Può monitorare più organizzazioni open source?", "Una alla volta. Puoi cambiare organizzazione in Impostazioni: i dati vengono cancellati e si aggiorna tutto."]
  - ["Whoships mostra le issue?", "Non come elenco. Whoships si concentra su pull request, revisioni, CI, delivery e sicurezza. Le chiavi dei ticket nei nomi dei branch e nei titoli delle PR compaiono in Chi lavora su cosa."]
---
<p class="answer">I maintainer di un progetto open source su GitHub si destreggiano tra richieste di revisione, pull request di contributor che aspettano giorni per una prima occhiata e una CI che si rompe su <code>main</code>. Se il progetto vive in un’organizzazione GitHub, Whoships ti mostra tutto sul Mac: revisioni richieste a te, pull request senza revisione dopo un giorno, CI in rosso, workflow instabili e avvisi di Dependabot.</p>

## Cosa conta per un maintainer

<div class="table">

| Domanda | Monitor |
|---|---|
| Quali pull request mi hanno chiesto di revisionare? | [Tocca a me](/it/watchers/pull-requests-waiting-for-my-review/) |
| Quali PR dei contributor sono senza revisione da un giorno, o sono ferme? | [Salute del flusso](/it/watchers/pull-request-cycle-time/) |
| `main` è in rosso, o qualcuno ci ha fatto push direttamente? | [Attenzione](/it/watchers/red-ci-force-pushes/) |
| Quali workflow falliscono a caso? | [Salute della CI](/it/watchers/github-actions-failures/) |
| Quali dipendenze hanno vulnerabilità note? | [Sicurezza](/it/watchers/security-alerts/) |

</div>

## Prime revisioni rapide

La prima pull request di un contributor è il momento in cui un progetto conquista o perde le persone. Salute del flusso segnala ogni pull request senza revisione un giorno dopo l’apertura, e quelle senza aggiornamenti da 3 giorni, così nulla sfugge. Le soglie si possono cambiare in Impostazioni › Regole. Vedi [come trovare le pull request ferme](/it/guides/find-stale-pull-requests-github/).

## Progetti molto attivi e limite dell’API

Whoships si aggiorna restando entro il limite di GitHub di 5.000 punti API all’ora, usandone circa 400 per un’organizzazione tipica. In modalità «Tutti i repository» si ferma a 100 repository e salta quelli senza push da 60 giorni. Per un’organizzazione grande, scegli i repository di cui sei maintainer in Impostazioni › Repository.

## Cosa Whoships non fa

Legge soltanto: non commenta, non aggiunge etichette, non approva e non fa merge. Mostra pull request e CI, non il triage delle issue, e non distingue ancora chi contribuisce per la prima volta. Per le notifiche su ogni commento e menzione, un client di notifiche come [Gitify](/it/compare/whoships-vs-gitify/) funziona bene insieme a Whoships.

[Scarica Whoships](/download) e provalo prima con dati di esempio.
