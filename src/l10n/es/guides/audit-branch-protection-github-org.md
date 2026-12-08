---
title: "Auditar la protección de ramas en una org de GitHub"
h1: Audita la protección de ramas en tu organización de GitHub
short: Auditar la protección de ramas
description: "Cómo comprobar qué repositorios de una organización de GitHub dejan main sin proteger: reglas de protección, rulesets, qué permite cada plan y las APIs."
updated: 2026-12-08
order: 14
faqItems:
  - ["¿Qué diferencia hay entre las reglas de protección de ramas y los rulesets?", "Las dos protegen ramas. A una misma rama se le pueden aplicar varios rulesets a la vez, y se pueden desactivar sin borrarlos; en cambio, solo se aplica una regla de protección por rama. Cuando se aplican ambas, gana el ajuste más restrictivo."]
  - ["¿Puedo proteger todos los repositorios a la vez?", "Sí, con los rulesets de organización, disponibles en GitHub Team desde junio de 2025 y en Enterprise. Un solo ruleset puede abarcar la rama predeterminada de muchos repositorios."]
  - ["¿Qué plan necesito para proteger repositorios privados?", "La protección de ramas y los rulesets en repositorios privados requieren GitHub Pro, Team o Enterprise. GitHub Free cubre los repositorios públicos."]
---
<p class="answer">Para auditar la protección de ramas en una organización de GitHub, comprueba que la rama predeterminada de cada repositorio tenga un ruleset activo o una regla de protección que exija una revisión del pull request y checks de estado, y que bloquee los force pushes y el borrado. GitHub no tiene ninguna página que liste las ramas sin proteger de toda una organización, así que consulta la API repositorio por repositorio o usa una herramienta que lo haga por ti.</p>

<p class="small">Datos sobre GitHub comprobados en GitHub Docs y el changelog de GitHub el 8 de diciembre de 2026.</p>

## Qué debería significar «protegida»

<div class="table">

| Ajuste | Por qué |
|---|---|
| Exigir un pull request con al menos una aprobación | Nada de código sin revisar en `main` |
| Exigir que pasen los checks de estado | Nada de builds en rojo fusionadas |
| Bloquear los force pushes | El historial no se puede reescribir |
| Bloquear el borrado | La rama no puede desaparecer |
| Aplicar también a los administradores | Sin excepciones silenciosas |

</div>

## ¿Rulesets o protección de ramas?

- Las **reglas de protección de ramas** van por repositorio; a una rama se le aplica una sola regla.
- Los **rulesets de repositorio** se pueden combinar, se pueden desactivar sin borrarlos y cualquiera con acceso de lectura puede verlos.
- Los **rulesets de organización** abarcan muchos repositorios a la vez. Están en GitHub Team (desde junio de 2025) y Enterprise, así que puedes proteger todas las ramas predeterminadas con un solo ruleset.
- Cuando se aplican a la vez un ruleset y una regla de protección, GitHub los combina y gana el ajuste más restrictivo.
- **Rule insights** (Settings › Rules, disponible para todos desde agosto de 2026) muestra cómo se evaluaron las reglas y qué repositorios se las saltan más.

## Compruébalo con la API

- `GET /orgs/{org}/rulesets` lista los rulesets de la organización.
- `GET /repos/{owner}/{repo}/rules/branches/{branch}` devuelve todas las reglas que se aplican a una rama, de cualquier ruleset.
- `GET /repos/{owner}/{repo}/branches/{branch}/protection` devuelve una regla de protección de ramas clásica.

No hay una sola llamada para toda la organización: lista los repositorios y después comprueba cada rama predeterminada.

## Mantén los huecos a la vista

El [monitor Seguridad](/es/watchers/security-alerts/) de Whoships comprueba cada hora la rama predeterminada de cada repositorio que sigues, tanto las reglas clásicas como los rulesets. Lista las ramas predeterminadas sin proteger y las protegidas con huecos: sin revisión obligatoria, sin checks obligatorios, con force pushes permitidos, con el borrado permitido o con los administradores exentos. También lista los pull requests fusionados sin aprobación y los nuevos colaboradores externos. Si tu cuenta no puede leer las reglas de un repositorio, la tarjeta lo indica.
