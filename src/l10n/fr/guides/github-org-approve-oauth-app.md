---
title: "Faire approuver une app OAuth par une organisation GitHub"
h1: Faire approuver une app OAuth par votre organisation GitHub
short: Approbation d’une app OAuth
description: "Pourquoi une app OAuth ne voit aucun dépôt privé de votre org GitHub, comment demander l’approbation, comment un propriétaire l’accorde, ce que l’app lit."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Pourquoi une app OAuth ne voit-elle pas les dépôts privés de mon organisation ?", "L’organisation a activé les restrictions d’accès des apps OAuth. Tant qu’un propriétaire n’a pas approuvé l’app, celle-ci ne voit que les données publiques, et GitHub ne signale aucune erreur."]
  - ["Qui peut approuver une app OAuth pour une organisation ?", "Les propriétaires de l’organisation. Les membres peuvent demander l’approbation, et les propriétaires reçoivent une notification."]
  - ["Un jeton d’accès personnel a-t-il besoin de la même approbation ?", "Non. Les restrictions des apps OAuth ne s’appliquent pas aux jetons d’accès personnels. Si l’organisation utilise l’authentification unique SAML, un jeton classique doit tout de même être autorisé pour le SSO."]
  - ["Whoships peut-il modifier quoi que ce soit dans mon organisation ?", "Non. Whoships ne fait que lire. Le scope repo qu’il demande est le seul moyen offert par GitHub pour accorder un accès en lecture aux dépôts privés via OAuth, mais Whoships n’écrit jamais rien."]
---
<p class="answer">Si une app à laquelle vous vous êtes connecté avec GitHub n’affiche rien des dépôts privés de votre organisation, c’est que l’organisation a activé les restrictions d’accès des apps OAuth. Un membre demande l’accès pour l’app, et un propriétaire de l’organisation l’approuve dans Organization settings › Third-party access › OAuth app policy. D’ici là, GitHub cache discrètement les données privées à l’app au lieu d’afficher une erreur.</p>

## Pourquoi l’app ne voit rien

Les organisations peuvent limiter les apps OAuth qui lisent leurs données privées. Avec les restrictions activées, une app que vous avez autorisée peut toujours vous connecter, mais GitHub répond à ses requêtes comme si les dépôts privés de l’organisation n’existaient pas. L’app reçoit des listes vides, pas une erreur. C’est pourquoi un tableau de bord mal conçu affiche « tout est calme » alors qu’en réalité il ne voit rien.

Whoships le vérifie avant de commencer à suivre l’organisation. Quand l’organisation le bloque, par l’approbation des apps OAuth, l’authentification unique SAML ou une liste d’adresses IP autorisées, il se met en pause, explique pourquoi dans les widgets et la barre des menus, et n’affiche pas de résultats vides.

## Demander l’approbation (membres)

1. Ouvrez l’autorisation de l’app sur GitHub : **Settings › Applications › Authorized OAuth Apps**, puis cliquez sur l’app. (Dans Whoships, le bouton **Ouvrir Whoships sur GitHub** de l’écran d’attente vous y emmène.)
2. Sous **Organization access**, cliquez sur **Request access** à côté de votre organisation.
3. Expliquez pourquoi à un propriétaire. **Copier le message pour un propriétaire** dans Whoships copie un court message avec le lien direct vers la page d’approbation.

## L’approuver (propriétaires)

1. Ouvrez l’organisation sur GitHub et allez dans **Settings**.
2. Sous **Third-party Access**, cliquez sur **OAuth app policy**.
3. Trouvez l’app dans la liste des demandes et cliquez sur **Review**, puis sur **Grant access**.

L’approbation vaut pour toutes les personnes de l’organisation qui se connectent à cette app. Les propriétaires peuvent la refuser ou la révoquer à tout moment depuis la même page.

## Ce que Whoships demande

Whoships se connecte avec le device flow de GitHub et demande trois scopes :

- `repo` : lire les pull requests, revues, checks, exécutions de workflows, branches et alertes de sécurité des dépôts privés. GitHub n’a pas de version en lecture seule de ce scope pour les apps OAuth.
- `read:org` : lire l’organisation, ses membres et ses équipes.
- `read:user` : lire votre propre profil, pour savoir quelles revues et pull requests sont les vôtres.

Whoships ne fait que lire. Il ne commente jamais, n’approuve rien, ne fusionne rien, ne pousse rien et ne modifie aucun réglage, et ce qu’il lit reste sur votre Mac : il n’y a pas de serveur Whoships.

## L’alternative : un jeton d’accès personnel

Si une approbation prend trop de temps, Whoships peut utiliser un jeton d’accès personnel classique avec les mêmes scopes `repo`, `read:org` et `read:user`. Les restrictions des apps OAuth ne s’appliquent pas aux jetons. Si votre organisation utilise l’authentification unique SAML, cliquez sur **Configure SSO** à côté du jeton sur GitHub et autorisez l’organisation.

Whoships vérifie à nouveau l’accès toutes les deux minutes et démarre tout seul, avec une notification, dès que l’organisation le laisse entrer. Plus d’informations dans l’[Assistance](/fr/support/).
