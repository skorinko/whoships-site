---
title: "Tracciare i deploy in produzione con GitHub Deployments"
h1: Traccia i deploy in produzione con GitHub Deployments
short: GitHub Deployments per la produzione
description: "Come un job di GitHub Actions con environment: production registra i deployment, dove vederli, cosa consente ogni piano e perché servono per DORA."
updated: 2026-12-08
order: 12
faqItems:
  - ["Come creo un deployment GitHub da un workflow?", "Aggiungi <code>environment: production</code> al job che fa il deploy. GitHub registra allora un deployment per quell’ambiente e ne aggiorna lo stato mentre il job è in esecuzione."]
  - ["Posso usare gli ambienti sui repository privati gratis?", "Su GitHub Free, gli ambienti funzionano solo nei repository pubblici. GitHub Pro e Team possono configurarli per i repository privati, ma i revisori obbligatori e i timer di attesa sui repository privati richiedono GitHub Enterprise."]
  - ["Mi servono i Deployments per le metriche DORA?", "No, ma le rendono più precise. Senza, gli strumenti devono dedurre i deploy dalle release o dai merge in un branch di produzione, e non vedono i deploy falliti."]
---
<p class="answer">Per tracciare i deploy in produzione su GitHub, aggiungi <code>environment: production</code> al job di GitHub Actions che fa il deploy. GitHub registra allora un deployment a ogni esecuzione del job, con uno stato che segue il job: in corso, riuscito o fallito. La pagina Deployments del repository mostra lo storico, e gli strumenti che misurano le metriche DORA possono contare i deploy reali invece di dedurli dai merge.</p>

<p class="small">Dati su GitHub verificati in GitHub Docs l’8 dicembre 2026.</p>

## Configuralo

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

La prima esecuzione crea l’ambiente `production` se non esiste. Puoi anche crearlo in **Settings › Environments** per aggiungere regole di protezione e secret.

## Cosa registra GitHub

- Un **deployment** per l’ambiente a ogni esecuzione del job.
- Gli **stati del deployment** mentre il job avanza: queued, in progress, success, failure, error o inactive.
- Il commit, l’esecuzione del workflow e l’URL dell’ambiente, se ne imposti uno.

Li trovi nella pagina principale del repository, sotto **Deployments** nella barra laterale destra: deployment attivi, una cronologia per ambiente e lo storico completo.

## Protezione degli ambienti per piano

<div class="table">

| Funzione | Free | Pro / Team | Enterprise |
|---|---|---|---|
| Ambienti nei repository privati | No | Sì | Sì |
| Regole su branch e tag di deployment | Repo pubblici | Sì | Sì |
| Secret e variabili d’ambiente | Repo pubblici | Sì | Sì |
| Revisori obbligatori, timer di attesa (repo privati) | No | No | Sì |

</div>

## Perché conta per le metriche DORA

[Frequenza di deploy](/it/glossary/deployment-frequency/), [lead time delle modifiche](/it/glossary/lead-time-for-changes/), [tasso di fallimento delle modifiche](/it/glossary/change-failure-rate/) e [tempo di ripristino](/it/glossary/time-to-restore/) dipendono tutti dal sapere quando è cambiata la produzione. Le release e i merge in `main` sono supposizioni; un deployment su `production` è un fatto, anche quando fallisce.

Il [monitor Delivery (DORA)](/it/watchers/dora-metrics/) di Whoships usa prima i Deployments verso un ambiente di produzione, quando un repository li ha, poi le release, poi i merge in un branch di produzione, e mostra quale fonte usa ogni repository. I nomi di ambiente che contano come produzione (di default `production`, `prod`, `live`) sono in Impostazioni › Regole.
