---
title: "Mesurer les métriques DORA depuis GitHub, sans plateforme"
h1: Mesurer les métriques DORA depuis GitHub sans plateforme de métriques
short: Métriques DORA depuis GitHub
description: "Mesurer fréquence de déploiement, délai, taux d’échec des changements et temps de rétablissement avec les seules données GitHub, et leurs limites."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub affiche-t-il les métriques DORA tout seul ?", "Pas sous forme de rapport prêt à l’emploi pour les quatre métriques DORA. Les données sont là (Deployments, releases, pull requests et merges), donc des outils et des scripts peuvent les calculer."]
  - ["Qu’est-ce qui compte comme un déploiement si nous n’utilisons pas les GitHub Deployments ?", "Une release, ou un merge dans une branche de production comme main. Whoships utilise les Deployments quand un dépôt en a, sinon les releases, sinon les merges."]
  - ["Comment les données GitHub révèlent-elles qu’un déploiement a échoué ?", "Par la correction qui le suit. Whoships compte un déploiement comme échoué quand un hotfix ou un revert arrive dans les 24 heures, et mesure le temps de rétablissement jusqu’à la livraison de ce correctif."]
  - ["Ces chiffres permettent-ils de comparer des équipes ?", "Non. Les métriques DORA servent à une équipe pour suivre sa propre tendance. Les dépôts se déploient de façons différentes, donc comparer des équipes avec ces chiffres est trompeur."]
---
<p class="answer">Vous pouvez mesurer les quatre métriques DORA avec GitHub seul. Les déploiements viennent des GitHub Deployments, des releases ou des merges vers une branche de production. Le délai court du premier commit d’une pull request jusqu’au déploiement qui l’a livrée, et un hotfix ou un revert peu après un déploiement le marque comme échoué. Whoships fait ce calcul sur votre Mac pour toute une organisation, sans serveur ni modification de pipeline.</p>

## Les quatre métriques DORA

DORA (DevOps Research and Assessment) décrit la livraison logicielle avec quatre mesures :

<div class="table">

| Métrique | Question | À partir des données GitHub |
|---|---|---|
| Fréquence de déploiement | À quelle fréquence livrons-nous en production ? | Compter les déploiements en production par semaine |
| Délai de livraison des changements | Combien de temps du commit à la production ? | Premier commit d’une PR fusionnée → le déploiement qui l’a incluse |
| Taux d’échec des changements | À quelle fréquence un déploiement nécessite-t-il un correctif ? | Déploiements suivis d’un hotfix ou d’un revert ÷ tous les déploiements |
| Temps de rétablissement | Combien de temps avant qu’un déploiement échoué soit corrigé ? | Déploiement échoué → le déploiement du correctif |

</div>

Les rapports DORA récents appellent cette dernière « failed deployment recovery time ». Elle mesure la même chose.

## Étape 1 : définir ce qu’est un déploiement

C’est la décision la plus importante. Chaque dépôt correspond généralement à l’un de ces trois cas :

1. **GitHub Deployments.** Si vos workflows créent des déploiements vers un environnement nommé `production` (GitHub Actions le fait quand un job définit `environment: production`), ce sont vos déploiements. C’est la source la plus précise.
2. **Releases.** Si vous livrez en publiant une release GitHub, chaque release est un déploiement.
3. **Merges vers une branche de production.** Avec un déploiement continu depuis `main`, chaque merge dans `main` est un déploiement.

Whoships cherche chaque source dans cet ordre, dépôt par dépôt, et le [moniteur Livraison](/fr/watchers/dora-metrics/) indique celle qu’il a utilisée. Les noms des branches de production (`main`, `master`, `production`, `prod`, `release/*`) et des environnements (`production`, `prod`, `live`) se modifient dans Réglages › Règles.

## Étape 2 : définir ce qu’est un échec

GitHub ne connaît pas les incidents, mais il voit comment les équipes les corrigent. Un déploiement peut raisonnablement être considéré comme un « échec » quand, dans la journée, l’équipe livre :

- un revert (une PR dont le titre commence par « Revert ») ;
- une branche de hotfix, comme `hotfix/*` ;
- une PR avec le label `hotfix`, `incident`, `sev1` ou `sev2`.

Whoships utilise par défaut une fenêtre de 24 heures et ces motifs. Si votre équipe signale les incidents autrement, modifiez les motifs pour que le taux d’échec des changements ait un sens.

## Étape 3 : lire la tendance, pas le niveau

Chaque métrique se range dans un niveau de performance DORA, de Faible à Élite. Les niveaux donnent un repère approximatif, mais c’est la tendance qui est parlante : un délai qui passe d’un jour à quatre, ou des échecs qui augmentent après un gros refactoring. Whoships affiche chaque métrique avec son évolution par rapport à la période précédente, par dépôt et pour l’organisation.

## Les limites des métriques DORA tirées de GitHub seul

- **Les incidents qui ne sont pas des changements de code.** Un retour arrière en redéployant un ancien build, un feature flag désactivé ou un changement de configuration hors de GitHub n’apparaîtront pas comme des échecs.
- **Les monorepos avec de nombreux services.** Les merges dans `main` comptent comme un seul flux de déploiements, sauf si chaque service se déploie vers son propre environnement GitHub.
- **Les déploiements manuels.** Si des personnes déploient depuis leur portable, GitHub ne le voit jamais. Créer un GitHub Deployment depuis votre script de déploiement règle ce problème.

Si vous avez besoin des données d’incidents de PagerDuty ou Jira, ou de chiffres par équipe pour de nombreuses équipes, une plateforme dédiée le fait mieux. Consultez [Whoships vs plateformes de métriques d’ingénierie](/fr/compare/whoships-vs-engineering-metrics-platforms/).

## Essayez sur votre organisation

[Téléchargez Whoships](/download), choisissez **Essayer avec des données d’exemple** pour voir la carte Livraison avec une organisation fictive, puis connectez-vous avec GitHub. Suivre votre propre organisation est gratuit pendant 14 jours.
