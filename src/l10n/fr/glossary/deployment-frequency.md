---
title: "Fréquence de déploiement : la métrique DORA expliquée"
h1: Fréquence de déploiement (deployment frequency)
short: Fréquence de déploiement
description: "La fréquence de déploiement, métrique DORA, mesure à quel rythme une équipe livre en production. Son calcul depuis GitHub, et ce que dit la tendance."
updated: 2026-12-08
order: 1
faqItems:
  - ["Qu’est-ce qui compte comme un déploiement ?", "Un changement qui arrive en production. Avec les données GitHub, c’est un déploiement vers un environnement de production, une release publiée ou un merge dans une branche de production, selon la façon dont le dépôt livre."]
  - ["Déployer plus souvent est-il toujours mieux ?", "Des déploiements plus fréquents et plus petits signifient généralement moins de risque par déploiement et un retour plus rapide. C’est un signal sur la taille des lots et la santé du pipeline, pas un objectif à manipuler."]
  - ["Par dépôt ou par équipe ?", "Les deux sont utiles. Par dépôt, on voit quels services livrent rarement ; le total de l’organisation montre le rythme global."]
---
<p class="answer">La fréquence de déploiement (deployment frequency) indique à quel rythme une équipe déploie en production, mesurée sur une période, par exemple en déploiements par semaine. C’est l’une des métriques DORA de débit de la livraison logicielle. Les équipes qui déploient souvent livrent généralement des changements plus petits, plus faciles à relire, à tester et à annuler.</p>

## Comment est-elle calculée ?

**Nombre de déploiements en production ÷ durée de la période.** Le guide de DORA permet aussi de la mesurer comme le temps entre deux déploiements.

Le plus difficile est de décider ce qu’est un déploiement. Avec les données GitHub :

<div class="table">

| Comment le dépôt livre | Ce qu’il faut compter |
|---|---|
| Déploie depuis GitHub Actions avec `environment: production` | Les déploiements vers cet environnement |
| Publie des releases GitHub | Les releases |
| Déploiement continu depuis `main` | Les merges dans la branche de production |

</div>

## Comment Whoships la mesure-t-il ?

Le [moniteur Livraison (DORA)](/fr/watchers/dora-metrics/) examine chaque dépôt dans cet ordre, Deployments d’abord, et indique la source utilisée. Il compte les déploiements des 30 derniers jours, par dépôt et pour l’organisation, avec l’évolution par rapport à la période précédente. Les noms des branches et des environnements de production se trouvent dans Réglages › Règles. Pas à pas dans [mesurer les métriques DORA depuis GitHub](/fr/guides/dora-metrics-github/).

Whoships attribue un niveau au résultat : **Élite** à 7 déploiements ou plus par semaine, **Élevé** à 1 ou plus, **Moyen** à au moins un toutes les quatre semaines, **Faible** en dessous. Prenez le niveau comme un repère approximatif et la tendance comme le vrai signal.

## Voir aussi

- [Délai de livraison des changements](/fr/glossary/lead-time-for-changes/)
- [Suivre les déploiements avec les GitHub Deployments](/fr/guides/github-deployments-production/)
