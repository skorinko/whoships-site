---
title: "Whoships vs Trailer : pull requests GitHub sur Mac"
h1: Whoships vs Trailer
short: Whoships vs Trailer
description: "Trailer : app gratuite et open source pour vos PR et issues GitHub dans la barre des menus. Whoships suit toute une org : widgets, raisons de CI, DORA."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Trailer est-il gratuit ?", "Oui. Trailer est gratuit et open source sous licence MIT. Son app macOS se télécharge sur son site et se met à jour toute seule."]
  - ["Trailer a-t-il des widgets Mac ?", "La documentation de Trailer ne mentionne pas de widgets macOS ; il vit dans la barre des menus. Son app iOS, Pocket Trailer, a une vue Aujourd’hui et des complications Apple Watch."]
  - ["Puis-je utiliser Trailer et Whoships ensemble ?", "Oui. Ils lisent GitHub indépendamment. Certains utilisent Trailer pour des notifications détaillées par PR et Whoships pour la vue d’ensemble de l’organisation sur le bureau."]
---
<p class="answer">Trailer et Whoships apportent tous deux les pull requests GitHub dans la barre des menus du Mac, mais ils répondent à des questions différentes. Trailer est un client gratuit et open source pour les pull requests et issues qui vous concernent, sur tous vos dépôts, avec des notifications sur les commentaires et les changements d’état. Whoships suit une organisation dans son ensemble, dans des widgets et sur le bureau, et ajoute les raisons des échecs de CI, la santé du flux, les métriques DORA et les alertes de sécurité.</p>

<p class="small">Informations sur Trailer vérifiées sur son site, son dépôt GitHub et sa page App Store le 20 novembre 2026.</p>

## En un coup d’œil

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| Ce qu’il suit | Vos PR et issues : mine, participated, mentioned, merged, closed | Une organisation : ce qui vous attend, ce que vous attendez, et la santé de toute l’org |
| Où il s’affiche | Barre des menus ; apps iPhone, iPad et Watch | Widgets de bureau, barre des menus, tableau de bord plein bureau |
| Widgets macOS | Non mentionnés | De petit à très grand |
| CI | État par PR | État plus la raison de l’échec d’un check |
| Vue de toute l’organisation | Non | Attention, Qui fait quoi, Dépôts actifs et Personnes actives |
| Métriques | Aucune | Santé du flux, DORA, santé de la CI |
| Alertes de sécurité | Non | Dependabot, code scanning et secret scanning, protection des branches |
| GitHub Enterprise | GitHub Enterprise pris en charge | github.com (y compris Enterprise Cloud) ; pas Enterprise Server |
| Connexion | Jeton d’accès personnel | Connexion GitHub ou jeton d’accès personnel |
| Prix | Gratuit, open source (MIT) | 14 jours gratuits, puis €19.99 une fois |

</div>

## Quand Trailer est le meilleur choix

- Vous voulez des **notifications détaillées par pull request** : nouveaux commentaires, revues, merges et changements d’état, avec des sections que vous pouvez mettre en sourdine ou reporter.
- Vous travaillez sur **de nombreuses organisations ou GitHub Enterprise Server**.
- Vous voulez un outil **gratuit et open source**, ou vous en avez besoin sur iPhone et Apple Watch.

## Quand Whoships est le meilleur choix

- Vous dirigez une équipe et voulez **l’organisation d’un coup d’œil** : CI au rouge sur `main`, force push, pull requests qui stagnent, goulots de revue, qui travaille sur quoi.
- Vous voulez savoir **pourquoi la CI a échoué** sans ouvrir le log : Whoships lit l’étape en échec et la fin du log du job, et affiche « Tests en échec », « Timeout » ou « Disque plein ».
- Vous voulez **les métriques DORA, les alertes de sécurité et la santé de la CI** sans plateforme de métriques séparée.
- Vous préférez **des widgets et un tableau de bord de bureau** à un menu.

## Essayez les deux

Les deux lisent GitHub avec votre propre connexion et gardent les données sur votre Mac. Whoships a un [mode données d’exemple](/fr/github-dashboard-mac/) qui ne demande aucun compte, pour comparer sans vous connecter. Voir aussi [Whoships vs Gitify](/fr/compare/whoships-vs-gitify/) et le comparatif des [meilleures apps GitHub pour Mac](/fr/guides/best-github-apps-mac/).
