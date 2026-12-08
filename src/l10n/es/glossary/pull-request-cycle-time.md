---
title: "Qué es el cycle time de un pull request | Whoships"
h1: Cycle time de un pull request
short: Cycle time de un pull request
description: "El cycle time de un pull request es lo que tarda un PR desde que se abre hasta que se fusiona. Cómo se calcula, qué es un buen valor y cómo medirlo."
updated: 2026-12-08
order: 5
faqItems:
  - ["¿El cycle time de un PR es lo mismo que el lead time de los cambios?", "No. El cycle time termina en el merge. El lead time de los cambios, una métrica DORA, va desde el primer commit hasta que el cambio está en producción, así que también incluye el tiempo antes del pull request y el tiempo hasta el despliegue."]
  - ["¿Por qué usar la mediana y no la media?", "Un solo pull request abierto durante semanas dispara la media. La mediana muestra lo que vive un pull request típico."]
  - ["¿Deberían contar los borradores?", "Normalmente no mientras son borradores. Whoships mide los pull requests fusionados desde que se abrieron; muchos equipos prefieren poner el reloj en marcha cuando un borrador se marca como listo para revisión."]
---
<p class="answer">El cycle time de un pull request es el tiempo que pasa desde que se abre un pull request hasta que se fusiona. Muestra la rapidez con la que el código avanza por la revisión; como métrica de equipo, usa la mediana de los pull requests fusionados recientemente para que un pull request olvidado no la distorsione. Un cycle time que sube suele significar que las revisiones se están convirtiendo en el cuello de botella.</p>

## ¿Cómo se calcula?

Para cada pull request fusionado: **momento del merge − momento de apertura**. Después se toma la mediana en un periodo, por ejemplo las dos últimas semanas.

Algunos equipos lo dividen en partes para ver en qué se va el tiempo:

<div class="table">

| Parte | Desde | Hasta |
|---|---|---|
| Tiempo hasta la primera revisión | Apertura | Primera revisión de alguien que no sea el autor |
| Tiempo de revisión | Primera revisión | Aprobación |
| Tiempo hasta el merge | Aprobación | Merge |

</div>

## ¿Qué es un buen cycle time?

No hay un número universal; depende del tamaño del equipo, de las zonas horarias y del tamaño de los pull requests. Muchos equipos aspiran a fusionar la mayoría de los pull requests en uno o dos días. La tendencia importa más que el valor: si la mediana no deja de subir, mira primero el [tiempo hasta la primera revisión](/es/glossary/time-to-first-review/) y el tamaño de los pull requests.

## ¿Cómo lo mide Whoships?

El [monitor Salud del flujo](/es/watchers/pull-request-cycle-time/) de Whoships muestra la mediana del cycle time de los pull requests fusionados en los últimos 14 días en los repositorios que sigues, junto con la mediana del tiempo hasta la primera revisión, la proporción de pull requests que recibieron una revisión y los pull requests atascados ahora mismo: [estancados](/es/glossary/stale-pull-request/), sin revisión tras un día o con más de 1000 líneas cambiadas. Se calcula en tu Mac a partir de la API de GitHub.

## Relacionado

- [Lead time de los cambios](/es/glossary/lead-time-for-changes/)
- [Cuellos de botella en la revisión de código](/es/guides/code-review-bottlenecks-github/)
