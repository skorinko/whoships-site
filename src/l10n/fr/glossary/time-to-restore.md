---
title: "Temps de rétablissement (time to restore) : métrique DORA"
h1: Temps de rétablissement (time to restore)
short: Temps de rétablissement
description: "Le temps de rétablissement (failed deployment recovery time chez DORA) : la durée de reprise après un déploiement échoué. Le mesurer depuis GitHub."
updated: 2026-12-08
order: 4
faqItems:
  - ["Le temps de rétablissement est-il la même chose que le MTTR ?", "Presque. DORA l’appelait autrefois time to restore service (souvent écrit MTTR). Depuis 2023, il mesure spécifiquement la reprise après un déploiement échoué, sous le nom de failed deployment recovery time, et exclut les pannes non causées par un changement."]
  - ["Pourquoi la médiane ?", "Un seul long incident peut dominer une moyenne. La médiane montre la durée d’une reprise typique."]
  - ["Comment le raccourcir ?", "Rendez les rollbacks et les hotfixes rapides : petits déploiements, chemin rapide vers la production pour les correctifs, et feature flags pour désactiver un changement sans déployer."]
---
<p class="answer">Le temps de rétablissement (time to restore) est le temps nécessaire pour se remettre d’un déploiement échoué, jusqu’à ce que les utilisateurs disposent à nouveau d’un logiciel qui fonctionne. DORA l’appelle désormais failed deployment recovery time et ne compte que les échecs causés par un changement, pas les pannes sans rapport. C’est le pendant du délai de livraison côté stabilité : à quelle vitesse vous pouvez corriger, pas seulement livrer.</p>

## Comment est-il calculé ?

Pour chaque déploiement échoué : **moment où le correctif arrive en production − moment du déploiement échoué**, puis la médiane sur une période.

Avec les données GitHub, le correctif est généralement :

- le hotfix ou le revert qui a suivi le déploiement échoué, ou
- le déploiement réussi suivant.

## Comment Whoships le mesure-t-il ?

Le [moniteur Livraison (DORA)](/fr/watchers/dora-metrics/) marque un déploiement comme échoué quand un hotfix ou un revert arrive dans les 24 heures, ou quand le déploiement a échoué, et mesure le temps jusqu’à ce correctif ou jusqu’au déploiement réussi suivant. Les déploiements échoués récents apparaissent dans la liste avec une pastille « Rétabli en ». La médiane couvre les 30 derniers jours.

Les niveaux de Whoships : **Élite** sous une heure, **Élevé** sous un jour, **Moyen** sous une semaine, **Faible** au-delà.

## Voir aussi

- [Taux d’échec des changements](/fr/glossary/change-failure-rate/)
- [Mesurer les métriques DORA depuis GitHub](/fr/guides/dora-metrics-github/)
