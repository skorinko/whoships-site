---
title: "Qu’est-ce qu’un test instable (flaky test) ? Définition"
h1: Test instable (flaky test)
short: Test instable
description: "Un test instable réussit et échoue sur le même code. Pourquoi cela arrive, comment le repérer dans GitHub Actions, et ce qu’il coûte vraiment."
updated: 2026-12-08
order: 7
faqItems:
  - ["Comment distinguer un test instable d’un vrai échec ?", "Relancez le job en échec sur le même commit, sans modification. S’il réussit, l’échec était instable. S’il échoue à nouveau de la même façon, il est probablement réel."]
  - ["Faut-il simplement relancer automatiquement les tests instables ?", "Les relances cachent le problème sans le corriger, et ralentissent la CI. Utilisez-les comme solution provisoire pendant que vous corrigez ou mettez le test en quarantaine."]
  - ["Quelles sont les causes les plus courantes ?", "Le timing et les conditions de concurrence, les tests qui dépendent de leur ordre ou d’un état partagé, les appels réseau à de vrais services, les fuseaux horaires et les dates, et les runners qui manquent de mémoire ou de disque."]
---
<p class="answer">Un test instable (flaky test) est un test qui réussit parfois et échoue parfois sur le même code. Le signe le plus clair en CI est un commit qui a échoué puis réussi après une relance sans modification. Les tests instables coûtent plus que les relances : une fois que l’équipe a appris que les builds au rouge sont souvent du bruit, elle commence à ignorer les vrais échecs.</p>

## Causes courantes

- **Le timing.** Attendre une durée fixe plutôt qu’une condition ; conditions de concurrence entre threads ou processus.
- **L’ordre et l’état partagé.** Un test qui ne réussit qu’après un autre, ou qui laisse des données derrière lui.
- **Le monde extérieur.** Vrais appels réseau, services tiers, date actuelle ou fuseau horaire.
- **Le runner.** Trop peu de mémoire ou de disque, machines lentes, jobs parallèles qui se disputent la même ressource.

## Comment repérer les tests instables dans GitHub Actions

1. Cherchez les exécutions où **Re-run failed jobs** a fait passer le rouge au vert sur le même commit.
2. Comparez les noms des tests en échec dans ces exécutions : quelques tests expliquent généralement l’essentiel.
3. Vérifiez si les échecs se concentrent sur certains runners ou à certaines heures.

Plus de détails dans [les tests instables dans GitHub Actions](/fr/guides/flaky-tests-github-actions/).

## Comment Whoships les détecte-t-il ?

Le [moniteur Santé de la CI](/fr/watchers/github-actions-failures/) de Whoships marque un workflow comme instable quand, dans la semaine, au moins deux exécutions n’ont réussi qu’après un échec : le même commit a échoué puis réussi, ou une nouvelle tentative a réussi. À partir de cinq, il passe au niveau avertissement. La carte indique aussi combien d’exécutions n’ont réussi qu’en relançant dans toute l’organisation.

## Voir aussi

- [Pourquoi mon exécution GitHub Actions a-t-elle échoué ?](/fr/guides/why-github-actions-failed/)
- [Taux d’échec des changements](/fr/glossary/change-failure-rate/)
