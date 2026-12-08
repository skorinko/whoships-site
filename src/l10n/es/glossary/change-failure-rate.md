---
title: "Qué es la tasa de fallos en cambios (métrica DORA)"
h1: Tasa de fallos en cambios (change failure rate)
short: Tasa de fallos en cambios
description: "La tasa de fallos en cambios es el porcentaje de despliegues que necesitan un arreglo, rollback o hotfix. Cómo se mide con datos de GitHub y sus límites."
updated: 2026-12-08
order: 3
faqItems:
  - ["¿Qué cuenta como cambio fallido?", "Un despliegue que necesitó una intervención inmediata, como un rollback, un hotfix o un parche. Un bug encontrado semanas después normalmente no cuenta."]
  - ["¿Cómo puede saber GitHub que un despliegue ha fallado?", "Por lo que viene después. Un revert o un hotfix fusionado poco después de un despliegue, o un despliegue que GitHub da por fallido, lo marcan. Así se escapan las incidencias que se arreglan fuera de GitHub, como un cambio de feature flag."]
  - ["¿Es buena una tasa de fallos en cambios del 0 %?", "Durante un periodo largo, normalmente significa que los fallos no se están detectando o etiquetando. Comprueba que los hotfixes y los reverts siguen los patrones que busca tu herramienta."]
---
<p class="answer">La tasa de fallos en cambios (change failure rate) es el porcentaje de despliegues a producción que necesitan una intervención inmediata, como un rollback o un hotfix. Es una de las métricas DORA de estabilidad de la entrega. Léela junto con la frecuencia de despliegue: entregar más a menudo solo es un avance si los cambios no fallan más a menudo.</p>

## ¿Cómo se calcula?

**Despliegues que necesitaron un arreglo ÷ todos los despliegues**, en un periodo.

GitHub no sabe nada de incidencias, pero ve cómo las arreglan los equipos. Un despliegue cuenta como fallido cuando, poco después:

- se fusiona un revert (un pull request cuyo título empieza por “Revert”);
- se fusiona un hotfix (una rama `hotfix/*`, o una etiqueta como `hotfix`, `incident`, `sev1`, `sev2`);
- o GitHub informa de que el propio despliegue ha fallado.

## ¿Cómo la mide Whoships?

El [monitor Entrega (DORA)](/es/watchers/dora-metrics/) cuenta un despliegue como fallido cuando un hotfix o un revert llega en las 24 horas siguientes, o cuando el despliegue falló. Los patrones de rama, etiqueta y título de los hotfixes están en Ajustes › Reglas, para que encajen con los hábitos de tu equipo. Muestra la tasa de los últimos 30 días por repositorio y en total, y lista los despliegues fallidos recientes con lo que se tardó en arreglarlos.

Niveles de Whoships: **Élite** con un 5 % o menos, **Alto** hasta un 10 %, **Medio** hasta un 15 %, **Bajo** por encima.

## Dónde se queda corta la estimación

Los rollbacks hechos volviendo a desplegar una build antigua, los cambios de feature flag y los cambios de configuración fuera de GitHub no aparecen. Si tus incidencias se registran en otro sitio, una plataforma que lea tu herramienta de incidencias lo mide con más precisión; consulta [Whoships vs plataformas de métricas de ingeniería](/es/compare/whoships-vs-engineering-metrics-platforms/).

## Relacionado

- [Tiempo de recuperación](/es/glossary/time-to-restore/)
- [Frecuencia de despliegue](/es/glossary/deployment-frequency/)
