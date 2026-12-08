---
title: "Ajouter des widgets GitHub au bureau du Mac"
h1: Ajouter des widgets GitHub sur le bureau de votre Mac
short: Ajouter des widgets GitHub sur Mac
description: "Pas à pas : vos pull requests, revues et CI GitHub sur le bureau du Mac en widgets, ce que chacun affiche, et trois dispositions selon votre rôle."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["GitHub a-t-il un widget pour Mac ?", "Non. L’app Mac de GitHub, GitHub Desktop, est un client Git sans widgets. Whoships ajoute des widgets Mac pour une organisation GitHub."]
  - ["Où puis-je placer les widgets ?", "Sur le bureau ou dans le Centre de notifications. Depuis macOS Sonoma, les widgets peuvent se poser directement sur le bureau."]
  - ["Pourquoi mes widgets sont-ils estompés ?", "macOS estompe les widgets du bureau quand une fenêtre d’app est au premier plan. Désactivez-le dans Réglages Système › Bureau et Dock › Estomper les widgets sur le bureau."]
---
<p class="answer">GitHub n’a pas de widgets pour le Mac, mais Whoships en ajoute. Installez Whoships, connectez-vous avec GitHub, puis cliquez sur le bureau en maintenant la touche Contrôle enfoncée, choisissez « Modifier les widgets », recherchez Whoships et faites glisser un widget sur le bureau. Chaque widget affiche un moniteur, comme les revues qui vous attendent ou la santé de la CI, et se met à jour tout seul.</p>

## Pas à pas

1. **Installez Whoships.** [Téléchargez-le](/download) (macOS 26 ou version ultérieure), ouvrez l’image disque et faites glisser Whoships dans Applications.
2. **Connectez-vous.** Ouvrez Whoships et cliquez sur **Se connecter avec GitHub**, ou choisissez **Essayer avec des données d’exemple** pour tout configurer d’abord avec une organisation fictive.
3. **Choisissez l’organisation** que vous voulez suivre.
4. **Ajoutez un widget.** Cliquez sur un espace vide du bureau en maintenant la touche Contrôle enfoncée et choisissez **Modifier les widgets**. Recherchez **Whoships** et faites glisser la taille voulue sur le bureau.
5. **Choisissez ce qu’il affiche.** Cliquez sur le widget en maintenant la touche Contrôle enfoncée et choisissez **Modifier “Whoships”**. Choisissez un moniteur, ou **Le plus urgent**, qui suit le moniteur dont l’élément est le plus grave.
6. **Gardez-le à jour.** Activez Réglages › Général › **Ouvrir à l’ouverture de session**. Les widgets se mettent à jour quand Whoships s’actualise.

## Quelle taille pour quel moniteur ?

<div class="table">

| Taille | Idéal pour |
|---|---|
| Petit | Un chiffre d’un coup d’œil : combien de PR vous attendent, taux de réussite de la CI |
| Moyen | Les premières lignes d’une liste, avec les chiffres clés |
| Grand | Une liste complète : jusqu’à six lignes avec les raisons et les pastilles |
| Très grand | Deux moniteurs côte à côte, comme Pour moi et Attention |

</div>

## Trois dispositions qui fonctionnent

**Pour un développeur.** Un grand widget [Pour moi](/fr/watchers/pull-requests-waiting-for-my-review/) et un widget moyen [J’attends](/fr/watchers/my-pull-requests-waiting-on-review/). Vous voyez les revues à faire et qui vous attendez sans changer d’app.

**Pour un lead d’équipe ou un staff engineer.** Un très grand widget avec Pour moi et [Attention](/fr/watchers/red-ci-force-pushes/), plus un widget moyen [Santé du flux](/fr/watchers/pull-request-cycle-time/). Vous couvrez votre propre file, tout ce qui brûle et les revues qui bloquent.

**Pour un CTO ou un engineering manager.** Des widgets moyens pour [Livraison (DORA)](/fr/watchers/dora-metrics/), [Sécurité](/fr/watchers/security-alerts/) et [Santé de la CI](/fr/watchers/github-actions-failures/), et un petit **Le plus urgent**. Ou passez-vous de widgets et activez le [tableau de bord de bureau](/fr/github-dashboard-mac/), qui affiche toutes les cartes à la fois derrière vos fenêtres.

## Utiliser un widget

- Cliquez sur une ligne pour ouvrir la pull request, l’exécution ou l’alerte sur GitHub.
- Le bouton rond en haut à droite fait passer le widget au moniteur suivant.
- La cloche reporte un élément d’un jour.

En savoir plus sur les [widgets GitHub pour Mac](/fr/github-widgets-mac/).
