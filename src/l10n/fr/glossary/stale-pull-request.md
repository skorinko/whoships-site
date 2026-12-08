---
title: "Qu’est-ce qu’une pull request stagnante ? | Whoships"
h1: Pull request stagnante
short: Pull request stagnante
description: "Une pull request stagnante est une PR ouverte que personne n’a mise à jour depuis un moment. Quand elle stagne, pourquoi c’est grave, comment la trouver."
updated: 2026-12-08
order: 8
faqItems:
  - ["Au bout de combien de jours une pull request stagne-t-elle ?", "Il n’y a pas de norme. Whoships utilise par défaut 3 jours sans mise à jour et passe au niveau avertissement après 9 jours ; vous pouvez le modifier dans Réglages › Règles. Les bots qui ferment les pull requests stagnantes utilisent souvent 30 à 60 jours."]
  - ["Un brouillon compte-t-il comme stagnant ?", "Whoships suit les brouillons à part : un brouillon de plus de 7 jours est listé comme brouillon qui vieillit plutôt que comme pull request stagnante."]
  - ["Une pull request stagnante est-elle toujours un problème ?", "Pas toujours. Certaines attendent volontairement une release ou une décision. Mais chacune est soit un travail qui bloque quelqu’un, soit un travail qui devrait être fermé."]
---
<p class="answer">Une pull request stagnante (stale pull request) est une pull request ouverte que personne n’a mise à jour depuis un moment : ni nouveaux commits, ni revues, ni commentaires. Elle attend généralement un relecteur ou son auteur, ou elle a été oubliée. Les pull requests stagnantes cachent du travail terminé qui n’est pas livré, et accumulent les conflits de merge à mesure qu’elles attendent.</p>

## Quand une pull request stagne-t-elle ?

Les équipes choisissent un seuil adapté à leur rythme. Dans Whoships, une pull request ouverte qui n’est pas un brouillon **stagne après 3 jours sans mise à jour**, et passe au niveau avertissement après 9 jours. Les brouillons sont suivis à part, comme brouillons qui vieillissent, après 7 jours. Les deux seuils se trouvent dans Réglages › Règles.

## Pourquoi les pull requests stagnantes comptent

- **Des personnes bloquées.** L’auteur est passé à autre chose et devra faire l’effort de se replonger dans le contexte.
- **Des conflits de merge.** Plus une branche attend, plus `main` s’en éloigne.
- **Du travail en cours caché.** Beaucoup de pull requests ouvertes donnent l’impression que l’équipe est plus occupée qu’elle ne l’est, et ralentissent tout.

## Comment les trouver

Sur GitHub, recherchez `is:pr is:open org:your-org updated:<DATE sort:updated-asc`. Le [moniteur Santé du flux](/fr/watchers/pull-request-cycle-time/) de Whoships garde la liste sur le bureau de votre Mac, avec les pull requests sans revue après un jour et les pull requests trop volumineuses. Pas à pas dans [trouver les pull requests stagnantes](/fr/guides/find-stale-pull-requests-github/).

## Voir aussi

- [Délai avant la première revue](/fr/glossary/time-to-first-review/)
- [Temps de cycle d’une pull request](/fr/glossary/pull-request-cycle-time/)
