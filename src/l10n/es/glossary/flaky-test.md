---
title: "Qué es un test inestable (flaky test) y cómo detectarlo"
h1: Test inestable (flaky test)
short: Test inestable
description: "Un test inestable pasa y falla con el mismo código. Por qué ocurre, cómo detectarlo en GitHub Actions y por qué cuesta más de lo que parece."
updated: 2026-12-08
order: 7
faqItems:
  - ["¿Cómo distingo un test inestable de un fallo real?", "Vuelve a ejecutar el job fallido en el mismo commit sin cambios. Si pasa, el fallo era inestable. Si vuelve a fallar igual, probablemente es real."]
  - ["¿Basta con reintentar automáticamente los tests inestables?", "Los reintentos esconden el problema pero no lo arreglan, y hacen la CI más lenta. Úsalos como parche temporal mientras arreglas el test o lo pones en cuarentena."]
  - ["¿Cuáles son las causas más habituales?", "Tiempos y condiciones de carrera, tests que dependen del orden de los demás o de un estado compartido, llamadas de red a servicios reales, zonas horarias y fechas, y runners con poca memoria o poco disco."]
---
<p class="answer">Un test inestable (flaky test) es un test que a veces pasa y a veces falla con el mismo código. La señal más clara en la CI es un commit que falló y después pasó al volver a ejecutarlo sin cambios. Los tests inestables cuestan más que las nuevas ejecuciones: cuando la gente aprende que las builds en rojo suelen ser ruido, empieza a ignorar los fallos reales.</p>

## Causas habituales

- **Tiempos.** Esperar un tiempo fijo en lugar de a que se cumpla una condición; condiciones de carrera entre hilos o procesos.
- **Orden y estado compartido.** Un test que solo pasa después de que se haya ejecutado otro, o que deja datos tras de sí.
- **El mundo exterior.** Llamadas de red reales, servicios de terceros, la fecha actual o la zona horaria.
- **El runner.** Poca memoria o poco disco, máquinas lentas, jobs en paralelo compitiendo por el mismo recurso.

## Cómo detectar tests inestables en GitHub Actions

1. Busca ejecuciones en las que **Re-run failed jobs** convirtió el rojo en verde en el mismo commit.
2. Compara los nombres de los tests que fallan en esas ejecuciones: los mismos pocos tests suelen explicar la mayor parte.
3. Comprueba si los fallos se concentran en ciertos runners o a ciertas horas del día.

Más en [tests inestables en GitHub Actions](/es/guides/flaky-tests-github-actions/).

## ¿Cómo los detecta Whoships?

El [monitor Salud de la CI](/es/watchers/github-actions-failures/) de Whoships marca un workflow como inestable cuando, en una semana, al menos dos ejecuciones pasaron solo después de fallar: el mismo commit falló y después pasó, o un nuevo intento salió bien. Cinco o más lo suben a aviso. La tarjeta también muestra cuántas ejecuciones pasaron solo al reintentar en toda la organización.

## Relacionado

- [¿Por qué ha fallado mi ejecución de GitHub Actions?](/es/guides/why-github-actions-failed/)
- [Tasa de fallos en cambios](/es/glossary/change-failure-rate/)
