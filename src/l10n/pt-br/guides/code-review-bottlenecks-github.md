---
title: "Gargalos de code review em uma org do GitHub"
h1: Encontre os gargalos de code review na sua organização do GitHub
short: Gargalos de code review
description: "Onde o code review trava em uma org do GitHub: revisores sobrecarregados, pedidos ao time que ninguém pega, PRs grandes e ajustes do GitHub que ajudam."
updated: 2026-12-08
order: 9
faqItems:
  - ["Como vejo quantos reviews uma pessoa tem pendentes?", "Busque por <code>is:pr is:open org:your-org review-requested:LOGIN</code>. O monitor Saúde do fluxo do Whoships lista automaticamente cada revisor com três ou mais solicitações pendentes."]
  - ["Qual a diferença entre round robin e load balance?", "As duas são configurações de atribuição de review por time no GitHub. Round robin escolhe quem está há mais tempo sem receber uma solicitação; load balance busca o mesmo número de reviews por pessoa em 30 dias, contando os pendentes."]
  - ["O CODEOWNERS causa gargalos?", "Pode causar. Os owners são solicitados automaticamente quando os arquivos deles mudam, então um grupo pequeno responsável por uma área movimentada recebe a maior parte das solicitações. Distribua a responsabilidade ou use um time como owner, com atribuição por load balance."]
---
<p class="answer">O code review costuma travar em alguns pontos previsíveis: uma pessoa que é solicitada em tudo, pedidos ao time que ninguém pega e pull requests grandes demais para revisar. Para encontrá-los, conte as solicitações de review pendentes por pessoa e procure pull requests sem review um dia depois de abertos. O monitor Saúde do fluxo do Whoships mostra as duas coisas na mesa do seu Mac.</p>

## Os quatro gargalos de sempre

<div class="table">

| Gargalo | Sinal | Solução |
|---|---|---|
| Um revisor sobrecarregado | A mesma pessoa tem muitas solicitações pendentes | Atribuição por time com load balance, mais owners |
| Pedido ao time sem dono | PRs solicitados a um time ficam sem review | Atribuir automaticamente pessoas do time |
| Pull requests grandes demais | PRs grandes esperam mais e recebem reviews superficiais | Pedir PRs menores; sinalizar os que passam de um tamanho |
| Reviews em outro fuso horário | O primeiro review sempre fica para o dia seguinte | Revisores no fuso do autor, ou descrições de PR que funcionem de forma assíncrona |

</div>

## Encontre-os com a busca do GitHub

- A fila de uma pessoa: `is:pr is:open org:your-org review-requested:LOGIN`
- Pull requests sem review: `is:pr is:open org:your-org review:none draft:false`
- A fila de um time: `is:pr is:open team-review-requested:your-org/team-name`

Rode a primeira para cada revisor e você vai ver quem carrega o peso.

## Configurações do GitHub que ajudam

- **Atribuição de review por time** (team settings › Code review): quando um time é solicitado, o GitHub atribui membros específicos. *Round robin* escolhe quem está há mais tempo sem receber uma solicitação; *load balance* busca o mesmo número de reviews em 30 dias e conta os pendentes. Membros com status de ocupado são pulados.
- **CODEOWNERS**: os owners são solicitados automaticamente quando os arquivos deles mudam. Use um time como owner, com load balance, em vez de uma única pessoa.
- **Scheduled reminders** (GitHub Team): publicam os reviews pendentes no Slack ou no Teams em horários definidos.

## Mantenha os gargalos à vista

O [monitor Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) do Whoships se atualiza a cada 15 minutos e lista:

- revisores com três ou mais solicitações pendentes (aviso a partir de seis);
- pull requests sem review um dia depois de abertos;
- pull requests com mais de 1.000 linhas alteradas;
- a mediana do [tempo até o primeiro review](/pt-br/glossary/time-to-first-review/) e do [cycle time](/pt-br/glossary/pull-request-cycle-time/).

Cada revisor vê a própria fila em [Precisa de mim](/pt-br/watchers/pull-requests-waiting-for-my-review/), e cada autor vê quem está esperando em [Estou esperando](/pt-br/watchers/my-pull-requests-waiting-on-review/).
