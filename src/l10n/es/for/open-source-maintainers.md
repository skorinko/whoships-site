---
title: "Whoships para mantenedores de código abierto en GitHub"
h1: Whoships para mantenedores de código abierto
short: Para mantenedores de código abierto
description: "Whoships para mantenedores de código abierto en GitHub: solicitudes de revisión, PRs de colaboradores sin revisar, CI en rojo y alertas de Dependabot."
updated: 2026-12-08
order: 4
faqItems:
  - ["¿Whoships funciona con repositorios personales?", "No. Sigue una organización. Si tu proyecto está en tu cuenta personal, tendrías que moverlo a una organización para que Whoships lo vea."]
  - ["¿Puede seguir varias organizaciones de código abierto?", "Una cada vez. Puedes cambiar de organización en Ajustes, lo que borra los datos y vuelve a actualizar."]
  - ["¿Whoships muestra issues?", "No como lista. Whoships se centra en pull requests, revisiones, CI, entrega y seguridad. Las claves de tickets en los nombres de las ramas y en los títulos de los PRs aparecen en Quién trabaja en qué."]
---
<p class="answer">Quienes mantienen un proyecto de código abierto en GitHub hacen malabares con solicitudes de revisión, pull requests de colaboradores que esperan días a que alguien los mire y una CI que se rompe en <code>main</code>. Si el proyecto está en una organización de GitHub, Whoships te lo muestra todo en tu Mac: las revisiones que te piden, los pull requests sin revisión tras un día, la CI en rojo, los workflows inestables y las alertas de Dependabot.</p>

## Lo que importa a quien mantiene un proyecto

<div class="table">

| Pregunta | Monitor |
|---|---|
| ¿Qué pull requests me han pedido revisar? | [Me necesita](/es/watchers/pull-requests-waiting-for-my-review/) |
| ¿Qué PRs de colaboradores llevan un día sin revisión o se han estancado? | [Salud del flujo](/es/watchers/pull-request-cycle-time/) |
| ¿Está `main` en rojo, o alguien ha hecho push directamente? | [Atención](/es/watchers/red-ci-force-pushes/) |
| ¿Qué workflows fallan al azar? | [Salud de la CI](/es/watchers/github-actions-failures/) |
| ¿Qué dependencias tienen vulnerabilidades conocidas? | [Seguridad](/es/watchers/security-alerts/) |

</div>

## Que las primeras revisiones sean rápidas

El primer pull request de un colaborador es donde los proyectos ganan o pierden gente. Salud del flujo señala todos los pull requests sin revisión un día después de abrirse, y los que llevan 3 días sin cambios, para que no se escape nada. Los umbrales se pueden cambiar en Ajustes › Reglas. Consulta [cómo encontrar pull requests estancados](/es/guides/find-stale-pull-requests-github/).

## Proyectos con mucha actividad y el límite de la API

Whoships se actualiza dentro del límite de GitHub de 5000 puntos de API por hora, y usa unos 400 en una organización típica. En el modo «Todos los repositorios» se detiene en 100 repositorios y omite los que no tienen pushes en 60 días. En una organización grande, elige en Ajustes › Repositorios los repositorios que mantienes.

## Lo que Whoships no hace

Solo lee; nunca comenta, etiqueta, aprueba ni fusiona. Muestra pull requests y CI, no la clasificación de issues, y todavía no destaca a quienes contribuyen por primera vez. Para recibir notificaciones de cada comentario y mención, un cliente de notificaciones como [Gitify](/es/compare/whoships-vs-gitify/) funciona bien junto a Whoships.

[Descarga Whoships](/download) y pruébalo primero con datos de ejemplo.
