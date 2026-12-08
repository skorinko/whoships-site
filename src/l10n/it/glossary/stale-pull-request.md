---
title: "Cos’è una pull request ferma (stale PR)? | Whoships"
h1: Pull request ferma (stale pull request)
short: Pull request ferma
description: "Una pull request ferma è una PR aperta che nessuno aggiorna da un po’. Quando è ferma, perché conta e come trovare le PR ferme in un’org GitHub."
updated: 2026-12-08
order: 8
faqItems:
  - ["Dopo quanti giorni una pull request è ferma?", "Non c’è uno standard. Whoships usa di default 3 giorni senza aggiornamenti e la porta ad avviso dopo 9 giorni; puoi cambiarlo in Impostazioni › Regole. I bot che chiudono le pull request ferme usano spesso da 30 a 60 giorni."]
  - ["Una bozza conta come ferma?", "Whoships segue le bozze a parte: una bozza più vecchia di 7 giorni è elencata come bozza vecchia invece che come pull request ferma."]
  - ["Una pull request ferma è sempre un problema?", "Non sempre. Alcune aspettano di proposito, una release o una decisione. Ma ognuna è o lavoro che blocca qualcuno o lavoro che andrebbe chiuso."]
---
<p class="answer">Una pull request ferma (stale pull request) è una pull request aperta che nessuno aggiorna da un po’: nessun nuovo commit, revisione o commento. Di solito aspetta un revisore o il suo autore, oppure è stata dimenticata. Le pull request ferme nascondono lavoro finito che non viene rilasciato e, più aspettano, più accumulano conflitti di merge.</p>

## Cosa conta come ferma?

Ogni team sceglie una soglia adatta al proprio ritmo. In Whoships, una pull request aperta e non in bozza è **ferma dopo 3 giorni senza aggiornamenti**, e diventa un avviso dopo 9 giorni. Le bozze sono seguite a parte e diventano bozze vecchie dopo 7 giorni. Entrambe le soglie sono in Impostazioni › Regole.

## Perché le pull request ferme contano

- **Persone bloccate.** L’autore è passato ad altro e farà fatica a rientrare nel contesto.
- **Conflitti di merge.** Più un branch aspetta, più `main` si allontana da esso.
- **Lavoro in corso nascosto.** Tante pull request aperte fanno sembrare il team più impegnato di quanto sia e rallentano tutto.

## Come trovarle

Su GitHub, cerca `is:pr is:open org:your-org updated:<DATE sort:updated-asc`. Il [monitor Salute del flusso](/it/watchers/pull-request-cycle-time/) di Whoships tiene l’elenco sulla scrivania del Mac, insieme alle pull request senza revisione dopo un giorno e a quelle troppo grandi. Passo passo in [trovare le pull request ferme](/it/guides/find-stale-pull-requests-github/).

## Voci correlate

- [Tempo alla prima revisione](/it/glossary/time-to-first-review/)
- [Cycle time delle pull request](/it/glossary/pull-request-cycle-time/)
