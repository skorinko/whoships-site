---
title: "¿Por qué va lento GitHub Actions? Cola y duración"
h1: ¿Por qué va lento GitHub Actions? Tiempo en cola frente a tiempo de ejecución
short: GitHub Actions lento
description: "¿La CI va lenta porque los jobs esperan un runner o porque tardan mucho? Cómo saberlo en GitHub Actions, los límites por plan y qué arreglar primero."
updated: 2026-12-08
order: 15
faqItems:
  - ["¿Cuántos jobs pueden ejecutarse a la vez en los runners alojados por GitHub?", "En los runners estándar: 20 en Free, 40 en Pro, 60 en Team y 500 en Enterprise, con 5 jobs de macOS a la vez en Free, Pro y Team y 50 en Enterprise. Los jobs que superan el límite esperan en la cola."]
  - ["¿Dónde veo el tiempo en cola?", "En los Insights de tu organización o repositorio, las métricas de rendimiento de Actions muestran el tiempo medio en cola, el tiempo de ejecución y la tasa de fallos de los jobs, desglosados por workflow, job, tipo de runner y sistema operativo."]
  - ["¿Cuál es el timeout predeterminado de un job?", "360 minutos (6 horas) para un job en runners alojados por GitHub. Pon un <code>timeout-minutes</code> más bajo para que los jobs atascados fallen rápido."]
---
<p class="answer">GitHub Actions parece lento por uno de dos motivos: los jobs esperan en la cola a que quede libre un runner, o los propios jobs tardan mucho. El tiempo en cola crece cuando llegas al límite de concurrencia de tu plan o cuando los runners autoalojados están ocupados o desconectados; el tiempo de ejecución crece con los tests, las builds y las cachés. Mira las métricas de rendimiento de Actions de GitHub para saber cuál es antes de cambiar nada.</p>

<p class="small">Datos sobre GitHub comprobados en GitHub Docs y el changelog de GitHub el 8 de diciembre de 2026.</p>

## ¿Tiempo en cola o tiempo de ejecución?

<div class="table">

| Síntoma | Causa probable | Primer arreglo |
|---|---|---|
| Los jobs se quedan en “Queued” durante minutos | Se ha alcanzado el límite de concurrencia, o los runners autoalojados están ocupados o desconectados | Menos jobs en paralelo por push, más runners, `concurrency` para cancelar ejecuciones obsoletas |
| Los jobs de macOS tardan especialmente en empezar | Poca concurrencia de macOS (5 en la mayoría de planes) | Ejecutar en macOS solo lo que necesita macOS |
| Ejecuciones largas que antes eran cortas | Han crecido los tests o la build, fallos de caché | Cachear dependencias, dividir los tests, revisar qué ha cambiado |
| Ejecuciones largas al azar | Red, registros, runners ruidosos | Reintentos en las descargas, timeouts, runners más grandes |

</div>

## Límites de concurrencia por plan

<div class="table">

| Plan | Jobs simultáneos | macOS a la vez |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

Los runners más grandes permiten hasta 1000 jobs simultáneos en Team y Enterprise. Un job en runners alojados por GitHub puede durar como mucho 6 horas, el `timeout-minutes` predeterminado es 360, y los jobs para runners autoalojados esperan en la cola hasta 24 horas.

## Dónde mirar en GitHub

- **Métricas de rendimiento de Actions** (Insights de la organización o del repositorio, todos los planes de GitHub Cloud): tiempo medio en cola, tiempo medio de ejecución y tasa de fallos de los jobs, por workflow, job, repositorio, sistema operativo y tipo de runner, con hasta un año de historial.
- **Settings › Actions › Runners**: los runners autoalojados como Idle, Active u Offline.

## Elimina primero las ejecuciones inútiles

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Esto cancela la ejecución anterior de una rama cuando llega un nuevo push, y suele ser la forma más barata de acortar las colas.

## Vigílalo

El [monitor Salud de la CI](/es/watchers/github-actions-failures/) de Whoships se actualiza cada hora y muestra la tasa de éxito en 7 días, la mediana de duración, el tiempo de espera de runners (percentil 90), señalando los repositorios donde los jobs esperan más de 5 minutos, los workflows cuyas ejecuciones recientes son un 30 % más lentas, los runners autoalojados desconectados (con acceso de administrador de la organización) y en qué se va el tiempo de CI. Consulta también [tests inestables en GitHub Actions](/es/guides/flaky-tests-github-actions/).
