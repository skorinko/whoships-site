---
title: "Cómo conseguir que tu org de GitHub apruebe una app OAuth"
h1: Consigue que tu organización de GitHub apruebe una app OAuth
short: Aprobación de apps OAuth
description: "Por qué una app OAuth no ve los repos privados de tu organización de GitHub, cómo pedir la aprobación, cómo la da un propietario y qué lee la app."
layout: article.njk
order: 5
updated: 2026-11-20
faqItems:
  - ["¿Por qué una app OAuth no ve los repositorios privados de mi organización?", "La organización tiene activadas las restricciones de acceso de apps OAuth. Hasta que un propietario aprueba la app, esta solo ve datos públicos, y GitHub no muestra ningún error."]
  - ["¿Quién puede aprobar una app OAuth para una organización?", "Los propietarios de la organización. Los miembros pueden solicitar la aprobación, y los propietarios reciben una notificación."]
  - ["¿Un token de acceso personal necesita la misma aprobación?", "No. Las restricciones de apps OAuth no se aplican a los tokens de acceso personal. Si la organización usa inicio de sesión único SAML, un token clásico sigue necesitando autorización para el SSO."]
  - ["¿Whoships puede cambiar algo en mi organización?", "No. Whoships solo lee. El scope repo que solicita es la única forma que tiene GitHub de dar acceso de lectura a repositorios privados mediante OAuth, pero Whoships nunca escribe."]
---
<p class="answer">Si una app en la que has iniciado sesión con GitHub no muestra nada de los repositorios privados de tu organización, la organización tiene activadas las restricciones de acceso de apps OAuth. Un miembro solicita el acceso para la app y un propietario de la organización lo aprueba en Organization settings › Third-party access › OAuth app policy. Hasta entonces, GitHub oculta en silencio los datos privados a la app en lugar de mostrar un error.</p>

## Por qué la app no ve nada

Las organizaciones pueden limitar qué apps OAuth leen sus datos privados. Con las restricciones activadas, una app que has autorizado puede seguir iniciando tu sesión, pero GitHub responde a sus peticiones como si los repositorios privados de la organización no existieran. La app recibe listas vacías, no un error. Por eso un panel mal hecho muestra «todo tranquilo» cuando en realidad no ve nada.

Whoships lo comprueba antes de empezar a seguir la organización. Cuando la organización lo bloquea, ya sea por la aprobación de apps OAuth, por el inicio de sesión único SAML o por una lista de IP permitidas, se pausa, explica el motivo en los widgets y en la barra de menús, y no muestra resultados vacíos.

## Cómo solicitar la aprobación (miembros)

1. Abre la autorización de la app en GitHub: **Settings › Applications › Authorized OAuth Apps**, y haz clic en la app. (En Whoships, el botón **Abrir Whoships en GitHub** de la pantalla de espera te lleva ahí.)
2. En **Organization access**, haz clic en **Request access** junto a tu organización.
3. Explícale el motivo a un propietario. **Copiar mensaje para un propietario** de Whoships copia una nota breve con el enlace directo a la página de aprobación.

## Cómo aprobarla (propietarios)

1. Abre la organización en GitHub y ve a **Settings**.
2. En **Third-party Access**, haz clic en **OAuth app policy**.
3. Busca la app en la lista de solicitudes y haz clic en **Review** y después en **Grant access**.

La aprobación vale para todas las personas de la organización que inicien sesión en esa app. Los propietarios pueden denegarla o revocarla en cualquier momento desde la misma página.

## Qué pide Whoships

Whoships inicia sesión con el device flow de GitHub y solicita tres scopes:

- `repo`: leer pull requests, revisiones, checks, ejecuciones de workflows, ramas y alertas de seguridad en repositorios privados. GitHub no tiene una versión de solo lectura de este scope para las apps OAuth.
- `read:org`: leer la organización, sus miembros y sus equipos.
- `read:user`: leer tu propio perfil, para saber qué revisiones y pull requests son tuyos.

Whoships solo lee. Nunca comenta, ni aprueba, ni fusiona, ni hace push, ni cambia ajustes, y lo que lee se queda en tu Mac: no hay ningún servidor de Whoships.

## La alternativa: un token de acceso personal

Si la aprobación va a tardar demasiado, Whoships puede usar un token de acceso personal clásico con los mismos scopes `repo`, `read:org` y `read:user`. Las restricciones de apps OAuth no se aplican a los tokens. Si tu organización usa inicio de sesión único SAML, haz clic en **Configure SSO** junto al token en GitHub y autoriza la organización.

Whoships vuelve a comprobar el acceso cada dos minutos y empieza solo, con una notificación, en cuanto la organización le da paso. Más información en [Soporte](/es/support/).
