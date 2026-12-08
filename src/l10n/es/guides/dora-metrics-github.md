---
title: "Cómo medir las métricas DORA desde GitHub, sin plataforma"
h1: Mide las métricas DORA desde GitHub sin una plataforma de métricas
short: Métricas DORA desde GitHub
description: "Cómo medir la frecuencia de despliegue, el lead time, la tasa de fallos y el tiempo de recuperación solo con datos de GitHub, y los límites del cálculo."
layout: article.njk
order: 3
updated: 2026-11-20
faqItems:
  - ["¿GitHub muestra por sí mismo las métricas DORA?", "No como un informe listo de las cuatro métricas DORA. Los datos están ahí (Deployments, releases, pull requests y merges), así que herramientas y scripts pueden calcularlas."]
  - ["¿Qué cuenta como despliegue si no usamos GitHub Deployments?", "Una release, o un merge a una rama de producción como main. Whoships usa los Deployments cuando un repositorio los tiene; si no, las releases; y si no, los merges."]
  - ["¿Cómo pueden los datos de GitHub saber que un despliegue ha fallado?", "Por el arreglo que llega después. Whoships cuenta un despliegue como fallido cuando un hotfix o un revert llega en las 24 horas siguientes, y mide el tiempo de recuperación hasta que se entrega ese arreglo."]
  - ["¿Son estas cifras lo bastante buenas para comparar equipos?", "No. Las métricas DORA sirven para que un equipo vea su propia tendencia. Cada repositorio despliega de una forma distinta, así que comparar equipos con estas cifras lleva a conclusiones erróneas."]
---
<p class="answer">Puedes medir las cuatro métricas DORA solo con GitHub. Los despliegues salen de los GitHub Deployments, de las releases o de los merges a una rama de producción. El lead time va desde el primer commit de un pull request hasta el despliegue que lo entregó, y un hotfix o un revert poco después de un despliegue lo marca como fallido. Whoships lo hace en tu Mac para una organización entera, sin servidor ni cambios en el pipeline.</p>

## Las cuatro métricas DORA

DORA (DevOps Research and Assessment) describe la entrega de software con cuatro medidas:

<div class="table">

| Métrica | Pregunta | A partir de datos de GitHub |
|---|---|---|
| Frecuencia de despliegue | ¿Cada cuánto llevamos cambios a producción? | Contar los despliegues a producción por semana |
| Lead time de los cambios | ¿Cuánto se tarda del commit a producción? | Primer commit de un PR fusionado → el despliegue que lo incluyó |
| Tasa de fallos en cambios | ¿Cada cuánto un despliegue necesita un arreglo? | Despliegues seguidos de un hotfix o un revert ÷ todos los despliegues |
| Tiempo de recuperación | ¿Cuánto se tarda en arreglar un despliegue fallido? | Despliegue fallido → el despliegue del arreglo |

</div>

Los informes DORA recientes llaman a la última “failed deployment recovery time” (tiempo de recuperación de un despliegue fallido). Mide lo mismo.

## Paso 1: decide qué es un despliegue

Esta es la decisión que más importa. Cada repositorio suele encajar en uno de estos tres patrones:

1. **GitHub Deployments.** Si tus workflows crean despliegues a un entorno llamado `production` (GitHub Actions lo hace cuando un job define `environment: production`), esos son tus despliegues. Es la fuente más precisa.
2. **Releases.** Si entregas publicando una release de GitHub, cada release es un despliegue.
3. **Merges a una rama de producción.** Con despliegue continuo desde `main`, cada merge a `main` es un despliegue.

Whoships busca cada fuente en ese orden, repositorio por repositorio, y el [monitor Entrega](/es/watchers/dora-metrics/) muestra cuál ha usado. Los nombres de las ramas de producción (`main`, `master`, `production`, `prod`, `release/*`) y de los entornos (`production`, `prod`, `live`) se pueden cambiar en Ajustes › Reglas.

## Paso 2: decide qué es un fallo

GitHub no sabe nada de incidencias, pero ve cómo las arreglan los equipos. Es razonable considerar un despliegue como «fallido» cuando, en menos de un día, el equipo entrega:

- un revert (un PR cuyo título empieza por “Revert”);
- una rama de hotfix, como `hotfix/*`;
- un PR con la etiqueta `hotfix`, `incident`, `sev1` o `sev2`.

Whoships usa por defecto una ventana de 24 horas y estos patrones. Si tu equipo etiqueta las incidencias de otra forma, cambia los patrones para que la tasa de fallos en cambios signifique algo.

## Paso 3: fíjate en la tendencia, no en el nivel

Cada métrica cae en un nivel de rendimiento DORA, de Bajo a Élite. Los niveles sirven como guía aproximada, pero lo que de verdad te dice algo es la tendencia: un lead time que pasa poco a poco de un día a cuatro, o fallos que aumentan tras una gran refactorización. Whoships muestra cada métrica con su cambio frente al periodo anterior, por repositorio y para la organización.

## Dónde se quedan cortas las métricas DORA basadas solo en GitHub

- **Incidencias que no son cambios de código.** Un rollback volviendo a desplegar una build antigua, un cambio de feature flag o un cambio de configuración fuera de GitHub no aparecerán como fallo.
- **Monorepos con muchos servicios.** Los merges a `main` cuentan como un solo flujo de despliegues, salvo que cada servicio despliegue en su propio entorno de GitHub.
- **Despliegues manuales.** Si la gente despliega desde su portátil, GitHub nunca lo ve. Crear un GitHub Deployment desde tu script de despliegue lo soluciona.

Si necesitas datos de incidencias de PagerDuty o Jira, o cifras por equipo para muchos equipos, una plataforma dedicada lo hace mejor. Consulta [Whoships vs plataformas de métricas de ingeniería](/es/compare/whoships-vs-engineering-metrics-platforms/).

## Pruébalo con tu organización

[Descarga Whoships](/download), elige **Probar con datos de ejemplo** para ver la tarjeta Entrega con una organización inventada y después inicia sesión con GitHub. Seguir tu propia organización es gratis durante 14 días.
