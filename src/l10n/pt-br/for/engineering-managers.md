---
title: "Whoships para gerentes de engenharia: o time de relance"
h1: Whoships para gerentes de engenharia
short: Para gerentes de engenharia
description: "Como gerentes de engenharia usam o Whoships: quem faz o quê, gargalos de review, cycle time e entrega DORA, com dados do GitHub, na mesa do Mac."
updated: 2026-12-08
order: 2
faqItems:
  - ["O Whoships mede a produtividade dos desenvolvedores?", "Não. Ele mostra os mesmos branches, pull requests e execuções que qualquer pessoa da organização já vê no GitHub. Pessoas ativas conta atividade, não desempenho, e o Whoships não guarda histórico de ninguém."]
  - ["Posso compartilhar os números com o meu time?", "O Whoships é uma visão pessoal no seu Mac. Muitos gestores colocam o painel na mesa na tela durante a daily ou a retro em vez de enviar um relatório."]
  - ["Ele se conecta ao Jira ou ao Linear?", "Não. Quem faz o quê encontra chaves de ticket como ENG-123 nos nomes de branch e nos títulos de pull request, então elas aparecem sem conectar nenhuma das duas ferramentas."]
---
<p class="answer">Um gerente de engenharia precisa saber onde o trabalho está travado e qual é a tendência da entrega, sem pedir atualizações de status nem abrir uma plataforma de métricas. O Whoships mostra isso a partir do GitHub no seu Mac: quem está trabalhando em quê, quais pull requests esperam review e de quem, o cycle time e as quatro métricas DORA, atualizados em segundo plano.</p>

## O que um gerente de engenharia precisa ver?

<div class="table">

| Pergunta | Monitor | Atualização |
|---|---|---|
| Em que todo mundo está trabalhando agora? | [Quem faz o quê](/pt-br/watchers/who-is-working-on-what/) | 15 minutos |
| Onde o review está travado, e quem tem solicitações demais? | [Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) | 15 minutos |
| Com que velocidade e segurança entregamos? | [Entrega (DORA)](/pt-br/watchers/dora-metrics/) | 60 minutos |
| Tem alguma coisa pegando fogo agora? | [Atenção](/pt-br/watchers/red-ci-force-pushes/) | 15 minutos |
| Quem está carregando os reviews nesta semana? | [Pessoas ativas](/pt-br/watchers/team-activity/) | 15 minutos |

</div>

## Use nas suas rotinas

- **Antes da daily:** Quem faz o quê lista os branches, o pull request aberto, as chaves de ticket de cada pessoa e o que ela entregou nas últimas 48 horas. Assim a daily pode tratar de impedimentos. Veja [como fazer a daily a partir do painel na mesa](/pt-br/guides/standup-from-github-dashboard/).
- **Nas one-on-ones:** Saúde do fluxo mostra os pull requests que mais esperaram e os revisores com três ou mais solicitações pendentes. É um ponto de partida melhor do que “como estão as coisas?”.
- **Todo mês:** Entrega mostra a frequência de deploy, o lead time, a taxa de falha de mudanças e o tempo de recuperação, cada um com a sua tendência. Mais em [como medir métricas DORA a partir do GitHub](/pt-br/guides/dora-metrics-github/).

## O que o Whoships não faz, de propósito

Ele não classifica desenvolvedores, não registra horas e não guarda histórico de ninguém. Pessoas ativas é apresentado como atividade porque contagens de pull requests não dizem nada sobre o valor do trabalho. Use-o para identificar revisores sobrecarregados e pessoas que sumiram, e depois converse com elas.

## Whoships ou uma plataforma de métricas?

Se você precisa de números por time para muitos times, reportados para cima com histórico e benchmarks, uma plataforma como LinearB ou Swarmia é a ferramenta certa. Se você lidera um ou poucos times e quer os sinais ao lado do trabalho diário, o Whoships basta, por €19.99 uma vez. Veja [Whoships vs plataformas de métricas de engenharia](/pt-br/compare/whoships-vs-engineering-metrics-platforms/).

[Baixe o Whoships](/download) e teste com dados de exemplo, sem precisar de conta.
