---
title: "Whoships vs LinearB y Swarmia para métricas DORA"
h1: Whoships vs plataformas de métricas de ingeniería
short: Whoships vs LinearB y Swarmia
description: "LinearB y Swarmia son plataformas en la nube de métricas DORA y de ingeniería, de pago por desarrollador. Cuándo son mejores y cuándo basta Whoships."
layout: article.njk
order: 4
updated: 2026-11-20
faqItems:
  - ["¿Cuánto cuestan LinearB y Swarmia?", "El 20 de noviembre de 2026, LinearB costaba $29 por usuario al mes (anual, mínimo 50 usuarios), con una prueba de 45 días y sin plan gratuito. Swarmia era gratis hasta 9 desarrolladores, y después desde $45 por desarrollador al mes con facturación anual."]
  - ["¿Necesitan un administrador de la organización?", "Sí. Las dos se instalan como GitHub App en la organización, lo que requiere permiso de propietario o administrador. Whoships inicia sesión como tú y, como mucho, necesita que un propietario apruebe su app OAuth."]
  - ["¿Puede Whoships sustituir a una plataforma de métricas en una gran empresa?", "Normalmente no. Whoships es una vista personal en el Mac de una organización. Las grandes empresas que reportan métricas por equipo a la dirección necesitan una plataforma."]
---
<p class="answer">LinearB y Swarmia son plataformas en la nube que miden las métricas DORA y otras métricas de ingeniería para empresas enteras, con informes por equipo, benchmarks e integraciones, y con un precio por desarrollador al mes. Whoships es una app para Mac que calcula las cuatro métricas DORA, la salud del flujo y la salud de la CI de una organización de GitHub en tu propio Mac, por €19.99 en un único pago. Para un equipo pequeño o un solo responsable, Whoships suele bastar; para reportar sobre muchos equipos, una plataforma es mejor opción.</p>

<p class="small">Datos sobre LinearB y Swarmia comprobados en sus páginas de precios y su documentación el 20 de noviembre de 2026. Los precios cambian; consulta sus webs.</p>

## De un vistazo

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| Tipo | Plataforma en la nube | Plataforma en la nube | App para Mac, sin servidor |
| Métricas DORA | Frecuencia de despliegue, cycle time, tasa de fallos en cambios, MTTR | Frecuencia de despliegue, lead time de los cambios, tiempo hasta el despliegue, tasa de fallos en cambios, MTTR | Frecuencia de despliegue, lead time, tasa de fallos en cambios, tiempo de recuperación |
| Precio | $29 por usuario al mes, anual, mínimo 50 usuarios; Enterprise $59 | Gratis hasta 9 desarrolladores; Standard $45, Enterprise $55 por desarrollador al mes, anual | €19.99 una vez por persona, tras 14 días gratis |
| Instalación | GitHub App instalada por un propietario o administrador de la organización | GitHub App instalada con permiso de administrador | Inicias sesión como tú; puede que un propietario tenga que aprobar la app OAuth |
| Adónde van tus datos | A su nube | A su nube | Se quedan en tu Mac |
| Informes por equipo, benchmarks, encuestas | Sí | Sí | No |
| Datos del gestor de tareas y de incidencias | Jira y otras integraciones | Integraciones y API | No (solo GitHub) |
| En tu escritorio | No (web) | No (web, Slack) | Widgets, barra de menús, panel |
| Revisiones que te esperan, motivos de fallo de la CI | No | No | Sí |

</div>

## Cuándo es mejor opción una plataforma

- Necesitas **métricas por equipo** para muchos equipos, compartidas con la dirección, con historial y benchmarks.
- Quieres medir los fallos y las recuperaciones a partir de **incidencias** (PagerDuty, Jira) en lugar de deducirlos de hotfixes y reverts.
- Usas **GitLab, Bitbucket o Azure DevOps** además de GitHub, o GitHub Enterprise Server.
- Quieres **automatización de flujos de trabajo, encuestas a desarrolladores** o informes de inversión.

## Cuándo basta con Whoships

- Eres **team lead, staff engineer o CTO de una empresa pequeña** y quieres ver tú mismo las tendencias de entrega, no reportarlas.
- No puedes o no quieres **instalar una GitHub App** con acceso a toda la organización, ni enviar los metadatos de tu código a otra nube.
- Quieres las cifras **junto a tu trabajo diario**: los mismos widgets muestran las revisiones que te esperan, la CI en rojo en `main` y los workflows que fallan.

## Cómo mide Whoships DORA

Los despliegues salen de los GitHub Deployments a un entorno de producción; si no, de las releases; y si no, de los merges a una rama de producción. Un despliegue cuenta como fallido cuando un hotfix o un revert llega en las 24 horas siguientes. Más información en el [monitor Entrega (DORA)](/es/watchers/dora-metrics/) y en la guía de [métricas DORA desde GitHub](/es/guides/dora-metrics-github/).
