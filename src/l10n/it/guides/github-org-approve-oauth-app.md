---
title: "Far approvare un’app OAuth a un’organizzazione GitHub"
h1: Fai approvare un’app OAuth dalla tua organizzazione GitHub
short: Approvazione delle app OAuth
description: "Perché un’app OAuth non vede i repo privati della tua organizzazione GitHub, come richiedere l’approvazione, come la concede un owner e cosa legge l’app."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Perché un’app OAuth non vede i repository privati della mia organizzazione?", "L’organizzazione ha attivato le restrizioni di accesso per le app OAuth. Finché un owner non approva l’app, questa vede solo i dati pubblici, e GitHub non segnala alcun errore."]
  - ["Chi può approvare un’app OAuth per un’organizzazione?", "Gli owner dell’organizzazione. I membri possono richiedere l’approvazione, e gli owner ricevono una notifica."]
  - ["Un token di accesso personale ha bisogno della stessa approvazione?", "No. Le restrizioni per le app OAuth non si applicano ai token di accesso personale. Se l’organizzazione usa il single sign-on SAML, un token classico va comunque autorizzato per l’SSO."]
  - ["Whoships può modificare qualcosa nella mia organizzazione?", "No. Whoships legge soltanto. Lo scope repo che richiede è l’unico modo di GitHub per concedere l’accesso in lettura ai repository privati tramite OAuth, ma Whoships non scrive mai."]
---
<p class="answer">Se un’app a cui hai fatto accesso con GitHub non mostra nulla dei repository privati della tua organizzazione, l’organizzazione ha attivato le restrizioni di accesso per le app OAuth. Un membro richiede l’accesso per l’app, e un owner dell’organizzazione lo approva in Organization settings › Third-party access › OAuth app policy. Fino ad allora, GitHub nasconde in silenzio i dati privati all’app invece di mostrare un errore.</p>

## Perché l’app non vede nulla

Le organizzazioni possono limitare quali app OAuth leggono i loro dati privati. Con le restrizioni attive, un’app che hai autorizzato può ancora farti accedere, ma GitHub risponde alle sue richieste come se i repository privati dell’organizzazione non esistessero. L’app riceve elenchi vuoti, non un errore. Ecco perché una dashboard fatta male mostra “tutto tranquillo” quando in realtà non vede nulla.

Whoships controlla questa situazione prima di iniziare a monitorare. Quando l’organizzazione lo blocca, tramite l’approvazione delle app OAuth, il single sign-on SAML o una lista di IP consentiti, si mette in pausa, spiega il motivo nei widget e nella barra dei menu e non mostra risultati vuoti.

## Come richiedere l’approvazione (membri)

1. Apri l’autorizzazione dell’app su GitHub: **Settings › Applications › Authorized OAuth Apps**, poi fai clic sull’app. (In Whoships, il pulsante **Apri Whoships su GitHub** della schermata di attesa ti porta lì.)
2. Sotto **Organization access**, fai clic su **Request access** accanto alla tua organizzazione.
3. Spiega il motivo a un owner. **Copia messaggio per un owner** di Whoships copia una breve nota con il link diretto alla pagina di approvazione.

## Come approvarla (owner)

1. Apri l’organizzazione su GitHub e vai in **Settings**.
2. Sotto **Third-party Access**, fai clic su **OAuth app policy**.
3. Trova l’app nell’elenco delle richieste e fai clic su **Review**, poi su **Grant access**.

L’approvazione vale per tutti i membri dell’organizzazione che accedono a quell’app. Gli owner possono negarla o revocarla in qualsiasi momento dalla stessa pagina.

## Cosa chiede Whoships

Whoships accede con il device flow di GitHub e richiede tre scope:

- `repo`: leggere pull request, revisioni, check, esecuzioni dei workflow, branch e avvisi di sicurezza nei repository privati. GitHub non ha una versione di sola lettura di questo scope per le app OAuth.
- `read:org`: leggere l’organizzazione, i suoi membri e i team.
- `read:user`: leggere il tuo profilo, per sapere quali revisioni e pull request sono tue.

Whoships legge soltanto. Non commenta, non approva, non fa merge né push e non cambia impostazioni, e ciò che legge resta sul tuo Mac: non esiste un server di Whoships.

## L’alternativa: un token di accesso personale

Se un’approvazione richiederebbe troppo tempo, Whoships può usare un token di accesso personale classico con gli stessi scope `repo`, `read:org` e `read:user`. Le restrizioni per le app OAuth non si applicano ai token. Se la tua organizzazione usa il single sign-on SAML, fai clic su **Configure SSO** accanto al token su GitHub e autorizza l’organizzazione.

Whoships ricontrolla l’accesso ogni due minuti e parte da solo, con una notifica, appena l’organizzazione gli dà accesso. Maggiori dettagli nel [Supporto](/it/support/).
