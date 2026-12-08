---
title: "Qué es el tiempo hasta la primera revisión de un PR"
h1: Tiempo hasta la primera revisión (time to first review)
short: Tiempo hasta la primera revisión
description: "El tiempo hasta la primera revisión es lo que espera un pull request hasta que lo revisa alguien que no es su autor. Cómo medirlo y mejorarlo."
updated: 2026-12-08
order: 6
faqItems:
  - ["¿Los comentarios cuentan como primera revisión?", "En Whoships cuenta una revisión enviada en GitHub: aprobar, solicitar cambios o comentar como revisión. Los comentarios normales de la conversación no cuentan."]
  - ["¿Y las revisiones de bots?", "Whoships cuenta cualquier revisión enviada por una cuenta distinta de la del autor, así que un bot de revisión que envía revisiones cuenta como primera revisión. Si tu equipo usa uno, ten eso en cuenta al leer la cifra."]
  - ["¿Cómo reduzco el tiempo hasta la primera revisión?", "Pide revisión a una persona concreta en lugar de solo a un equipo, mantén los pull requests pequeños, reparte la carga de revisiones y haz visibles los pull requests que esperan, por ejemplo en un widget de escritorio."]
---
<p class="answer">El tiempo hasta la primera revisión es lo que espera un pull request desde que se abre hasta que lo revisa alguien que no es su autor. Es la parte del cycle time que con más frecuencia crece sin que nadie se dé cuenta, porque el autor está bloqueado mientras nadie se siente responsable. Usa como medida del equipo la mediana de los pull requests recientes.</p>

## ¿Cómo se calcula?

Para cada pull request: **primera revisión de alguien que no sea el autor − momento de apertura**, y después la mediana en un periodo. Los pull requests que todavía no tienen revisión se siguen mejor como lista que como número: son los que están esperando ahora mismo.

## Por qué importa

Un pull request que espera su primera revisión bloquea a su autor, que empieza otra cosa y pierde el contexto. Los tiempos largos hasta la primera revisión también hacen más grandes los pull requests, porque la gente agrupa cambios para no esperar dos veces.

## ¿Cómo lo mide Whoships?

El [monitor Salud del flujo](/es/watchers/pull-request-cycle-time/) muestra la mediana del tiempo hasta la primera revisión de los pull requests abiertos en los últimos 14 días en los repositorios que sigues, y lista los que necesitan atención ahora:

- pull requests sin revisión un día después de abrirse;
- revisores con tres o más solicitudes de revisión pendientes, el cuello de botella habitual.

Quien espera ve su parte en [Estoy esperando](/es/watchers/my-pull-requests-waiting-on-review/), con a quién está esperando y desde cuándo.

## Relacionado

- [Cycle time de un pull request](/es/glossary/pull-request-cycle-time/)
- [Detecta los cuellos de botella en la revisión de código](/es/guides/code-review-bottlenecks-github/)
- [Ve todos los pull requests que esperan tu revisión](/es/guides/pull-requests-waiting-for-review-github/)
