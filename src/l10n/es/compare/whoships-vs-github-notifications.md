---
title: "Whoships vs el panel y las notificaciones de GitHub"
h1: Whoships vs el panel y las notificaciones de GitHub
short: Whoships vs las herramientas de GitHub
description: "Lo que el panel de Pull requests, las notificaciones y GitHub Desktop ya hacen gratis, y lo que Whoships añade en el Mac para toda una organización."
layout: article.njk
order: 3
updated: 2026-11-20
faqItems:
  - ["¿GitHub tiene un panel para mis pull requests?", "Sí. El panel de Pull requests en github.com/pulls, disponible para todos desde julio de 2026, muestra las solicitudes de revisión, tus PRs que necesitan un arreglo y los que están listos para fusionar."]
  - ["¿GitHub muestra las métricas DORA?", "No como un informe integrado. GitHub tiene los datos de base (deployments, releases, merges), y herramientas como Whoships calculan a partir de ellos las cuatro métricas DORA."]
  - ["¿GitHub Desktop muestra los pull requests?", "GitHub Desktop lista los pull requests del repositorio que tienes abierto y te avisa cuando fallan los checks en tu rama. No tiene widgets ni una vista de toda la organización."]
---
<p class="answer">Las herramientas de GitHub cubren mucho gratis: el panel de Pull requests lista las revisiones que te piden, tus pull requests que necesitan un arreglo y los que están listos para fusionar, y las notificaciones te dicen cuándo pasan cosas. Lo que GitHub no ofrece es una vista en el escritorio del Mac, una imagen de toda la organización, los motivos de los fallos de CI de un vistazo ni las métricas DORA. Ese es el hueco que cubre Whoships.</p>

<p class="small">Datos sobre GitHub comprobados en GitHub Docs, el changelog de GitHub y el App Store el 20 de noviembre de 2026.</p>

## Lo que te da GitHub

- **Panel de Pull requests** ([github.com/pulls](https://github.com/pulls)): una bandeja con las solicitudes de revisión, los PRs que necesitan un arreglo (por ejemplo, fallos de CI o comentarios nuevos) y los PRs listos para fusionar, con filtros como Authored by me y Review requested. Solo en la web, para tus propios pull requests.
- **Notificaciones**: cada solicitud de revisión, mención y ejecución fallida, filtrables por motivo, repositorio y organización, en la web, por correo y en GitHub Mobile.
- **GitHub Desktop**: un cliente de Git gratuito para macOS y Windows. Lista los pull requests del repositorio que tienes abierto y te avisa cuando fallan los checks en tu rama.
- **Insights**: gráficos por repositorio y métricas de uso y rendimiento de Actions.

## Lo que añade Whoships

<div class="table">

| | GitHub (gratis) | Whoships |
|---|---|---|
| Revisiones que te piden a ti y a tus equipos | Sí, en la web | Sí, en widget y barra de menús, cada 3 minutos |
| Tus PRs con la CI fallida | Sí | Sí, con el motivo (tests, lint, tiempo agotado, sin espacio en disco…) |
| Vive en el escritorio del Mac | No | Widgets, barra de menús, panel en todo el escritorio |
| CI en rojo en main, force pushes y merges sin revisión en toda la organización | No hay una vista única | [Atención](/es/watchers/red-ci-force-pushes/) |
| Quién trabaja en qué | No | [Quién trabaja en qué](/es/watchers/who-is-working-on-what/) |
| PRs estancados, cuellos de botella en revisión, cycle time | No | [Salud del flujo](/es/watchers/pull-request-cycle-time/) |
| Métricas DORA | No | [Entrega (DORA)](/es/watchers/dora-metrics/) |
| Alertas de seguridad de toda la organización | Por repositorio, o en el security overview | [Seguridad](/es/watchers/security-alerts/) en una tarjeta |
| Workflows inestables y más lentos | No | [Salud de la CI](/es/watchers/github-actions-failures/) |
| Precio | Gratis | 14 días gratis, después €19.99 una vez |

</div>

## Cuándo basta con GitHub

Si sobre todo necesitas tu propia cola de revisiones y no te importa tener una pestaña del navegador abierta, el panel de Pull requests es excelente y gratuito. Añade una búsqueda guardada como `is:pr is:open review-requested:@me org:your-org` para una organización. Consulta [cómo ver todos los PRs que esperan tu revisión](/es/guides/pull-requests-waiting-for-review-github/).

## Cuándo ayuda Whoships

Cuando lo quieres **sin una pestaña del navegador**, cuando eres responsable de **algo más que tus propios pull requests**, o cuando quieres **la entrega, la seguridad y la salud de la CI** sin montar una plataforma de métricas. Whoships lee los mismos datos de GitHub con tu propio inicio de sesión, desde tu Mac, en solo lectura.
