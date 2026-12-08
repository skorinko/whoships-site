---
title: "Animer le daily depuis un tableau de bord GitHub"
h1: Animer le daily depuis votre tableau de bord GitHub
short: Le daily depuis un tableau de bord GitHub
description: "Des dailies plus courts avec les données GitHub : sur quoi chacun travaille, ce qui est livré, ce qui bloque en revue et ce qui brûle."
updated: 2026-12-08
order: 7
faqItems:
  - ["Un daily peut-il être entièrement asynchrone avec les données GitHub ?", "En partie. Les branches, les pull requests et les merges montrent sur quoi les gens travaillent et ce qui a été livré. Ils ne montrent ni les projets, ni les inquiétudes, ni le travail hors de GitHub : gardez un court point écrit ou oral pour cela."]
  - ["D’où viennent les clés de ticket ?", "Whoships trouve les clés comme ENG-123 dans les noms de branche et les titres de pull request, avec le motif défini dans Réglages › Règles : les clés Jira et Linear apparaissent donc sans connecter l’un ou l’autre outil."]
  - ["Faut-il afficher le tableau de bord sur un écran partagé ?", "Cela marche bien en réunion : activez le tableau de bord de bureau sur le Mac qui partage son écran. La ligne de chaque personne contient les mêmes informations que tout membre de l’organisation voit sur GitHub."]
---
<p class="answer">L’essentiel de ce que couvre un daily se trouve déjà dans GitHub : sur quoi chacun travaille, ce qu’il a livré la veille, et quelles pull requests attendent une revue. Regardez-le avant la réunion, ou partagez-le à l’écran, et le daily peut porter sur les blocages plutôt que sur l’état d’avancement. Whoships rassemble tout cela sur le bureau de votre Mac, en une seule vue.</p>

## Ce que GitHub sait déjà d’hier et d’aujourd’hui

<div class="table">

| Question du daily | Où c’est sur GitHub | Dans Whoships |
|---|---|---|
| Qu’as-tu fait hier ? | Pull requests fusionnées et push | [Qui fait quoi](/fr/watchers/who-is-working-on-what/) : livré ces 48 dernières heures |
| Que fais-tu aujourd’hui ? | Branches poussées cette semaine, pull requests ouvertes | Qui fait quoi : branches, PR ouverte, clés de ticket |
| Qu’est-ce qui te bloque ? | Pull requests en attente de revue ou de CI | [Santé du flux](/fr/watchers/pull-request-cycle-time/) et le [J’attends](/fr/watchers/my-pull-requests-waiting-on-review/) de chacun |
| Quelque chose est-il cassé ? | CI au rouge sur `main`, hotfixes | [Attention](/fr/watchers/red-ci-force-pushes/) |

</div>

## Un daily de dix minutes en trois étapes

1. **Deux minutes avant, regardez le tableau de bord.** Activez le [tableau de bord de bureau](/fr/github-dashboard-mac/) depuis la barre des menus. Qui fait quoi liste les branches, la pull request ouverte et les clés de ticket de chaque personne, et ce qu’elle a fusionné ces 48 dernières heures.
2. **Commencez par ce qui brûle.** Si Attention affiche une CI au rouge sur `main` ou un hotfix, c’est le premier sujet.
3. **Puis faites le tour, uniquement pour les blocages.** Santé du flux liste les pull requests sans revue après un jour, les pull requests stagnantes et les relecteurs avec trois demandes en attente ou plus. Posez des questions là-dessus, et laissez chacun ajouter ce que GitHub ne peut pas montrer.

## Sans Whoships

Vous pouvez obtenir l’essentiel directement sur GitHub :

- Pull requests fusionnées depuis hier : recherchez `is:pr is:merged org:your-org merged:>=2026-12-07`.
- Pull requests ouvertes par personne : `is:pr is:open org:your-org author:LOGIN`.
- Pull requests en attente d’une première revue : `is:pr is:open org:your-org review:none draft:false`.

Cela demande quelques recherches par personne, c’est pourquoi la plupart des équipes ne le font pas. C’est ce travail que Whoships fait en arrière-plan toutes les 15 minutes.

## Rester juste

Qui fait quoi montre l’activité sur GitHub, pas l’effort ni la valeur. Quelqu’un qui fait du pair programming, des revues, de la documentation ou qui débogue la production peut n’avoir aucune nouvelle branche. Servez-vous de cette vue pour ouvrir la conversation, pas pour juger. Plus de détails dans [Whoships pour les engineering managers](/fr/for/engineering-managers/).
