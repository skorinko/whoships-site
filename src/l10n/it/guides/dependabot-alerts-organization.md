---
title: "Avvisi Dependabot di un’intera organizzazione GitHub"
h1: Avvisi Dependabot per un’intera organizzazione
short: Avvisi Dependabot per un’organizzazione
description: "Dove vedere gli avvisi Dependabot di tutti i repository di un’organizzazione GitHub: security overview, filtri, chi può vederli e l’API."
updated: 2026-12-08
order: 10
faqItems:
  - ["Chi può vedere gli avvisi Dependabot dell’intera organizzazione?", "Gli owner dell’organizzazione e i security manager vedono gli avvisi di tutti i repository. Gli altri membri li vedono solo per i repository in cui hanno accesso agli avvisi di sicurezza."]
  - ["Esiste un’API per gli avvisi Dependabot dell’organizzazione?", "Sì: <code>GET /orgs/{org}/dependabot/alerts</code>. Chi la chiama deve essere owner o security manager, e un token classico richiede lo scope <code>security_events</code>."]
  - ["Perché Whoships dice che alcuni avvisi non si sono potuti leggere?", "GitHub restituisce solo gli avvisi che l’account connesso può vedere, e solo dove Dependabot è attivo. Whoships elenca i repository che non ha potuto leggere nelle note della scheda Sicurezza."]
---
<p class="answer">Per vedere gli avvisi Dependabot di tutti i repository di un’organizzazione GitHub, apri la scheda <strong>Security</strong> dell’organizzazione: la security overview elenca gli avvisi di tutti i repository, con filtri per gravità, ecosistema, pacchetto e repository. Gli owner dell’organizzazione e i security manager vedono tutto. Per tenere in vista quelli critici senza aprire GitHub, il monitor Sicurezza di Whoships li mostra sulla scrivania del Mac.</p>

<p class="small">Dati su GitHub verificati in GitHub Docs l’8 dicembre 2026.</p>

## Dove trovarli su GitHub

1. Apri la tua organizzazione su github.com e fai clic sulla scheda **Security** (chiamata Security and quality sugli account più recenti).
2. Scegli **Dependabot** per elencare gli avvisi di tutti i repository.
3. Filtra, per esempio con `severity:critical,high is:open has:patch` per gli avvisi gravi che hanno già una correzione.

La sezione Insights ha anche una **Dependabot dashboard** con un imbuto di priorità degli avvisi, che di default restringe gli avvisi a quelli con una patch, gravità critica o alta e un punteggio EPSS dell’1% o più.

## Filtri utili

<div class="table">

| Filtro | Mostra |
|---|---|
| `severity:critical,high` | Quelli gravi |
| `has:patch` | Gli avvisi risolti da un aggiornamento di versione |
| `ecosystem:npm` | Un ecosistema di pacchetti |
| `repo:NAME` / `team:NAME` / `topic:NAME` | Un repository, un team o un topic |
| `scope:runtime` | Escluse le dipendenze di sviluppo |

</div>

## Chi vede cosa

- **Owner e security manager:** tutti i repository.
- **Membri:** solo i repository in cui possono vedere gli avvisi di sicurezza, di solito come admin di quei repository.

Le viste più dettagliate della security overview fanno parte dei prodotti di sicurezza a pagamento di GitHub per i piani Team ed Enterprise.

## Con l’API

`GET /orgs/{org}/dependabot/alerts` restituisce gli avvisi dell’organizzazione, filtrabili per `state`, `severity`, `ecosystem`, `package` e `scope`, fino a 100 per pagina. Chi la chiama deve essere owner o security manager; un token classico richiede `security_events`.

## Tieni gli avvisi critici sulla scrivania

Il [monitor Sicurezza](/it/watchers/security-alerts/) di Whoships si aggiorna ogni ora e mostra gli avvisi Dependabot, code scanning e secret scanning di gravità alta e critica, insieme alle lacune nella protezione dei branch, ai merge senza approvazione e ai nuovi collaboratori esterni. Legge ciò che il tuo account può vedere e segnala ciò che non ha potuto leggere. Vedi anche [verificare la protezione dei branch in un’organizzazione](/it/guides/audit-branch-protection-github-org/).
