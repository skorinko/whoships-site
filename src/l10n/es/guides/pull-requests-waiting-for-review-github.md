---
title: "Ver todos los PRs que esperan tu revisión en GitHub"
h1: Ve todos los pull requests que esperan tu revisión en una organización
short: PRs que esperan tu revisión
description: "Cuatro formas de ver todos los pull requests de GitHub que esperan tu revisión en una organización, incluidas las de tu equipo, de filtros a un widget."
layout: article.njk
order: 1
updated: 2026-11-20
faqItems:
  - ["¿Cómo encuentro en GitHub los pull requests en los que se pide mi revisión?", "Busca <code>is:pr is:open review-requested:@me</code>, o abre github.com/pulls/review-requested. Añade <code>org:your-org</code> para limitarlo a una organización."]
  - ["¿review-requested:@me incluye las solicitudes a mi equipo?", "Sí. <code>review-requested:@me</code> incluye las solicitudes hechas a equipos a los que perteneces. Usa <code>user-review-requested:@me</code> para las solicitudes hechas a ti personalmente."]
  - ["¿Puedo tener estas solicitudes de revisión en el escritorio del Mac?", "Sí. Whoships las muestra en su monitor Me necesita, como widget de escritorio, en la barra de menús y en un panel de escritorio, y las actualiza cada 3 minutos."]
---
<p class="answer">Para ver todos los pull requests que esperan tu revisión en una organización de GitHub, busca en GitHub <code>is:pr is:open review-requested:@me org:your-org</code>. Lista las solicitudes hechas a ti y a tus equipos. Para tener esa lista a la vista sin una pestaña del navegador, una app para Mac como Whoships la muestra como widget de escritorio y en la barra de menús.</p>

## 1. Usa los filtros de búsqueda de GitHub

La búsqueda de pull requests de GitHub sabe a quién se ha pedido una revisión. Pega una de estas búsquedas en el cuadro de búsqueda de la parte superior de github.com, sustituyendo `your-org`:

<div class="table">

| Lo que quieres | Búsqueda |
|---|---|
| Todo lo que os espera a ti o a tus equipos | `is:pr is:open review-requested:@me org:your-org` |
| Solo las solicitudes hechas a ti personalmente | `is:pr is:open user-review-requested:@me org:your-org` |
| Las solicitudes hechas a un equipo | `is:pr is:open team-review-requested:your-org/team-name` |
| PRs que has revisado y aún no están aprobados | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

Guarda en marcadores la que más uses. La lista es correcta cuando la cargas, pero no se actualiza ni te avisa cuando llega algo nuevo.

## 2. Usa el panel de Pull requests

El [panel de Pull requests](https://github.com/pulls) de GitHub, disponible para todos desde julio de 2026, tiene una bandeja con las solicitudes de revisión, tus pull requests que necesitan un arreglo (por ejemplo, CI fallida o comentarios nuevos) y los que están listos para fusionar, además de filtros como **Review requested**. Abarca todas las organizaciones a las que perteneces, así que añade un filtro `org:` si solo te interesa una. Es la mejor vista gratuita, siempre que la tengas abierta en una pestaña del navegador y la recargues.

## 3. Confía en las notificaciones

GitHub envía una notificación por cada solicitud de revisión, y puedes filtrar la bandeja con `reason:review-requested`. Las notificaciones registran que algo ha pasado, no lo que sigue pendiente: una solicitud se queda en la bandeja después de fusionar el PR, y desaparece cuando la marcas como hecha aunque todavía debas la revisión. Funcionan bien como aviso, peor como lista de tareas.

## 4. Pon la lista en tu escritorio

[Whoships](/es/github-widgets-mac/) es una app para Mac que mantiene la lista delante de ti. Su [monitor Me necesita](/es/watchers/pull-requests-waiting-for-my-review/) muestra, para la organización que elijas:

- pull requests en los que se pide tu revisión o la de tu equipo;
- tus propios pull requests con la CI fallida, con el motivo (tests, lint, build, tiempo agotado, sin espacio en disco y más);
- tus pull requests con conflictos de merge o cambios solicitados, y los que están listos para fusionar.

Se actualiza cada 3 minutos y aparece como widget de escritorio, como contador en la [barra de menús](/es/github-menu-bar-app-mac/) y como tarjeta en el [panel de escritorio](/es/github-dashboard-mac/). Los elementos salen de la lista cuando están resueltos, porque Whoships lee el estado actual de GitHub en lugar de un flujo de eventos. Solo lee; nunca aprueba, comenta ni fusiona.

## ¿Cuál deberías usar?

<div class="table">

| | Filtro de búsqueda | Panel de Pull requests | Notificaciones | Whoships |
|---|---|---|---|---|
| Solicitudes a equipos | Sí | Sí | Sí | Sí |
| Solo una organización | Con `org:` | Con un filtro | Con un filtro | Sí |
| Se actualiza solo | No | No | Sí | Cada 3 minutos |
| Desaparece al resolverse | Sí | Sí | No | Sí |
| Tus PRs con la CI fallida | No | Sí | En parte | Sí, con el motivo |
| Fuera del navegador | No | No | App móvil | Widget, barra de menús, escritorio |
| Precio | Gratis | Gratis | Gratis | 14 días gratis, después €19.99 una vez |

</div>

Si miras las revisiones dos veces al día, una búsqueda guardada es suficiente. Si las revisiones son una parte importante de tu trabajo, como para un staff engineer o un team lead, una lista que se queda en pantalla y se actualiza sola te ahorra ir y volver.
