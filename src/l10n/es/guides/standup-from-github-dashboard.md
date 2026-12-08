---
title: "Haz la daily desde un panel de GitHub en el escritorio"
h1: Haz la daily desde tu panel de GitHub
short: La daily desde un panel de GitHub
description: "Dailies más cortas con datos de GitHub: en qué trabaja cada uno, qué se ha entregado, qué está bloqueado en revisión y qué arde, antes de la reunión."
updated: 2026-12-08
order: 7
faqItems:
  - ["¿Puede una daily ser totalmente asíncrona con datos de GitHub?", "En parte. Las ramas, los pull requests y los merges muestran en qué trabaja la gente y qué se ha entregado. No muestran planes, preocupaciones ni el trabajo fuera de GitHub, así que mantén una breve actualización escrita o hablada para eso."]
  - ["¿De dónde salen las claves de tickets?", "Whoships encuentra claves como ENG-123 en los nombres de las ramas y en los títulos de los pull requests, con el patrón de Ajustes › Reglas, así que las claves de Jira y de Linear aparecen sin conectar ninguna de las dos herramientas."]
  - ["¿Debería mostrar el panel en una pantalla compartida?", "Funciona bien en una reunión: activa el panel de escritorio en el Mac que comparte su pantalla. La fila de cada persona contiene la misma información que cualquiera de la organización puede ver en GitHub."]
---
<p class="answer">La mayor parte de lo que cubre una daily ya está en GitHub: en qué trabaja cada persona, qué entregó ayer y qué pull requests esperan revisión. Míralo antes de la reunión, o compártelo en pantalla, y la daily podrá centrarse en los bloqueos en lugar de en el estado. Whoships lo reúne en una sola vista en el escritorio de tu Mac.</p>

## Lo que GitHub ya sabe de ayer y de hoy

<div class="table">

| Pregunta de la daily | Dónde está en GitHub | En Whoships |
|---|---|---|
| ¿Qué hiciste ayer? | Pull requests fusionados y pushes | [Quién trabaja en qué](/es/watchers/who-is-working-on-what/): lo entregado en las últimas 48 horas |
| ¿Qué vas a hacer hoy? | Ramas subidas esta semana, pull requests abiertos | Quién trabaja en qué: ramas, PR abierto, claves de tickets |
| ¿Qué te bloquea? | Pull requests que esperan revisión o CI | [Salud del flujo](/es/watchers/pull-request-cycle-time/) y el [Estoy esperando](/es/watchers/my-pull-requests-waiting-on-review/) de cada persona |
| ¿Hay algo roto? | CI en rojo en `main`, hotfixes | [Atención](/es/watchers/red-ci-force-pushes/) |

</div>

## Una daily de diez minutos en tres pasos

1. **Dos minutos antes, mira el panel.** Activa el [panel de escritorio](/es/github-dashboard-mac/) desde la barra de menús. Quién trabaja en qué lista las ramas, el pull request abierto y las claves de tickets de cada persona, y lo que ha fusionado en las últimas 48 horas.
2. **Empieza por lo que está ardiendo.** Si Atención muestra CI en rojo en `main` o un hotfix, eso va primero.
3. **Después haz la ronda solo para los bloqueos.** Salud del flujo lista los pull requests sin revisión tras un día, los pull requests estancados y los revisores con tres o más solicitudes pendientes. Pregunta por ellos, y deja que cada uno añada lo que GitHub no puede mostrar.

## Sin Whoships

Puedes sacar casi todo esto directamente de GitHub:

- Pull requests fusionados desde ayer: busca `is:pr is:merged org:your-org merged:>=2026-12-07`.
- Pull requests abiertos por persona: `is:pr is:open org:your-org author:LOGIN`.
- Pull requests que esperan una primera revisión: `is:pr is:open org:your-org review:none draft:false`.

Son unas cuantas búsquedas por persona, y por eso la mayoría de los equipos no lo hace. Ese es el trabajo que Whoships hace en segundo plano cada 15 minutos.

## Que sea justo

Quién trabaja en qué muestra la actividad en GitHub, no el esfuerzo ni el valor. Alguien que está haciendo pair programming, revisando, escribiendo documentación o depurando producción puede no tener ninguna rama nueva. Usa la vista para empezar conversaciones, no para juzgarlas. Más sobre esto en [Whoships para engineering managers](/es/for/engineering-managers/).
