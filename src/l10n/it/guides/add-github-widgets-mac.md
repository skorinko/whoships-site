---
title: "Come aggiungere widget GitHub alla scrivania del Mac"
h1: Aggiungi widget GitHub alla scrivania del Mac
short: Aggiungere widget GitHub al Mac
description: "Passo passo: porta pull request, revisioni e CI di GitHub sulla scrivania del Mac con i widget, scegli cosa mostrano e tre layout per ruoli diversi."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub ha un widget per Mac?", "No. L’app per Mac di GitHub, GitHub Desktop, è un client Git senza widget. Whoships aggiunge widget per Mac per un’organizzazione GitHub."]
  - ["Dove posso mettere i widget?", "Sulla scrivania o nel Centro Notifiche. Da macOS Sonoma, i widget possono stare direttamente sulla scrivania."]
  - ["Perché i miei widget sembrano sbiaditi?", "macOS attenua i widget della scrivania quando una finestra di un’app è in primo piano. Puoi disattivarlo in Impostazioni di Sistema › Scrivania e Dock › Attenua i widget sulla scrivania."]
---
<p class="answer">GitHub non ha widget per il Mac, ma Whoships li aggiunge. Installa Whoships, accedi con GitHub, poi fai clic sulla scrivania tenendo premuto il tasto Ctrl, scegli «Modifica widget», cerca Whoships e trascina un widget sulla scrivania. Ogni widget mostra un monitor, come le revisioni che ti aspettano o la salute della CI, e si aggiorna da solo.</p>

## Passo passo

1. **Installa Whoships.** [Scaricalo](/download) (macOS 26 o versioni successive), apri l’immagine disco e trascina Whoships in Applicazioni.
2. **Accedi.** Apri Whoships e fai clic su **Accedi con GitHub**, oppure scegli **Prova con dati di esempio** per configurare tutto prima con un’organizzazione inventata.
3. **Scegli l’organizzazione** che vuoi monitorare.
4. **Aggiungi un widget.** Fai clic su un punto vuoto della scrivania tenendo premuto il tasto Ctrl e scegli **Modifica widget**. Cerca **Whoships** e trascina la dimensione che vuoi sulla scrivania.
5. **Scegli cosa mostra.** Fai clic sul widget tenendo premuto il tasto Ctrl e scegli **Modifica “Whoships”**. Scegli un monitor, oppure **Più urgenti**, che segue il monitor con l’elemento più grave.
6. **Tienilo aggiornato.** Attiva Impostazioni › Generali › **Apri al login**. I widget si aggiornano quando si aggiorna Whoships.

## Quale dimensione per quale monitor?

<div class="table">

| Dimensione | Ideale per |
|---|---|
| Piccolo | Un numero a colpo d’occhio: quante PR hanno bisogno di te, tasso di successo della CI |
| Medio | Le prime righe di un elenco, con i numeri principali |
| Grande | Un elenco completo: fino a sei righe con motivi ed etichette |
| Extra large | Due monitor affiancati, come Tocca a me e Attenzione |

</div>

## Tre layout che funzionano

**Per uno sviluppatore.** Un widget grande [Tocca a me](/it/watchers/pull-requests-waiting-for-my-review/) e uno medio [Sto aspettando](/it/watchers/my-pull-requests-waiting-on-review/). Vedi le revisioni da fare e chi stai aspettando senza cambiare app.

**Per un team lead o uno staff engineer.** Un widget extra large con Tocca a me e [Attenzione](/it/watchers/red-ci-force-pushes/), più uno medio [Salute del flusso](/it/watchers/pull-request-cycle-time/). Così copri la tua coda, tutto ciò che va a fuoco e dove si bloccano le revisioni.

**Per un CTO o un engineering manager.** Widget medi per [Delivery (DORA)](/it/watchers/dora-metrics/), [Sicurezza](/it/watchers/security-alerts/) e [Salute della CI](/it/watchers/github-actions-failures/), più uno piccolo **Più urgenti**. Oppure lascia perdere i widget e attiva la [dashboard della scrivania](/it/github-dashboard-mac/), che mostra tutte le schede insieme dietro le tue finestre.

## Usare un widget

- Fai clic su una riga per aprire su GitHub la pull request, l’esecuzione o l’avviso.
- Il pulsante rotondo in alto a destra passa il widget al monitor successivo.
- La campanella rimanda un elemento di un giorno.

Scopri di più sui [widget GitHub per Mac](/it/github-widgets-mac/).
