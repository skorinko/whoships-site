---
title: "Whoships vs Gitify : GitHub dans la barre des menus Mac"
h1: Whoships vs Gitify
short: Whoships vs Gitify
description: "Gitify : app gratuite de notifications GitHub pour la barre des menus, sur Mac, Windows et Linux. Whoships : PR, CI et métriques d’une org en widgets."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Que fait Gitify ?", "Gitify affiche vos notifications de GitHub, ainsi que de GitLab, Gitea, Forgejo, Codeberg et Bitbucket, dans la barre des menus ou la zone de notification, avec des notifications natives. Il est gratuit et open source."]
  - ["Whoships remplace-t-il les notifications GitHub ?", "Pas entièrement. Whoships montre l’état actuel de ce qui vous attend, pas chaque événement. Les mentions et les commentaires de discussions arrivent toujours sous forme de notifications GitHub."]
  - ["Lequel fonctionne sous Windows ?", "Gitify fonctionne sous macOS, Windows et Linux. Whoships est réservé au Mac."]
---
<p class="answer">Gitify et Whoships se placent tous deux dans la barre des menus du Mac, mais Gitify est un client de notifications et Whoships un tableau de bord d’organisation. Gitify affiche vos notifications GitHub non lues, gratuitement et sur toutes les plateformes de bureau. Whoships montre ce qui vous attend encore dans une organisation GitHub, plus la CI, le flux, DORA et la sécurité à l’échelle de l’organisation, dans des widgets et sur le bureau.</p>

<p class="small">Informations sur Gitify vérifiées sur gitify.io et son dépôt GitHub le 20 novembre 2026.</p>

## En un coup d’œil

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| Ce qu’il affiche | Vos notifications (événements) | L’état actuel : ce qui vous attend et la santé de l’organisation |
| Forges | GitHub (y compris Enterprise Server), GitLab, Gitea, Forgejo, Codeberg, Bitbucket | GitHub.com |
| Comptes | Plusieurs à la fois | Une organisation à la fois |
| Plateformes | macOS, Windows, Linux | Mac (macOS 26+) |
| Où il s’affiche | Barre des menus ou zone de notification, notifications système | Widgets, barre des menus, tableau de bord de bureau, notifications |
| Raison de l’échec de la CI | Non | Oui |
| Métriques et sécurité | Non | Santé du flux, DORA, santé de la CI, alertes de sécurité |
| Prix | Gratuit, open source (MIT) | 14 jours gratuits, puis €19.99 une fois |

</div>

## Notifications ou état

Une notification enregistre qu’il s’est passé quelque chose : une revue a été demandée, un check a échoué, quelqu’un a commenté. Elle reste jusqu’à ce que vous la marquiez comme traitée, que le travail soit terminé ou non. Whoships lit plutôt l’état actuel : une demande de revue quitte la liste quand vous avez relu, un check en échec la quitte quand la CI passe. Whoships est donc une liste de tâches, et Gitify une boîte de réception.

## Quand Gitify est le meilleur choix

- Vous voulez **toutes les notifications**, y compris les mentions, les commentaires d’issues et les discussions.
- Vous utilisez **GitLab, Bitbucket ou GitHub Enterprise Server**, plusieurs comptes, ou Windows et Linux.
- Vous voulez un outil **gratuit et open source**.

## Quand Whoships est le meilleur choix

- Vous voulez **ce qui attend encore**, pas un fil : les revues dues, vos PR bloquées par la CI avec la raison, les conflits, les PR prêtes à être fusionnées.
- Vous dirigez une équipe et voulez des **signaux à l’échelle de l’organisation** : `main` au rouge, force push, PR qui stagnent, [métriques DORA](/fr/watchers/dora-metrics/), [alertes de sécurité](/fr/watchers/security-alerts/), [workflows instables](/fr/watchers/github-actions-failures/).
- Vous voulez **des widgets et un tableau de bord de bureau**.

Beaucoup de gens utilisent les deux : Gitify pour les conversations, Whoships pour l’état. Voir aussi [Whoships vs Trailer](/fr/compare/whoships-vs-trailer/).
