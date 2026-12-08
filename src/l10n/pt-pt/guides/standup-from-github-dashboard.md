---
title: "Fazer o standup a partir de um painel do GitHub"
h1: Faça o standup a partir do seu painel do GitHub
short: Standup a partir de um painel do GitHub
description: "Standups mais curtos com dados do GitHub: em que trabalha cada pessoa, o que foi entregue, o que está parado na revisão e o que está a arder."
updated: 2026-12-08
order: 7
faqItems:
  - ["Um standup pode ser totalmente assíncrono com dados do GitHub?", "Em parte. Os ramos, os pull requests e os merges mostram em que as pessoas estão a trabalhar e o que foi entregue. Não mostram planos, preocupações nem trabalho fora do GitHub, por isso mantenha uma atualização curta, escrita ou falada, para isso."]
  - ["De onde vêm as chaves de ticket?", "O Whoships encontra chaves como ENG-123 nos nomes dos ramos e nos títulos dos pull requests, com o padrão definido em Definições › Regras, por isso as chaves do Jira e do Linear aparecem sem ligar nenhuma das ferramentas."]
  - ["Devo mostrar o painel num ecrã partilhado?", "Funciona bem numa reunião: ative o painel na secretária no Mac que partilha o ecrã. A linha de cada pessoa contém a mesma informação que qualquer pessoa da organização pode ver no GitHub."]
---
<p class="answer">A maior parte do que um standup cobre já está no GitHub: em que está cada pessoa a trabalhar, o que entregou ontem e que pull requests esperam revisão. Veja isso antes da reunião, ou partilhe-o no ecrã, e o standup pode tratar de bloqueios em vez de pontos de situação. O Whoships reúne tudo numa só vista na secretária do seu Mac.</p>

## O que o GitHub já sabe sobre ontem e hoje

<div class="table">

| Pergunta do standup | Onde está no GitHub | No Whoships |
|---|---|---|
| O que fez ontem? | Pull requests com merge e pushes | [Quem faz o quê](/pt-pt/watchers/who-is-working-on-what/): entregue nas últimas 48 horas |
| O que vai fazer hoje? | Ramos com push esta semana, pull requests abertos | Quem faz o quê: ramos, PR aberto, chaves de ticket |
| O que o está a bloquear? | Pull requests à espera de revisão ou da CI | [Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) e o [Estou à espera](/pt-pt/watchers/my-pull-requests-waiting-on-review/) de cada pessoa |
| Há algo partido? | CI a vermelho na `main`, hotfixes | [Atenção](/pt-pt/watchers/red-ci-force-pushes/) |

</div>

## Um standup de dez minutos em três passos

1. **Dois minutos antes, veja o painel.** Ative o [painel na secretária](/pt-pt/github-dashboard-mac/) a partir da barra de menus. Quem faz o quê lista os ramos, o pull request aberto e as chaves de ticket de cada pessoa, e o que fez merge nas últimas 48 horas.
2. **Comece pelo que está a arder.** Se Atenção mostrar CI a vermelho na `main` ou um hotfix, isso vem primeiro.
3. **Depois, faça a ronda só pelos bloqueios.** Saúde do fluxo lista os pull requests sem revisão ao fim de um dia, os pull requests parados e os revisores com três ou mais pedidos pendentes. Pergunte por esses, e deixe as pessoas acrescentarem o que o GitHub não consegue mostrar.

## Sem o Whoships

Pode obter a maior parte disto diretamente do GitHub:

- Pull requests com merge desde ontem: pesquise `is:pr is:merged org:your-org merged:>=2026-12-07`.
- Pull requests abertos por pessoa: `is:pr is:open org:your-org author:LOGIN`.
- Pull requests à espera de uma primeira revisão: `is:pr is:open org:your-org review:none draft:false`.

São algumas pesquisas por pessoa, e é por isso que a maioria das equipas não o faz. É esse o trabalho que o Whoships faz em segundo plano a cada 15 minutos.

## Seja justo

Quem faz o quê mostra atividade no GitHub, não esforço nem valor. Alguém a trabalhar em par, a rever, a escrever documentação ou a depurar a produção pode não ter nenhum ramo novo. Use a vista para começar conversas, não para julgar pessoas. Mais sobre isto em [Whoships para engineering managers](/pt-pt/for/engineering-managers/).
