---
title: "OAuth-App in der GitHub-Organisation genehmigen lassen"
h1: So genehmigt deine GitHub-Organisation eine OAuth-App
short: OAuth-App genehmigen lassen
description: "Warum eine OAuth-App keine privaten Repos deiner GitHub-Org sieht, wie du die Genehmigung anfragst, wie ein Owner sie erteilt und was die App liest."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Warum sieht eine OAuth-App die privaten Repositorys meiner Organisation nicht?", "Die Organisation hat Zugriffsbeschränkungen für OAuth-Apps eingeschaltet. Bis ein Owner die App genehmigt, sieht sie nur öffentliche Daten, und GitHub meldet keinen Fehler."]
  - ["Wer kann eine OAuth-App für eine Organisation genehmigen?", "Die Owner der Organisation. Mitglieder können die Genehmigung anfragen, und Owner bekommen eine Benachrichtigung."]
  - ["Braucht ein Personal Access Token dieselbe Genehmigung?", "Nein. Beschränkungen für OAuth-Apps gelten nicht für Personal Access Tokens. Nutzt die Organisation SAML Single Sign-on, muss ein klassisches Token trotzdem für SSO autorisiert werden."]
  - ["Kann Whoships etwas in meiner Organisation ändern?", "Nein. Whoships liest nur. Der Scope repo, den es anfragt, ist bei OAuth der einzige Weg von GitHub, Lesezugriff auf private Repositorys zu gewähren, aber Whoships schreibt nie."]
---
<p class="answer">Wenn eine App, bei der du dich mit GitHub angemeldet hast, nichts aus den privaten Repositorys deiner Organisation zeigt, hat die Organisation Zugriffsbeschränkungen für OAuth-Apps eingeschaltet. Ein Mitglied fragt den Zugriff für die App an, und ein Owner der Organisation genehmigt ihn unter Organization settings › Third-party access › OAuth app policy. Bis dahin versteckt GitHub private Daten stillschweigend vor der App, statt einen Fehler zu zeigen.</p>

## Warum die App nichts sieht

Organisationen können einschränken, welche OAuth-Apps ihre privaten Daten lesen. Mit eingeschalteter Beschränkung kann dich eine autorisierte App zwar anmelden, aber GitHub beantwortet ihre Anfragen so, als gäbe es die privaten Repositorys der Organisation nicht. Die App bekommt leere Listen, keinen Fehler. Deshalb zeigt ein schlecht gebautes Dashboard „alles ruhig“, obwohl es in Wahrheit nichts sehen kann.

Whoships prüft das, bevor es mit dem Beobachten beginnt. Blockiert die Organisation den Zugriff, durch die Genehmigung von OAuth-Apps, SAML Single Sign-on oder eine IP-Allowlist, pausiert es, sagt in den Widgets und in der Menüleiste warum und zeigt keine leeren Ergebnisse.

## So fragst du die Genehmigung an (Mitglieder)

1. Öffne die Autorisierung der App auf GitHub: **Settings › Applications › Authorized OAuth Apps**, und klicke dann auf die App. (In Whoships bringt dich **Whoships auf GitHub öffnen** auf dem Warte-Bildschirm dorthin.)
2. Klicke unter **Organization access** neben deiner Organisation auf **Request access**.
3. Erkläre einem Owner, warum. **Nachricht für einen Owner kopieren** in Whoships kopiert eine kurze Notiz mit dem direkten Link zur Genehmigungsseite.

## So genehmigst du sie (Owner)

1. Öffne die Organisation auf GitHub und geh zu **Settings**.
2. Klicke unter **Third-party Access** auf **OAuth app policy**.
3. Such die App in der Liste der Anfragen und klicke auf **Review**, dann auf **Grant access**.

Die Genehmigung gilt für alle in der Organisation, die sich bei dieser App anmelden. Owner können sie jederzeit auf derselben Seite ablehnen oder widerrufen.

## Was Whoships anfragt

Whoships meldet sich über den Device Flow von GitHub an und fragt drei Scopes an:

- `repo`: Pull Requests, Reviews, Checks, Workflow-Läufe, Branches und Sicherheitswarnungen in privaten Repositorys lesen. GitHub hat für OAuth-Apps keine reine Lese-Variante dieses Scopes.
- `read:org`: die Organisation, ihre Mitglieder und Teams lesen.
- `read:user`: dein eigenes Profil lesen, um zu wissen, welche Reviews und Pull Requests deine sind.

Whoships liest nur. Es kommentiert nie, genehmigt, mergt und pusht nichts und ändert keine Einstellungen, und was es liest, bleibt auf deinem Mac: Es gibt keinen Whoships-Server.

## Die Alternative: ein Personal Access Token

Wenn eine Genehmigung zu lange dauern würde, kann Whoships ein klassisches Personal Access Token mit denselben Scopes `repo`, `read:org` und `read:user` nutzen. Beschränkungen für OAuth-Apps gelten nicht für Tokens. Nutzt deine Organisation SAML Single Sign-on, klicke auf GitHub neben dem Token auf **Configure SSO** und autorisiere die Organisation.

Whoships prüft den Zugriff alle zwei Minuten erneut und legt von selbst los, mit einer Mitteilung, sobald die Organisation es hereinlässt. Mehr im [Support](/de/support/).
