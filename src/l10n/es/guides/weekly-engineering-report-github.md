---
title: "Un informe semanal de ingeniería con datos de GitHub"
h1: Prepara un informe semanal de ingeniería a partir de GitHub
short: Informe semanal de ingeniería desde GitHub
description: "Qué incluir en un informe semanal de ingeniería, de dónde sale cada cifra en GitHub y cómo reunirlo en minutos en lugar de una hora de búsquedas."
updated: 2026-12-08
order: 13
faqItems:
  - ["¿GitHub tiene un resumen semanal de una organización?", "No de toda una organización. Insights › Pulse de cada repositorio muestra por defecto los últimos siete días, y el panel de Pull requests muestra tu propio trabajo."]
  - ["¿Qué cifras van en un informe semanal?", "Unas pocas que muestren el flujo y la estabilidad: qué se ha entregado, despliegues y fallos, pull requests atascados en revisión, salud de la CI y alertas de seguridad críticas abiertas. Deja fuera los recuentos por persona."]
  - ["¿Whoships puede enviar el informe por mí?", "No. Whoships muestra las cifras en tu Mac; tú copias lo importante en tu informe. No tiene servidor y no envía nada."]
---
<p class="answer">Un informe semanal de ingeniería útil responde a cuatro preguntas: qué se ha entregado, cómo va la entrega, dónde está atascado el trabajo y qué está en riesgo. Todo puede salir de GitHub: pull requests fusionados, despliegues, pull requests que esperan revisión, resultados de la CI y alertas de seguridad. GitHub no tiene un resumen semanal de toda la organización, así que o lo reúnes repositorio por repositorio o usas una herramienta que ya lo tenga.</p>

<p class="small">Datos sobre GitHub comprobados en GitHub Docs el 8 de diciembre de 2026.</p>

## Qué incluir

<div class="table">

| Sección | Cifras | En GitHub | En Whoships |
|---|---|---|---|
| Entregado | Pull requests fusionados destacados | `is:pr is:merged org:your-org merged:>=DATE` | [Quién trabaja en qué](/es/watchers/who-is-working-on-what/), [Repos activos](/es/watchers/active-repositories/) |
| Entrega | Despliegues, lead time, fallos, tiempo de recuperación | Página Deployments de cada repositorio | [Entrega (DORA)](/es/watchers/dora-metrics/) |
| Flujo | PRs estancados, tiempo hasta la primera revisión, cycle time | Filtros de búsqueda | [Salud del flujo](/es/watchers/pull-request-cycle-time/) |
| Estabilidad | `main` en rojo, hotfixes, workflows inestables | Pestaña Actions de cada repositorio | [Atención](/es/watchers/red-ci-force-pushes/), [Salud de la CI](/es/watchers/github-actions-failures/) |
| Riesgo | Alertas críticas, ramas sin proteger | Pestaña Security de la organización | [Seguridad](/es/watchers/security-alerts/) |

</div>

## Dónde ayuda GitHub

- **Pulse** (Insights › Pulse de un repositorio) resume los últimos siete días: pull requests abiertos y fusionados, issues y commits. Un repositorio cada vez.
- El **panel de Pull requests** en github.com/pulls cubre tus propios pull requests en todas las organizaciones.
- La **búsqueda** con calificadores `org:` cubre la organización, una pregunta cada vez.

## Una rutina de 15 minutos

1. Abre el [panel de escritorio](/es/github-dashboard-mac/) el viernes por la mañana.
2. Copia las cifras de Entrega y su tendencia.
3. Apunta los pull requests estancados y los cuellos de botella en revisión de Salud del flujo, con una línea sobre qué vas a hacer con ellos.
4. Lista las builds en rojo, los hotfixes y los workflows inestables de Atención y Salud de la CI.
5. Añade las alertas de seguridad críticas abiertas y los huecos en la protección de ramas.

## Que trate del equipo

Informa del flujo y la estabilidad, no de personas. El número de pull requests por persona no dice nada del valor y empuja los comportamientos en la dirección equivocada. [Personas activas](/es/watchers/team-activity/) de Whoships sirve para detectar revisores saturados, no para informes. Más en [Whoships para engineering managers](/es/for/engineering-managers/).
