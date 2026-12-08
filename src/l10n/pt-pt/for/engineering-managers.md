---
title: "Whoships para engineering managers: a equipa num relance"
h1: Whoships para engineering managers
short: Para engineering managers
description: "Como os engineering managers usam o Whoships: quem faz o quê, bloqueios nas revisões, cycle time e entrega DORA, a partir do GitHub, no Mac."
updated: 2026-12-08
order: 2
faqItems:
  - ["O Whoships é uma ferramenta para medir a produtividade dos programadores?", "Não. Mostra os mesmos ramos, pull requests e execuções que qualquer pessoa da organização pode ver no GitHub. Pessoas ativas conta atividade, não desempenho, e o Whoships não guarda histórico de pessoas individuais."]
  - ["Posso partilhar os números com a minha equipa?", "O Whoships é uma vista pessoal no seu Mac. Muitos managers mostram o painel na secretária no ecrã durante um standup ou uma retrospetiva em vez de enviarem um relatório."]
  - ["Liga-se ao Jira ou ao Linear?", "Não. Quem faz o quê encontra chaves de ticket como ENG-123 nos nomes dos ramos e nos títulos dos pull requests, por isso aparecem sem ligar nenhuma das ferramentas."]
---
<p class="answer">Um engineering manager precisa de saber onde o trabalho está parado e como evolui a entrega, sem pedir pontos de situação nem abrir uma plataforma de métricas. O Whoships mostra-lho a partir do GitHub, no seu Mac: quem está a trabalhar em quê, que pull requests esperam revisão e de quem, o cycle time e as quatro métricas DORA, atualizados em segundo plano.</p>

## O que precisa de ver um engineering manager?

<div class="table">

| Pergunta | Monitor | Atualização |
|---|---|---|
| Em que está cada um a trabalhar neste momento? | [Quem faz o quê](/pt-pt/watchers/who-is-working-on-what/) | 15 minutos |
| Onde estão as revisões paradas, e quem tem pedidos a mais? | [Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) | 15 minutos |
| Com que rapidez e segurança entregamos? | [Entrega (DORA)](/pt-pt/watchers/dora-metrics/) | 60 minutos |
| Há alguma coisa a arder agora? | [Atenção](/pt-pt/watchers/red-ci-force-pushes/) | 15 minutos |
| Quem está a carregar as revisões esta semana? | [Pessoas ativas](/pt-pt/watchers/team-activity/) | 15 minutos |

</div>

## Use-o nas suas rotinas

- **Antes do standup:** Quem faz o quê lista os ramos, o pull request aberto, as chaves de ticket e o que cada pessoa entregou nas últimas 48 horas. O standup pode então centrar-se nos bloqueios. Consulte [fazer o standup a partir do painel na secretária](/pt-pt/guides/standup-from-github-dashboard/).
- **Nas reuniões individuais:** Saúde do fluxo mostra os pull requests que esperaram mais tempo e os revisores com três ou mais pedidos pendentes. É um ponto de partida melhor do que “como vai isso?”.
- **Todos os meses:** Entrega mostra a frequência de implementação, o lead time, a taxa de falha de alterações e o tempo de recuperação, cada um com a sua tendência. Mais em [medir as métricas DORA a partir do GitHub](/pt-pt/guides/dora-metrics-github/).

## O que o Whoships deliberadamente não faz

Não classifica programadores, não conta horas nem guarda histórico de pessoas individuais. Pessoas ativas chama-se atividade porque o número de pull requests não diz nada sobre o valor do trabalho. Use-o para detetar revisores sobrecarregados e pessoas que ficaram caladas e, depois, fale com elas.

## Whoships ou uma plataforma de métricas?

Se precisa de números por equipa para muitas equipas, reportados à direção com histórico e benchmarks, uma plataforma como o LinearB ou o Swarmia é a melhor ferramenta. Se lidera uma ou poucas equipas e quer os sinais ao lado do seu trabalho diário, o Whoships chega, por €19.99 uma vez. Consulte [Whoships vs plataformas de métricas de engenharia](/pt-pt/compare/whoships-vs-engineering-metrics-platforms/).

[Descarregue o Whoships](/download) e experimente-o com dados de exemplo, sem precisar de conta.
