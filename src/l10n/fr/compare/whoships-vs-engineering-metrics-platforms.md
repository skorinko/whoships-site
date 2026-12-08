---
title: "Whoships vs LinearB et Swarmia pour les métriques DORA"
h1: Whoships vs plateformes de métriques d’ingénierie
short: Whoships vs LinearB et Swarmia
description: "LinearB et Swarmia sont des plateformes cloud de métriques DORA et d’ingénierie, facturées par développeur. Quand les choisir, et quand Whoships suffit."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Combien coûtent LinearB et Swarmia ?", "Au 20 novembre 2026, LinearB affichait $29 par utilisateur et par mois (annuel, 50 utilisateurs minimum) avec un essai de 45 jours et sans offre gratuite. Swarmia était gratuit jusqu’à 9 développeurs, puis à partir de $45 par développeur et par mois, facturé annuellement."]
  - ["Faut-il un administrateur de l’organisation ?", "Oui. Les deux s’installent comme une GitHub App sur l’organisation, ce qui nécessite des droits de propriétaire ou d’administrateur. Whoships se connecte en votre nom et nécessite au plus qu’un propriétaire approuve son app OAuth."]
  - ["Whoships peut-il remplacer une plateforme de métriques dans une grande entreprise ?", "En général, non. Whoships est une vue personnelle d’une organisation sur Mac. Les grandes entreprises qui remontent des métriques par équipe à la direction ont besoin d’une plateforme."]
---
<p class="answer">LinearB et Swarmia sont des plateformes cloud qui mesurent les métriques DORA et d’autres métriques d’ingénierie pour des entreprises entières, avec des rapports par équipe, des benchmarks et des intégrations, facturées par développeur et par mois. Whoships est une app Mac qui calcule les quatre métriques DORA, la santé du flux et la santé de la CI pour une organisation GitHub, sur votre propre Mac, pour €19.99 une seule fois. Pour une petite équipe ou un lead seul, Whoships suffit souvent ; pour des rapports sur de nombreuses équipes, une plateforme est le meilleur choix.</p>

<p class="small">Informations sur LinearB et Swarmia vérifiées sur leurs pages de tarifs et leur documentation le 20 novembre 2026. Les prix changent ; consultez leurs sites.</p>

## En un coup d’œil

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| Type | Plateforme cloud | Plateforme cloud | App Mac, sans serveur |
| Métriques DORA | Fréquence de déploiement, temps de cycle, taux d’échec des changements, MTTR | Fréquence de déploiement, change lead time, time to deploy, taux d’échec des changements, MTTR | Fréquence de déploiement, délai de livraison, taux d’échec des changements, temps de rétablissement |
| Prix | $29 par utilisateur et par mois, annuel, 50 utilisateurs minimum ; Enterprise $59 | Gratuit jusqu’à 9 développeurs ; Standard $45, Enterprise $55 par développeur et par mois, annuel | €19.99 une fois par personne, après 14 jours gratuits |
| Installation | GitHub App installée par un propriétaire ou un administrateur de l’org | GitHub App installée avec des droits d’administrateur | Connexion en votre nom ; un propriétaire devra peut-être approuver l’app OAuth |
| Où vont vos données | Leur cloud | Leur cloud | Elles restent sur votre Mac |
| Rapports d’équipe, benchmarks, enquêtes | Oui | Oui | Non |
| Données de tickets et d’incidents | Jira et autres intégrations | Intégrations et API | Non (GitHub uniquement) |
| Sur votre bureau | Non (web) | Non (web, Slack) | Widgets, barre des menus, tableau de bord |
| Revues qui vous attendent, raisons des échecs de CI | Non | Non | Oui |

</div>

## Quand une plateforme est le meilleur choix

- Vous avez besoin de **métriques par équipe** pour de nombreuses équipes, partagées avec la direction, avec historique et benchmarks.
- Vous voulez que les échecs et les rétablissements soient mesurés à partir des **incidents** (PagerDuty, Jira) plutôt que déduits des hotfixes et des reverts.
- Vous utilisez **GitLab, Bitbucket ou Azure DevOps** en plus de GitHub, ou GitHub Enterprise Server.
- Vous voulez de l’**automatisation des workflows, des enquêtes auprès des développeurs** ou des rapports sur les investissements.

## Quand Whoships suffit

- Vous êtes **lead d’équipe, staff engineer ou CTO d’une petite entreprise** et voulez voir les tendances de livraison vous-même, pas en rendre compte.
- Vous ne pouvez pas ou ne voulez pas **installer une GitHub App** avec un accès à toute l’organisation, ni envoyer les métadonnées de votre code vers un autre cloud.
- Vous voulez les chiffres **à côté de votre travail quotidien** : les mêmes widgets affichent les revues qui vous attendent, la CI au rouge sur `main` et les workflows en échec.

## Comment Whoships mesure DORA

Les déploiements viennent des GitHub Deployments vers un environnement de production, sinon des releases, sinon des merges vers une branche de production. Un déploiement compte comme échoué quand un hotfix ou un revert arrive dans les 24 heures. Plus de détails dans le [moniteur Livraison (DORA)](/fr/watchers/dora-metrics/) et le guide des [métriques DORA depuis GitHub](/fr/guides/dora-metrics-github/).
