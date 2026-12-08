---
title: "Frequenza di deploy: cos’è la metrica DORA"
h1: Frequenza di deploy (deployment frequency)
short: Frequenza di deploy
description: "La frequenza di deploy indica quanto spesso un team rilascia in produzione, una delle metriche DORA. Come si conta da GitHub e cosa dice la tendenza."
updated: 2026-12-08
order: 1
faqItems:
  - ["Cosa conta come deploy?", "Una modifica che arriva in produzione. Dai dati di GitHub è un deployment verso un ambiente di produzione, una release pubblicata o un merge in un branch di produzione, a seconda di come rilascia il repository."]
  - ["Fare deploy più spesso è sempre meglio?", "Deploy più frequenti e più piccoli di solito significano meno rischio per deploy e feedback più rapido. È un segnale sulla dimensione dei lotti e sulla salute della pipeline, non un obiettivo da gonfiare."]
  - ["Per repository o per team?", "Sono utili entrambi. Per repository mostra quali servizi rilasciano di rado; il totale dell’organizzazione mostra il ritmo complessivo."]
---
<p class="answer">La frequenza di deploy (deployment frequency) indica quanto spesso un team fa deploy in produzione, contata su un periodo, per esempio deploy a settimana. È una delle metriche DORA sul throughput della delivery del software. I team che fanno deploy spesso tendono a rilasciare modifiche più piccole, più facili da revisionare, testare e annullare.</p>

## Come si calcola?

**Numero di deploy in produzione ÷ durata del periodo.** La guida di DORA permette anche di misurarla come tempo tra un deploy e l’altro.

La parte difficile è decidere cos’è un deploy. Dai dati di GitHub:

<div class="table">

| Come rilascia il repository | Cosa contare |
|---|---|
| Fa deploy da GitHub Actions con `environment: production` | I deployment verso quell’ambiente |
| Pubblica release su GitHub | Le release |
| Deploy continuo da `main` | I merge nel branch di produzione |

</div>

## Come la misura Whoships?

Il [monitor Delivery (DORA)](/it/watchers/dora-metrics/) controlla ogni repository in quest’ordine, prima i Deployments, e mostra quale fonte ha usato. Conta i deploy degli ultimi 30 giorni, per repository e per l’organizzazione, con la variazione rispetto al periodo precedente. I nomi dei branch e degli ambienti di produzione sono in Impostazioni › Regole. Passo passo in [misurare le metriche DORA da GitHub](/it/guides/dora-metrics-github/).

Whoships assegna al risultato una fascia: **Elite** con 7 o più deploy a settimana, **High** con almeno 1, **Medium** con almeno uno ogni quattro settimane, **Low** sotto. Considera la fascia un’indicazione di massima e la tendenza il vero segnale.

## Voci correlate

- [Lead time delle modifiche](/it/glossary/lead-time-for-changes/)
- [Traccia i deploy con GitHub Deployments](/it/guides/github-deployments-production/)
