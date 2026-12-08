---
title: "Trouver les pull requests stagnantes d’une org GitHub"
h1: Trouver les pull requests stagnantes de votre organisation GitHub
short: Trouver les pull requests stagnantes
description: "Les filtres pour trouver les pull requests stagnantes ou sans revue d’une organisation GitHub, que faire avec, et garder la liste sur votre Mac."
updated: 2026-12-08
order: 8
faqItems:
  - ["Qu’est-ce qu’une pull request stagnante ?", "Une pull request ouverte que personne n’a mise à jour depuis un moment, souvent en attente d’une revue ou de son auteur. Whoships considère qu’une pull request stagne après 3 jours sans mise à jour, un seuil modifiable."]
  - ["Comment rechercher les anciennes pull requests sur GitHub ?", "Utilisez le qualificateur updated avec une date : <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> liste les pull requests ouvertes non mises à jour depuis ce jour-là. Ajoutez <code>sort:updated-asc</code> pour voir les plus anciennes en premier."]
  - ["Faut-il fermer automatiquement les pull requests stagnantes ?", "Cela dépend du projet. Les bots qui ferment les pull requests stagnantes gardent les listes courtes, mais peuvent frustrer les contributeurs. Une liste que l’équipe voit chaque jour fonctionne généralement mieux que des fermetures silencieuses."]
---
<p class="answer">Pour trouver les pull requests stagnantes d’une organisation GitHub, recherchez <code>is:pr is:open org:your-org updated:&lt;DATE</code> avec une date de quelques jours en arrière, triée avec <code>sort:updated-asc</code>. Vous obtenez les pull requests ouvertes que personne n’a touchées depuis. Pour les voir sans chercher, le moniteur Santé du flux de Whoships signale sur le bureau de votre Mac les pull requests inactives depuis 3 jours et celles sans revue après un jour.</p>

## Les filtres de recherche qui trouvent les pull requests bloquées

Remplacez `your-org` et la date :

<div class="table">

| Ce que vous voulez | Recherche |
|---|---|
| PR ouvertes non mises à jour depuis une date | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| PR ouvertes encore sans revue | `is:pr is:open org:your-org review:none draft:false` |
| PR en attente d’une nouvelle revue | `is:pr is:open org:your-org review:changes_requested` |
| Anciens brouillons | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

Elles fonctionnent dans le champ de recherche de GitHub et sur le [tableau de bord Pull requests](https://github.com/pulls). Ce sont des instantanés : il faut les relancer pour voir ce qui a changé.

## Pourquoi les pull requests stagnent

- **Pas de relecteur.** Personne n’a été sollicité, ou la demande est allée à une équipe et chacun a supposé qu’un autre s’en chargerait.
- **Un relecteur surchargé.** La même personne est sollicitée sur tout. Voir [les goulots de revue de code](/fr/guides/code-review-bottlenecks-github/).
- **Trop grosse pour être relue.** Les grosses pull requests attendent le plus longtemps. Whoships signale celles de plus de 1 000 lignes modifiées.
- **Bloquée par la CI ou l’auteur.** Un check en échec, ou des modifications demandées que l’auteur n’a pas encore traitées.

## Que faire d’une pull request stagnante

1. Demandez à l’auteur si elle est toujours utile. Sinon, fermez-la avec un mot d’explication.
2. Si elle attend une revue, sollicitez une personne précise plutôt qu’une équipe.
3. Si elle est trop grosse, demandez à la découper.
4. Si elle est bloquée par la CI, voyez [pourquoi l’exécution a échoué](/fr/guides/why-github-actions-failed/).

## Garder la liste sous les yeux

Le [moniteur Santé du flux](/fr/watchers/pull-request-cycle-time/) de Whoships liste, toutes les 15 minutes :

- les pull requests stagnantes : aucune mise à jour depuis 3 jours (un avertissement après 9) ;
- les pull requests sans revue un jour après leur ouverture ;
- les pull requests de plus de 1 000 lignes modifiées, et les brouillons de plus de 7 jours ;
- les relecteurs avec trois demandes en attente ou plus ;
- les branches sans commit depuis 30 jours et sans pull request.

Tous les seuils se modifient dans Réglages › Règles. Voir aussi [pull request stagnante](/fr/glossary/stale-pull-request/) dans le glossaire.
