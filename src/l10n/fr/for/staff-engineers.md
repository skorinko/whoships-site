---
title: "Whoships pour les staff engineers : revues et CI au rouge"
h1: Whoships pour les staff engineers
short: Pour les staff engineers
description: "Comment les staff engineers utilisent Whoships : revues qui vous attendent, CI au rouge sur main, force push et PR bloquées, sur le bureau du Mac."
updated: 2026-12-08
order: 1
faqItems:
  - ["Whoships est-il utile si je ne manage personne ?", "Oui. L’essentiel de ce que surveille un staff engineer, ce ne sont pas des personnes mais du code qui avance : les revues qui vous attendent, vos propres pull requests, la CI au rouge sur main et les pull requests bloquées en revue. C’est le rôle de Pour moi, Attention et Santé du flux."]
  - ["Puis-je ne suivre que les dépôts dont je suis responsable ?", "Oui. Réglages › Dépôts permet de choisir les dépôts que Whoships suit. Les moniteurs à l’échelle de l’organisation ne regardent alors que ceux-là."]
  - ["Vais-je être notifié de tout ?", "Non. Par défaut, les notifications concernent les nouveaux éléments à partir du niveau avertissement, et vous pouvez relever ou abaisser ce niveau. La première actualisation après le lancement ne renvoie pas les anciennes alertes."]
---
<p class="answer">Les staff engineers relisent plus de code qu’ils n’en écrivent, et ils sont les premiers à remarquer quand <code>main</code> passe au rouge ou qu’un changement risqué arrive. Whoships garde ces signaux sur le bureau de votre Mac : chaque revue demandée à vous ou à vos équipes, vos propres pull requests et la raison de l’échec de leur CI, et les alertes à l’échelle de l’organisation comme la CI au rouge, les force push et les merges qui ont sauté la revue.</p>

## Qu’est-ce qu’un staff engineer a besoin de voir ?

<div class="table">

| Question | Moniteur | Actualisation |
|---|---|---|
| Quelles revues m’attendent ? | [Pour moi](/fr/watchers/pull-requests-waiting-for-my-review/) | 3 minutes |
| Lesquelles de mes PR sont bloquées, et par qui ? | [J’attends](/fr/watchers/my-pull-requests-waiting-on-review/) | 3 minutes |
| Quelque chose brûle-t-il ? `main` au rouge, force push, merges sans revue | [Attention](/fr/watchers/red-ci-force-pushes/) | 15 minutes |
| Quelles pull requests sont bloquées, et qui est le goulot ? | [Santé du flux](/fr/watchers/pull-request-cycle-time/) | 15 minutes |
| Quels workflows sont instables ou ralentissent ? | [Santé de la CI](/fr/watchers/github-actions-failures/) | 60 minutes |

</div>

## Une disposition de bureau qui fonctionne

- Un **très grand widget** avec Pour moi et Attention côte à côte : votre file à gauche, ce qui brûle dans l’organisation à droite.
- Un widget **Santé du flux moyen** en dessous, pour les pull requests stagnantes et les goulots de revue.
- Le compteur de la **barre des menus** pour quand le bureau est couvert de fenêtres. Son popover affiche Pour moi, J’attends et Attention.

Si vous préférez une seule vue, activez plutôt le [tableau de bord de bureau](/fr/github-dashboard-mac/) : chaque moniteur sous forme de carte derrière vos fenêtres, les plus urgents en premier.

## Pourquoi la raison de l’échec de la CI compte

Quand les checks de votre pull request échouent, Whoships indique pourquoi, en le déduisant de l’étape en échec et de la fin du log du job : tests, lint, vérification des types, build, timeout, disque plein, mémoire saturée, réseau, accès refusé et plus encore. Vous savez d’un coup d’œil si c’est votre code ou le runner, sans ouvrir le log. Plus de détails dans [pourquoi mon exécution GitHub Actions a-t-elle échoué ?](/fr/guides/why-github-actions-failed/)

## Le configurer en cinq minutes

1. [Téléchargez Whoships](/download) et cliquez sur **Essayer avec des données d’exemple** pour voir tous les moniteurs avec une organisation fictive.
2. Connectez-vous avec GitHub et choisissez l’organisation. Si elle restreint les apps OAuth, un propriétaire approuve Whoships une fois ; voir [faire approuver une app OAuth par une organisation](/fr/guides/github-org-approve-oauth-app/).
3. Dans Réglages › Dépôts, choisissez les dépôts qui vous intéressent.
4. Ajoutez les widgets ([comment ajouter des widgets GitHub](/fr/guides/add-github-widgets-mac/)) et activez Réglages › Général › Ouvrir à l’ouverture de session.

Suivre votre propre organisation est gratuit pendant 14 jours, puis coûte €19.99 une seule fois.
