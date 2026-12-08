---
title: "Taux d’échec des changements : la métrique DORA expliquée"
h1: Taux d’échec des changements (change failure rate)
short: Taux d’échec des changements
description: "Le taux d’échec des changements est la part des déploiements qui exigent un correctif, un rollback ou un hotfix. Sa mesure depuis GitHub, et ses limites."
updated: 2026-12-08
order: 3
faqItems:
  - ["Qu’est-ce qui compte comme un changement échoué ?", "Un déploiement qui a nécessité une intervention immédiate, comme un rollback, un hotfix ou un patch. Un bug découvert des semaines plus tard n’est généralement pas compté."]
  - ["Comment GitHub peut-il savoir qu’un déploiement a échoué ?", "Par ce qui le suit. Un revert ou un hotfix fusionné peu après un déploiement, ou un déploiement que GitHub signale comme échoué, le marque. Cela ne voit pas les incidents corrigés hors de GitHub, comme un feature flag désactivé."]
  - ["Un taux d’échec des changements de 0 % est-il une bonne chose ?", "Sur une longue période, cela signifie généralement que les échecs ne sont ni détectés ni étiquetés. Vérifiez que les hotfixes et les reverts suivent les motifs que votre outil recherche."]
---
<p class="answer">Le taux d’échec des changements (change failure rate) est le pourcentage de déploiements en production qui nécessitent une intervention immédiate, comme un rollback ou un hotfix. C’est l’une des métriques DORA de stabilité de la livraison. Lisez-le avec la fréquence de déploiement : livrer plus souvent n’est un progrès que si les changements n’échouent pas plus souvent.</p>

## Comment est-il calculé ?

**Déploiements qui ont nécessité un correctif ÷ tous les déploiements**, sur une période.

GitHub ne connaît pas les incidents, mais il voit comment les équipes les corrigent. Un déploiement est compté comme échoué quand, peu de temps après :

- un revert est fusionné (une pull request dont le titre commence par « Revert ») ;
- un hotfix est fusionné (une branche `hotfix/*`, ou un label comme `hotfix`, `incident`, `sev1`, `sev2`) ;
- ou GitHub signale le déploiement lui-même comme échoué.

## Comment Whoships le mesure-t-il ?

Le [moniteur Livraison (DORA)](/fr/watchers/dora-metrics/) compte un déploiement comme échoué quand un hotfix ou un revert arrive dans les 24 heures qui suivent, ou quand le déploiement a échoué. Les motifs de branche, de label et de titre des hotfixes se trouvent dans Réglages › Règles, pour coller aux habitudes de votre équipe. Il affiche le taux sur les 30 derniers jours par dépôt et pour l’ensemble, et liste les déploiements échoués récents avec le temps qu’il a fallu pour les corriger.

Les niveaux de Whoships : **Élite** à 5 % ou moins, **Élevé** jusqu’à 10 %, **Moyen** jusqu’à 15 %, **Faible** au-delà.

## Les limites de l’estimation

Les rollbacks faits en redéployant un ancien build, les feature flags désactivés et les changements de configuration hors de GitHub n’apparaissent pas. Si vos incidents sont suivis ailleurs, une plateforme qui lit votre outil d’incidents le mesure plus précisément ; voir [Whoships vs plateformes de métriques d’ingénierie](/fr/compare/whoships-vs-engineering-metrics-platforms/).

## Voir aussi

- [Temps de rétablissement](/fr/glossary/time-to-restore/)
- [Fréquence de déploiement](/fr/glossary/deployment-frequency/)
