---
title: "GitHub Actions lent : file d’attente ou durée d’exécution ?"
h1: Pourquoi GitHub Actions est-il lent ? File d’attente ou durée d’exécution
short: GitHub Actions lent
description: "CI lente : les jobs attendent-ils un runner ou durent-ils trop ? Le savoir dans GitHub Actions, les limites par offre, et quoi corriger d’abord."
updated: 2026-12-08
order: 15
faqItems:
  - ["Combien de jobs peuvent tourner en même temps sur les runners hébergés par GitHub ?", "Sur les runners standard : 20 sur Free, 40 sur Pro, 60 sur Team et 500 sur Enterprise, avec 5 jobs macOS simultanés sur Free, Pro et Team et 50 sur Enterprise. Les jobs au-delà de la limite attendent dans la file."]
  - ["Où voir le temps d’attente ?", "Dans les Insights de votre organisation ou de votre dépôt, les Actions performance metrics affichent le temps d’attente moyen, la durée d’exécution et le taux d’échec des jobs, par workflow, job, type de runner et OS."]
  - ["Quel est le timeout par défaut d’un job ?", "360 minutes (6 heures) pour un job sur les runners hébergés par GitHub. Définissez un <code>timeout-minutes</code> plus bas pour que les jobs bloqués échouent vite."]
---
<p class="answer">GitHub Actions paraît lent pour l’une de ces deux raisons : les jobs attendent dans la file qu’un runner se libère, ou les jobs eux-mêmes durent longtemps. Le temps d’attente augmente quand vous atteignez la limite de concurrence de votre offre ou que vos runners auto-hébergés sont occupés ou hors ligne ; la durée d’exécution augmente avec les tests, les builds et les caches. Consultez les Actions performance metrics de GitHub pour savoir de quoi il s’agit avant de changer quoi que ce soit.</p>

<p class="small">Informations sur GitHub vérifiées dans GitHub Docs et le changelog de GitHub le 8 décembre 2026.</p>

## Temps d’attente ou durée d’exécution ?

<div class="table">

| Symptôme | Cause probable | Première solution |
|---|---|---|
| Les jobs restent « Queued » pendant des minutes | Limite de concurrence atteinte, ou runners auto-hébergés occupés ou hors ligne | Moins de jobs parallèles par push, plus de runners, `concurrency` pour annuler les exécutions obsolètes |
| Les jobs macOS démarrent particulièrement lentement | Faible concurrence macOS (5 sur la plupart des offres) | N’exécuter sur macOS que ce qui en a besoin |
| Des exécutions longues qui étaient courtes | Tests ou build qui ont grossi, caches manqués | Mettre les dépendances en cache, découper les tests, vérifier ce qui a changé |
| Des exécutions longues au hasard | Réseau, registres, runners bruyants | Relances pour les téléchargements, timeouts, runners plus grands |

</div>

## Les limites de concurrence par offre

<div class="table">

| Offre | Jobs simultanés | macOS en même temps |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

Les runners plus grands permettent jusqu’à 1 000 jobs simultanés sur Team et Enterprise. Un job sur les runners hébergés par GitHub peut durer 6 heures au plus, le `timeout-minutes` par défaut est de 360, et les jobs destinés aux runners auto-hébergés attendent dans la file jusqu’à 24 heures.

## Où regarder sur GitHub

- **Actions performance metrics** (Insights de l’organisation ou du dépôt, toutes les offres GitHub Cloud) : temps d’attente moyen, durée d’exécution moyenne et taux d’échec des jobs, par workflow, job, dépôt, OS et type de runner, avec jusqu’à un an d’historique.
- **Settings › Actions › Runners** : les runners auto-hébergés à l’état Idle, Active ou Offline.

## Supprimer d’abord les exécutions inutiles

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Cela annule l’exécution précédente d’une branche quand un nouveau push arrive, ce qui est souvent le moyen le moins coûteux de raccourcir les files.

## Garder un œil dessus

Le [moniteur Santé de la CI](/fr/watchers/github-actions-failures/) de Whoships s’actualise toutes les heures et affiche le taux de réussite sur 7 jours, la durée médiane d’exécution, le temps d’attente des runners (90e centile) en signalant les dépôts où les jobs attendent plus de 5 minutes, les workflows dont les dernières exécutions sont 30 % plus lentes, les runners auto-hébergés hors ligne (avec un accès administrateur à l’organisation) et où passe le temps de CI. Voir aussi [les tests instables dans GitHub Actions](/fr/guides/flaky-tests-github-actions/).
