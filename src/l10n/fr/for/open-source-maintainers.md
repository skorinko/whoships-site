---
title: "Whoships pour les mainteneurs open source sur GitHub"
h1: Whoships pour les mainteneurs open source
short: Pour les mainteneurs open source
description: "Comment les mainteneurs open source utilisent Whoships : demandes de revue, PR de contributeurs sans revue, CI au rouge et alertes Dependabot."
updated: 2026-12-08
order: 4
faqItems:
  - ["Whoships fonctionne-t-il avec les dépôts personnels ?", "Non. Il suit une organisation. Si votre projet est sous votre compte personnel, il faudrait le déplacer dans une organisation pour que Whoships le voie."]
  - ["Peut-il suivre plusieurs organisations open source ?", "Une à la fois. Vous pouvez changer d’organisation dans les Réglages, ce qui efface les données et relance une actualisation."]
  - ["Whoships affiche-t-il les issues ?", "Pas sous forme de liste. Whoships se concentre sur les pull requests, les revues, la CI, la livraison et la sécurité. Les clés de ticket des noms de branche et des titres de PR apparaissent dans Qui fait quoi."]
---
<p class="answer">Les mainteneurs d’un projet open source sur GitHub jonglent avec les demandes de revue, les pull requests de contributeurs qui attendent des jours un premier regard, et une CI qui casse sur <code>main</code>. Si le projet est dans une organisation GitHub, Whoships affiche tout cela sur votre Mac : les revues qu’on vous demande, les pull requests sans revue après un jour, la CI au rouge, les workflows instables et les alertes Dependabot.</p>

## Ce qui compte pour un mainteneur

<div class="table">

| Question | Moniteur |
|---|---|
| Quelles pull requests m’a-t-on demandé de relire ? | [Pour moi](/fr/watchers/pull-requests-waiting-for-my-review/) |
| Quelles PR de contributeurs sont sans revue depuis un jour, ou stagnent ? | [Santé du flux](/fr/watchers/pull-request-cycle-time/) |
| `main` est-elle au rouge, ou quelqu’un y a-t-il poussé directement ? | [Attention](/fr/watchers/red-ci-force-pushes/) |
| Quels workflows échouent au hasard ? | [Santé de la CI](/fr/watchers/github-actions-failures/) |
| Quelles dépendances ont des vulnérabilités connues ? | [Sécurité](/fr/watchers/security-alerts/) |

</div>

## Des premières revues rapides

La première pull request d’un contributeur, c’est là qu’un projet gagne ou perd des gens. Santé du flux signale chaque pull request sans revue un jour après son ouverture, et les pull requests sans mise à jour depuis 3 jours, pour que rien ne passe à la trappe. Les seuils se modifient dans Réglages › Règles. Voir [trouver les pull requests stagnantes](/fr/guides/find-stale-pull-requests-github/).

## Projets très actifs et limite de l’API

Whoships s’actualise dans la limite de 5 000 points d’API GitHub par heure, en en utilisant environ 400 pour une organisation type. En mode « Tous les dépôts », il s’arrête à 100 dépôts et ignore ceux sans push depuis 60 jours. Pour une grande organisation, choisissez les dépôts que vous maintenez dans Réglages › Dépôts.

## Ce que Whoships ne fait pas

Il lit ; il ne commente jamais, n’ajoute pas de label, n’approuve rien et ne fusionne rien. Il montre les pull requests et la CI plutôt que le tri des issues, et ne distingue pas encore les nouveaux contributeurs. Pour être notifié de chaque commentaire et mention, un client de notifications comme [Gitify](/fr/compare/whoships-vs-gitify/) fonctionne bien en complément de Whoships.

[Téléchargez Whoships](/download) et essayez-le d’abord avec des données d’exemple.
