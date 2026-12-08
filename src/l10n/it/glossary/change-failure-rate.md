---
title: "Tasso di fallimento delle modifiche: la metrica DORA"
h1: Tasso di fallimento delle modifiche (change failure rate)
short: Tasso di fallimento delle modifiche
description: "Il tasso di fallimento delle modifiche è la quota di deploy che richiede una correzione, un rollback o un hotfix. Come misurarlo da GitHub e i limiti."
updated: 2026-12-08
order: 3
faqItems:
  - ["Cosa conta come modifica fallita?", "Un deploy che ha richiesto un intervento immediato, come un rollback, un hotfix o una patch. Un bug scoperto settimane dopo di solito non conta."]
  - ["Come fa GitHub a sapere che un deploy è fallito?", "Da ciò che lo segue. Un revert o un hotfix unito poco dopo un deploy, o un deployment che GitHub segnala come fallito, lo segna. Sfuggono gli incidenti risolti fuori da GitHub, come il cambio di un feature flag."]
  - ["Un tasso di fallimento dello 0% è un buon segno?", "Su un periodo lungo di solito significa che i fallimenti non vengono rilevati o etichettati. Controlla che hotfix e revert seguano gli schemi che il tuo strumento cerca."]
---
<p class="answer">Il tasso di fallimento delle modifiche (change failure rate) è la percentuale di deploy in produzione che richiedono un intervento immediato, come un rollback o un hotfix. È una delle metriche DORA sulla stabilità della delivery. Va letto insieme alla frequenza di deploy: rilasciare più spesso è un progresso solo se le modifiche non falliscono più spesso.</p>

## Come si calcola?

**Deploy che hanno richiesto una correzione ÷ tutti i deploy**, su un periodo.

GitHub non sa nulla degli incidenti, ma vede come i team li risolvono. Un deploy conta come fallito quando, entro una breve finestra dopo di esso:

- viene unito un revert (una pull request il cui titolo inizia con “Revert”);
- viene unito un hotfix (un branch `hotfix/*`, o un’etichetta come `hotfix`, `incident`, `sev1`, `sev2`);
- oppure GitHub segnala come fallito il deployment stesso.

## Come lo misura Whoships?

Il [monitor Delivery (DORA)](/it/watchers/dora-metrics/) conta un deploy come fallito quando entro 24 ore arriva un hotfix o un revert, o quando il deployment è fallito. Gli schemi di branch, etichette e titoli per gli hotfix sono in Impostazioni › Regole, così puoi adattarli alle abitudini del tuo team. Mostra il tasso degli ultimi 30 giorni per repository e in totale, ed elenca i deploy falliti di recente con il tempo che è servito a correggerli.

Le fasce di Whoships: **Elite** fino al 5%, **High** fino al 10%, **Medium** fino al 15%, **Low** oltre.

## Dove la stima non basta

I rollback fatti ripubblicando una vecchia build, i cambi di feature flag e le modifiche di configurazione fuori da GitHub non compaiono. Se tracciate gli incidenti altrove, una piattaforma che legge il vostro strumento per gli incidenti misura questo valore con più precisione; vedi [Whoships vs piattaforme di metriche di engineering](/it/compare/whoships-vs-engineering-metrics-platforms/).

## Voci correlate

- [Tempo di ripristino](/it/glossary/time-to-restore/)
- [Frequenza di deploy](/it/glossary/deployment-frequency/)
