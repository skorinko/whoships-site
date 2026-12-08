---
title: "¿Por qué ha fallado mi ejecución de GitHub Actions?"
h1: ¿Por qué ha fallado mi ejecución de GitHub Actions?
short: Por qué falló GitHub Actions
description: "Encuentra rápido por qué ha fallado GitHub Actions: lee el paso fallido y el final del log, y detecta causas como timeouts, disco o tests inestables."
layout: article.njk
order: 4
updated: 2026-11-20
faqItems:
  - ["¿Dónde está el error en un log de GitHub Actions?", "Abre la ejecución fallida, haz clic en el job fallido y despliega el paso con la cruz roja. El error está casi siempre en las últimas 20 a 50 líneas de ese paso."]
  - ["¿Por qué ha fallado mi job sin ningún mensaje de error?", "Normalmente porque se detuvo el runner: el job llegó a su tiempo máximo, la ejecución se canceló o el runner se quedó sin memoria o sin disco. El resumen o las anotaciones del job dicen cuál fue."]
  - ["¿Cómo sé si un test es inestable?", "Vuelve a ejecutar solo los jobs fallidos. Si el mismo commit pasa sin cambios, el fallo era inestable. Whoships señala los workflows en los que esto ocurre dos o más veces en una semana."]
---
<p class="answer">Para saber por qué ha fallado una ejecución de GitHub Actions, abre la ejecución, haz clic en el job fallido y despliega el paso con la cruz roja: el motivo está casi siempre en las últimas líneas del log de ese paso. El nombre del paso (Test, Lint, Build) te dice el tipo de fallo antes de leer nada. Mensajes como timeouts, cancelaciones o “no space left on device” apuntan al runner, no a tu código.</p>

## Lee el fallo en tres pasos

1. **Mira la conclusión del check.** En el pull request, un check que dice *Cancelled* o *Timed out* ha fallado por un motivo distinto que uno que dice *Failure*. Cancelled suele significar que un push más reciente sustituyó a la ejecución.
2. **Mira el nombre del paso fallido.** Abre el job. El primer paso con una cruz roja es el que ha fallado: `Run tests`, `Lint`, `Build`, `Deploy`, `Migrate database`. Eso ya te dice de quién es el problema.
3. **Lee el final del log de ese paso.** Baja hasta el final del paso fallido. Los ejecutores de tests imprimen ahí un resumen de los fallos; los compiladores imprimen el primer error un poco más arriba. Si el log es largo, busca en él (con el cuadro de arriba a la derecha de la vista del log) `error`, `FAIL` o `Error:`.

## Causas habituales y qué aspecto tienen

<div class="table">

| Causa | Línea típica del log | Qué hacer |
|---|---|---|
| Tests que fallan | `FAIL`, `AssertionError`, `1 failed` | Arregla el test o el código; vuelve a ejecutarlo si se sabe que es inestable |
| Lint o tipos | `error  'x' is defined but never used`, `TS2322` | Ejecuta el linter o el comprobador de tipos en local |
| Error de build | `error:`, `cannot find module`, `exit code 1` del compilador | Revisa las dependencias y el lockfile |
| Tiempo agotado | `The job running on runner … has exceeded the maximum execution time` | Sube `timeout-minutes` o acelera el job |
| Sin espacio en disco | `No space left on device` | Limpia cachés o imágenes de Docker, o usa un runner más grande |
| Sin memoria | `Killed`, `exit code 137`, `JavaScript heap out of memory` | Reduce el paralelismo o sube los límites de memoria |
| Red | `ETIMEDOUT`, `Could not resolve host`, `429 Too Many Requests` | Reintenta, cachea las dependencias o revisa el estado del registro |
| Permisos | `Resource not accessible by integration`, `403` | Define `permissions:` para el `GITHUB_TOKEN`, o revisa los secrets |
| Workflow no válido | `Invalid workflow file` | Corrige el YAML; GitHub muestra la línea |
| Esperando aprobación | La ejecución espera a un entorno | Un revisor aprueba el despliegue |

</div>

Revisa también [githubstatus.com](https://www.githubstatus.com): cuando GitHub Actions tiene una incidencia, muchas ejecuciones fallan a la vez por motivos que no tienen nada que ver con tu código.

## ¿Es inestable?

Haz clic en **Re-run jobs › Re-run failed jobs**. Si el mismo commit pasa sin ningún cambio, el fallo era inestable. Una ejecución inestable es ruido. Que el mismo workflow solo pase al reintentar varias veces por semana es un problema que vale la pena arreglar, porque la gente aprende a ignorar las builds en rojo.

## Mira el motivo sin abrir el log

[Whoships](/es/watchers/github-actions-failures/) lee los fallos por ti. Para tus propios pull requests, su monitor Me necesita muestra el motivo por el que ha fallado un check directamente en el widget: tests, lint, comprobación de tipos, build, análisis de seguridad, despliegue, migraciones, tiempo agotado, cancelado, sin espacio en disco, sin memoria, red, conflicto de merge, acceso denegado, workflow no válido, requiere aprobación o problema del runner. Lo averigua a partir de la conclusión del check, el nombre del paso fallido y el final del log del job, y lee cada log una sola vez.

Para toda la organización, el [monitor Salud de la CI](/es/watchers/github-actions-failures/) lista los workflows que fallan a menudo, los workflows inestables, los que se han vuelto un 30 % más lentos, el tiempo de espera de runners y los runners autoalojados desconectados, y el [monitor Atención](/es/watchers/red-ci-force-pushes/) avisa cuando `main` se pone en rojo.
