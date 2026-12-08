---
title: "Alternativas a LinearB para equipos pequeños: DORA barato"
h1: Alternativas a LinearB para equipos pequeños
short: Alternativas a LinearB
description: "LinearB empieza en 50 usuarios. Métricas DORA de GitHub para equipos pequeños: el plan gratuito de Swarmia, Apache DevLake o Whoships por €19.99 una vez."
updated: 2026-12-08
order: 7
faqItems:
  - ["¿LinearB tiene un plan gratuito?", "No según su página de precios a 8 de diciembre de 2026: los planes empiezan en $29 por usuario al mes, con facturación anual y un mínimo de 50 usuarios, tras una prueba gratuita de 45 días."]
  - ["¿Four Keys de Google sigue siendo una opción?", "Google archivó el proyecto Four Keys en enero de 2024 y dice que ya no se mantiene. Apache DevLake es la opción de código abierto con desarrollo activo."]
  - ["¿Cuál es la forma más barata de obtener métricas DORA de GitHub?", "Para un equipo pequeño: el plan gratuito de Swarmia para menos de 10 desarrolladores, alojar tú mismo Apache DevLake, o Whoships por €19.99 una vez por persona. Cada opción equilibra de forma distinta funciones frente a instalación o coste."]
---
<p class="answer">Los planes de LinearB empiezan en 50 usuarios, lo que lo descarta para muchos equipos pequeños. Alternativas que te siguen dando métricas DORA de GitHub: Swarmia, gratis para empresas con menos de 10 desarrolladores; Apache DevLake, de código abierto y autoalojado; y Whoships, una app para Mac que calcula las cuatro métricas DORA de GitHub en tu propio Mac por €19.99 una vez.</p>

<p class="small">Precios y funciones comprobados en la web de cada proveedor el 8 de diciembre de 2026. Los precios cambian; compruébalos antes de comprar.</p>

## De un vistazo

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| Tipo | Plataforma en la nube | Plataforma en la nube | Autoalojado, código abierto | App para Mac |
| Precio de entrada | $29/usuario/mes, anual, mínimo 50 usuarios | Gratis con menos de 10 desarrolladores; después $45/desarrollador/mes, anual | Gratis (tu alojamiento) | €19.99 una vez por persona |
| Métricas DORA | Sí | Sí | Sí | Sí |
| Instalación | GitHub App instalada por un propietario o administrador de la organización | GitHub App instalada por un propietario de la organización | Docker Compose o Helm, más las conexiones | Inicias sesión como tú |
| Informes por equipo e historial | Sí | Sí | Paneles (Grafana) | No, una vista personal |
| Datos | Nube del proveedor | Nube del proveedor | Tus servidores | Tu Mac |
| Vista del trabajo diario | No | Integración con Slack | No | Widgets: revisiones, CI en rojo, alertas |

</div>

## Swarmia

Gratis para empresas con menos de 10 desarrolladores, con las funciones de Standard salvo las integraciones de RR. HH. y la IA; las métricas DORA están incluidas. Por encima, $45 por desarrollador al mes con facturación anual. Encaja si quieres una plataforma de verdad y eres lo bastante pequeño para el plan gratuito, o estás dispuesto a pagar por puesto a medida que creces.

## Apache DevLake

Un proyecto de código abierto de Apache que calcula la frecuencia de despliegue, el lead time, la tasa de fallos en cambios y el tiempo de recuperación a partir de GitHub y otras herramientas, con paneles de Grafana. Lo ejecutas tú con Docker Compose o Helm y configuras las conexiones. Encaja si tienes a alguien que lo aloje y lo mantenga. (El proyecto Four Keys de Google, más antiguo, se archivó en enero de 2024.)

## Whoships

Una app para Mac que lee GitHub con tu propio inicio de sesión y muestra las [métricas DORA](/es/watchers/dora-metrics/) por repositorio y en total, junto a lo que miras a diario: [revisiones que te esperan](/es/watchers/pull-requests-waiting-for-my-review/), [CI en rojo en main](/es/watchers/red-ci-force-pushes/), [pull requests estancados](/es/watchers/pull-request-cycle-time/) y [alertas de seguridad](/es/watchers/security-alerts/). Nada que instalar en tu organización, sin servidor, €19.99 una vez.

## Cuándo LinearB sigue siendo mejor opción

Si tienes 50 o más ingenieros, o necesitas informes por equipo para la dirección, automatización de flujos de trabajo, o GitLab, Bitbucket y Azure DevOps además de GitHub, LinearB (o los planes de pago de Swarmia) hace mucho más que una herramienta personal. Consulta [Whoships vs plataformas de métricas de ingeniería](/es/compare/whoships-vs-engineering-metrics-platforms/).

## Cómo mide Whoships DORA

Los despliegues salen de los GitHub Deployments a producción; si no, de las releases; y si no, de los merges a una rama de producción. Un despliegue cuenta como fallido cuando le sigue un hotfix o un revert en las 24 horas siguientes. Detalles en [cómo medir las métricas DORA desde GitHub](/es/guides/dora-metrics-github/).
