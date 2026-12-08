---
title: "Whoships vs o painel e as notificações do GitHub"
h1: Whoships vs o painel e as notificações do próprio GitHub
short: Whoships vs as ferramentas do GitHub
description: "O que o painel Pull requests, as notificações e o GitHub Desktop já fazem de graça, e o que o Whoships acrescenta no Mac para uma organização inteira."
layout: article.njk
order: 3
updated: 2026-11-20
faqItems:
  - ["O GitHub tem um painel para os meus pull requests?", "Sim. O painel Pull requests em github.com/pulls, disponível para todos desde julho de 2026, mostra as solicitações de review, os seus PRs que precisam de correção e os prontos para o merge."]
  - ["O GitHub mostra métricas DORA?", "Não como um relatório integrado. O GitHub tem os dados por trás (deployments, releases, merges), e ferramentas como o Whoships calculam as quatro métricas DORA a partir deles."]
  - ["O GitHub Desktop mostra pull requests?", "O GitHub Desktop lista os pull requests do repositório que você tem aberto e avisa quando os checks falham no seu branch. Ele não tem widgets nem uma visão de toda a organização."]
---
<p class="answer">As ferramentas do próprio GitHub cobrem muita coisa de graça: o painel Pull requests lista os reviews solicitados a você, os seus pull requests que precisam de correção e os prontos para o merge, e as notificações avisam quando algo acontece. O que o GitHub não oferece é uma visão na mesa do Mac, um panorama de toda a organização, os motivos das falhas de CI de relance ou métricas DORA. É essa lacuna que o Whoships preenche.</p>

<p class="small">Dados sobre o GitHub verificados no GitHub Docs, no changelog do GitHub e na App Store em 20 de novembro de 2026.</p>

## O que o GitHub oferece

- **Painel Pull requests** ([github.com/pulls](https://github.com/pulls)): uma caixa de entrada com solicitações de review, PRs que precisam de correção (por exemplo, falhas de CI ou comentários novos) e PRs prontos para o merge, com filtros como Authored by me e Review requested. Só na web, para os seus próprios pull requests.
- **Notificações**: cada solicitação de review, menção e execução com falha, filtráveis por motivo, repositório e organização, na web, por e-mail e no GitHub Mobile.
- **GitHub Desktop**: um cliente Git gratuito para macOS e Windows. Ele lista os pull requests do repositório que você tem aberto e avisa quando os checks falham no seu branch.
- **Insights**: gráficos por repositório e métricas de uso e desempenho do Actions.

## O que o Whoships acrescenta

<div class="table">

| | GitHub (grátis) | Whoships |
|---|---|---|
| Reviews solicitados a você e aos seus times | Sim, na web | Sim, widget e barra de menus, a cada 3 minutos |
| Seus PRs com CI falhando | Sim | Sim, com o motivo (testes, lint, timeout, sem espaço em disco…) |
| Fica na mesa do Mac | Não | Widgets, barra de menus, painel na mesa inteira |
| CI vermelho na main, force pushes e merges sem review em toda a org | Sem uma visão única | [Atenção](/pt-br/watchers/red-ci-force-pushes/) |
| Quem está trabalhando em quê | Não | [Quem faz o quê](/pt-br/watchers/who-is-working-on-what/) |
| PRs parados, gargalos de review, cycle time | Não | [Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) |
| Métricas DORA | Não | [Entrega (DORA)](/pt-br/watchers/dora-metrics/) |
| Alertas de segurança de toda a org | Por repositório, ou na visão geral de segurança | [Segurança](/pt-br/watchers/security-alerts/) em um card |
| Workflows instáveis e mais lentos | Não | [Saúde do CI](/pt-br/watchers/github-actions-failures/) |
| Preço | Grátis | 14 dias grátis, depois €19.99 uma vez |

</div>

## Quando só o GitHub basta

Se você precisa principalmente da sua própria fila de reviews e não se importa de manter uma aba do navegador aberta, o painel Pull requests é excelente e gratuito. Adicione uma busca salva nos favoritos, como `is:pr is:open review-requested:@me org:your-org`, para uma organização. Veja [como ver todos os PRs esperando o seu review](/pt-br/guides/pull-requests-waiting-for-review-github/).

## Quando o Whoships ajuda

Quando você quer tudo isso **sem uma aba do navegador**, quando você é responsável por **mais do que os seus próprios pull requests** ou quando quer **entrega, segurança e saúde do CI** sem configurar uma plataforma de métricas. O Whoships lê os mesmos dados do GitHub com o seu próprio login, a partir do seu Mac, somente leitura.
