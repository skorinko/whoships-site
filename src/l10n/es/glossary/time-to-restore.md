---
title: "Qué es el tiempo de recuperación (time to restore)"
h1: Tiempo de recuperación (time to restore)
short: Tiempo de recuperación
description: "El tiempo de recuperación (failed deployment recovery time en DORA) es lo que se tarda en recuperarse de un despliegue fallido. Cómo medirlo con GitHub."
updated: 2026-12-08
order: 4
faqItems:
  - ["¿El tiempo de recuperación es lo mismo que el MTTR?", "Casi. DORA lo llamaba antes time to restore service (a menudo escrito MTTR). Desde 2023 mide en concreto la recuperación de despliegues fallidos, como failed deployment recovery time, y deja fuera las caídas que no ha causado un cambio."]
  - ["¿Por qué usar la mediana?", "Una sola incidencia larga puede dominar una media. La mediana muestra cuánto tarda una recuperación típica."]
  - ["¿Cómo lo acorto?", "Haz que los rollbacks y los hotfixes sean rápidos: despliegues pequeños, un camino rápido a producción para los arreglos y feature flags para desactivar un cambio sin desplegar."]
---
<p class="answer">El tiempo de recuperación (time to restore) es lo que se tarda en recuperarse después de que falle un despliegue, hasta que los usuarios vuelven a tener software que funciona. DORA lo llama ahora failed deployment recovery time y solo cuenta los fallos causados por un cambio, no las caídas sin relación. Es la contrapartida de estabilidad del lead time: lo rápido que puedes arreglar, no solo lo rápido que puedes entregar.</p>

## ¿Cómo se calcula?

Para cada despliegue fallido: **momento en que el arreglo llegó a producción − momento del despliegue fallido**, y después la mediana en un periodo.

Con datos de GitHub, el arreglo suele ser:

- el hotfix o el revert que siguió al despliegue fallido, o
- el siguiente despliegue correcto.

## ¿Cómo lo mide Whoships?

El [monitor Entrega (DORA)](/es/watchers/dora-metrics/) marca un despliegue como fallido cuando un hotfix o un revert llega en las 24 horas siguientes, o cuando el despliegue falló, y mide el tiempo hasta ese arreglo o hasta el siguiente despliegue correcto. Los despliegues fallidos recientes aparecen en la lista con una etiqueta «Recuperado en». La mediana cubre los últimos 30 días.

Niveles de Whoships: **Élite** por debajo de una hora, **Alto** por debajo de un día, **Medio** por debajo de una semana, **Bajo** por encima.

## Relacionado

- [Tasa de fallos en cambios](/es/glossary/change-failure-rate/)
- [Mide las métricas DORA desde GitHub](/es/guides/dora-metrics-github/)
