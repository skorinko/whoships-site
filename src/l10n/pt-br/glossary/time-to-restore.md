---
title: "Tempo de recuperação (time to restore) na métrica DORA"
h1: Tempo de recuperação (time to restore)
short: Tempo de recuperação
description: "O tempo de recuperação, hoje failed deployment recovery time no DORA, é quanto leva para se recuperar de um deploy com falha. Como medi-lo no GitHub."
updated: 2026-12-08
order: 4
faqItems:
  - ["Tempo de recuperação é a mesma coisa que MTTR?", "Quase. O DORA chamava de time to restore service (muitas vezes escrito MTTR). Desde 2023, ele mede especificamente a recuperação de deploys com falha, como failed deployment recovery time, e deixa de fora as quedas que não foram causadas por uma mudança."]
  - ["Por que usar a mediana?", "Um único incidente longo pode dominar a média. A mediana mostra quanto tempo leva uma recuperação típica."]
  - ["Como reduzo esse tempo?", "Torne rollbacks e hotfixes rápidos: deploys pequenos, um caminho rápido até a produção para correções e feature flags para desligar uma mudança sem deploy."]
---
<p class="answer">O tempo de recuperação (time to restore) é quanto leva para se recuperar depois que um deploy falha, até os usuários terem um software funcionando de novo. O DORA agora o chama de failed deployment recovery time e conta só as falhas causadas por uma mudança, não quedas sem relação. É o par de estabilidade do lead time: a rapidez com que você consegue corrigir, não só a rapidez com que consegue entregar.</p>

## Como ele é calculado?

Para cada deploy com falha: **momento em que a correção chegou à produção − momento do deploy com falha**, e depois a mediana em um período.

Com dados do GitHub, a correção normalmente é:

- o hotfix ou revert que veio depois do deploy com falha, ou
- o deploy seguinte que deu certo.

## Como o Whoships mede?

O [monitor Entrega (DORA)](/pt-br/watchers/dora-metrics/) marca um deploy como falho quando um hotfix ou revert chega em até 24 horas, ou quando o deployment falhou, e mede o tempo até essa correção ou até o próximo deploy bem-sucedido. Os deploys com falha recentes aparecem na lista com uma etiqueta “Recuperado em”. A mediana cobre os últimos 30 dias.

Faixas do Whoships: **Elite** abaixo de uma hora, **Alto** abaixo de um dia, **Médio** abaixo de uma semana, **Baixo** acima disso.

## Relacionados

- [Taxa de falha de mudanças](/pt-br/glossary/change-failure-rate/)
- [Meça as métricas DORA a partir do GitHub](/pt-br/guides/dora-metrics-github/)
