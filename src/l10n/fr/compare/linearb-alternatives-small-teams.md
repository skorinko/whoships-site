---
title: "Alternatives à LinearB pour petites équipes : DORA pas cher"
h1: Les alternatives à LinearB pour les petites équipes
short: Alternatives à LinearB
description: "LinearB commence à 50 utilisateurs. Des métriques DORA GitHub pour petites équipes : Swarmia gratuit, Apache DevLake, ou Whoships pour €19.99."
updated: 2026-12-08
order: 7
faqItems:
  - ["LinearB a-t-il une offre gratuite ?", "Pas sur sa page de tarifs au 8 décembre 2026 : les offres commencent à $29 par utilisateur et par mois, facturées annuellement, avec un minimum de 50 utilisateurs, après un essai gratuit de 45 jours."]
  - ["Four Keys de Google est-il encore une option ?", "Google a archivé le projet Four Keys en janvier 2024 et indique qu’il n’est plus maintenu. Apache DevLake est l’option open source activement développée."]
  - ["Quel est le moyen le moins cher d’obtenir des métriques DORA depuis GitHub ?", "Pour une petite équipe : l’offre gratuite de Swarmia sous 10 développeurs, Apache DevLake auto-hébergé, ou Whoships à €19.99 une fois par personne. Chacun fait un compromis différent entre fonctionnalités, mise en place et coût."]
---
<p class="answer">Les offres de LinearB commencent à 50 utilisateurs, ce qui l’exclut pour beaucoup de petites équipes. Des alternatives qui fournissent tout de même les métriques DORA depuis GitHub : Swarmia, gratuit pour les entreprises de moins de 10 développeurs ; Apache DevLake, open source et auto-hébergé ; et Whoships, une app Mac qui calcule les quatre métriques DORA à partir de GitHub sur votre propre Mac, pour €19.99 une seule fois.</p>

<p class="small">Prix et fonctionnalités vérifiés sur le site de chaque éditeur le 8 décembre 2026. Les prix changent ; vérifiez avant d’acheter.</p>

## En un coup d’œil

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| Type | Plateforme cloud | Plateforme cloud | Auto-hébergé, open source | App Mac |
| Prix d’entrée | $29/utilisateur/mois, annuel, 50 utilisateurs minimum | Gratuit sous 10 développeurs ; puis $45/développeur/mois, annuel | Gratuit (votre hébergement) | €19.99 une fois par personne |
| Métriques DORA | Oui | Oui | Oui | Oui |
| Mise en place | GitHub App installée par un propriétaire ou un administrateur de l’org | GitHub App installée par un propriétaire de l’org | Docker Compose ou Helm, plus les connexions | Connexion en votre nom |
| Rapports d’équipe et historique | Oui | Oui | Tableaux de bord (Grafana) | Non, une vue personnelle |
| Données | Cloud de l’éditeur | Cloud de l’éditeur | Vos serveurs | Votre Mac |
| Vue du travail quotidien | Non | Intégration Slack | Non | Widgets : revues, CI au rouge, alertes |

</div>

## Swarmia

Gratuit pour les entreprises de moins de 10 développeurs, avec les fonctionnalités de Standard sauf les intégrations RH et l’IA ; les métriques DORA sont incluses. Au-delà, $45 par développeur et par mois, facturé annuellement. Un bon choix si vous voulez une vraie plateforme et êtes assez petits pour l’offre gratuite, ou prêts à payer par siège en grandissant.

## Apache DevLake

Un projet open source de la fondation Apache qui calcule la fréquence de déploiement, le délai de livraison, le taux d’échec des changements et le temps de rétablissement à partir de GitHub et d’autres outils, avec des tableaux de bord Grafana. Vous l’exécutez vous-même avec Docker Compose ou Helm et configurez les connexions. Un bon choix si quelqu’un peut l’héberger et le maintenir. (L’ancien projet Four Keys de Google a été archivé en janvier 2024.)

## Whoships

Une app Mac qui lit GitHub avec votre propre connexion et affiche les [métriques DORA](/fr/watchers/dora-metrics/) par dépôt et pour l’ensemble, à côté de ce que vous consultez chaque jour : les [revues qui vous attendent](/fr/watchers/pull-requests-waiting-for-my-review/), la [CI au rouge sur main](/fr/watchers/red-ci-force-pushes/), les [pull requests stagnantes](/fr/watchers/pull-request-cycle-time/) et les [alertes de sécurité](/fr/watchers/security-alerts/). Rien à installer dans votre organisation, pas de serveur, €19.99 une seule fois.

## Quand LinearB reste le meilleur choix

Si vous avez 50 ingénieurs ou plus, ou avez besoin de rapports par équipe pour la direction, d’automatisation des workflows, ou de GitLab, Bitbucket et Azure DevOps en plus de GitHub, LinearB (ou les offres payantes de Swarmia) fait bien plus qu’un outil personnel. Voir [Whoships vs plateformes de métriques d’ingénierie](/fr/compare/whoships-vs-engineering-metrics-platforms/).

## Comment Whoships mesure DORA

Les déploiements viennent des GitHub Deployments vers la production, sinon des releases, sinon des merges vers une branche de production ; un déploiement compte comme échoué quand un hotfix ou un revert suit dans les 24 heures. Détails dans [mesurer les métriques DORA depuis GitHub](/fr/guides/dora-metrics-github/).
