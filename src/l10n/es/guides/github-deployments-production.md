---
title: "Registrar despliegues a producción con GitHub Deployments"
h1: Registra los despliegues a producción con GitHub Deployments
short: GitHub Deployments para producción
description: "Cómo un job de GitHub Actions con environment: production registra despliegues, dónde verlos, qué permite cada plan y por qué DORA los necesita."
updated: 2026-12-08
order: 12
faqItems:
  - ["¿Cómo creo un despliegue de GitHub desde un workflow?", "Añade <code>environment: production</code> al job que despliega. GitHub registra entonces un despliegue para ese entorno y actualiza su estado mientras se ejecuta el job."]
  - ["¿Puedo usar entornos gratis en repositorios privados?", "En GitHub Free, los entornos solo funcionan en repositorios públicos. GitHub Pro y Team pueden configurarlos en repositorios privados, pero los revisores obligatorios y los temporizadores de espera en repositorios privados requieren GitHub Enterprise."]
  - ["¿Necesito Deployments para las métricas DORA?", "No, pero las hacen más precisas. Sin ellos, las herramientas tienen que deducir los despliegues de las releases o de los merges a una rama de producción, y no ven los despliegues que fallaron."]
---
<p class="answer">Para registrar los despliegues a producción en GitHub, añade <code>environment: production</code> al job de GitHub Actions que despliega. GitHub registra entonces un despliegue cada vez que se ejecuta el job, con un estado que sigue al job: en curso, correcto o fallido. La página Deployments del repositorio muestra el historial, y las herramientas que miden las métricas DORA pueden contar despliegues reales en lugar de deducirlos de los merges.</p>

<p class="small">Datos sobre GitHub comprobados en GitHub Docs el 8 de diciembre de 2026.</p>

## Configúralo

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

La primera ejecución crea el entorno `production` si no existe. También puedes crearlo en **Settings › Environments** para añadirle reglas de protección y secrets.

## Qué registra GitHub

- Un **despliegue** para el entorno cada vez que se ejecuta el job.
- **Estados del despliegue** a medida que avanza el job: queued, in progress, success, failure, error o inactive.
- El commit, la ejecución del workflow y la URL del entorno, si la defines.

Los encontrarás en la página principal del repositorio, en **Deployments** en la barra lateral derecha: los despliegues activos, una línea de tiempo por entorno y el historial completo.

## Protección de entornos según el plan

<div class="table">

| Función | Free | Pro / Team | Enterprise |
|---|---|---|---|
| Entornos en repositorios privados | No | Sí | Sí |
| Reglas de ramas y tags de despliegue | Repos públicos | Sí | Sí |
| Secrets y variables de entorno | Repos públicos | Sí | Sí |
| Revisores obligatorios, temporizadores de espera (repos privados) | No | No | Sí |

</div>

## Por qué importa para las métricas DORA

La [frecuencia de despliegue](/es/glossary/deployment-frequency/), el [lead time](/es/glossary/lead-time-for-changes/), la [tasa de fallos en cambios](/es/glossary/change-failure-rate/) y el [tiempo de recuperación](/es/glossary/time-to-restore/) dependen de saber cuándo cambió producción. Las releases y los merges a `main` son suposiciones; un despliegue a `production` es un hecho, también cuando falla.

El [monitor Entrega (DORA)](/es/watchers/dora-metrics/) de Whoships usa primero los Deployments a un entorno de producción cuando un repositorio los tiene; si no, las releases; y si no, los merges a una rama de producción, y muestra qué fuente usa cada repositorio. Los nombres de entorno que cuentan como producción (`production`, `prod`, `live` por defecto) están en Ajustes › Reglas.
