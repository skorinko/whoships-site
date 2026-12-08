---
title: "Alertas de Dependabot de toda una organización de GitHub"
h1: Alertas de Dependabot de toda una organización
short: Alertas de Dependabot de una organización
description: "Dónde ver las alertas de Dependabot de todos los repos de una organización de GitHub: el security overview, los filtros, quién puede verlas y la API."
updated: 2026-12-08
order: 10
faqItems:
  - ["¿Quién puede ver las alertas de Dependabot de toda la organización?", "Los propietarios de la organización y los security managers ven las alertas de todos los repositorios. Los demás miembros solo ven las de los repositorios en los que tienen acceso a las alertas de seguridad."]
  - ["¿Hay una API para las alertas de Dependabot de la organización?", "Sí: <code>GET /orgs/{org}/dependabot/alerts</code>. Quien la llama debe ser propietario o security manager, y un token clásico necesita el scope <code>security_events</code>."]
  - ["¿Por qué Whoships dice que no ha podido leer algunas alertas?", "GitHub solo devuelve las alertas que la cuenta con la sesión iniciada puede ver, y solo donde Dependabot está activado. Whoships lista en las notas de la tarjeta Seguridad los repositorios que no ha podido leer."]
---
<p class="answer">Para ver las alertas de Dependabot de todos los repositorios de una organización de GitHub, abre la pestaña <strong>Security</strong> de la organización: el security overview lista las alertas de todos los repositorios, con filtros por gravedad, ecosistema, paquete y repositorio. Los propietarios de la organización y los security managers lo ven todo. Para tener a la vista las críticas sin abrir GitHub, el monitor Seguridad de Whoships las muestra en el escritorio de tu Mac.</p>

<p class="small">Datos sobre GitHub comprobados en GitHub Docs el 8 de diciembre de 2026.</p>

## Dónde encontrarlas en GitHub

1. Abre tu organización en github.com y haz clic en la pestaña **Security** (en las cuentas más recientes aparece como Security and quality).
2. Elige **Dependabot** para listar las alertas de todos los repositorios.
3. Filtra, por ejemplo con `severity:critical,high is:open has:patch`, para ver las alertas graves que ya tienen arreglo.

La sección Insights también tiene un **Dependabot dashboard** con un embudo de priorización de alertas, que por defecto se queda con las que tienen parche, gravedad crítica o alta y una puntuación EPSS del 1 % o más.

## Filtros útiles

<div class="table">

| Filtro | Muestra |
|---|---|
| `severity:critical,high` | Las graves |
| `has:patch` | Alertas que se arreglan subiendo de versión |
| `ecosystem:npm` | Un ecosistema de paquetes |
| `repo:NAME` / `team:NAME` / `topic:NAME` | Un repositorio, un equipo o un tema |
| `scope:runtime` | Sin las dependencias de desarrollo |

</div>

## Quién puede ver qué

- **Propietarios y security managers:** todos los repositorios.
- **Miembros:** solo los repositorios en los que pueden ver las alertas de seguridad, normalmente como administradores de esos repositorios.

Las vistas más detalladas del security overview vienen con los productos de seguridad de pago de GitHub para los planes Team y Enterprise.

## Con la API

`GET /orgs/{org}/dependabot/alerts` devuelve las alertas de la organización, filtrables por `state`, `severity`, `ecosystem`, `package` y `scope`, hasta 100 por página. Quien la llama debe ser propietario o security manager; un token clásico necesita `security_events`.

## Ten las alertas críticas en tu escritorio

El [monitor Seguridad](/es/watchers/security-alerts/) de Whoships se actualiza cada hora y muestra las alertas altas y críticas de Dependabot, code scanning y secret scanning junto con los huecos en la protección de ramas, los merges sin aprobación y los nuevos colaboradores externos. Lee lo que tu cuenta puede ver e indica lo que no ha podido leer. Consulta también [cómo auditar la protección de ramas en una organización](/es/guides/audit-branch-protection-github-org/).
