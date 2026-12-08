---
title: "Trouver et corriger les tests instables dans GitHub Actions"
h1: Les tests instables dans GitHub Actions
short: Tests instables dans GitHub Actions
description: "Distinguer un test instable d’un vrai échec dans GitHub Actions, trouver les tests les plus instables, et les corriger ou les isoler."
updated: 2026-12-08
order: 11
faqItems:
  - ["GitHub Actions détecte-t-il les tests instables ?", "Pas en tant que fonctionnalité : GitHub Actions n’a pas de rapport intégré sur les tests instables. Vous pouvez relancer les jobs en échec et comparer, ou utiliser un outil qui suit les exécutions dans le temps, comme le moniteur Santé de la CI de Whoships."]
  - ["Combien de fois puis-je relancer un workflow ?", "Jusqu’à 50 fois par exécution, dans les 30 jours suivant l’exécution d’origine."]
  - ["Faut-il relancer automatiquement les tests instables ?", "Seulement en solution provisoire. Les relances cachent le problème et ralentissent la CI. Corrigez le test ou placez-le dans un job en quarantaine qui ne bloque pas les merges."]
---
<p class="answer">Un test instable dans GitHub Actions est un test qui échoue puis réussit sur le même commit, sans aucune modification. Pour le confirmer, utilisez <strong>Re-run failed jobs</strong> : si la relance réussit, l’échec était instable. GitHub ne signale pas les tests instables de lui-même : suivez donc les workflows qui ne passent qu’en relançant, puis corrigez ou mettez en quarantaine les tests en cause.</p>

<p class="small">Informations sur GitHub vérifiées dans GitHub Docs le 8 décembre 2026.</p>

## Confirmer l’instabilité

1. Ouvrez l’exécution en échec et cliquez sur **Re-run jobs › Re-run failed jobs** (ou `gh run rerun RUN_ID --failed`).
2. Si elle réussit sans modification, notez le test qui avait échoué la première fois.
3. Regardez les échecs précédents du même workflow : quelques tests expliquent généralement la plupart d’entre eux.

Les relances sont possibles jusqu’à 30 jours après l’exécution d’origine, 50 fois au plus par exécution.

## Les causes courantes en CI

- **Le timing :** attentes fixes, timeouts trop serrés pour un runner chargé, conditions de concurrence.
- **L’état partagé :** tests qui dépendent de leur ordre, d’une base de données partagée ou de fichiers laissés derrière eux.
- **Les services externes :** vrais appels réseau, registres de paquets, limites de débit.
- **Les runners :** trop peu de mémoire ou de disque sur les runners hébergés ; voisins bruyants sur les runners auto-hébergés.
- **Les dates et les fuseaux horaires :** tests qui cassent à minuit UTC ou le premier du mois.

## Corriger ou mettre en quarantaine

1. **Corrigez-le** si la cause est claire : attendre une condition plutôt qu’une durée fixe, isoler l’état, simuler le réseau.
2. **Mettez-le en quarantaine** sinon : déplacez le test dans un job séparé qui s’exécute sans bloquer le merge, et suivez-le.
3. **Ne laissez pas les relances devenir permanentes.** Les relances automatiques ralentissent la CI et cachent les nouvelles instabilités.

## Suivre les workflows instables dans toute l’organisation

Le [moniteur Santé de la CI](/fr/watchers/github-actions-failures/) de Whoships s’actualise toutes les heures et marque un workflow comme instable quand, dans la semaine, au moins deux exécutions n’ont réussi qu’après un échec : le même commit a échoué puis réussi, ou une relance a réussi. À partir de cinq, il passe au niveau avertissement. Il affiche aussi le taux de réussite de l’organisation, les exécutions qui n’ont réussi qu’en relançant, les workflows ralentis et le [temps d’attente des runners](/fr/guides/slow-github-actions-runner-queue/). Voir aussi [test instable](/fr/glossary/flaky-test/) dans le glossaire.
