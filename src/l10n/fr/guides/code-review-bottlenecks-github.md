---
title: "Repérer les goulots de revue de code dans une org GitHub"
h1: Repérer les goulots de revue de code dans votre organisation GitHub
short: Goulots de revue de code
description: "Où la revue de code bloque dans une org GitHub : relecteurs surchargés, demandes d’équipe sans preneur, grosses PR, et les réglages GitHub qui aident."
updated: 2026-12-08
order: 9
faqItems:
  - ["Comment voir combien de revues une personne a en attente ?", "Recherchez <code>is:pr is:open org:your-org review-requested:LOGIN</code>. Le moniteur Santé du flux de Whoships liste automatiquement chaque relecteur qui a trois demandes en attente ou plus."]
  - ["Quelle différence entre round robin et load balance ?", "Ce sont deux réglages d’attribution des revues d’équipe sur GitHub. Round robin choisit la personne qui n’a pas reçu de demande depuis le plus longtemps ; load balance vise un nombre égal de revues par personne sur 30 jours, en comptant celles en cours."]
  - ["Les CODEOWNERS créent-ils des goulots ?", "Cela peut arriver. Les propriétaires sont sollicités automatiquement quand leurs fichiers changent : un petit groupe responsable d’une zone très active reçoit donc la plupart des demandes. Répartissez la propriété, ou désignez une équipe comme propriétaire avec une attribution équilibrée."]
---
<p class="answer">La revue de code bloque à quelques endroits prévisibles : une personne sollicitée sur tout, des demandes d’équipe que personne ne prend, et des pull requests trop grosses pour être relues. Pour les trouver, comptez les demandes de revue en attente par personne et cherchez les pull requests sans revue un jour après leur ouverture. Le moniteur Santé du flux de Whoships affiche les deux sur le bureau de votre Mac.</p>

## Les quatre goulots habituels

<div class="table">

| Goulot | Signe | Solution |
|---|---|---|
| Un relecteur surchargé | La même personne a beaucoup de demandes en attente | Attribution équilibrée dans l’équipe, plus de propriétaires |
| Une demande d’équipe que personne ne prend | Les PR demandées à une équipe restent sans revue | Attribuer automatiquement des membres de l’équipe |
| Des pull requests trop grosses | Les grosses PR attendent le plus et reçoivent des revues superficielles | Demander des PR plus petites ; signaler celles au-delà d’une taille |
| Des revues dans un autre fuseau horaire | La première revue arrive toujours le lendemain | Des relecteurs dans le fuseau de l’auteur, ou des descriptions de PR adaptées à l’asynchrone |

</div>

## Les trouver avec la recherche GitHub

- La file d’une personne : `is:pr is:open org:your-org review-requested:LOGIN`
- Les pull requests sans revue : `is:pr is:open org:your-org review:none draft:false`
- La file d’une équipe : `is:pr is:open team-review-requested:your-org/team-name`

Lancez la première pour chaque relecteur et vous verrez qui porte la charge.

## Les réglages GitHub qui aident

- **Team review assignment** (réglages de l’équipe › Code review) : quand une équipe est sollicitée, GitHub attribue la revue à des membres précis. *Round robin* choisit la personne qui n’a pas reçu de demande depuis le plus longtemps ; *load balance* vise un nombre égal de revues sur 30 jours et compte celles en cours. Les membres dont le statut est « busy » sont ignorés.
- **CODEOWNERS** : les propriétaires sont sollicités automatiquement quand leurs fichiers changent. Désignez une équipe comme propriétaire, avec l’équilibrage de charge, plutôt qu’une seule personne.
- **Scheduled reminders** (GitHub Team) : publient les revues en attente dans Slack ou Teams à heures fixes.

## Garder les goulots visibles

Le [moniteur Santé du flux](/fr/watchers/pull-request-cycle-time/) de Whoships s’actualise toutes les 15 minutes et liste :

- les relecteurs avec trois demandes en attente ou plus (un avertissement à partir de six) ;
- les pull requests sans revue un jour après leur ouverture ;
- les pull requests de plus de 1 000 lignes modifiées ;
- le [délai médian avant la première revue](/fr/glossary/time-to-first-review/) et le [temps de cycle](/fr/glossary/pull-request-cycle-time/) médian.

Chaque relecteur voit sa propre file dans [Pour moi](/fr/watchers/pull-requests-waiting-for-my-review/), et chaque auteur voit qui il attend dans [J’attends](/fr/watchers/my-pull-requests-waiting-on-review/).
