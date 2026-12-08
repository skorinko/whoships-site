---
title: "Detetar bloqueios na revisão de código numa org do GitHub"
h1: Detete os estrangulamentos na revisão de código da sua organização do GitHub
short: Bloqueios na revisão de código
description: "Onde a revisão de código fica parada numa org do GitHub: revisores sobrecarregados, pedidos à equipa sem dono, PRs grandes e definições úteis do GitHub."
updated: 2026-12-08
order: 9
faqItems:
  - ["Como vejo quantas revisões uma pessoa tem pendentes?", "Pesquise <code>is:pr is:open org:your-org review-requested:LOGIN</code>. O monitor Saúde do fluxo do Whoships lista automaticamente todos os revisores com três ou mais pedidos pendentes."]
  - ["Qual é a diferença entre round robin e load balance?", "Ambas são definições de atribuição de revisões de equipa do GitHub. Round robin escolhe quem está há mais tempo sem um pedido; load balance procura um número igual de revisões por pessoa ao longo de 30 dias, contando as pendentes."]
  - ["Os CODEOWNERS causam estrangulamentos?", "Podem causar. Os responsáveis são pedidos automaticamente quando os seus ficheiros mudam, por isso um grupo pequeno responsável por uma zona movimentada recebe a maioria dos pedidos. Distribua a responsabilidade ou use uma equipa como responsável, com atribuição equilibrada."]
---
<p class="answer">A revisão de código fica parada em alguns sítios previsíveis: uma pessoa a quem se pede tudo, pedidos à equipa que ninguém pega e pull requests demasiado grandes para rever. Para os encontrar, conte os pedidos de revisão pendentes por pessoa e procure pull requests sem revisão um dia depois de abertos. O monitor Saúde do fluxo do Whoships mostra ambos na secretária do seu Mac.</p>

## Os quatro estrangulamentos habituais

<div class="table">

| Estrangulamento | Sinal | Solução |
|---|---|---|
| Um revisor sobrecarregado | A mesma pessoa tem muitos pedidos pendentes | Atribuição equilibrada na equipa, mais responsáveis |
| Pedido à equipa sem dono | PRs pedidos a uma equipa ficam sem revisão | Atribuir automaticamente pessoas da equipa |
| Pull requests demasiado grandes | Os PRs grandes esperam mais e recebem revisões superficiais | Pedir PRs mais pequenos; assinalar os que passam de um tamanho |
| Revisões noutro fuso horário | A primeira revisão chega sempre no dia seguinte | Revisores no fuso horário do autor, ou descrições de PR pensadas para trabalho assíncrono |

</div>

## Encontre-os com a pesquisa do GitHub

- A fila de uma pessoa: `is:pr is:open org:your-org review-requested:LOGIN`
- Pull requests sem revisão: `is:pr is:open org:your-org review:none draft:false`
- A fila de uma equipa: `is:pr is:open team-review-requested:your-org/team-name`

Execute a primeira para cada revisor e verá quem carrega o peso.

## Definições do GitHub que ajudam

- **Atribuição de revisões de equipa** (definições da equipa › Code review): quando uma equipa é pedida, o GitHub atribui membros concretos. *Round robin* escolhe quem está há mais tempo sem um pedido; *load balance* procura um número igual de revisões ao longo de 30 dias e conta as pendentes. Os membros com o estado definido como ocupado são ignorados.
- **CODEOWNERS**: os responsáveis são pedidos automaticamente quando os seus ficheiros mudam. Use uma equipa como responsável, com load balance, em vez de uma só pessoa.
- **Lembretes agendados** (GitHub Team): publicam as revisões pendentes no Slack ou no Teams a horas definidas.

## Mantenha os estrangulamentos à vista

O [monitor Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) do Whoships atualiza-se a cada 15 minutos e lista:

- revisores com três ou mais pedidos pendentes (aviso a partir de seis);
- pull requests sem revisão um dia depois de abertos;
- pull requests com mais de 1000 linhas alteradas;
- o [tempo até à primeira revisão](/pt-pt/glossary/time-to-first-review/) mediano e o [cycle time](/pt-pt/glossary/pull-request-cycle-time/).

Cada revisor vê a sua própria fila em [Precisa de mim](/pt-pt/watchers/pull-requests-waiting-for-my-review/), e cada autor vê de quem está à espera em [Estou à espera](/pt-pt/watchers/my-pull-requests-waiting-on-review/).
