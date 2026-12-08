---
title: "Whoships pour les engineering managers : l’équipe en bref"
h1: Whoships pour les engineering managers
short: Pour les engineering managers
description: "Comment les engineering managers utilisent Whoships : qui fait quoi, goulots de revue, temps de cycle et livraison DORA, depuis GitHub, sur le Mac."
updated: 2026-12-08
order: 2
faqItems:
  - ["Whoships est-il un outil de suivi de la productivité des développeurs ?", "Non. Il montre les mêmes branches, pull requests et exécutions que tout membre de l’organisation voit sur GitHub. Personnes actives compte l’activité, pas la performance, et Whoships ne garde aucun historique des individus."]
  - ["Puis-je partager les chiffres avec mon équipe ?", "Whoships est une vue personnelle sur votre Mac. Beaucoup de managers affichent le tableau de bord de bureau à l’écran pendant un daily ou une rétro plutôt que d’envoyer un rapport."]
  - ["Se connecte-t-il à Jira ou Linear ?", "Non. Qui fait quoi trouve les clés de ticket comme ENG-123 dans les noms de branche et les titres de pull request : elles apparaissent donc sans connecter l’un ou l’autre outil."]
---
<p class="answer">Un engineering manager doit savoir où le travail bloque et comment évolue la livraison, sans réclamer de points d’avancement ni ouvrir une plateforme de métriques. Whoships le montre à partir de GitHub sur votre Mac : qui travaille sur quoi, quelles pull requests attendent une revue et de qui, le temps de cycle et les quatre métriques DORA, actualisés en arrière-plan.</p>

## Qu’est-ce qu’un engineering manager a besoin de voir ?

<div class="table">

| Question | Moniteur | Actualisation |
|---|---|---|
| Sur quoi chacun travaille-t-il en ce moment ? | [Qui fait quoi](/fr/watchers/who-is-working-on-what/) | 15 minutes |
| Où la revue bloque-t-elle, et qui a trop de demandes ? | [Santé du flux](/fr/watchers/pull-request-cycle-time/) | 15 minutes |
| À quelle vitesse et avec quelle sûreté livrons-nous ? | [Livraison (DORA)](/fr/watchers/dora-metrics/) | 60 minutes |
| Quelque chose brûle-t-il en ce moment ? | [Attention](/fr/watchers/red-ci-force-pushes/) | 15 minutes |
| Qui porte les revues cette semaine ? | [Personnes actives](/fr/watchers/team-activity/) | 15 minutes |

</div>

## L’utiliser dans vos rituels

- **Avant le daily :** Qui fait quoi liste les branches, la pull request ouverte, les clés de ticket de chaque personne et ce qu’elle a livré ces 48 dernières heures. Le daily peut alors porter sur les blocages. Voir [animer le daily depuis votre tableau de bord de bureau](/fr/guides/standup-from-github-dashboard/).
- **En one-on-one :** Santé du flux montre les pull requests qui ont attendu le plus longtemps et les relecteurs avec trois demandes en attente ou plus. C’est un meilleur point de départ que « comment ça va ? ».
- **Chaque mois :** Livraison montre la fréquence de déploiement, le délai de livraison, le taux d’échec des changements et le temps de rétablissement, chacun avec sa tendance. Plus de détails dans [mesurer les métriques DORA depuis GitHub](/fr/guides/dora-metrics-github/).

## Ce que Whoships ne fait pas, volontairement

Il ne classe pas les développeurs, ne compte pas les heures et ne garde aucun historique des individus. Personnes actives est présenté comme de l’activité, car le nombre de pull requests ne dit rien de la valeur du travail. Servez-vous-en pour repérer les relecteurs surchargés et les personnes qui ne donnent plus de nouvelles, puis parlez-leur.

## Whoships ou une plateforme de métriques ?

Si vous avez besoin de chiffres par équipe pour de nombreuses équipes, remontés à la direction avec historique et benchmarks, une plateforme comme LinearB ou Swarmia est le meilleur outil. Si vous dirigez une ou quelques équipes et voulez les signaux à côté de votre travail quotidien, Whoships suffit, pour €19.99 une seule fois. Voir [Whoships vs plateformes de métriques d’ingénierie](/fr/compare/whoships-vs-engineering-metrics-platforms/).

[Téléchargez Whoships](/download) et essayez-le avec des données d’exemple, sans compte.
