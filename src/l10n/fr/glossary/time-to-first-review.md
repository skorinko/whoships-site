---
title: "Délai avant la première revue : la métrique de PR expliquée"
h1: Délai avant la première revue (time to first review)
short: Délai avant la première revue
description: "Le délai avant la première revue : combien de temps une pull request attend qu’une autre personne que l’auteur la relise. Le mesurer, le réduire."
updated: 2026-12-08
order: 6
faqItems:
  - ["Les commentaires comptent-ils comme une première revue ?", "Dans Whoships, une revue soumise sur GitHub compte : approbation, demande de modifications ou commentaire en tant que revue. Les commentaires ordinaires de la conversation ne comptent pas."]
  - ["Et les revues faites par des bots ?", "Whoships compte toute revue soumise par un autre compte que celui de l’auteur : un bot de revue qui soumet des revues compte donc comme première revue. Si votre équipe en utilise un, lisez le chiffre en gardant cela en tête."]
  - ["Comment réduire le délai avant la première revue ?", "Sollicitez un relecteur précis plutôt qu’une équipe seulement, gardez des pull requests petites, répartissez la charge de revue, et rendez visibles les pull requests en attente, par exemple dans un widget de bureau."]
---
<p class="answer">Le délai avant la première revue (time to first review) est le temps qu’une pull request attend après son ouverture, jusqu’à ce qu’une autre personne que son auteur la relise. C’est la partie du temps de cycle qui s’allonge le plus souvent sans qu’on le remarque, car l’auteur est bloqué alors que personne ne se sent responsable. Prenez la médiane des pull requests récentes comme mesure d’équipe.</p>

## Comment est-il calculé ?

Pour chaque pull request : **première revue par une autre personne que l’auteur − date d’ouverture**, puis la médiane sur une période. Les pull requests qui n’ont encore reçu aucune revue se suivent mieux sous forme de liste que de chiffre : ce sont celles qui attendent en ce moment.

## Pourquoi c’est important

Une pull request qui attend sa première revue bloque son auteur, qui commence autre chose et perd le contexte. Les longs délais avant la première revue font aussi grossir les pull requests, car on regroupe les changements pour ne pas attendre deux fois.

## Comment Whoships le mesure-t-il ?

Le [moniteur Santé du flux](/fr/watchers/pull-request-cycle-time/) affiche le délai médian avant la première revue pour les pull requests ouvertes ces 14 derniers jours dans les dépôts suivis, et liste celles qui demandent de l’attention maintenant :

- les pull requests sans revue un jour après leur ouverture ;
- les relecteurs avec trois demandes de revue en attente ou plus, le goulot habituel.

La personne qui attend voit son côté dans [J’attends](/fr/watchers/my-pull-requests-waiting-on-review/), avec qui elle attend et depuis combien de temps.

## Voir aussi

- [Temps de cycle d’une pull request](/fr/glossary/pull-request-cycle-time/)
- [Repérer les goulots de revue de code](/fr/guides/code-review-bottlenecks-github/)
- [Voir toutes les pull requests qui attendent votre revue](/fr/guides/pull-requests-waiting-for-review-github/)
