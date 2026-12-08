---
title: "Voir les PR en attente de votre revue sur GitHub"
h1: Voir toutes les pull requests qui attendent votre revue dans une organisation
short: PR en attente de votre revue
description: "Quatre façons de trouver les pull requests GitHub qui attendent votre revue dans une org, demandes d’équipe comprises, de la recherche au widget Mac."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Comment trouver sur GitHub les pull requests où l’on me demande une revue ?", "Recherchez <code>is:pr is:open review-requested:@me</code>, ou ouvrez github.com/pulls/review-requested. Ajoutez <code>org:your-org</code> pour vous limiter à une organisation."]
  - ["review-requested:@me inclut-il les demandes adressées à mon équipe ?", "Oui. <code>review-requested:@me</code> inclut les demandes adressées aux équipes dont vous faites partie. Utilisez <code>user-review-requested:@me</code> pour les demandes qui vous sont adressées personnellement."]
  - ["Puis-je avoir ces demandes de revue sur le bureau de mon Mac ?", "Oui. Whoships les affiche dans son moniteur Pour moi, sous forme de widget de bureau, dans la barre des menus et sur un tableau de bord de bureau, actualisés toutes les 3 minutes."]
---
<p class="answer">Pour voir toutes les pull requests qui attendent votre revue dans une organisation GitHub, recherchez <code>is:pr is:open review-requested:@me org:your-org</code> sur GitHub. La liste inclut les demandes qui vous sont adressées et celles adressées à vos équipes. Pour garder cette liste sous les yeux sans onglet de navigateur, une app Mac comme Whoships l’affiche en widget de bureau et dans la barre des menus.</p>

## 1. Utiliser les filtres de recherche de GitHub

La recherche de pull requests de GitHub sait à qui une revue est demandée. Collez l’une de ces requêtes dans le champ de recherche en haut de github.com, en remplaçant `your-org` :

<div class="table">

| Ce que vous voulez | Recherche |
|---|---|
| Tout ce qui vous attend, vous ou vos équipes | `is:pr is:open review-requested:@me org:your-org` |
| Seulement les demandes qui vous sont adressées personnellement | `is:pr is:open user-review-requested:@me org:your-org` |
| Les demandes adressées à une équipe | `is:pr is:open team-review-requested:your-org/team-name` |
| Les PR que vous avez relues et qui ne sont pas encore approuvées | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

Ajoutez à vos favoris celle que vous utilisez le plus. La liste est exacte au moment où vous la chargez, mais elle ne se met pas à jour et ne vous prévient pas quand quelque chose de nouveau arrive.

## 2. Utiliser le tableau de bord Pull requests

Le [tableau de bord Pull requests](https://github.com/pulls) de GitHub, disponible pour tous depuis juillet 2026, propose une boîte de réception avec les demandes de revue, vos pull requests à corriger (CI en échec ou nouveaux commentaires, par exemple) et celles prêtes à être fusionnées, plus des filtres comme **Review requested**. Il couvre toutes les organisations dont vous faites partie, alors ajoutez un filtre `org:` si une seule vous intéresse. C’est la meilleure vue gratuite, à condition de le garder ouvert dans un onglet et de le recharger.

## 3. Compter sur les notifications

GitHub envoie une notification pour chaque demande de revue, et vous pouvez filtrer la boîte de réception avec `reason:review-requested`. Les notifications enregistrent qu’il s’est passé quelque chose, pas ce qui attend encore : une demande reste dans la boîte après le merge de la PR, et elle en sort quand vous la marquez comme traitée, même si la revue est toujours due. Elles fonctionnent bien comme alerte, moins bien comme liste de tâches.

## 4. Mettre la liste sur votre bureau

[Whoships](/fr/github-widgets-mac/) est une app Mac qui garde la liste sous vos yeux. Son [moniteur Pour moi](/fr/watchers/pull-requests-waiting-for-my-review/) affiche, pour l’organisation que vous choisissez :

- les pull requests où votre revue, ou celle de votre équipe, est demandée ;
- vos propres pull requests dont la CI a échoué, avec la raison (tests, lint, build, timeout, disque plein, etc.) ;
- vos pull requests avec des conflits de merge ou des modifications demandées, et celles prêtes à être fusionnées.

Il s’actualise toutes les 3 minutes et s’affiche en widget de bureau, en compteur dans la [barre des menus](/fr/github-menu-bar-app-mac/) et en carte sur le [tableau de bord de bureau](/fr/github-dashboard-mac/). Les éléments quittent la liste une fois traités, car Whoships lit l’état actuel sur GitHub plutôt qu’un fil d’événements. Il ne fait que lire : il n’approuve rien, ne commente pas et ne fusionne rien.

## Laquelle utiliser ?

<div class="table">

| | Filtre de recherche | Tableau de bord Pull requests | Notifications | Whoships |
|---|---|---|---|---|
| Demandes d’équipe | Oui | Oui | Oui | Oui |
| Une seule organisation | Avec `org:` | Avec un filtre | Avec un filtre | Oui |
| Se met à jour tout seul | Non | Non | Oui | Toutes les 3 minutes |
| Disparaît une fois traité | Oui | Oui | Non | Oui |
| Vos PR dont la CI a échoué | Non | Oui | En partie | Oui, avec la raison |
| Hors du navigateur | Non | Non | App mobile | Widget, barre des menus, bureau |
| Prix | Gratuit | Gratuit | Gratuit | 14 jours gratuits, puis €19.99 une fois |

</div>

Si vous regardez les revues deux fois par jour, une recherche en favori suffit. Si les revues occupent une grande partie de votre travail, comme pour un staff engineer ou un lead d’équipe, une liste qui reste à l’écran et se met à jour toute seule vous épargne les allers-retours.
