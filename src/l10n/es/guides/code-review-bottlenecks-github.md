---
title: "Cuellos de botella en la revisión de código en GitHub"
h1: Detecta los cuellos de botella en la revisión de código de tu organización de GitHub
short: Cuellos de botella en revisión
description: "Dónde se atasca la revisión de código en una organización de GitHub: revisores saturados, solicitudes de equipo sin dueño, PRs enormes y ajustes útiles."
updated: 2026-12-08
order: 9
faqItems:
  - ["¿Cómo veo cuántas revisiones tiene pendientes una persona?", "Busca <code>is:pr is:open org:your-org review-requested:LOGIN</code>. El monitor Salud del flujo de Whoships lista automáticamente a cada revisor con tres o más solicitudes pendientes."]
  - ["¿Qué diferencia hay entre round robin y load balance?", "Los dos son ajustes de asignación de revisiones de los equipos de GitHub. Round robin elige a quien lleva más tiempo sin recibir una solicitud; load balance busca un número igual de revisiones por persona en 30 días, contando las pendientes."]
  - ["¿Los CODEOWNERS provocan cuellos de botella?", "Pueden provocarlos. A los propietarios se les pide revisión automáticamente cuando cambian sus archivos, así que un grupo pequeño que posee una zona muy activa recibe la mayoría de las solicitudes. Reparte la propiedad o usa como propietario un equipo con asignación por load balance."]
---
<p class="answer">La revisión de código se atasca en unos pocos sitios previsibles: una persona a la que se pide revisión en todo, solicitudes de equipo que nadie recoge y pull requests demasiado grandes para revisarlos. Para encontrarlos, cuenta las solicitudes de revisión pendientes por persona y busca pull requests sin revisión un día después de abrirse. El monitor Salud del flujo de Whoships muestra ambas cosas en el escritorio de tu Mac.</p>

## Los cuatro cuellos de botella habituales

<div class="table">

| Cuello de botella | Señal | Solución |
|---|---|---|
| Un revisor saturado | La misma persona tiene muchas solicitudes pendientes | Asignación de equipo con load balance, más propietarios |
| Solicitud de equipo sin dueño | Los PRs pedidos a un equipo se quedan sin revisar | Asignar automáticamente a personas concretas del equipo |
| Pull requests demasiado grandes | Los PRs grandes son los que más esperan y reciben revisiones superficiales | Pedir PRs más pequeños; señalar los que superan un tamaño |
| Revisiones en otra zona horaria | La primera revisión siempre llega al día siguiente | Revisores en la zona horaria del autor, o descripciones de PR pensadas para trabajo asíncrono |

</div>

## Encuéntralos con la búsqueda de GitHub

- La cola de una persona: `is:pr is:open org:your-org review-requested:LOGIN`
- Pull requests sin revisar: `is:pr is:open org:your-org review:none draft:false`
- La cola de un equipo: `is:pr is:open team-review-requested:your-org/team-name`

Ejecuta la primera para cada revisor y verás quién soporta la carga.

## Ajustes de GitHub que ayudan

- **Asignación de revisiones del equipo** (ajustes del equipo › Code review): cuando se pide revisión a un equipo, GitHub asigna en su lugar a miembros concretos. *Round robin* elige a quien lleva más tiempo sin recibir una solicitud; *load balance* busca un número igual de revisiones en 30 días y cuenta las pendientes. Se omite a los miembros que han puesto su estado en ocupado.
- **CODEOWNERS**: a los propietarios se les pide revisión automáticamente cuando cambian sus archivos. Usa como propietario un equipo con load balance, en lugar de una sola persona.
- **Recordatorios programados** (GitHub Team): publican las revisiones pendientes en Slack o Teams a horas fijas.

## Mantén los cuellos de botella a la vista

El [monitor Salud del flujo](/es/watchers/pull-request-cycle-time/) de Whoships se actualiza cada 15 minutos y lista:

- revisores con tres o más solicitudes pendientes (aviso a partir de seis);
- pull requests sin revisión un día después de abrirse;
- pull requests de más de 1000 líneas cambiadas;
- la mediana del [tiempo hasta la primera revisión](/es/glossary/time-to-first-review/) y del [cycle time](/es/glossary/pull-request-cycle-time/).

Cada revisor ve su propia cola en [Me necesita](/es/watchers/pull-requests-waiting-for-my-review/), y cada autor ve a quién está esperando en [Estoy esperando](/es/watchers/my-pull-requests-waiting-on-review/).
