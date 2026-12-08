---
title: "Temps de cycle d’une pull request : définition | Whoships"
h1: Temps de cycle d’une pull request (cycle time)
short: Temps de cycle d’une pull request
description: "Le temps de cycle d’une pull request va de son ouverture à son merge. Son calcul, ce qu’est une bonne valeur, et comment le mesurer depuis GitHub."
updated: 2026-12-08
order: 5
faqItems:
  - ["Le temps de cycle d’une PR est-il la même chose que le délai de livraison des changements ?", "Non. Le temps de cycle s’arrête au merge. Le délai de livraison des changements, une métrique DORA, va du premier commit jusqu’à la mise en production du changement : il inclut donc aussi le temps avant la pull request et le temps de déploiement."]
  - ["Pourquoi la médiane plutôt que la moyenne ?", "Une seule pull request restée ouverte des semaines fait fortement grimper une moyenne. La médiane montre ce que vit une pull request typique."]
  - ["Faut-il compter les brouillons ?", "En général, pas tant qu’ils sont en brouillon. Whoships mesure les pull requests fusionnées à partir de leur ouverture ; beaucoup d’équipes préfèrent lancer le chronomètre quand un brouillon est marqué prêt pour la revue."]
---
<p class="answer">Le temps de cycle (cycle time) d’une pull request est le temps entre son ouverture et son merge. Il montre à quelle vitesse le code passe la revue ; comme métrique d’équipe, utilisez la médiane des pull requests récemment fusionnées, pour qu’une pull request oubliée ne la fausse pas. Un temps de cycle qui augmente signifie généralement que les revues deviennent le goulot d’étranglement.</p>

## Comment est-il calculé ?

Pour chaque pull request fusionnée : **date de merge − date d’ouverture**. Puis on prend la médiane sur une période, par exemple les deux dernières semaines.

Certaines équipes le découpent en étapes pour voir où passe le temps :

<div class="table">

| Étape | De | À |
|---|---|---|
| Délai avant la première revue | Ouverture | Première revue par une autre personne que l’auteur |
| Temps de revue | Première revue | Approbation |
| Temps de merge | Approbation | Merge |

</div>

## Qu’est-ce qu’un bon temps de cycle ?

Il n’existe pas de chiffre universel ; cela dépend de la taille de l’équipe, des fuseaux horaires et de la taille des pull requests. Beaucoup d’équipes visent à fusionner la plupart des pull requests en un ou deux jours. La tendance compte plus que la valeur : si la médiane ne cesse de monter, regardez d’abord le [délai avant la première revue](/fr/glossary/time-to-first-review/) et la taille des pull requests.

## Comment Whoships le mesure-t-il ?

Le [moniteur Santé du flux](/fr/watchers/pull-request-cycle-time/) de Whoships affiche le temps de cycle médian des pull requests fusionnées ces 14 derniers jours dans les dépôts suivis, avec le délai médian avant la première revue, la part des pull requests qui ont reçu une revue, et les pull requests bloquées en ce moment : [stagnantes](/fr/glossary/stale-pull-request/), sans revue après un jour, ou de plus de 1 000 lignes modifiées. Le calcul se fait sur votre Mac à partir de l’API GitHub.

## Voir aussi

- [Délai de livraison des changements](/fr/glossary/lead-time-for-changes/)
- [Les goulots de revue de code](/fr/guides/code-review-bottlenecks-github/)
