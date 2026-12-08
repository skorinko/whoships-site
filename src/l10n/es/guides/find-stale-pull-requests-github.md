---
title: "Cómo encontrar pull requests estancados en GitHub"
h1: Encuentra los pull requests estancados de tu organización de GitHub
short: Encontrar pull requests estancados
description: "Filtros de búsqueda para encontrar PRs estancados y sin revisar en una organización de GitHub, qué hacer con ellos y cómo tenerlos a la vista en el Mac."
updated: 2026-12-08
order: 8
faqItems:
  - ["¿Qué es un pull request estancado?", "Un pull request abierto que nadie ha actualizado desde hace un tiempo, a menudo porque espera una revisión o a su autor. Whoships considera estancado un pull request tras 3 días sin cambios, un umbral que puedes modificar."]
  - ["¿Cómo busco pull requests antiguos en GitHub?", "Usa el calificador updated con una fecha: <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> lista los pull requests abiertos que no se han actualizado desde ese día. Añade <code>sort:updated-asc</code> para ver primero los más antiguos."]
  - ["¿Hay que cerrar automáticamente los pull requests estancados?", "Depende del proyecto. Los bots que cierran pull requests estancados mantienen las listas cortas, pero pueden frustrar a quienes contribuyen. Una lista que la gente ve cada día suele funcionar mejor que cerrar cosas en silencio."]
---
<p class="answer">Para encontrar pull requests estancados en una organización de GitHub, busca <code>is:pr is:open org:your-org updated:&lt;DATE</code> con una fecha de hace unos días, ordenado con <code>sort:updated-asc</code>. Así ves los pull requests abiertos que nadie ha tocado desde entonces. Para verlos sin buscar, el monitor Salud del flujo de Whoships señala en el escritorio de tu Mac los pull requests parados desde hace 3 días y los que no tienen revisión tras un día.</p>

## Filtros de búsqueda para encontrar pull requests atascados

Sustituye `your-org` y la fecha:

<div class="table">

| Lo que quieres | Búsqueda |
|---|---|
| PRs abiertos sin cambios desde una fecha | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| PRs abiertos todavía sin revisión | `is:pr is:open org:your-org review:none draft:false` |
| PRs que esperan una nueva revisión | `is:pr is:open org:your-org review:changes_requested` |
| Borradores antiguos | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

Funcionan en el cuadro de búsqueda de GitHub y en el [panel de Pull requests](https://github.com/pulls). Son instantáneas: tienes que volver a ejecutarlas para ver qué ha cambiado.

## Por qué se estancan los pull requests

- **Sin revisor.** No se pidió revisión a nadie, o se pidió a un equipo y todos pensaron que otro se encargaría.
- **Un revisor saturado.** Se pide revisión a la misma persona en todo. Consulta [cuellos de botella en la revisión de código](/es/guides/code-review-bottlenecks-github/).
- **Demasiado grande para revisarlo.** Los pull requests grandes son los que más esperan. Whoships señala los de más de 1000 líneas cambiadas.
- **Bloqueado por la CI o por el autor.** Un check que falla, o cambios solicitados que el autor no ha atendido.

## Qué hacer con un pull request estancado

1. Pregunta al autor si todavía hace falta. Si no, ciérralo con una nota.
2. Si espera revisión, pídesela a una persona concreta en lugar de a un equipo.
3. Si es demasiado grande, pide que se divida.
4. Si está bloqueado por la CI, mira [por qué ha fallado la ejecución](/es/guides/why-github-actions-failed/).

## Ten la lista a la vista

El [monitor Salud del flujo](/es/watchers/pull-request-cycle-time/) de Whoships lista, cada 15 minutos:

- pull requests estancados: sin cambios en 3 días (aviso a partir de 9);
- pull requests sin revisión un día después de abrirse;
- pull requests de más de 1000 líneas cambiadas, y borradores de más de 7 días;
- revisores con tres o más solicitudes pendientes;
- ramas sin commits en 30 días y sin pull request.

Todos los umbrales se pueden cambiar en Ajustes › Reglas. Consulta también [pull request estancado](/es/glossary/stale-pull-request/) en el glosario.
