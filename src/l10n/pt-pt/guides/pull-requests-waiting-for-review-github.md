---
title: "Ver todos os PRs à espera da sua revisão numa org do GitHub"
h1: Veja todos os pull requests à espera da sua revisão numa organização
short: PRs à espera da sua revisão
description: "Quatro formas de encontrar todos os pull requests do GitHub à espera da sua revisão numa organização, com pedidos à equipa: de filtros a um widget no Mac."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Como encontro os pull requests em que a minha revisão foi pedida no GitHub?", "Pesquise <code>is:pr is:open review-requested:@me</code>, ou abra github.com/pulls/review-requested. Acrescente <code>org:your-org</code> para limitar a uma organização."]
  - ["O review-requested:@me inclui os pedidos à minha equipa?", "Sim. <code>review-requested:@me</code> inclui os pedidos feitos às equipas de que faz parte. Use <code>user-review-requested:@me</code> para os pedidos feitos a si pessoalmente."]
  - ["Posso ter estes pedidos de revisão na secretária do Mac?", "Sim. O Whoships mostra-os no monitor Precisa de mim, num widget na secretária, na barra de menus e num painel na secretária, atualizados a cada 3 minutos."]
---
<p class="answer">Para ver todos os pull requests à espera da sua revisão numa organização do GitHub, pesquise no GitHub <code>is:pr is:open review-requested:@me org:your-org</code>. A lista inclui os pedidos feitos a si e às suas equipas. Para manter essa lista à vista sem um separador no navegador, uma app para Mac como o Whoships mostra-a num widget na secretária e na barra de menus.</p>

## 1. Use os filtros de pesquisa do GitHub

A pesquisa de pull requests do GitHub sabe a quem foi pedida uma revisão. Cole uma destas pesquisas na caixa de pesquisa no topo de github.com, substituindo `your-org`:

<div class="table">

| O que quer | Pesquisa |
|---|---|
| Tudo o que espera por si ou pelas suas equipas | `is:pr is:open review-requested:@me org:your-org` |
| Só os pedidos feitos a si pessoalmente | `is:pr is:open user-review-requested:@me org:your-org` |
| Pedidos feitos a uma equipa | `is:pr is:open team-review-requested:your-org/team-name` |
| PRs que reviu e ainda não estão aprovados | `is:pr is:open reviewed-by:@me -review:approved org:your-org` |

</div>

Guarde nos marcadores a que usa mais. A lista está certa quando a carrega, mas não se atualiza nem o avisa quando chega algo novo.

## 2. Use o painel Pull requests

O [painel Pull requests](https://github.com/pulls) do GitHub, disponível para todos desde julho de 2026, tem uma caixa de entrada com pedidos de revisão, os seus pull requests que precisam de correção (como CI falhada ou novos comentários) e os prontos para merge, além de filtros como **Review requested**. Abrange todas as organizações de que faz parte, por isso acrescente um filtro `org:` quando só lhe interessa uma. É a melhor vista gratuita, desde que o mantenha aberto num separador do navegador e o recarregue.

## 3. Confie nas notificações

O GitHub envia uma notificação por cada pedido de revisão, e pode filtrar a caixa de entrada com `reason:review-requested`. As notificações registam que algo aconteceu, não o que ainda está pendente: um pedido continua na caixa de entrada depois do merge do PR, e sai quando o marca como concluído, mesmo que a revisão continue por fazer. Funcionam bem como alerta, menos bem como lista de tarefas.

## 4. Ponha a lista na secretária

O [Whoships](/pt-pt/github-widgets-mac/) é uma app para Mac que mantém a lista à sua frente. O seu [monitor Precisa de mim](/pt-pt/watchers/pull-requests-waiting-for-my-review/) mostra, para a organização que escolher:

- pull requests em que foi pedida a sua revisão ou a da sua equipa;
- os seus próprios pull requests com CI falhada, com o motivo (testes, lint, build, timeout, disco cheio e mais);
- os seus pull requests com conflitos de merge ou alterações pedidas, e os prontos para merge.

Atualiza-se a cada 3 minutos e aparece num widget na secretária, como um número na [barra de menus](/pt-pt/github-menu-bar-app-mac/) e como um cartão no [painel na secretária](/pt-pt/github-dashboard-mac/). Os itens saem da lista quando ficam resolvidos, porque o Whoships lê o estado atual no GitHub em vez de um feed de eventos. Só lê; nunca aprova, comenta nem faz merge.

## Qual deve usar?

<div class="table">

| | Filtro de pesquisa | Painel Pull requests | Notificações | Whoships |
|---|---|---|---|---|
| Pedidos à equipa | Sim | Sim | Sim | Sim |
| Só uma organização | Com `org:` | Com um filtro | Com um filtro | Sim |
| Atualiza-se sozinho | Não | Não | Sim | A cada 3 minutos |
| Sai quando fica resolvido | Sim | Sim | Não | Sim |
| Os seus PRs com CI falhada | Não | Sim | Em parte | Sim, com o motivo |
| Fora do navegador | Não | Não | App móvel | Widget, barra de menus, secretária |
| Preço | Gratuito | Gratuito | Gratuito | 14 dias grátis, depois €19.99 uma vez |

</div>

Se verifica as revisões duas vezes por dia, uma pesquisa guardada nos marcadores chega. Se as revisões são uma grande parte do seu trabalho, como para um staff engineer ou team lead, uma lista que fica no ecrã e se atualiza sozinha poupa-lhe as idas e voltas.
