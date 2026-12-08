---
title: "Whoships vs le tableau de bord et les notifications GitHub"
h1: Whoships vs le tableau de bord et les notifications de GitHub
short: Whoships vs les outils de GitHub
description: "Ce que font gratuitement le tableau de bord Pull requests, les notifications et GitHub Desktop, et ce que Whoships ajoute sur Mac pour une organisation."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub a-t-il un tableau de bord pour mes pull requests ?", "Oui. Le tableau de bord Pull requests sur github.com/pulls, disponible pour tous depuis juillet 2026, affiche les demandes de revue, vos PR à corriger et celles prêtes à être fusionnées."]
  - ["GitHub affiche-t-il les métriques DORA ?", "Pas sous forme de rapport intégré. GitHub dispose des données de base (déploiements, releases, merges), et des outils comme Whoships en tirent les quatre métriques DORA."]
  - ["GitHub Desktop affiche-t-il les pull requests ?", "GitHub Desktop liste les pull requests du dépôt ouvert et vous prévient quand des checks échouent sur votre branche. Il n’a ni widgets ni vue à l’échelle de l’organisation."]
---
<p class="answer">Les outils de GitHub couvrent déjà beaucoup de choses gratuitement : le tableau de bord Pull requests liste les revues qu’on vous demande, vos pull requests à corriger et celles prêtes à être fusionnées, et les notifications vous disent quand quelque chose se passe. Ce que GitHub n’offre pas, c’est une vue sur le bureau du Mac, une image de toute l’organisation, les raisons des échecs de CI d’un coup d’œil ou les métriques DORA. C’est ce manque que comble Whoships.</p>

<p class="small">Informations sur GitHub vérifiées dans GitHub Docs, le changelog de GitHub et l’App Store le 20 novembre 2026.</p>

## Ce que GitHub vous donne

- **Tableau de bord Pull requests** ([github.com/pulls](https://github.com/pulls)) : une boîte de réception avec les demandes de revue, les PR à corriger (par exemple des échecs de CI ou de nouveaux commentaires) et les PR prêtes à être fusionnées, avec des filtres comme Authored by me et Review requested. Sur le web uniquement, pour vos propres pull requests.
- **Notifications** : chaque demande de revue, mention et exécution en échec, filtrables par raison, dépôt et organisation, sur le web, par e-mail et dans GitHub Mobile.
- **GitHub Desktop** : un client Git gratuit pour macOS et Windows. Il liste les pull requests du dépôt ouvert et vous prévient quand des checks échouent sur votre branche.
- **Insights** : des graphiques par dépôt et des métriques d’utilisation et de performance d’Actions.

## Ce que Whoships ajoute

<div class="table">

| | GitHub (gratuit) | Whoships |
|---|---|---|
| Revues demandées à vous et à vos équipes | Oui, sur le web | Oui, widget et barre des menus, toutes les 3 minutes |
| Vos PR dont la CI a échoué | Oui | Oui, avec la raison (tests, lint, timeout, disque plein…) |
| Vit sur le bureau du Mac | Non | Widgets, barre des menus, tableau de bord plein bureau |
| CI au rouge sur main, force push, merges sans revue dans toute l’org | Pas de vue unique | [Attention](/fr/watchers/red-ci-force-pushes/) |
| Qui travaille sur quoi | Non | [Qui fait quoi](/fr/watchers/who-is-working-on-what/) |
| PR qui stagnent, goulots de revue, temps de cycle | Non | [Santé du flux](/fr/watchers/pull-request-cycle-time/) |
| Métriques DORA | Non | [Livraison (DORA)](/fr/watchers/dora-metrics/) |
| Alertes de sécurité dans toute l’org | Par dépôt, ou dans la security overview | [Sécurité](/fr/watchers/security-alerts/) dans une seule carte |
| Workflows instables et ralentis | Non | [Santé de la CI](/fr/watchers/github-actions-failures/) |
| Prix | Gratuit | 14 jours gratuits, puis €19.99 une fois |

</div>

## Quand GitHub seul suffit

Si vous avez surtout besoin de votre propre file de revues et que garder un onglet de navigateur ouvert vous convient, le tableau de bord Pull requests est excellent et gratuit. Ajoutez une recherche en favori comme `is:pr is:open review-requested:@me org:your-org` pour une organisation. Voir [comment voir toutes les PR qui attendent votre revue](/fr/guides/pull-requests-waiting-for-review-github/).

## Quand Whoships aide

Quand vous voulez tout cela **sans onglet de navigateur**, quand vous êtes responsable de **plus que vos propres pull requests**, ou quand vous voulez **la livraison, la sécurité et la santé de la CI** sans mettre en place une plateforme de métriques. Whoships lit les mêmes données GitHub avec votre propre connexion, depuis votre Mac, en lecture seule.
