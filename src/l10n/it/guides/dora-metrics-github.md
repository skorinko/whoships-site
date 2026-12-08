---
title: "Misurare le metriche DORA da GitHub senza piattaforme"
h1: Misura le metriche DORA da GitHub senza una piattaforma di metriche
short: Metriche DORA da GitHub
description: "Come misurare frequenza di deploy, lead time, tasso di fallimento e tempo di ripristino solo con i dati di GitHub, e dove le stime non bastano."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub mostra da solo le metriche DORA?", "Non come report già pronto per le quattro metriche DORA. I dati ci sono (Deployments, release, pull request e merge), quindi strumenti e script possono calcolarle."]
  - ["Cosa conta come deploy se non usiamo GitHub Deployments?", "Una release, o un merge in un branch di produzione come main. Whoships usa i Deployments quando un repository li ha, poi le release, poi i merge."]
  - ["Come fanno i dati di GitHub a dire che un deploy è fallito?", "Dalla correzione che lo segue. Whoships conta un deploy come fallito quando entro 24 ore arriva un hotfix o un revert, e misura il tempo di ripristino fino al rilascio di quella correzione."]
  - ["Questi numeri bastano per confrontare i team?", "No. Le metriche DORA servono a un team per vedere la propria tendenza. I repository fanno deploy in modi diversi, quindi confrontare i team con questi numeri è fuorviante."]
---
<p class="answer">Puoi misurare tutte e quattro le metriche DORA solo con GitHub. I deploy vengono da GitHub Deployments, dalle release o dai merge in un branch di produzione. Il lead time va dal primo commit di una pull request al deploy che l’ha rilasciata, e un hotfix o un revert poco dopo un deploy lo segna come fallito. Whoships lo fa sul tuo Mac per un’intera organizzazione, senza server e senza modifiche alla pipeline.</p>

## Le quattro metriche DORA

DORA (DevOps Research and Assessment) descrive la delivery del software con quattro misure:

<div class="table">

| Metrica | Domanda | Dai dati di GitHub |
|---|---|---|
| Frequenza di deploy | Quanto spesso rilasciamo in produzione? | Conta i deploy in produzione a settimana |
| Lead time delle modifiche | Quanto tempo dal commit alla produzione? | Primo commit di una PR unita → il deploy che l’ha inclusa |
| Tasso di fallimento delle modifiche | Quanto spesso un deploy richiede una correzione? | Deploy seguiti da un hotfix o un revert ÷ tutti i deploy |
| Tempo di ripristino | Quanto tempo prima che un deploy fallito venga corretto? | Deploy fallito → il deploy della correzione |

</div>

I report DORA più recenti chiamano l’ultima “failed deployment recovery time”. Misura la stessa cosa.

## Passo 1: decidi cos’è un deploy

È la decisione più importante. Di solito ogni repository segue uno di questi tre schemi:

1. **GitHub Deployments.** Se i tuoi workflow creano deployment verso un ambiente chiamato `production` (GitHub Actions lo fa quando un job imposta `environment: production`), quelli sono i tuoi deploy. È la fonte più precisa.
2. **Release.** Se rilasci pubblicando una release su GitHub, ogni release è un deploy.
3. **Merge in un branch di produzione.** Con il deploy continuo da `main`, ogni merge in `main` è un deploy.

Whoships controlla le fonti in quest’ordine, per ogni repository, e il [monitor Delivery](/it/watchers/dora-metrics/) mostra quale ha usato. I nomi dei branch di produzione (`main`, `master`, `production`, `prod`, `release/*`) e degli ambienti (`production`, `prod`, `live`) si possono cambiare in Impostazioni › Regole.

## Passo 2: decidi cos’è un fallimento

GitHub non sa nulla degli incidenti, ma vede come i team li risolvono. Un deploy è ragionevolmente un “fallimento” quando, entro un giorno, il team rilascia:

- un revert (una PR il cui titolo inizia con “Revert”);
- un branch di hotfix, come `hotfix/*`;
- una PR con l’etichetta `hotfix`, `incident`, `sev1` o `sev2`.

Whoships usa di default una finestra di 24 ore e questi schemi. Se il tuo team etichetta gli incidenti in modo diverso, cambia gli schemi perché il tasso di fallimento abbia senso.

## Passo 3: guarda la tendenza, non la fascia

Ogni metrica rientra in una fascia di prestazioni DORA, da Low a Elite. Le fasce sono utili come indicazione di massima, ma è la tendenza a dirti qualcosa: un lead time che passa piano piano da un giorno a quattro, o fallimenti che aumentano dopo un grosso refactoring. Whoships mostra ogni metrica con la variazione rispetto al periodo precedente, per repository e per l’organizzazione.

## Dove le metriche DORA basate solo su GitHub non bastano

- **Incidenti che non sono modifiche al codice.** Un rollback fatto ripubblicando una vecchia build, un cambio di feature flag o una modifica di configurazione fuori da GitHub non risultano come fallimenti.
- **Monorepo con molti servizi.** I merge in `main` contano come un unico flusso di deploy, a meno che ogni servizio non faccia deploy nel proprio ambiente GitHub.
- **Deploy manuali.** Se le persone fanno deploy dai propri portatili, GitHub non lo vede mai. Creare un GitHub Deployment dal tuo script di deploy risolve il problema.

Se ti servono dati sugli incidenti da PagerDuty o Jira, o numeri per team su molti team, una piattaforma dedicata lo fa meglio. Vedi [Whoships vs piattaforme di metriche di engineering](/it/compare/whoships-vs-engineering-metrics-platforms/).

## Provalo sulla tua organizzazione

[Scarica Whoships](/download), scegli **Prova con dati di esempio** per vedere la scheda Delivery con un’organizzazione inventata, poi accedi con GitHub. Monitorare la tua organizzazione è gratis per 14 giorni.
