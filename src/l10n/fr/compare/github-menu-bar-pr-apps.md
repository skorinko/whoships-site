---
title: "Apps de pull requests GitHub pour la barre des menus Mac"
h1: Les apps de pull requests GitHub pour la barre des menus comparées
short: Apps de PR GitHub pour la barre des menus
description: "PullBar Pro, GitBar, Git Glance, PRs MenuBar, PullRequestMenu et Whoships comparés : ce qu’ils listent, GitHub Enterprise, comptes, confidentialité, prix."
updated: 2026-12-08
order: 6
faqItems:
  - ["Quelle app de barre des menus prend en charge GitHub Enterprise ?", "PullBar Pro et PullRequestMenu indiquent fonctionner avec GitHub Enterprise. Whoships fonctionne avec les organisations sur github.com, y compris Enterprise Cloud, mais pas avec Enterprise Server."]
  - ["Lesquelles fonctionnent aussi avec GitLab ?", "GitBar (GitHub, GitLab, Azure DevOps), Git Glance (GitHub et GitLab) et PRs MenuBar (GitHub, GitLab, Gitea et Forgejo)."]
  - ["L’une d’elles a-t-elle des widgets de bureau ?", "Aucune des fiches ne mentionne de widgets. Whoships a des widgets de bureau de petit à très grand et un tableau de bord plein bureau."]
---
<p class="answer">Plusieurs apps Mac pour la barre des menus listent vos pull requests GitHub : PullBar Pro, GitBar, Git Glance, PRs MenuBar et PullRequestMenu, la plupart gratuites. Elles se concentrent sur votre propre file : les pull requests qui attendent votre revue et celles que vous avez ouvertes. Whoships a aussi un compteur dans la barre des menus, mais suit toute une organisation et ajoute des widgets, les raisons des échecs de CI et des métriques à l’échelle de l’équipe.</p>

<p class="small">Informations vérifiées sur la fiche Mac App Store de chaque app le 8 décembre 2026. Les versions et les prix changent ; consultez les fiches.</p>

## En un coup d’œil

<div class="table">

| App | Ce qu’elle liste | Forges | GitHub Enterprise | Prix | Étiquette de confidentialité |
|---|---|---|---|---|---|
| PullBar Pro | Vos PR par onglets : revue demandée, assignées, créées, mentionnées, relues | GitHub | Oui | Gratuite, $3.99 pour débloquer les onglets | Données non collectées |
| GitBar | PR avec un onglet Needs You, report, merge en un clic | GitHub, GitLab, Azure DevOps | Non précisé | Gratuite | Données non liées à vous |
| Git Glance | PR qui attendent votre revue et PR que vous avez créées, colorées selon leur âge | GitHub, GitLab | Non précisé | Gratuite | Données non collectées |
| PRs MenuBar | Nombre de PR qui attendent votre revue | GitHub, GitLab, Gitea, Forgejo | Non précisé | Gratuite | Données non collectées |
| PullRequestMenu | Nombre de vos PR, avec des liens | GitHub | Oui | Gratuite | Données non collectées |
| Whoships | Ce qui vous attend, ce que vous attendez, Attention dans toute l’org | GitHub.com | Enterprise Cloud, pas Server | 14 jours gratuits, puis €19.99 une fois | Statistiques d’utilisation anonymes facultatives |

</div>

## Ce que les apps gratuites font bien

- **Une file personnelle et légère.** Un clic affiche les pull requests qui vous attendent.
- **Plusieurs forges et comptes.** GitBar et PRs MenuBar couvrent GitLab et d’autres, avec plusieurs comptes.
- **GitHub Enterprise Server.** PullBar Pro et PullRequestMenu fonctionnent avec les installations Enterprise.
- **Fusionner depuis la barre des menus.** GitBar peut fusionner en un clic.

## Ce que Whoships ajoute

- **Pourquoi la CI a échoué** sur vos pull requests, d’après l’étape en échec et le log du job, pas seulement une croix rouge.
- **Les demandes de revue d’équipe** à côté des demandes personnelles, dans [Pour moi](/fr/watchers/pull-requests-waiting-for-my-review/).
- **L’état de l’organisation :** [CI au rouge sur main et force push](/fr/watchers/red-ci-force-pushes/), [pull requests stagnantes et goulots](/fr/watchers/pull-request-cycle-time/), [métriques DORA](/fr/watchers/dora-metrics/), [alertes de sécurité](/fr/watchers/security-alerts/) et [santé de la CI](/fr/watchers/github-actions-failures/).
- **Des widgets et un tableau de bord de bureau,** pas seulement un menu.

Whoships est en lecture seule : pas de merge ni de commentaire depuis l’app.

## Laquelle choisir

Si vous voulez une liste gratuite de vos propres pull requests, n’importe laquelle de ces apps est un bon début ; choisissez selon la forge et la prise en charge d’Enterprise. Si vous êtes responsable de plus que votre propre file, Whoships couvre ce qu’elles ne couvrent pas. Voir aussi [Whoships vs Trailer](/fr/compare/whoships-vs-trailer/) et [Whoships vs Gitify](/fr/compare/whoships-vs-gitify/).
