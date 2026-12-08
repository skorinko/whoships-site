---
title: "Cómo añadir widgets de GitHub al escritorio del Mac"
h1: Añade widgets de GitHub al escritorio de tu Mac
short: Añadir widgets de GitHub en el Mac
description: "Paso a paso: pon los pull requests, las revisiones y la CI de GitHub en el escritorio del Mac con widgets, elige qué muestran y tres distribuciones."
layout: article.njk
order: 2
updated: 2026-11-20
faqItems:
  - ["¿GitHub tiene un widget para Mac?", "No. La app de GitHub para Mac, GitHub Desktop, es un cliente de Git sin widgets. Whoships añade widgets para Mac de una organización de GitHub."]
  - ["¿Dónde puedo poner los widgets?", "En el escritorio o en el Centro de notificaciones. Desde macOS Sonoma, los widgets pueden ir directamente en el escritorio."]
  - ["¿Por qué mis widgets se ven atenuados?", "macOS atenúa los widgets del escritorio mientras hay una ventana de una app en primer plano. Desactívalo en Ajustes del Sistema › Escritorio y Dock › Atenuar widgets en el escritorio."]
---
<p class="answer">GitHub no tiene widgets para el Mac, pero Whoships los añade. Instala Whoships, inicia sesión con GitHub, haz clic en el escritorio con la tecla Control pulsada, elige «Editar widgets», busca Whoships y arrastra un widget al escritorio. Cada widget muestra un monitor, como las revisiones que te esperan o la salud de la CI, y se actualiza solo.</p>

## Paso a paso

1. **Instala Whoships.** [Descárgalo](/download) (macOS 26 o posterior), abre la imagen de disco y arrastra Whoships a Aplicaciones.
2. **Inicia sesión.** Abre Whoships y haz clic en **Iniciar sesión con GitHub**, o elige **Probar con datos de ejemplo** para prepararlo todo antes con una organización inventada.
3. **Elige la organización** que quieres seguir.
4. **Añade un widget.** Haz clic con la tecla Control pulsada en un hueco libre del escritorio y elige **Editar widgets**. Busca **Whoships** y arrastra el tamaño que quieras al escritorio.
5. **Elige qué muestra.** Haz clic en el widget con la tecla Control pulsada y elige **Editar “Whoships”**. Elige un monitor, o **Lo más urgente**, que sigue al monitor que tenga el elemento más grave.
6. **Mantenlo al día.** Activa Ajustes › General › **Abrir al iniciar sesión**. Los widgets se actualizan cuando Whoships se actualiza.

## ¿Qué tamaño para cada monitor?

<div class="table">

| Tamaño | Ideal para |
|---|---|
| Pequeño | Un número de un vistazo: cuántos PRs te necesitan, tasa de éxito de la CI |
| Mediano | Las primeras filas de una lista, con las cifras clave |
| Grande | Una lista completa: hasta seis filas con motivos y etiquetas |
| Extragrande | Dos monitores uno al lado del otro, como Me necesita y Atención |

</div>

## Tres distribuciones que funcionan

**Para un desarrollador.** Un widget grande de [Me necesita](/es/watchers/pull-requests-waiting-for-my-review/) y uno mediano de [Estoy esperando](/es/watchers/my-pull-requests-waiting-on-review/). Ves las revisiones pendientes y a quién estás esperando sin cambiar de app.

**Para un team lead o staff engineer.** Un widget extragrande con Me necesita y [Atención](/es/watchers/red-ci-force-pushes/), más uno mediano de [Salud del flujo](/es/watchers/pull-request-cycle-time/). Así cubres tu propia cola, todo lo que esté ardiendo y dónde se atascan las revisiones.

**Para un CTO o engineering manager.** Widgets medianos de [Entrega (DORA)](/es/watchers/dora-metrics/), [Seguridad](/es/watchers/security-alerts/) y [Salud de la CI](/es/watchers/github-actions-failures/), y uno pequeño de **Lo más urgente**. O prescinde de los widgets y activa el [panel de escritorio](/es/github-dashboard-mac/), que muestra todas las tarjetas a la vez detrás de tus ventanas.

## Cómo usar un widget

- Haz clic en una fila para abrir ese pull request, esa ejecución o esa alerta en GitHub.
- El botón redondo de arriba a la derecha cambia el widget al siguiente monitor.
- La campana pospone un elemento un día.

Más sobre los [widgets de GitHub para Mac](/es/github-widgets-mac/).
