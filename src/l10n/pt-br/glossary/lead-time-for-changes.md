---
title: "Lead time de mudanças (lead time for changes) DORA"
h1: Lead time de mudanças (lead time for changes)
short: Lead time de mudanças
description: "O lead time de mudanças é o tempo do commit até rodar em produção, uma métrica DORA. Como medi-lo a partir do GitHub e como ele difere do cycle time."
updated: 2026-12-08
order: 2
faqItems:
  - ["Lead time é a mesma coisa que cycle time?", "Não. O cycle time de pull request termina no merge. O lead time de mudanças vai do primeiro commit até a mudança chegar à produção, então soma o tempo antes de abrir o pull request e o tempo esperando um deploy."]
  - ["Por que o lead time fica longo quando o cycle time é curto?", "Normalmente porque as mudanças com merge esperam um trem de releases ou um deploy manual. Fazer deploy com mais frequência encurta o lead time sem mudar o review."]
  - ["O DORA ainda chama de lead time for changes?", "O guia atual do DORA chama de change lead time. É a mesma medida."]
---
<p class="answer">O lead time de mudanças (lead time for changes) é o tempo que uma mudança de código leva do commit até estar rodando em produção. É uma das métricas DORA de vazão, também chamada de change lead time. Ele cobre escrita, review, merge e deploy, então mostra o caminho inteiro, não só o code review.</p>

## Como ele é calculado?

Para cada mudança: **deploy em produção − primeiro commit**, e depois a mediana em um período. Com dados do GitHub, uma mudança normalmente é um pull request com merge:

1. Pegue o primeiro commit de um pull request com merge no branch padrão.
2. Encontre o primeiro deploy com sucesso no momento do merge ou depois dele.
3. A diferença é o lead time dessa mudança.

## Lead time vs cycle time

<div class="table">

| | Começa | Termina |
|---|---|---|
| [Cycle time de pull request](/pt-br/glossary/pull-request-cycle-time/) | Pull request aberto | Merge |
| Lead time de mudanças | Primeiro commit | Rodando em produção |

</div>

Se o lead time é muito maior que o cycle time, o trabalho com merge está esperando para ser entregue.

## Como o Whoships mede?

O [monitor Entrega (DORA)](/pt-br/watchers/dora-metrics/) pega o primeiro commit de cada pull request com merge no branch padrão e encontra o primeiro deploy com sucesso no momento do merge ou depois. Deploys na fila, pendentes ou com falha não param o relógio. Ele mostra a mediana por repositório e para a organização nos últimos 30 dias.

Faixas do Whoships: **Elite** abaixo de um dia, **Alto** abaixo de uma semana, **Médio** abaixo de 30 dias, **Baixo** acima disso.

## Relacionados

- [Frequência de deploy](/pt-br/glossary/deployment-frequency/)
- [Meça as métricas DORA a partir do GitHub](/pt-br/guides/dora-metrics-github/)
