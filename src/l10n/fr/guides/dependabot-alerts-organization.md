---
title: "Voir les alertes Dependabot de toute une organisation"
h1: Les alertes Dependabot de toute une organisation
short: Alertes Dependabot d’une organisation
description: "Où voir les alertes Dependabot de tous les dépôts d’une organisation GitHub : la security overview, les filtres, qui peut les voir, et l’API."
updated: 2026-12-08
order: 10
faqItems:
  - ["Qui peut voir les alertes Dependabot de toute l’organisation ?", "Les propriétaires de l’organisation et les security managers voient les alertes de tous les dépôts. Les autres membres ne voient que celles des dépôts où ils ont accès aux alertes de sécurité."]
  - ["Existe-t-il une API pour les alertes Dependabot d’une organisation ?", "Oui : <code>GET /orgs/{org}/dependabot/alerts</code>. L’appelant doit être propriétaire ou security manager, et un jeton classique nécessite le scope <code>security_events</code>."]
  - ["Pourquoi Whoships indique-t-il que certaines alertes n’ont pas pu être lues ?", "GitHub ne renvoie que les alertes que le compte connecté a le droit de voir, et seulement là où Dependabot est activé. Whoships liste les dépôts qu’il n’a pas pu lire dans les notes de la carte Sécurité."]
---
<p class="answer">Pour voir les alertes Dependabot de tous les dépôts d’une organisation GitHub, ouvrez l’onglet <strong>Security</strong> de l’organisation : la security overview liste les alertes de tous les dépôts, avec des filtres par gravité, écosystème, paquet et dépôt. Les propriétaires de l’organisation et les security managers voient tout. Pour garder les alertes critiques sous les yeux sans ouvrir GitHub, le moniteur Sécurité de Whoships les affiche sur le bureau de votre Mac.</p>

<p class="small">Informations sur GitHub vérifiées dans GitHub Docs le 8 décembre 2026.</p>

## Où les trouver sur GitHub

1. Ouvrez votre organisation sur github.com et cliquez sur l’onglet **Security** (affiché comme Security and quality sur les comptes récents).
2. Choisissez **Dependabot** pour lister les alertes de tous les dépôts.
3. Filtrez, par exemple avec `severity:critical,high is:open has:patch` pour les alertes graves qui ont déjà un correctif.

La section Insights propose aussi un **Dependabot dashboard** avec un entonnoir de priorisation des alertes, qui par défaut ne garde que les alertes avec un correctif, de gravité critique ou élevée, et un score EPSS de 1 % ou plus.

## Filtres utiles

<div class="table">

| Filtre | Affiche |
|---|---|
| `severity:critical,high` | Les alertes graves |
| `has:patch` | Les alertes qu’une mise à jour de version corrige |
| `ecosystem:npm` | Un seul écosystème de paquets |
| `repo:NAME` / `team:NAME` / `topic:NAME` | Un dépôt, une équipe ou un topic |
| `scope:runtime` | Hors dépendances de développement |

</div>

## Qui voit quoi

- **Propriétaires et security managers :** tous les dépôts.
- **Membres :** seulement les dépôts où ils peuvent voir les alertes de sécurité, généralement en tant qu’administrateurs de ces dépôts.

Les vues plus détaillées de la security overview sont fournies avec les produits de sécurité payants de GitHub pour les offres Team et Enterprise.

## Avec l’API

`GET /orgs/{org}/dependabot/alerts` renvoie les alertes de l’organisation, filtrables par `state`, `severity`, `ecosystem`, `package` et `scope`, jusqu’à 100 par page. L’appelant doit être propriétaire ou security manager ; un jeton classique nécessite `security_events`.

## Garder les alertes critiques sur votre bureau

Le [moniteur Sécurité](/fr/watchers/security-alerts/) de Whoships s’actualise toutes les heures et affiche les alertes Dependabot, code scanning et secret scanning de gravité élevée et critique, avec les failles de protection de branche, les merges sans approbation et les nouveaux collaborateurs externes. Il lit ce que votre compte peut voir et signale ce qu’il n’a pas pu lire. Voir aussi [auditer la protection des branches d’une organisation](/fr/guides/audit-branch-protection-github-org/).
