---
title: "Whoships para CTO de startups: entrega sin plataforma"
h1: Whoships para CTO de startups
short: Para CTO de startups
description: "Cómo usan Whoships los CTO de startups para ver la entrega, la seguridad, la CI y quién entrega qué en GitHub, sin pagar una plataforma de métricas."
updated: 2026-12-08
order: 3
faqItems:
  - ["¿Tengo que instalar algo en nuestros repositorios o en la CI?", "No. Whoships lee la API de GitHub con tu propio inicio de sesión. No hay ninguna GitHub App que instalar, ni webhooks, ni cambios en el pipeline."]
  - ["¿Cada ingeniero necesita una licencia?", "Solo las personas que usan Whoships. Una licencia es personal y cubre los Mac que usa esa persona. Muchos equipos empiezan con el CTO o el tech lead."]
  - ["¿Whoships puede ver las alertas de seguridad?", "Sí, si tu cuenta puede: GitHub muestra las alertas de Dependabot, code scanning y secret scanning a los administradores y security managers, y solo donde las funciones están activadas. Whoships lista lo que no ha podido leer."]
---
<p class="answer">El CTO de una startup quiere saber si el equipo está entregando, si hay algo roto y si hay un problema de seguridad, sin pagar por puesto una plataforma de métricas ni tener que montarla. Whoships te muestra las tres cosas a partir de GitHub en tu Mac: métricas de entrega DORA, CI en rojo y pushes de riesgo, y alertas de Dependabot y code scanning y huecos en la protección de ramas, por €19.99 en un único pago.</p>

## Las tres preguntas que un CTO se hace cada día

<div class="table">

| Pregunta | Monitor |
|---|---|
| ¿Estamos entregando? Despliegues por semana, lead time, fallos | [Entrega (DORA)](/es/watchers/dora-metrics/) |
| ¿Hay algo roto? `main` en rojo, force pushes, merges sin revisión, hotfixes | [Atención](/es/watchers/red-ci-force-pushes/) |
| ¿Estamos expuestos? Alertas críticas, `main` sin proteger, nuevos colaboradores externos | [Seguridad](/es/watchers/security-alerts/) |

</div>

Añade [Salud de la CI](/es/watchers/github-actions-failures/) si los minutos de CI o las builds inestables te cuestan dinero, y [Quién trabaja en qué](/es/watchers/who-is-working-on-what/) si quieres ver qué está entregando cada persona sin preguntar.

## ¿Por qué no una plataforma de métricas todavía?

Plataformas como LinearB y Swarmia están pensadas para muchos equipos y para reportar a la dirección. Cobran por desarrollador al mes y se instalan como GitHub App con acceso a toda la organización. Para un equipo de cinco a treinta personas, eso suele ser más proceso del que necesitas. Whoships no necesita nada instalado en tu organización, guarda los datos en tu Mac y cuesta €19.99 una vez por persona. Cuando se te quede pequeño, la [comparativa con las plataformas de métricas](/es/compare/whoships-vs-engineering-metrics-platforms/) explica lo que ganarías.

## Configuración

1. [Descarga Whoships](/download) e inicia sesión con GitHub. Si tu organización restringe las apps OAuth, como propietario puedes dar acceso a Whoships tú mismo al autorizarlo.
2. Elige la organización. En el modo «Todos los repositorios», Whoships sigue hasta 100 repositorios y omite los que no tienen pushes en 60 días.
3. Activa el [panel de escritorio](/es/github-dashboard-mac/) desde la barra de menús, o añade un widget extragrande con Entrega y Seguridad.
4. Si tu rama o tu entorno de producción no es `main` o `production`, configúralo en Ajustes › Reglas para que las métricas DORA cuenten los despliegues correctos. Consulta [cómo medir las métricas DORA desde GitHub](/es/guides/dora-metrics-github/).
