---
title: "Qué es un pull request estancado | Whoships"
h1: Pull request estancado (stale pull request)
short: Pull request estancado
description: "Un pull request estancado es un PR abierto que nadie actualiza desde hace tiempo. Qué cuenta como estancado, por qué importa y cómo encontrarlos."
updated: 2026-12-08
order: 8
faqItems:
  - ["¿Cuántos días tienen que pasar para que un pull request esté estancado?", "No hay un estándar. Whoships usa por defecto 3 días sin cambios y lo sube a aviso a los 9 días; puedes cambiarlo en Ajustes › Reglas. Los bots que cierran pull requests estancados suelen usar entre 30 y 60 días."]
  - ["¿Un borrador cuenta como estancado?", "Whoships sigue los borradores aparte: un borrador de más de 7 días aparece como borrador antiguo, no como pull request estancado."]
  - ["¿Un pull request estancado es siempre un problema?", "No siempre. Algunos esperan a propósito, a una release o a una decisión. Pero cada uno es o bien trabajo que bloquea a alguien o bien trabajo que habría que cerrar."]
---
<p class="answer">Un pull request estancado es un pull request abierto que nadie ha actualizado desde hace un tiempo: ni commits nuevos, ni revisiones, ni comentarios. Normalmente espera a un revisor o a su autor, o se ha olvidado. Los pull requests estancados esconden trabajo terminado que no se entrega y acumulan conflictos de merge cuanto más esperan.</p>

## ¿Qué cuenta como estancado?

Cada equipo elige un umbral que encaje con su ritmo. En Whoships, un pull request abierto que no es borrador está **estancado tras 3 días sin cambios**, y pasa a aviso a los 9 días. Los borradores se siguen aparte como borradores antiguos a partir de 7 días. Los dos umbrales están en Ajustes › Reglas.

## Por qué importan los pull requests estancados

- **Personas bloqueadas.** El autor ya está en otra cosa y le costará volver a meterse en el contexto.
- **Conflictos de merge.** Cuanto más espera una rama, más se aleja `main` de ella.
- **Trabajo en curso oculto.** Muchos pull requests abiertos hacen que el equipo parezca más ocupado de lo que está y lo frenan todo.

## Cómo encontrarlos

En GitHub, busca `is:pr is:open org:your-org updated:<DATE sort:updated-asc`. El [monitor Salud del flujo](/es/watchers/pull-request-cycle-time/) de Whoships mantiene la lista en el escritorio de tu Mac, junto con los pull requests sin revisión tras un día y los demasiado grandes. Paso a paso en [cómo encontrar pull requests estancados](/es/guides/find-stale-pull-requests-github/).

## Relacionado

- [Tiempo hasta la primera revisión](/es/glossary/time-to-first-review/)
- [Cycle time de un pull request](/es/glossary/pull-request-cycle-time/)
