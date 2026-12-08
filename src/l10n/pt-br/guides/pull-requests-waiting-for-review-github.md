---
title: "Todos os PRs esperando o seu review em uma org do GitHub"
h1: Veja todos os pull requests esperando o seu review em uma organização
short: PRs esperando o seu review
description: "Quatro formas de achar todos os PRs do GitHub esperando o seu review em uma organização, incluindo os do time, de filtros de busca a um widget no Mac."
layout: article.njk
order: 1
updated: 2026-11-20
faqItems:
  - ["Como encontro os pull requests em que o meu review foi solicitado no GitHub?", "Busque por <code>is:pr is:open review-requested:@me</code> ou abra github.com/pulls/review-requested. Adicione <code>org:your-org</code> para limitar a uma organização."]
  - ["O review-requested:@me inclui as solicitações para o meu time?", "Sim. <code>review-requested:@me</code> inclui solicitações feitas a times dos quais você faz parte. Use <code>user-review-requested:@me</code> para as solicitações feitas a você pessoalmente."]
  - ["Posso ver essas solicitações de review na mesa do Mac?", "Sim. O Whoships as mostra no monitor Precisa de mim, como widget na mesa, na barra de menus e em um painel na mesa, atualizado a cada 3 minutos."]
---
<p class="answer">Para ver todos os pull requests esperando o seu review em uma organização do GitHub, busque no GitHub por <code>is:pr is:open review-requested:@me org:your-org</code>. A busca lista as solicitações feitas a você e aos seus times. Para manter essa lista à vista sem uma aba no navegador, um app para Mac como o Whoships a mostra como widget na mesa e na barra de menus.</p>

## 1. Use os filtros de busca do GitHub

A busca de pull requests do GitHub entende a quem um review foi solicitado. Cole uma destas buscas na caixa de busca no topo do github.com, trocando `your-org` pela sua organização:

<div class="table">

| O que você quer | Busca |
|---|---|
| Tudo o que está esperando por você ou pelos seus times | `is:pr is:open review-requested:@me org:your-org` |
| Só as solicitações feitas a você pessoalmente | `is:pr is:open user-review-requested:@me org:your-org` |
| Solicitações feitas a um time | `is:pr is:open team-review-requested:your-org/team-name` |
| PRs que você revisou e que ainda não foram aprovados | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

Salve nos favoritos a que você mais usa. A lista está correta quando você a carrega, mas não se atualiza nem avisa quando chega algo novo.

## 2. Use o painel Pull requests

O [painel Pull requests](https://github.com/pulls) do GitHub, disponível para todos desde julho de 2026, tem uma caixa de entrada com as solicitações de review, os seus pull requests que precisam de correção (como CI falhando ou comentários novos) e os prontos para o merge, além de filtros como **Review requested**. Ele cobre todas as organizações das quais você faz parte, então adicione um filtro `org:` quando só uma interessar. É a melhor visão gratuita, desde que você o mantenha aberto em uma aba do navegador e recarregue.

## 3. Conte com as notificações

O GitHub envia uma notificação para cada solicitação de review, e você pode filtrar a caixa de entrada com `reason:review-requested`. As notificações registram que algo aconteceu, não o que ainda está esperando: uma solicitação continua na caixa de entrada depois do merge do PR, e sai quando você a marca como concluída mesmo que o review ainda esteja pendente. Funcionam bem como alerta, nem tanto como lista de tarefas.

## 4. Coloque a lista na sua mesa

O [Whoships](/pt-br/github-widgets-mac/) é um app para Mac que mantém a lista à sua frente. O [monitor Precisa de mim](/pt-br/watchers/pull-requests-waiting-for-my-review/) mostra, para a organização que você escolher:

- pull requests em que o seu review ou o do seu time foi solicitado;
- os seus próprios pull requests com CI falhando, com o motivo (testes, lint, build, timeout, falta de espaço em disco e mais);
- os seus pull requests com conflitos de merge ou alterações solicitadas, e os prontos para o merge.

Ele se atualiza a cada 3 minutos e aparece como widget na mesa, como um número na [barra de menus](/pt-br/github-menu-bar-app-mac/) e como card no [painel na mesa](/pt-br/github-dashboard-mac/). Os itens saem da lista quando são resolvidos, porque o Whoships lê o estado atual no GitHub em vez de um feed de eventos. Ele só lê; nunca aprova, comenta nem faz merge.

## Qual usar?

<div class="table">

| | Filtro de busca | Painel Pull requests | Notificações | Whoships |
|---|---|---|---|---|
| Solicitações ao time | Sim | Sim | Sim | Sim |
| Só uma organização | Com `org:` | Com um filtro | Com um filtro | Sim |
| Atualiza sozinho | Não | Não | Sim | A cada 3 minutos |
| Sai quando resolvido | Sim | Sim | Não | Sim |
| Seus PRs com CI falhando | Não | Sim | Em parte | Sim, com o motivo |
| Fora do navegador | Não | Não | App para celular | Widget, barra de menus, mesa |
| Preço | Grátis | Grátis | Grátis | 14 dias grátis, depois €19.99 uma vez |

</div>

Se você confere os reviews duas vezes por dia, uma busca salva nos favoritos basta. Se os reviews são uma grande parte do seu trabalho, como para staff engineers e tech leads, uma lista que fica na tela e se atualiza sozinha poupa as idas e vindas.
