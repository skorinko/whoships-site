---
title: "Whoships vs Trailer: pull requests de GitHub en el Mac"
h1: Whoships vs Trailer
short: Whoships vs Trailer
description: "Trailer es una app gratuita y libre para tus PRs e issues de GitHub en la barra de menús. Whoships sigue toda una organización con widgets y DORA."
layout: article.njk
order: 1
updated: 2026-11-20
faqItems:
  - ["¿Trailer es gratis?", "Sí. Trailer es gratuito y de código abierto con licencia MIT. Su app para macOS se descarga desde su web y se actualiza sola."]
  - ["¿Trailer tiene widgets para Mac?", "La documentación de Trailer no menciona widgets de macOS; vive en la barra de menús. Su app para iOS, Pocket Trailer, tiene una vista Hoy y complicaciones para Apple Watch."]
  - ["¿Puedo usar Trailer y Whoships a la vez?", "Sí. Leen GitHub cada uno por su lado. Hay quien usa Trailer para notificaciones detalladas de cada PR y Whoships para la imagen de toda la organización en el escritorio."]
---
<p class="answer">Trailer y Whoships llevan los dos los pull requests de GitHub a la barra de menús del Mac, pero responden a preguntas distintas. Trailer es un cliente gratuito y de código abierto para los pull requests e issues en los que participas, en todos tus repositorios, con notificaciones de comentarios y cambios de estado. Whoships sigue una organización en su conjunto, en widgets y en el escritorio, y añade los motivos de los fallos de CI, la salud del flujo, las métricas DORA y las alertas de seguridad.</p>

<p class="small">Datos sobre Trailer comprobados en su web, su repositorio de GitHub y su página del App Store el 20 de noviembre de 2026.</p>

## De un vistazo

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| Qué sigue | Tus PRs e issues: mine, participated, mentioned, merged, closed | Una organización: lo que te necesita, lo que esperas y la salud de toda la organización |
| Dónde aparece | Barra de menús; apps para iPhone, iPad y Watch | Widgets de escritorio, barra de menús, panel en todo el escritorio |
| Widgets de macOS | No se mencionan | De pequeño a extragrande |
| CI | Estado por PR | Estado y el motivo del fallo de un check |
| Vista de toda la organización | No | Atención, Quién trabaja en qué, Repos activos y Personas activas |
| Métricas | Ninguna | Salud del flujo, DORA, salud de la CI |
| Alertas de seguridad | No | Dependabot, code scanning y secret scanning, protección de ramas |
| GitHub Enterprise | Compatible con GitHub Enterprise | github.com (incl. Enterprise Cloud); no Enterprise Server |
| Inicio de sesión | Token de acceso personal | Inicio de sesión de GitHub o token de acceso personal |
| Precio | Gratis, código abierto (MIT) | 14 días gratis, después €19.99 una vez |

</div>

## Cuándo es mejor opción Trailer

- Quieres **notificaciones detalladas de cada pull request**: comentarios nuevos, revisiones, merges y cambios de estado, con secciones que puedes silenciar y posponer.
- Trabajas con **muchas organizaciones o con GitHub Enterprise Server**.
- Quieres algo **gratuito y de código abierto**, o lo necesitas en el iPhone y el Apple Watch.

## Cuándo es mejor opción Whoships

- Diriges un equipo y quieres **la organización de un vistazo**: CI en rojo en `main`, force pushes, pull requests estancados, cuellos de botella en revisión, quién trabaja en qué.
- Quieres saber **por qué ha fallado la CI** sin abrir el log: Whoships lee el paso fallido y el final del log del job y dice «Tests fallidos», «Tiempo agotado» o «Sin espacio en disco».
- Quieres **métricas DORA, alertas de seguridad y salud de la CI** sin una plataforma de métricas aparte.
- Prefieres **widgets y un panel de escritorio** a un menú.

## Prueba los dos

Los dos leen GitHub con tu propio inicio de sesión y guardan los datos en tu Mac. Whoships tiene un [modo con datos de ejemplo](/es/github-dashboard-mac/) que no necesita cuenta, así que puedes compararlos sin iniciar sesión. Consulta también [Whoships vs Gitify](/es/compare/whoships-vs-gitify/) y la selección de [las mejores apps de GitHub para Mac](/es/guides/best-github-apps-mac/).
