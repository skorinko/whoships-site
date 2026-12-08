---
title: "O que é o tempo de recuperação (time to restore)?"
h1: Tempo de recuperação (time to restore)
short: Tempo de recuperação
description: "O tempo de recuperação, hoje failed deployment recovery time no DORA, é quanto demora a recuperar de uma implementação falhada. Como medi-lo no GitHub."
updated: 2026-12-08
order: 4
faqItems:
  - ["O tempo de recuperação é o mesmo que o MTTR?", "Quase. O DORA chamava-lhe time to restore service (muitas vezes escrito MTTR). Desde 2023 mede especificamente a recuperação de implementações falhadas, como failed deployment recovery time, e deixa de fora as falhas de serviço não causadas por uma alteração."]
  - ["Porquê usar a mediana?", "Um único incidente longo pode dominar uma média. A mediana mostra quanto demora uma recuperação típica."]
  - ["Como o encurto?", "Torne os rollbacks e os hotfixes rápidos: implementações pequenas, um caminho rápido para a produção para as correções e feature flags para desligar uma alteração sem implementar."]
---
<p class="answer">O tempo de recuperação é quanto tempo se demora a recuperar depois de uma implementação falhar, até os utilizadores voltarem a ter software a funcionar. O DORA chama-lhe agora failed deployment recovery time e conta só as falhas causadas por uma alteração, não as falhas de serviço sem relação. É o equivalente de estabilidade do lead time: a rapidez com que consegue corrigir, não só a rapidez com que consegue entregar.</p>

## Como é calculado?

Para cada implementação falhada: **momento em que a correção chegou à produção − momento da implementação falhada**, e depois a mediana ao longo de um período.

Com dados do GitHub, a correção é normalmente:

- o hotfix ou o revert que se seguiu à implementação falhada, ou
- a implementação seguinte que foi bem-sucedida.

## Como é que o Whoships o mede?

O [monitor Entrega (DORA)](/pt-pt/watchers/dora-metrics/) marca uma implementação como falhada quando chega um hotfix ou um revert nas 24 horas seguintes, ou quando a implementação falhou, e mede o tempo até essa correção ou até à implementação bem-sucedida seguinte. As implementações falhadas recentes aparecem na lista com a etiqueta “Recuperado em”. A mediana abrange os últimos 30 dias.

Os níveis do Whoships: **Elite** abaixo de uma hora, **Alto** abaixo de um dia, **Médio** abaixo de uma semana, **Baixo** acima disso.

## Relacionado

- [Taxa de falha de alterações](/pt-pt/glossary/change-failure-rate/)
- [Medir as métricas DORA a partir do GitHub](/pt-pt/guides/dora-metrics-github/)
