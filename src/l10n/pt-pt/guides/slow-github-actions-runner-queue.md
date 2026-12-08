---
title: "GitHub Actions lento? Tempo em fila e tempo de execução"
h1: Porque é que o GitHub Actions está lento? Tempo em fila vs tempo de execução
short: GitHub Actions lento
description: "A CI é lenta porque os jobs esperam por um runner ou porque demoram a correr? Como distinguir, limites por plano e o que corrigir primeiro."
updated: 2026-12-08
order: 15
faqItems:
  - ["Quantos jobs podem correr ao mesmo tempo nos runners alojados pelo GitHub?", "Nos runners normais: 20 no Free, 40 no Pro, 60 no Team e 500 no Enterprise, com 5 jobs de macOS em simultâneo no Free, Pro e Team e 50 no Enterprise. Os jobs acima do limite esperam na fila."]
  - ["Onde vejo o tempo em fila?", "Nos Insights da organização ou do repositório, as Actions performance metrics mostram o tempo médio em fila, o tempo de execução e a taxa de falha dos jobs, por workflow, job, tipo de runner e sistema operativo."]
  - ["Qual é o tempo limite predefinido de um job?", "360 minutos (6 horas) para um job em runners alojados pelo GitHub. Defina um <code>timeout-minutes</code> mais baixo para que os jobs encravados falhem depressa."]
---
<p class="answer">O GitHub Actions parece lento por uma de duas razões: os jobs esperam na fila por um runner livre, ou os próprios jobs demoram a correr. O tempo em fila aumenta quando atinge o limite de simultaneidade do seu plano ou quando os runners alojados pelo próprio estão ocupados ou offline; o tempo de execução aumenta com os testes, as builds e as caches. Consulte as Actions performance metrics do GitHub para saber qual é o caso antes de mudar seja o que for.</p>

<p class="small">Factos sobre o GitHub verificados na GitHub Docs e no changelog do GitHub a 8 de dezembro de 2026.</p>

## Tempo em fila ou tempo de execução?

<div class="table">

| Sintoma | Causa provável | Primeira correção |
|---|---|---|
| Os jobs ficam em “Queued” durante minutos | Limite de simultaneidade atingido, ou runners alojados pelo próprio ocupados ou offline | Menos jobs em paralelo por push, mais runners, `concurrency` para cancelar execuções desatualizadas |
| Os jobs de macOS demoram especialmente a começar | Pouca simultaneidade de macOS (5 na maioria dos planos) | Corra em macOS só o que precisa de macOS |
| Execuções longas que costumavam ser curtas | Os testes ou a build cresceram, falhas de cache | Ponha as dependências em cache, divida os testes, veja o que mudou |
| Execuções longas aleatórias | Rede, registos de pacotes, runners com vizinhos barulhentos | Repetições nas transferências, timeouts, runners maiores |

</div>

## Limites de simultaneidade por plano

<div class="table">

| Plano | Jobs em simultâneo | macOS em simultâneo |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

Os runners maiores permitem até 1000 jobs em simultâneo no Team e no Enterprise. Um job em runners alojados pelo GitHub pode correr no máximo 6 horas, o `timeout-minutes` predefinido é 360, e os jobs para runners alojados pelo próprio esperam na fila até 24 horas.

## Onde procurar no GitHub

- **Actions performance metrics** (Insights da organização ou do repositório, todos os planos do GitHub Cloud): tempo médio em fila, tempo médio de execução e taxa de falha dos jobs, por workflow, job, repositório, sistema operativo e tipo de runner, com até um ano de histórico.
- **Settings › Actions › Runners**: os runners alojados pelo próprio como Idle, Active ou Offline.

## Corte primeiro as execuções desperdiçadas

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Isto cancela a execução mais antiga de um ramo quando chega um novo push, o que é muitas vezes a forma mais barata de encurtar as filas.

## Fique de olho

O [monitor Saúde da CI](/pt-pt/watchers/github-actions-failures/) do Whoships atualiza-se a cada hora e mostra a taxa de sucesso em 7 dias, o tempo mediano de execução, o tempo em fila dos runners (percentil 90), assinalando os repositórios em que os jobs esperam mais de 5 minutos, os workflows cujas execuções recentes ficaram 30% mais lentas, os runners alojados pelo próprio que estão offline (com acesso de administrador da organização) e para onde vai o tempo de CI. Consulte também [testes instáveis no GitHub Actions](/pt-pt/guides/flaky-tests-github-actions/).
