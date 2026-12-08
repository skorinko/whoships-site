---
title: "Qué es el lead time de los cambios (métrica DORA)"
h1: Lead time de los cambios (lead time for changes)
short: Lead time de los cambios
description: "El lead time de los cambios es el tiempo del commit a producción, una métrica DORA. Cómo medirlo desde GitHub y en qué se diferencia del cycle time."
updated: 2026-12-08
order: 2
faqItems:
  - ["¿El lead time es lo mismo que el cycle time?", "No. El cycle time de un pull request termina en el merge. El lead time de los cambios va desde el primer commit hasta que el cambio está desplegado, así que añade el tiempo antes de abrir el pull request y el tiempo de espera hasta el despliegue."]
  - ["¿Por qué el lead time es largo si el cycle time es corto?", "Normalmente porque los cambios fusionados esperan a un tren de releases o a un despliegue manual. Desplegar más a menudo acorta el lead time sin cambiar la revisión."]
  - ["¿DORA lo sigue llamando lead time for changes?", "La guía actual de DORA lo llama change lead time. Es la misma medida."]
---
<p class="answer">El lead time de los cambios (lead time for changes) es el tiempo que tarda un cambio de código en pasar del commit a estar en producción. Es una de las métricas DORA de rendimiento, también llamada change lead time. Cubre la escritura, la revisión, el merge y el despliegue, así que muestra todo el camino, no solo la revisión de código.</p>

## ¿Cómo se calcula?

Para cada cambio: **desplegado en producción − primer commit**, y después la mediana en un periodo. Con datos de GitHub, un cambio suele ser un pull request fusionado:

1. Toma el primer commit de un pull request fusionado en la rama predeterminada.
2. Busca el primer despliegue correcto en el momento del merge o después.
3. La diferencia es el lead time de ese cambio.

## Lead time frente a cycle time

<div class="table">

| | Empieza | Termina |
|---|---|---|
| [Cycle time de un pull request](/es/glossary/pull-request-cycle-time/) | Se abre el pull request | Se fusiona |
| Lead time de los cambios | Primer commit | En producción |

</div>

Si el lead time es mucho más largo que el cycle time, el trabajo fusionado está esperando a entregarse.

## ¿Cómo lo mide Whoships?

El [monitor Entrega (DORA)](/es/watchers/dora-metrics/) toma el primer commit de cada pull request fusionado en la rama predeterminada y busca el primer despliegue correcto en el momento del merge o después. Los despliegues en cola, pendientes o fallidos no paran el reloj. Muestra la mediana por repositorio y para la organización en los últimos 30 días.

Niveles de Whoships: **Élite** por debajo de un día, **Alto** por debajo de una semana, **Medio** por debajo de 30 días, **Bajo** por encima.

## Relacionado

- [Frecuencia de despliegue](/es/glossary/deployment-frequency/)
- [Mide las métricas DORA desde GitHub](/es/guides/dora-metrics-github/)
