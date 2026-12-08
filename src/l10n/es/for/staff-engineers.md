---
title: "Whoships para staff engineers: revisiones y CI en rojo"
h1: Whoships para staff engineers
short: Para staff engineers
description: "Cómo usan Whoships los staff engineers: revisiones que te esperan, CI en rojo en main, force pushes y PRs atascados, en el escritorio del Mac."
updated: 2026-12-08
order: 1
faqItems:
  - ["¿Whoships es útil si no dirijo a nadie?", "Sí. La mayor parte de lo que vigila un staff engineer no son personas sino código en movimiento: revisiones que te esperan, tus propios pull requests, CI en rojo en main y pull requests atascados en revisión. Eso son Me necesita, Atención y Salud del flujo."]
  - ["¿Puedo seguir solo los repositorios de los que me encargo?", "Sí. En Ajustes › Repositorios eliges qué repositorios sigue Whoships. Los monitores de toda la organización solo miran esos."]
  - ["¿Me avisará de todo?", "No. Por defecto, las notificaciones son para elementos nuevos de nivel aviso o superior, y puedes subir o bajar ese nivel. La primera actualización tras abrir la app no repite alertas antiguas."]
---
<p class="answer">Los staff engineers revisan más código del que escriben, y son los primeros en darse cuenta cuando <code>main</code> se pone en rojo o entra un cambio arriesgado. Whoships mantiene esas señales en el escritorio de tu Mac: cada revisión que te piden a ti o a tus equipos, tus propios pull requests y por qué ha fallado su CI, y alertas de toda la organización como CI en rojo, force pushes y merges que se saltaron la revisión.</p>

## ¿Qué necesita ver un staff engineer?

<div class="table">

| Pregunta | Monitor | Actualización |
|---|---|---|
| ¿Qué revisiones me esperan? | [Me necesita](/es/watchers/pull-requests-waiting-for-my-review/) | 3 minutos |
| ¿Cuáles de mis PRs están bloqueados, y por quién? | [Estoy esperando](/es/watchers/my-pull-requests-waiting-on-review/) | 3 minutos |
| ¿Hay algo ardiendo? `main` en rojo, force pushes, merges sin revisión | [Atención](/es/watchers/red-ci-force-pushes/) | 15 minutos |
| ¿Qué pull requests están atascados y quién es el cuello de botella? | [Salud del flujo](/es/watchers/pull-request-cycle-time/) | 15 minutos |
| ¿Qué workflows son inestables o se están volviendo más lentos? | [Salud de la CI](/es/watchers/github-actions-failures/) | 60 minutos |

</div>

## Una distribución del escritorio que funciona

- Un **widget extragrande** con Me necesita y Atención uno al lado del otro: tu cola a la izquierda, los incendios de la organización a la derecha.
- Debajo, un widget **mediano de Salud del flujo**, para los pull requests estancados y los cuellos de botella en revisión.
- El contador de la **barra de menús** para cuando las ventanas tapan el escritorio. Su ventana emergente muestra Me necesita, Estoy esperando y Atención.

Si prefieres una sola vista, activa en su lugar el [panel de escritorio](/es/github-dashboard-mac/): todos los monitores como tarjetas detrás de tus ventanas, lo más urgente primero.

## Por qué importa el motivo del fallo de la CI

Cuando fallan los checks de tu pull request, Whoships muestra por qué, a partir del paso fallido y del final del log del job: tests, lint, comprobación de tipos, build, tiempo agotado, sin espacio en disco, sin memoria, red, acceso denegado y más. De un vistazo sabes si es tu código o el runner, sin abrir el log. Más en [¿por qué ha fallado mi ejecución de GitHub Actions?](/es/guides/why-github-actions-failed/)

## Configúralo en cinco minutos

1. [Descarga Whoships](/download) y haz clic en **Probar con datos de ejemplo** para ver todos los monitores con una organización inventada.
2. Inicia sesión con GitHub y elige la organización. Si restringe las apps OAuth, un propietario aprueba Whoships una vez; consulta [cómo conseguir que una organización apruebe una app OAuth](/es/guides/github-org-approve-oauth-app/).
3. En Ajustes › Repositorios, elige los repositorios que te interesan.
4. Añade los widgets ([cómo añadir widgets de GitHub](/es/guides/add-github-widgets-mac/)) y activa Ajustes › General › Abrir al iniciar sesión.

Seguir tu propia organización es gratis durante 14 días; después, €19.99 una vez.
