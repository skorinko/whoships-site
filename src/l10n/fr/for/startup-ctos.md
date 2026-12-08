---
title: "Whoships pour les CTO de startup : livrer sans plateforme"
h1: Whoships pour les CTO de startup
short: Pour les CTO de startup
description: "Comment les CTO de startup suivent avec Whoships la livraison, la sécurité, la CI et qui livre quoi dans leur org GitHub, sans plateforme de métriques."
updated: 2026-12-08
order: 3
faqItems:
  - ["Faut-il installer quelque chose dans nos dépôts ou notre CI ?", "Non. Whoships lit l’API GitHub avec votre propre connexion. Pas de GitHub App à installer, pas de webhook et aucune modification de pipeline."]
  - ["Chaque ingénieur a-t-il besoin d’une licence ?", "Seulement les personnes qui utilisent Whoships. Une licence est personnelle et couvre les Mac qu’utilise cette personne. Beaucoup d’équipes commencent par le CTO ou le tech lead."]
  - ["Whoships peut-il voir les alertes de sécurité ?", "Oui, si votre compte le peut : GitHub montre les alertes Dependabot, code scanning et secret scanning aux administrateurs et aux security managers, et seulement là où les fonctionnalités sont activées. Whoships indique ce qu’il n’a pas pu lire."]
---
<p class="answer">Un CTO de startup veut savoir si l’équipe livre, si quelque chose est cassé et s’il y a un problème de sécurité, sans payer une plateforme de métriques au siège ni en mettre une en place. Whoships montre les trois à partir de GitHub sur votre Mac : les métriques de livraison DORA, la CI au rouge et les push risqués, et les alertes Dependabot, code scanning et les failles de protection des branches, pour €19.99 une seule fois.</p>

## Les trois questions qu’un CTO se pose chaque jour

<div class="table">

| Question | Moniteur |
|---|---|
| Livrons-nous ? Déploiements par semaine, délai, échecs | [Livraison (DORA)](/fr/watchers/dora-metrics/) |
| Quelque chose est-il cassé ? `main` au rouge, force push, merges sans revue, hotfixes | [Attention](/fr/watchers/red-ci-force-pushes/) |
| Sommes-nous exposés ? Alertes critiques, `main` non protégée, nouveaux collaborateurs externes | [Sécurité](/fr/watchers/security-alerts/) |

</div>

Ajoutez [Santé de la CI](/fr/watchers/github-actions-failures/) si les minutes de CI ou les builds instables coûtent cher, et [Qui fait quoi](/fr/watchers/who-is-working-on-what/) si vous voulez voir ce que chacun livre sans demander.

## Pourquoi pas encore une plateforme de métriques ?

Des plateformes comme LinearB et Swarmia sont conçues pour de nombreuses équipes et pour le reporting à la direction. Elles sont facturées par développeur et par mois, et s’installent comme une GitHub App avec un accès à toute l’organisation. Pour une équipe de cinq à trente personnes, c’est souvent plus de process que nécessaire. Whoships ne demande aucune installation dans votre organisation, garde les données sur votre Mac et coûte €19.99 une seule fois par personne. Quand vous aurez grandi, la [comparaison avec les plateformes de métriques](/fr/compare/whoships-vs-engineering-metrics-platforms/) explique ce que vous y gagneriez.

## Mise en place

1. [Téléchargez Whoships](/download) et connectez-vous avec GitHub. Si votre organisation restreint les apps OAuth, en tant que propriétaire vous pouvez accorder l’accès à Whoships vous-même au moment de l’autoriser.
2. Choisissez l’organisation. En mode « Tous les dépôts », Whoships suit jusqu’à 100 dépôts et ignore ceux sans push depuis 60 jours.
3. Activez le [tableau de bord de bureau](/fr/github-dashboard-mac/) depuis la barre des menus, ou ajoutez un très grand widget avec Livraison et Sécurité.
4. Si votre branche ou votre environnement de production ne s’appelle pas `main` ou `production`, définissez-le dans Réglages › Règles pour que les métriques DORA comptent les bons déploiements. Voir [mesurer les métriques DORA depuis GitHub](/fr/guides/dora-metrics-github/).
