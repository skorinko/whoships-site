---
title: "Pourquoi GitHub Actions a échoué : diagnostic rapide"
h1: Pourquoi mon exécution GitHub Actions a-t-elle échoué ?
short: Pourquoi GitHub Actions a échoué
description: "Trouver vite pourquoi une exécution GitHub Actions a échoué : l’étape en échec, la fin du log, et les causes courantes (timeout, disque, tests instables)."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Où se trouve l’erreur dans un log GitHub Actions ?", "Ouvrez l’exécution en échec, cliquez sur le job en échec et dépliez l’étape marquée d’une croix rouge. L’erreur se trouve presque toujours dans les 20 à 50 dernières lignes de cette étape."]
  - ["Pourquoi mon job a-t-il échoué sans message d’erreur ?", "En général, le runner a été arrêté : le job a atteint son timeout, l’exécution a été annulée, ou le runner a manqué de mémoire ou de disque. Le résumé ou les annotations du job indiquent laquelle de ces causes."]
  - ["Comment savoir si un test est instable ?", "Relancez uniquement les jobs en échec. Si le même commit passe sans modification, l’échec était dû à un test instable. Whoships signale les workflows où cela arrive au moins deux fois par semaine."]
---
<p class="answer">Pour savoir pourquoi une exécution GitHub Actions a échoué, ouvrez l’exécution, cliquez sur le job en échec et dépliez l’étape marquée d’une croix rouge : la raison se trouve presque toujours dans les dernières lignes du log de cette étape. Le nom de l’étape (Test, Lint, Build) vous indique le type d’échec avant même de lire quoi que ce soit. Des messages comme un timeout, une annulation ou « no space left on device » désignent le runner, pas votre code.</p>

## Lire l’échec en trois étapes

1. **Regardez la conclusion du check.** Sur la pull request, un check marqué *Cancelled* ou *Timed out* a échoué pour une autre raison qu’un check marqué *Failure*. Cancelled signifie généralement qu’un push plus récent a remplacé l’exécution.
2. **Regardez le nom de l’étape en échec.** Ouvrez le job. La première étape avec une croix rouge est celle qui a échoué : `Run tests`, `Lint`, `Build`, `Deploy`, `Migrate database`. Cela vous dit déjà à qui revient le problème.
3. **Lisez la fin du log de cette étape.** Descendez en bas de l’étape en échec. Les outils de test y affichent un résumé des échecs ; les compilateurs affichent la première erreur un peu plus haut. Si le log est long, cherchez-y (avec le champ en haut à droite de la vue du log) `error`, `FAIL` ou `Error:`.

## Causes courantes et à quoi elles ressemblent

<div class="table">

| Cause | Ligne de log typique | Que faire |
|---|---|---|
| Tests en échec | `FAIL`, `AssertionError`, `1 failed` | Corrigez le test ou le code ; relancez si le test est connu pour être instable |
| Lint ou types | `error  'x' is defined but never used`, `TS2322` | Lancez le linter ou le vérificateur de types en local |
| Erreur de build | `error:`, `cannot find module`, `exit code 1` du compilateur | Vérifiez les dépendances et le lockfile |
| Timeout | `The job running on runner … has exceeded the maximum execution time` | Augmentez `timeout-minutes` ou accélérez le job |
| Disque plein | `No space left on device` | Nettoyez les caches ou les images Docker, ou utilisez un runner plus grand |
| Mémoire saturée | `Killed`, `exit code 137`, `JavaScript heap out of memory` | Réduisez le parallélisme ou augmentez les limites de mémoire |
| Réseau | `ETIMEDOUT`, `Could not resolve host`, `429 Too Many Requests` | Relancez, mettez les dépendances en cache ou vérifiez l’état du registre |
| Permissions | `Resource not accessible by integration`, `403` | Définissez `permissions:` pour le `GITHUB_TOKEN`, ou vérifiez les secrets |
| Workflow invalide | `Invalid workflow file` | Corrigez le YAML ; GitHub indique la ligne |
| En attente d’approbation | L’exécution attend un environnement | Un relecteur approuve le déploiement |

</div>

Vérifiez aussi [githubstatus.com](https://www.githubstatus.com) : quand GitHub Actions subit un incident, de nombreuses exécutions échouent en même temps pour des raisons qui n’ont rien à voir avec votre code.

## Est-ce un échec instable ?

Cliquez sur **Re-run jobs › Re-run failed jobs**. Si le même commit passe sans modification, l’échec était instable. Une exécution instable isolée, c’est du bruit. Le même workflow qui ne passe qu’en relançant plusieurs fois par semaine est un problème qui mérite d’être corrigé, car les gens apprennent à ignorer les builds au rouge.

## Voir la raison sans ouvrir le log

[Whoships](/fr/watchers/github-actions-failures/) lit les échecs pour vous. Pour vos propres pull requests, son moniteur Pour moi affiche directement dans le widget la raison de l’échec d’un check : tests, lint, vérification des types, build, analyse de sécurité, déploiement, migrations, timeout, annulation, disque plein, mémoire saturée, réseau, conflit de merge, accès refusé, workflow invalide, approbation requise ou problème de runner. Il la déduit de la conclusion du check, du nom de l’étape en échec et de la fin du log du job, en lisant chaque log une seule fois.

Pour toute l’organisation, le [moniteur Santé de la CI](/fr/watchers/github-actions-failures/) liste les workflows qui échouent souvent, les workflows instables, ceux qui sont devenus 30 % plus lents, le temps d’attente des runners et les runners auto-hébergés hors ligne, et le [moniteur Attention](/fr/watchers/red-ci-force-pushes/) vous prévient quand `main` passe au rouge.
