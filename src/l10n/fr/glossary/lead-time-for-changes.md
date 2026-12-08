---
title: "Délai de livraison des changements : métrique DORA"
h1: Délai de livraison des changements (lead time for changes)
short: Délai de livraison des changements
description: "Le délai de livraison des changements va du commit à la production. Mesurer cette métrique DORA depuis GitHub, et la différence avec le temps de cycle."
updated: 2026-12-08
order: 2
faqItems:
  - ["Le délai de livraison est-il la même chose que le temps de cycle ?", "Non. Le temps de cycle d’une pull request s’arrête au merge. Le délai de livraison des changements va du premier commit jusqu’au déploiement du changement : il ajoute donc le temps avant l’ouverture de la pull request et l’attente du déploiement."]
  - ["Pourquoi le délai de livraison s’allonge-t-il quand le temps de cycle est court ?", "En général parce que les changements fusionnés attendent un train de release ou un déploiement manuel. Déployer plus souvent raccourcit le délai sans rien changer à la revue."]
  - ["DORA l’appelle-t-il toujours lead time for changes ?", "Le guide actuel de DORA l’appelle change lead time. C’est la même mesure."]
---
<p class="answer">Le délai de livraison des changements (lead time for changes) est le temps qu’il faut à un changement de code pour passer du commit à la production. C’est l’une des métriques DORA de débit, aussi appelée change lead time. Il couvre l’écriture, la revue, le merge et le déploiement : il montre donc tout le parcours, pas seulement la revue de code.</p>

## Comment est-il calculé ?

Pour chaque changement : **déployé en production − premier commit**, puis la médiane sur une période. Avec les données GitHub, un changement est généralement une pull request fusionnée :

1. Prenez le premier commit d’une pull request fusionnée dans la branche par défaut.
2. Trouvez le premier déploiement réussi au moment du merge ou après.
3. La différence est le délai de livraison de ce changement.

## Délai de livraison vs temps de cycle

<div class="table">

| | Début | Fin |
|---|---|---|
| [Temps de cycle d’une pull request](/fr/glossary/pull-request-cycle-time/) | Ouverture de la pull request | Merge |
| Délai de livraison des changements | Premier commit | En production |

</div>

Si le délai de livraison est bien plus long que le temps de cycle, le travail fusionné attend d’être livré.

## Comment Whoships le mesure-t-il ?

Le [moniteur Livraison (DORA)](/fr/watchers/dora-metrics/) prend le premier commit de chaque pull request fusionnée dans la branche par défaut et trouve le premier déploiement réussi au moment du merge ou après. Les déploiements en file d’attente, en attente ou échoués n’arrêtent pas le chronomètre. Il affiche la médiane par dépôt et pour l’organisation sur les 30 derniers jours.

Les niveaux de Whoships : **Élite** sous un jour, **Élevé** sous une semaine, **Moyen** sous 30 jours, **Faible** au-delà.

## Voir aussi

- [Fréquence de déploiement](/fr/glossary/deployment-frequency/)
- [Mesurer les métriques DORA depuis GitHub](/fr/guides/dora-metrics-github/)
