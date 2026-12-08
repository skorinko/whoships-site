---
title: "Verificare la protezione dei branch in un’org GitHub"
h1: Verifica la protezione dei branch in tutta la tua organizzazione GitHub
short: Verifica della protezione dei branch
description: "Come scoprire quali repository di un’organizzazione GitHub lasciano main senza protezione: regole di protezione, ruleset, piani GitHub e API."
updated: 2026-12-08
order: 14
faqItems:
  - ["Che differenza c’è tra regole di protezione dei branch e ruleset?", "Entrambi proteggono i branch. Più ruleset possono valere insieme sullo stesso branch e si possono disattivare senza eliminarli; su un branch vale una sola regola di protezione. Quando valgono entrambi, vince l’impostazione più restrittiva."]
  - ["Posso proteggere tutti i repository in una volta?", "Sì, con i ruleset dell’organizzazione, disponibili su GitHub Team da giugno 2025 e su Enterprise. Un solo ruleset può riguardare il branch predefinito di molti repository."]
  - ["Quale piano serve per proteggere i repository privati?", "La protezione dei branch e i ruleset sui repository privati richiedono GitHub Pro, Team o Enterprise. GitHub Free copre i repository pubblici."]
---
<p class="answer">Per verificare la protezione dei branch in un’organizzazione GitHub, controlla che il branch predefinito di ogni repository abbia un ruleset attivo o una regola di protezione che richieda una revisione della pull request e i check di stato, e che blocchi force push ed eliminazione. GitHub non ha una pagina unica che elenchi i branch non protetti di un’organizzazione, quindi interroga l’API repository per repository o usa uno strumento che lo faccia per te.</p>

<p class="small">Dati su GitHub verificati in GitHub Docs e nel changelog di GitHub l’8 dicembre 2026.</p>

## Cosa dovrebbe significare "protetto"

<div class="table">

| Impostazione | Perché |
|---|---|
| Richiedi una pull request con almeno un’approvazione | Nessun codice senza revisione su `main` |
| Richiedi che i check di stato passino | Nessuna build rossa unita |
| Blocca i force push | La cronologia non si può riscrivere |
| Blocca l’eliminazione | Il branch non può sparire |
| Applica anche agli amministratori | Nessuna eccezione silenziosa |

</div>

## Ruleset o protezione dei branch?

- Le **regole di protezione dei branch** valgono per repository; su un branch vale una sola regola.
- I **ruleset di repository** si possono sovrapporre, disattivare senza eliminarli, e chiunque abbia accesso in lettura può vederli.
- I **ruleset dell’organizzazione** riguardano molti repository insieme. Sono disponibili su GitHub Team (da giugno 2025) ed Enterprise, così puoi proteggere ogni branch predefinito con un solo ruleset.
- Quando valgono sia un ruleset sia una regola di protezione, GitHub li combina e vince l’impostazione più restrittiva.
- **Rule insights** (Settings › Rules, disponibile per tutti da agosto 2026) mostra come sono state valutate le regole e quali repository le aggirano più spesso.

## Verifica con l’API

- `GET /orgs/{org}/rulesets` elenca i ruleset dell’organizzazione.
- `GET /repos/{owner}/{repo}/rules/branches/{branch}` restituisce tutte le regole che valgono su un branch, da qualsiasi ruleset.
- `GET /repos/{owner}/{repo}/branches/{branch}/protection` restituisce una regola di protezione classica.

Non esiste una sola chiamata per l’intera organizzazione: elenca i repository, poi controlla ogni branch predefinito.

## Tieni le lacune in vista

Il [monitor Sicurezza](/it/watchers/security-alerts/) di Whoships controlla ogni ora il branch predefinito di ogni repository monitorato, sia per le regole classiche sia per i ruleset. Elenca i branch predefiniti non protetti e quelli protetti ma con lacune: nessuna revisione obbligatoria, nessun check obbligatorio, force push consentiti, eliminazione consentita o amministratori esclusi. Elenca anche le pull request unite senza approvazione e i nuovi collaboratori esterni. Se il tuo account non può leggere le regole di un repository, la scheda lo segnala.
