---
title: "O que é o lead time das alterações? Métrica DORA"
h1: Lead time das alterações (lead time for changes)
short: Lead time das alterações
description: "O lead time das alterações é o tempo do commit até à produção, uma métrica DORA. Como medi-lo a partir do GitHub e em que difere do cycle time."
updated: 2026-12-08
order: 2
faqItems:
  - ["O lead time é o mesmo que o cycle time?", "Não. O cycle time de um pull request termina no merge. O lead time das alterações vai do primeiro commit até a alteração ser implementada, por isso acrescenta o tempo antes de o pull request ser aberto e o tempo à espera da implementação."]
  - ["Porque é que o lead time fica longo quando o cycle time é curto?", "Normalmente porque as alterações com merge ficam à espera de um ciclo de releases ou de uma implementação manual. Implementar mais vezes encurta o lead time sem mudar as revisões."]
  - ["O DORA ainda lhe chama lead time for changes?", "O guia atual do DORA chama-lhe change lead time. É a mesma medida."]
---
<p class="answer">O lead time das alterações é o tempo que uma alteração de código demora desde o commit até estar a funcionar em produção. É uma das métricas DORA de débito, também chamada change lead time. Abrange a escrita, a revisão, o merge e a implementação, por isso mostra todo o percurso, não só a revisão de código.</p>

## Como é calculado?

Para cada alteração: **implementada em produção − primeiro commit**, e depois a mediana ao longo de um período. Com dados do GitHub, uma alteração é normalmente um pull request com merge:

1. Pegue no primeiro commit de um pull request com merge para o ramo predefinido.
2. Encontre a primeira implementação bem-sucedida no momento do merge ou depois dele.
3. A diferença é o lead time dessa alteração.

## Lead time vs cycle time

<div class="table">

| | Começa | Termina |
|---|---|---|
| [Cycle time do pull request](/pt-pt/glossary/pull-request-cycle-time/) | Pull request aberto | Merge |
| Lead time das alterações | Primeiro commit | A funcionar em produção |

</div>

Se o lead time for muito maior do que o cycle time, há trabalho com merge à espera de ser entregue.

## Como é que o Whoships o mede?

O [monitor Entrega (DORA)](/pt-pt/watchers/dora-metrics/) pega no primeiro commit de cada pull request com merge para o ramo predefinido e encontra a primeira implementação bem-sucedida no momento do merge ou depois dele. As implementações em fila, pendentes ou falhadas não param o relógio. Mostra a mediana por repositório e para a organização nos últimos 30 dias.

Os níveis do Whoships: **Elite** abaixo de um dia, **Alto** abaixo de uma semana, **Médio** abaixo de 30 dias, **Baixo** acima disso.

## Relacionado

- [Frequência de implementação](/pt-pt/glossary/deployment-frequency/)
- [Medir as métricas DORA a partir do GitHub](/pt-pt/guides/dora-metrics-github/)
