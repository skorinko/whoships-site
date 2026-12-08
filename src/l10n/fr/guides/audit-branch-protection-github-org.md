---
title: "Auditer la protection des branches d’une org GitHub"
h1: Auditer la protection des branches de votre organisation GitHub
short: Auditer la protection des branches
description: "Vérifier quels dépôts d’une organisation GitHub laissent main sans protection : règles de protection, rulesets, ce que permet chaque offre, et les API."
updated: 2026-12-08
order: 14
faqItems:
  - ["Quelle différence entre les règles de protection de branche et les rulesets ?", "Les deux protègent des branches. Plusieurs rulesets peuvent s’appliquer à la même branche et peuvent être désactivés sans être supprimés ; une seule règle de protection de branche s’applique par branche. Quand les deux s’appliquent, le réglage le plus restrictif l’emporte."]
  - ["Puis-je protéger tous les dépôts d’un coup ?", "Oui, avec les rulesets d’organisation, disponibles sur GitHub Team depuis juin 2025 et sur Enterprise. Un seul ruleset peut cibler la branche par défaut de nombreux dépôts."]
  - ["Quelle offre faut-il pour protéger des dépôts privés ?", "La protection de branche et les rulesets sur les dépôts privés nécessitent GitHub Pro, Team ou Enterprise. GitHub Free couvre les dépôts publics."]
---
<p class="answer">Pour auditer la protection des branches d’une organisation GitHub, vérifiez sur la branche par défaut de chaque dépôt qu’un ruleset actif ou une règle de protection de branche exige une revue de pull request et des status checks, et bloque les force push et la suppression. GitHub n’a pas de page unique qui liste les branches non protégées d’une organisation : interrogez l’API dépôt par dépôt, ou utilisez un outil qui le fait pour vous.</p>

<p class="small">Informations sur GitHub vérifiées dans GitHub Docs et le changelog de GitHub le 8 décembre 2026.</p>

## Ce que « protégée » devrait vouloir dire

<div class="table">

| Réglage | Pourquoi |
|---|---|
| Exiger une pull request avec au moins une approbation | Pas de code non relu sur `main` |
| Exiger que les status checks passent | Pas de build au rouge fusionné |
| Bloquer les force push | L’historique ne peut pas être réécrit |
| Bloquer la suppression | La branche ne peut pas disparaître |
| Appliquer aux administrateurs | Pas d’exceptions discrètes |

</div>

## Rulesets ou protection de branche ?

- Les **règles de protection de branche** sont définies par dépôt ; une seule règle s’applique à une branche.
- Les **rulesets de dépôt** peuvent se cumuler, peuvent être désactivés sans être supprimés, et toute personne ayant un accès en lecture peut les voir.
- Les **rulesets d’organisation** ciblent de nombreux dépôts à la fois. Ils sont disponibles sur GitHub Team (depuis juin 2025) et Enterprise : un seul ruleset peut donc protéger toutes les branches par défaut.
- Quand un ruleset et une règle de protection de branche s’appliquent tous deux, GitHub les combine et le réglage le plus restrictif l’emporte.
- **Rule insights** (Settings › Rules, disponible pour tous depuis août 2026) montre comment les règles ont été évaluées et quels dépôts les contournent le plus.

## Vérifier avec l’API

- `GET /orgs/{org}/rulesets` liste les rulesets de l’organisation.
- `GET /repos/{owner}/{repo}/rules/branches/{branch}` renvoie toutes les règles qui s’appliquent à une branche, quel que soit le ruleset.
- `GET /repos/{owner}/{repo}/branches/{branch}/protection` renvoie une règle de protection de branche classique.

Il n’existe pas d’appel unique pour toute l’organisation : listez les dépôts, puis vérifiez chaque branche par défaut.

## Garder les failles visibles

Le [moniteur Sécurité](/fr/watchers/security-alerts/) de Whoships vérifie toutes les heures la branche par défaut de chaque dépôt suivi, pour les règles classiques comme pour les rulesets. Il liste les branches par défaut non protégées, et les branches protégées qui ont des failles : pas de revue obligatoire, pas de checks obligatoires, force push autorisés, suppression autorisée ou administrateurs exemptés. Il liste aussi les pull requests fusionnées sans approbation et les nouveaux collaborateurs externes. Si votre compte ne peut pas lire les règles d’un dépôt, la carte le signale.
