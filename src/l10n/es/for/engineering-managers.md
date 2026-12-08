---
title: "Whoships para engineering managers: tu equipo de un vistazo"
h1: Whoships para engineering managers
short: Para engineering managers
description: "Cómo usan Whoships los engineering managers: quién trabaja en qué, cuellos de botella en revisión, cycle time y entrega DORA desde GitHub, en el Mac."
updated: 2026-12-08
order: 2
faqItems:
  - ["¿Whoships es una herramienta para medir la productividad de los desarrolladores?", "No. Muestra las mismas ramas, pull requests y ejecuciones que cualquiera de la organización puede ver en GitHub. Personas activas cuenta actividad, no rendimiento, y Whoships no guarda ningún historial de personas."]
  - ["¿Puedo compartir las cifras con mi equipo?", "Whoships es una vista personal en tu Mac. Muchos managers ponen el panel de escritorio en pantalla en la daily o en una retro en lugar de enviar un informe."]
  - ["¿Se conecta a Jira o Linear?", "No. Quién trabaja en qué encuentra claves de tickets como ENG-123 en los nombres de las ramas y en los títulos de los pull requests, así que aparecen sin conectar ninguna de las dos herramientas."]
---
<p class="answer">Un engineering manager necesita saber dónde se atasca el trabajo y cómo evoluciona la entrega, sin pedir actualizaciones de estado ni abrir una plataforma de métricas. Whoships te lo muestra a partir de GitHub en tu Mac: quién trabaja en qué, qué pull requests esperan revisión y de quién, el cycle time y las cuatro métricas DORA, actualizado en segundo plano.</p>

## ¿Qué necesita ver un engineering manager?

<div class="table">

| Pregunta | Monitor | Actualización |
|---|---|---|
| ¿En qué está trabajando cada uno ahora mismo? | [Quién trabaja en qué](/es/watchers/who-is-working-on-what/) | 15 minutos |
| ¿Dónde se atasca la revisión y quién tiene demasiadas solicitudes? | [Salud del flujo](/es/watchers/pull-request-cycle-time/) | 15 minutos |
| ¿Con qué rapidez y seguridad entregamos? | [Entrega (DORA)](/es/watchers/dora-metrics/) | 60 minutos |
| ¿Hay algo ardiendo ahora mismo? | [Atención](/es/watchers/red-ci-force-pushes/) | 15 minutos |
| ¿Quién está cargando con las revisiones esta semana? | [Personas activas](/es/watchers/team-activity/) | 15 minutos |

</div>

## Úsalo en tus rutinas

- **Antes de la daily:** Quién trabaja en qué lista las ramas, el pull request abierto, las claves de tickets de cada persona y lo que ha entregado en las últimas 48 horas. Así la daily puede centrarse en los bloqueos. Consulta [cómo hacer la daily desde tu panel de escritorio](/es/guides/standup-from-github-dashboard/).
- **En las one-on-ones:** Salud del flujo muestra los pull requests que más han esperado y los revisores con tres o más solicitudes pendientes. Es mejor punto de partida que «¿qué tal va todo?».
- **Cada mes:** Entrega muestra la frecuencia de despliegue, el lead time, la tasa de fallos en cambios y el tiempo de recuperación, cada uno con su tendencia. Más en [cómo medir las métricas DORA desde GitHub](/es/guides/dora-metrics-github/).

## Lo que Whoships no hace a propósito

No clasifica a los desarrolladores, no cuenta horas ni guarda un historial de personas. Personas activas está etiquetado como actividad porque el número de pull requests no dice nada del valor del trabajo. Úsalo para detectar revisores saturados y personas que se han quedado en silencio, y después habla con ellas.

## ¿Whoships o una plataforma de métricas?

Si necesitas cifras por equipo para muchos equipos, reportadas hacia arriba con historial y benchmarks, una plataforma como LinearB o Swarmia es la herramienta adecuada. Si diriges uno o pocos equipos y quieres las señales junto a tu trabajo diario, Whoships es suficiente por €19.99 una vez. Consulta [Whoships vs plataformas de métricas de ingeniería](/es/compare/whoships-vs-engineering-metrics-platforms/).

[Descarga Whoships](/download) y pruébalo con datos de ejemplo, sin necesidad de cuenta.
