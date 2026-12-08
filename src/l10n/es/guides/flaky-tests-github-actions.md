---
title: "Encontrar y arreglar tests inestables en GitHub Actions"
h1: Tests inestables en GitHub Actions
short: Tests inestables en GitHub Actions
description: "Cómo distinguir un test inestable de un fallo real en GitHub Actions, encontrar los que más fallan y arreglarlos o aislarlos antes de que se ignore la CI."
updated: 2026-12-08
order: 11
faqItems:
  - ["¿GitHub Actions detecta los tests inestables?", "No como función: GitHub Actions no tiene ningún informe de tests inestables integrado. Puedes volver a ejecutar los jobs fallidos y comparar, o usar una herramienta que siga las ejecuciones a lo largo del tiempo, como el monitor Salud de la CI de Whoships."]
  - ["¿Cuántas veces puedo volver a ejecutar un workflow?", "Hasta 50 veces por ejecución, en los 30 días siguientes a la ejecución original."]
  - ["¿Debería reintentar automáticamente los tests inestables?", "Solo como parche temporal. Los reintentos esconden el problema y hacen la CI más lenta. Arregla el test o muévelo a un job en cuarentena que no bloquee los merges."]
---
<p class="answer">Un test inestable (flaky) en GitHub Actions es uno que falla y después pasa en el mismo commit sin ningún cambio. Para confirmarlo, usa <strong>Re-run failed jobs</strong>: si la nueva ejecución pasa, el fallo era inestable. GitHub no informa por sí mismo de los tests inestables, así que sigue qué workflows solo pasan al reintentar, y después arregla o pon en cuarentena los tests responsables.</p>

<p class="small">Datos sobre GitHub comprobados en GitHub Docs el 8 de diciembre de 2026.</p>

## Confirma que es inestable

1. Abre la ejecución fallida y haz clic en **Re-run jobs › Re-run failed jobs** (o `gh run rerun RUN_ID --failed`).
2. Si pasa sin cambios, apunta el test que falló la primera vez.
3. Mira los fallos anteriores del mismo workflow: los mismos pocos tests suelen explicar la mayoría.

Se puede volver a ejecutar hasta 30 días después de la ejecución original, como mucho 50 veces por ejecución.

## Causas habituales en la CI

- **Tiempos:** esperas fijas, timeouts demasiado justos para un runner cargado, condiciones de carrera.
- **Estado compartido:** tests que dependen del orden, de una base de datos compartida o de archivos que quedaron de antes.
- **Servicios externos:** llamadas de red reales, registros de paquetes, límites de peticiones.
- **Runners:** poca memoria o poco disco en los runners alojados; vecinos ruidosos en los autoalojados.
- **Fechas y zonas horarias:** tests que se rompen a medianoche UTC o el día uno del mes.

## Arreglar o poner en cuarentena

1. **Arréglalo** si la causa está clara: espera a que se cumplan las condiciones en lugar de dormir, aísla el estado, simula la red.
2. **Ponlo en cuarentena** si no: mueve el test a un job aparte que se ejecute pero no bloquee los merges, y síguelo.
3. **No dejes que los reintentos se vuelvan permanentes.** Los reintentos automáticos hacen la CI más lenta y esconden nuevos tests inestables.

## Sigue los workflows inestables de toda la organización

El [monitor Salud de la CI](/es/watchers/github-actions-failures/) de Whoships se actualiza cada hora y marca un workflow como inestable cuando, en una semana, al menos dos ejecuciones pasaron solo después de fallar: el mismo commit falló y pasó, o una nueva ejecución pasó. Cinco o más lo suben a aviso. También muestra la tasa de éxito de la organización, las ejecuciones que solo pasaron al reintentar, los workflows más lentos y el [tiempo de espera de runners](/es/guides/slow-github-actions-runner-queue/). Consulta también [test inestable](/es/glossary/flaky-test/) en el glosario.
