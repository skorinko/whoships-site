---
title: "Tutte le PR in attesa della tua revisione in un’org GitHub"
h1: Vedi ogni pull request in attesa della tua revisione, in tutta l’organizzazione
short: PR in attesa della tua revisione
description: "Quattro modi per trovare tutte le PR GitHub in attesa della tua revisione in un’organizzazione, team inclusi: dai filtri di ricerca a un widget per Mac."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Come trovo su GitHub le pull request in cui è richiesta la mia revisione?", "Cerca <code>is:pr is:open review-requested:@me</code>, oppure apri github.com/pulls/review-requested. Aggiungi <code>org:your-org</code> per limitarla a un’organizzazione."]
  - ["review-requested:@me include le richieste al mio team?", "Sì. <code>review-requested:@me</code> include le richieste fatte ai team di cui fai parte. Usa <code>user-review-requested:@me</code> per le richieste fatte a te personalmente."]
  - ["Posso avere queste richieste di revisione sulla scrivania del Mac?", "Sì. Whoships le mostra nel monitor Tocca a me, come widget della scrivania, nella barra dei menu e in una dashboard della scrivania, aggiornate ogni 3 minuti."]
---
<p class="answer">Per vedere ogni pull request in attesa della tua revisione in un’organizzazione GitHub, cerca su GitHub <code>is:pr is:open review-requested:@me org:your-org</code>. Elenca le richieste fatte a te e ai tuoi team. Per tenere l’elenco sotto gli occhi senza una scheda del browser, un’app per Mac come Whoships lo mostra come widget della scrivania e nella barra dei menu.</p>

## 1. Usa i filtri di ricerca di GitHub

La ricerca delle pull request di GitHub sa a chi è stata richiesta una revisione. Incolla una di queste ricerche nella casella in alto su github.com, sostituendo `your-org`:

<div class="table">

| Cosa vuoi | Ricerca |
|---|---|
| Tutto ciò che aspetta te o i tuoi team | `is:pr is:open review-requested:@me org:your-org` |
| Solo le richieste fatte a te personalmente | `is:pr is:open user-review-requested:@me org:your-org` |
| Le richieste fatte a un team | `is:pr is:open team-review-requested:your-org/team-name` |
| PR che hai revisionato e non ancora approvate | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

Salva tra i preferiti quella che usi di più. L’elenco è preciso quando lo carichi, ma non si aggiorna e non ti avvisa quando arriva qualcosa di nuovo.

## 2. Usa la dashboard Pull requests

La [dashboard Pull requests](https://github.com/pulls) di GitHub, disponibile per tutti da luglio 2026, ha una inbox con le richieste di revisione, le tue pull request da sistemare (per esempio con CI fallita o nuovi commenti) e quelle pronte per il merge, più filtri come **Review requested**. Copre tutte le organizzazioni di cui fai parte, quindi aggiungi un filtro `org:` se ti interessa solo una. È la migliore vista gratuita, a patto di tenerla aperta in una scheda del browser e di ricaricarla.

## 3. Affidati alle notifiche

GitHub invia una notifica per ogni richiesta di revisione, e puoi filtrare la inbox con `reason:review-requested`. Le notifiche registrano che è successo qualcosa, non cosa è ancora in sospeso: una richiesta resta nella inbox dopo il merge della PR, e sparisce quando la segni come fatta anche se la revisione è ancora da fare. Funzionano bene come avviso, meno bene come lista di cose da fare.

## 4. Metti l’elenco sulla scrivania

[Whoships](/it/github-widgets-mac/) è un’app per Mac che ti tiene l’elenco davanti agli occhi. Il suo [monitor Tocca a me](/it/watchers/pull-requests-waiting-for-my-review/) mostra, per l’organizzazione che scegli:

- le pull request in cui è richiesta la tua revisione o quella del tuo team;
- le tue pull request con la CI fallita, con il motivo (test, lint, build, timeout, disco pieno e altro);
- le tue pull request con conflitti di merge o modifiche richieste, e quelle pronte per il merge.

Si aggiorna ogni 3 minuti e appare come widget della scrivania, come numero nella [barra dei menu](/it/github-menu-bar-app-mac/) e come scheda nella [dashboard della scrivania](/it/github-dashboard-mac/). Gli elementi escono dall’elenco quando sono risolti, perché Whoships legge da GitHub lo stato attuale invece di un flusso di eventi. Legge soltanto: non approva, non commenta e non fa merge.

## Quale usare?

<div class="table">

| | Filtro di ricerca | Dashboard Pull requests | Notifiche | Whoships |
|---|---|---|---|---|
| Richieste al team | Sì | Sì | Sì | Sì |
| Solo un’organizzazione | Con `org:` | Con un filtro | Con un filtro | Sì |
| Si aggiorna da solo | No | No | Sì | Ogni 3 minuti |
| Sparisce quando è fatto | Sì | Sì | No | Sì |
| Le tue PR con CI fallita | No | Sì | In parte | Sì, con il motivo |
| Fuori dal browser | No | No | App mobile | Widget, barra dei menu, scrivania |
| Prezzo | Gratis | Gratis | Gratis | 14 giorni gratis, poi €19.99 una tantum |

</div>

Se controlli le revisioni due volte al giorno, basta una ricerca salvata. Se le revisioni sono una parte importante del tuo lavoro, come per uno staff engineer o un team lead, un elenco che resta sullo schermo e si aggiorna da solo ti risparmia molti giri.
