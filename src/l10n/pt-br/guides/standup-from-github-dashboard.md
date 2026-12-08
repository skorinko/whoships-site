---
title: "Faça a daily a partir de um painel do GitHub na mesa"
h1: Faça a daily a partir do seu painel do GitHub
short: Daily com um painel do GitHub
description: "Dailies mais curtas com dados do GitHub: em que cada um trabalha, o que foi entregue, o que está travado em review e o que pega fogo, antes da reunião."
updated: 2026-12-08
order: 7
faqItems:
  - ["Uma daily pode ser totalmente assíncrona com dados do GitHub?", "Em parte. Branches, pull requests e merges mostram em que as pessoas estão trabalhando e o que foi entregue. Eles não mostram planos, preocupações nem trabalho fora do GitHub, então mantenha uma atualização curta, escrita ou falada, para isso."]
  - ["De onde vêm as chaves de ticket?", "O Whoships encontra chaves como ENG-123 nos nomes de branch e nos títulos de pull request, usando o padrão em Ajustes › Regras, então chaves do Jira e do Linear aparecem sem conectar nenhuma das duas ferramentas."]
  - ["Devo mostrar o painel em uma tela compartilhada?", "Funciona bem em reunião: ative o painel na mesa no Mac que compartilha a tela. A linha de cada pessoa traz a mesma informação que qualquer pessoa da organização já vê no GitHub."]
---
<p class="answer">Quase tudo o que uma daily cobre já está no GitHub: em que cada pessoa está trabalhando, o que entregou ontem e quais pull requests esperam review. Olhe isso antes da reunião, ou compartilhe na tela, e a daily pode tratar de impedimentos em vez de status. O Whoships reúne tudo isso em uma só visão na mesa do seu Mac.</p>

## O que o GitHub já sabe sobre ontem e hoje

<div class="table">

| Pergunta da daily | Onde está no GitHub | No Whoships |
|---|---|---|
| O que você fez ontem? | Pull requests com merge e pushes | [Quem faz o quê](/pt-br/watchers/who-is-working-on-what/): entregue nas últimas 48 horas |
| O que você vai fazer hoje? | Branches com push nesta semana, pull requests abertos | Quem faz o quê: branches, PR aberto, chaves de ticket |
| O que está bloqueando você? | Pull requests esperando review ou CI | [Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) e o [Estou esperando](/pt-br/watchers/my-pull-requests-waiting-on-review/) de cada pessoa |
| Tem alguma coisa quebrada? | CI vermelho na `main`, hotfixes | [Atenção](/pt-br/watchers/red-ci-force-pushes/) |

</div>

## Uma daily de dez minutos em três passos

1. **Dois minutos antes, olhe o painel.** Ative o [painel na mesa](/pt-br/github-dashboard-mac/) pela barra de menus. Quem faz o quê lista os branches, o pull request aberto e as chaves de ticket de cada pessoa, e o que ela fez merge nas últimas 48 horas.
2. **Comece pelo que está pegando fogo.** Se Atenção mostra CI vermelho na `main` ou um hotfix, isso vem primeiro.
3. **Depois faça a rodada só para impedimentos.** Saúde do fluxo lista os pull requests sem review depois de um dia, os pull requests parados e os revisores com três ou mais solicitações pendentes. Pergunte sobre eles e deixe as pessoas acrescentarem o que o GitHub não mostra.

## Sem o Whoships

Dá para tirar quase tudo isso direto do GitHub:

- Pull requests com merge desde ontem: busque `is:pr is:merged org:your-org merged:>=2026-12-07`.
- Pull requests abertos por pessoa: `is:pr is:open org:your-org author:LOGIN`.
- Pull requests esperando um primeiro review: `is:pr is:open org:your-org review:none draft:false`.

São algumas buscas por pessoa, e é por isso que a maioria dos times não faz. É esse o trabalho que o Whoships faz em segundo plano a cada 15 minutos.

## Seja justo

Quem faz o quê mostra atividade no GitHub, não esforço nem valor. Alguém fazendo pair programming, revisando, escrevendo documentação ou depurando produção pode não ter nenhum branch novo. Use a visão para começar conversas, não para julgar. Mais sobre isso em [Whoships para gerentes de engenharia](/pt-br/for/engineering-managers/).
