---
title: "Suivre les déploiements en production avec GitHub"
h1: Suivre les déploiements en production avec les GitHub Deployments
short: GitHub Deployments en production
description: "Comment un job GitHub Actions avec environment: production enregistre des déploiements, où les voir, chaque offre, et pourquoi DORA en a besoin."
updated: 2026-12-08
order: 12
faqItems:
  - ["Comment créer un déploiement GitHub depuis un workflow ?", "Ajoutez <code>environment: production</code> au job qui déploie. GitHub enregistre alors un déploiement pour cet environnement et met à jour son statut au fil du job."]
  - ["Puis-je utiliser gratuitement les environnements sur des dépôts privés ?", "Sur GitHub Free, les environnements ne fonctionnent que dans les dépôts publics. GitHub Pro et Team permettent de les configurer pour les dépôts privés, mais les relecteurs obligatoires et les délais d’attente sur les dépôts privés nécessitent GitHub Enterprise."]
  - ["Ai-je besoin des Deployments pour les métriques DORA ?", "Non, mais ils les rendent plus précises. Sans eux, les outils doivent deviner les déploiements à partir des releases ou des merges vers une branche de production, et ne voient pas les déploiements qui ont échoué."]
---
<p class="answer">Pour suivre les déploiements en production sur GitHub, ajoutez <code>environment: production</code> au job GitHub Actions qui déploie. GitHub enregistre alors un déploiement à chaque exécution du job, avec un statut qui suit le job : en cours, réussite ou échec. La page Deployments du dépôt affiche l’historique, et les outils qui mesurent les métriques DORA peuvent compter de vrais déploiements au lieu de les deviner à partir des merges.</p>

<p class="small">Informations sur GitHub vérifiées dans GitHub Docs le 8 décembre 2026.</p>

## La mise en place

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

La première exécution crée l’environnement `production` s’il n’existe pas. Vous pouvez aussi le créer dans **Settings › Environments** pour ajouter des règles de protection et des secrets.

## Ce que GitHub enregistre

- Un **déploiement** pour l’environnement à chaque exécution du job.
- Des **statuts de déploiement** au fil du job : queued, in progress, success, failure, error ou inactive.
- Le commit, l’exécution du workflow et l’URL de l’environnement, si vous en définissez une.

Vous les trouverez sur la page d’accueil du dépôt, sous **Deployments** dans la barre latérale droite : les déploiements actifs, une chronologie par environnement et l’historique complet.

## La protection des environnements selon l’offre

<div class="table">

| Fonctionnalité | Free | Pro / Team | Enterprise |
|---|---|---|---|
| Environnements dans les dépôts privés | Non | Oui | Oui |
| Règles de branches et de tags de déploiement | Dépôts publics | Oui | Oui |
| Secrets et variables d’environnement | Dépôts publics | Oui | Oui |
| Relecteurs obligatoires, délais d’attente (dépôts privés) | Non | Non | Oui |

</div>

## Pourquoi c’est important pour les métriques DORA

La [fréquence de déploiement](/fr/glossary/deployment-frequency/), le [délai de livraison](/fr/glossary/lead-time-for-changes/), le [taux d’échec des changements](/fr/glossary/change-failure-rate/) et le [temps de rétablissement](/fr/glossary/time-to-restore/) dépendent tous du moment où la production a changé. Les releases et les merges dans `main` sont des suppositions ; un déploiement vers `production` est un fait, y compris quand il a échoué.

Le [moniteur Livraison (DORA)](/fr/watchers/dora-metrics/) de Whoships utilise en priorité les Deployments vers un environnement de production quand un dépôt en a, puis les releases, puis les merges vers une branche de production, et indique la source utilisée pour chaque dépôt. Les noms d’environnement considérés comme production (`production`, `prod`, `live` par défaut) se trouvent dans Réglages › Règles.
