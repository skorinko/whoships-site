---
title: "Un rapport d’ingénierie hebdomadaire à partir de GitHub"
h1: Construire un rapport d’ingénierie hebdomadaire à partir de GitHub
short: Rapport hebdomadaire à partir de GitHub
description: "Que mettre dans un rapport d’ingénierie hebdomadaire, d’où vient chaque chiffre dans GitHub, et comment le rassembler en quelques minutes."
updated: 2026-12-08
order: 13
faqItems:
  - ["GitHub propose-t-il un résumé hebdomadaire pour une organisation ?", "Pas pour toute une organisation. Insights › Pulse de chaque dépôt affiche par défaut les sept derniers jours, et le tableau de bord Pull requests montre votre propre travail."]
  - ["Quels chiffres mettre dans un rapport hebdomadaire ?", "Quelques-uns qui montrent le flux et la stabilité : ce qui a été livré, les déploiements et les échecs, les pull requests bloquées en revue, la santé de la CI et les alertes de sécurité critiques ouvertes. Laissez de côté les chiffres par personne."]
  - ["Whoships peut-il envoyer le rapport pour moi ?", "Non. Whoships affiche les chiffres sur votre Mac ; vous copiez ce qui compte dans votre rapport. Il n’a pas de serveur et n’envoie rien."]
---
<p class="answer">Un rapport d’ingénierie hebdomadaire utile répond à quatre questions : ce qui a été livré, comment va la livraison, où le travail bloque, et ce qui est à risque. Tout peut venir de GitHub : pull requests fusionnées, déploiements, pull requests en attente de revue, résultats de la CI et alertes de sécurité. GitHub n’a pas de résumé hebdomadaire à l’échelle de l’organisation : il faut soit tout rassembler dépôt par dépôt, soit utiliser un outil qui l’a déjà.</p>

<p class="small">Informations sur GitHub vérifiées dans GitHub Docs le 8 décembre 2026.</p>

## Que mettre dedans

<div class="table">

| Section | Chiffres | Dans GitHub | Dans Whoships |
|---|---|---|---|
| Livré | Pull requests fusionnées notables | `is:pr is:merged org:your-org merged:>=DATE` | [Qui fait quoi](/fr/watchers/who-is-working-on-what/), [Dépôts actifs](/fr/watchers/active-repositories/) |
| Livraison | Déploiements, délai, échecs, temps de rétablissement | Page Deployments de chaque dépôt | [Livraison (DORA)](/fr/watchers/dora-metrics/) |
| Flux | PR stagnantes, délai avant première revue, temps de cycle | Filtres de recherche | [Santé du flux](/fr/watchers/pull-request-cycle-time/) |
| Stabilité | `main` au rouge, hotfixes, workflows instables | Onglet Actions de chaque dépôt | [Attention](/fr/watchers/red-ci-force-pushes/), [Santé de la CI](/fr/watchers/github-actions-failures/) |
| Risques | Alertes critiques, branches non protégées | Onglet Security de l’organisation | [Sécurité](/fr/watchers/security-alerts/) |

</div>

## Là où GitHub aide

- **Pulse** (Insights › Pulse d’un dépôt) résume les sept derniers jours : pull requests ouvertes et fusionnées, issues et commits. Un dépôt à la fois.
- Le **tableau de bord Pull requests** sur github.com/pulls couvre vos propres pull requests dans toutes vos organisations.
- La **recherche** avec le qualificateur `org:` couvre l’organisation, une question à la fois.

## Une routine de 15 minutes

1. Ouvrez le [tableau de bord de bureau](/fr/github-dashboard-mac/) le vendredi matin.
2. Copiez les chiffres de Livraison et leur tendance.
3. Notez les pull requests stagnantes et les goulots de revue de Santé du flux, avec une ligne sur ce que vous allez faire.
4. Listez les builds au rouge, les hotfixes et les workflows instables d’Attention et de Santé de la CI.
5. Ajoutez les alertes de sécurité critiques ouvertes et les failles de protection de branche.

## Parler de l’équipe

Rendez compte du flux et de la stabilité, pas des individus. Le nombre de pull requests par personne ne dit rien de la valeur et pousse les comportements dans le mauvais sens. [Personnes actives](/fr/watchers/team-activity/) dans Whoships sert à repérer les relecteurs surchargés, pas à faire des rapports. Plus de détails dans [Whoships pour les engineering managers](/fr/for/engineering-managers/).
