---
title: "Por que o GitHub Actions está lento? Fila e execução"
h1: Por que o GitHub Actions está lento? Tempo na fila vs tempo de execução
short: GitHub Actions lento
description: "O CI está lento porque os jobs esperam um runner ou porque demoram para rodar? Como saber no GitHub Actions, os limites por plano e o que corrigir antes."
updated: 2026-12-08
order: 15
faqItems:
  - ["Quantos jobs podem rodar ao mesmo tempo nos runners hospedados pelo GitHub?", "Nos runners padrão: 20 no Free, 40 no Pro, 60 no Team e 500 no Enterprise, com 5 jobs de macOS ao mesmo tempo no Free, Pro e Team e 50 no Enterprise. Os jobs acima do limite esperam na fila."]
  - ["Onde vejo o tempo na fila?", "Em Insights da organização ou do repositório, as métricas de desempenho do Actions mostram o tempo médio na fila, o tempo de execução e a taxa de falha dos jobs, por workflow, job, tipo de runner e sistema operacional."]
  - ["Qual é o timeout padrão de um job?", "360 minutos (6 horas) para um job em runners hospedados pelo GitHub. Defina um <code>timeout-minutes</code> menor para que jobs travados falhem rápido."]
---
<p class="answer">O GitHub Actions parece lento por um de dois motivos: os jobs esperam na fila por um runner livre, ou os próprios jobs demoram para rodar. O tempo na fila cresce quando você atinge o limite de jobs simultâneos do seu plano ou quando os runners auto-hospedados estão ocupados ou offline; o tempo de execução cresce com testes, builds e caches. Confira as métricas de desempenho do Actions no GitHub para saber qual é o caso antes de mudar qualquer coisa.</p>

<p class="small">Dados sobre o GitHub verificados no GitHub Docs e no changelog do GitHub em 8 de dezembro de 2026.</p>

## Tempo na fila ou tempo de execução?

<div class="table">

| Sintoma | Causa provável | Primeira correção |
|---|---|---|
| Jobs ficam “Queued” por minutos | Limite de jobs simultâneos atingido, ou runners auto-hospedados ocupados ou offline | Menos jobs paralelos por push, mais runners, `concurrency` para cancelar execuções desatualizadas |
| Jobs de macOS demoram especialmente para começar | Poucos jobs de macOS simultâneos (5 na maioria dos planos) | Rode no macOS só o que precisa de macOS |
| Execuções longas que antes eram curtas | Testes ou build cresceram, cache não encontrado | Faça cache das dependências, divida os testes, veja o que mudou |
| Execuções longas aleatórias | Rede, registries, runners barulhentos | Repetições nos downloads, timeouts, runners maiores |

</div>

## Limites de jobs simultâneos por plano

<div class="table">

| Plano | Jobs simultâneos | macOS ao mesmo tempo |
|---|---|---|
| Free | 20 | 5 |
| Pro | 40 | 5 |
| Team | 60 | 5 |
| Enterprise | 500 | 50 |

</div>

Runners maiores permitem até 1.000 jobs simultâneos no Team e no Enterprise. Um job em runners hospedados pelo GitHub pode rodar por no máximo 6 horas, o `timeout-minutes` padrão é 360, e os jobs para runners auto-hospedados esperam na fila por até 24 horas.

## Onde olhar no GitHub

- **Métricas de desempenho do Actions** (Insights da organização ou do repositório, em todos os planos do GitHub Cloud): tempo médio na fila, tempo médio de execução e taxa de falha dos jobs, por workflow, job, repositório, sistema operacional e tipo de runner, com até um ano de histórico.
- **Settings › Actions › Runners**: runners auto-hospedados como Idle, Active ou Offline.

## Corte primeiro as execuções desperdiçadas

```yaml
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: true
```

Isso cancela a execução mais antiga de um branch quando chega um push novo, o que muitas vezes é a forma mais barata de encurtar as filas.

## Fique de olho

O [monitor Saúde do CI](/pt-br/watchers/github-actions-failures/) do Whoships se atualiza a cada hora e mostra a taxa de sucesso em 7 dias, o tempo mediano de execução, o tempo na fila dos runners (percentil 90), sinalizando os repositórios em que os jobs esperam mais de 5 minutos, os workflows cujas execuções recentes ficaram 30% mais lentas, os runners auto-hospedados offline (com acesso de admin da organização) e para onde vai o tempo de CI. Veja também [testes instáveis no GitHub Actions](/pt-br/guides/flaky-tests-github-actions/).
