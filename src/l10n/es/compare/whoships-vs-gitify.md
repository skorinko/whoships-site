---
title: "Whoships vs Gitify: GitHub en la barra de menús del Mac"
h1: Whoships vs Gitify
short: Whoships vs Gitify
description: "Gitify: notificaciones de GitHub gratis en la barra de menús de Mac, Windows y Linux. Whoships: PRs, CI y métricas de tu organización en widgets."
layout: article.njk
order: 2
updated: 2026-11-20
faqItems:
  - ["¿Qué hace Gitify?", "Gitify muestra tus notificaciones de GitHub, y de GitLab, Gitea, Forgejo, Codeberg y Bitbucket, en la barra de menús o en la bandeja del sistema, con notificaciones nativas. Es gratuito y de código abierto."]
  - ["¿Whoships sustituye a las notificaciones de GitHub?", "No del todo. Whoships muestra el estado actual de lo que te necesita, no cada evento. Las menciones y los comentarios de las discusiones siguen llegando como notificaciones de GitHub."]
  - ["¿Cuál funciona en Windows?", "Gitify funciona en macOS, Windows y Linux. Whoships es solo para Mac."]
---
<p class="answer">Gitify y Whoships están los dos en la barra de menús del Mac, pero Gitify es un cliente de notificaciones y Whoships es un panel de la organización. Gitify muestra tus notificaciones de GitHub sin leer, gratis y en todas las plataformas de escritorio. Whoships muestra lo que sigue esperándote en una organización de GitHub, además de la CI, el flujo, DORA y la seguridad de toda la organización, en widgets y en el escritorio.</p>

<p class="small">Datos sobre Gitify comprobados en gitify.io y en su repositorio de GitHub el 20 de noviembre de 2026.</p>

## De un vistazo

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| Qué muestra | Tus notificaciones (eventos) | El estado actual: lo que te necesita y la salud de la organización |
| Forjas | GitHub (incl. Enterprise Server), GitLab, Gitea, Forgejo, Codeberg, Bitbucket | GitHub.com |
| Cuentas | Varias a la vez | Una organización cada vez |
| Plataformas | macOS, Windows, Linux | Mac (macOS 26+) |
| Dónde aparece | Barra de menús o bandeja, notificaciones del sistema | Widgets, barra de menús, panel de escritorio, notificaciones |
| Motivo del fallo de la CI | No | Sí |
| Métricas y seguridad | No | Salud del flujo, DORA, salud de la CI, alertas de seguridad |
| Precio | Gratis, código abierto (MIT) | 14 días gratis, después €19.99 una vez |

</div>

## Notificaciones frente a estado

Una notificación registra que algo ha pasado: se ha pedido una revisión, ha fallado un check, alguien ha comentado. Se queda hasta que la marcas como hecha, esté o no terminado el trabajo. Whoships lee en cambio el estado actual: una solicitud de revisión sale de la lista cuando has revisado, un check fallido sale cuando la CI pasa. Eso convierte a Whoships en una lista de tareas y a Gitify en una bandeja de entrada.

## Cuándo es mejor opción Gitify

- Quieres **todas las notificaciones**, incluidas las menciones, los comentarios en issues y las discusiones.
- Usas **GitLab, Bitbucket o GitHub Enterprise Server**, varias cuentas, o Windows y Linux.
- Quieres una herramienta **gratuita y de código abierto**.

## Cuándo es mejor opción Whoships

- Quieres **lo que sigue pendiente**, no un flujo: revisiones que debes, tus PRs bloqueados por la CI con el motivo, conflictos, PRs listos para fusionar.
- Diriges un equipo y quieres **señales de toda la organización**: `main` en rojo, force pushes, PRs estancados, [métricas DORA](/es/watchers/dora-metrics/), [alertas de seguridad](/es/watchers/security-alerts/), [workflows inestables](/es/watchers/github-actions-failures/).
- Quieres **widgets y un panel de escritorio**.

Mucha gente usa los dos: Gitify para las conversaciones, Whoships para el estado. Consulta también [Whoships vs Trailer](/es/compare/whoships-vs-trailer/).
