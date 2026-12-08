---
title: "Qué es la frecuencia de despliegue (métrica DORA)"
h1: Frecuencia de despliegue (deployment frequency)
short: Frecuencia de despliegue
description: "La frecuencia de despliegue es cada cuánto un equipo lleva cambios a producción, una métrica DORA. Cómo se cuenta con GitHub y qué dice su tendencia."
updated: 2026-12-08
order: 1
faqItems:
  - ["¿Qué cuenta como despliegue?", "Un cambio que llega a producción. Con datos de GitHub es un despliegue a un entorno de producción, una release publicada o un merge a una rama de producción, según cómo entregue el repositorio."]
  - ["¿Desplegar más a menudo es siempre mejor?", "Despliegues más frecuentes y más pequeños suelen significar menos riesgo por despliegue y una respuesta más rápida. Es una señal sobre el tamaño de los lotes y la salud del pipeline, no un objetivo que maquillar."]
  - ["¿Por repositorio o por equipo?", "Las dos cosas son útiles. Por repositorio se ve qué servicios entregan poco; el total de la organización muestra el ritmo general."]
---
<p class="answer">La frecuencia de despliegue (deployment frequency) es cada cuánto un equipo despliega en producción, contada en un periodo, por ejemplo en despliegues por semana. Es una de las métricas DORA de rendimiento de la entrega de software. Los equipos que despliegan a menudo suelen entregar cambios más pequeños, que son más fáciles de revisar, probar y revertir.</p>

## ¿Cómo se calcula?

**Número de despliegues a producción ÷ duración del periodo.** La propia guía de DORA también permite medirla como el tiempo entre despliegues.

Lo difícil es decidir qué es un despliegue. Con datos de GitHub:

<div class="table">

| Cómo entrega el repositorio | Qué contar |
|---|---|
| Despliega desde GitHub Actions con `environment: production` | Los despliegues a ese entorno |
| Publica releases de GitHub | Las releases |
| Despliegue continuo desde `main` | Los merges a la rama de producción |

</div>

## ¿Cómo la mide Whoships?

El [monitor Entrega (DORA)](/es/watchers/dora-metrics/) revisa cada repositorio en ese orden, primero los Deployments, y muestra qué fuente ha usado. Cuenta los despliegues de los últimos 30 días, por repositorio y para la organización, con el cambio frente al periodo anterior. Los nombres de las ramas y los entornos de producción están en Ajustes › Reglas. Paso a paso en [cómo medir las métricas DORA desde GitHub](/es/guides/dora-metrics-github/).

Whoships etiqueta el resultado con un nivel: **Élite** con 7 o más despliegues a la semana, **Alto** con 1 o más, **Medio** con uno cada cuatro semanas o más, **Bajo** por debajo. Toma el nivel como una guía aproximada y la tendencia como la señal de verdad.

## Relacionado

- [Lead time de los cambios](/es/glossary/lead-time-for-changes/)
- [Registrar despliegues con GitHub Deployments](/es/guides/github-deployments-production/)
