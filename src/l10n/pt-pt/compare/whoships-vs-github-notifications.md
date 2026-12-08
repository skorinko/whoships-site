---
title: "Whoships vs painel e notificações do próprio GitHub"
h1: Whoships vs o painel e as notificações do próprio GitHub
short: Whoships vs ferramentas do GitHub
description: "O que o painel Pull requests, as notificações e o GitHub Desktop já fazem de graça, e o que o Whoships acrescenta no Mac para uma organização inteira."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["O GitHub tem um painel para os meus pull requests?", "Sim. O painel Pull requests em github.com/pulls, disponível para todos desde julho de 2026, mostra os pedidos de revisão, os seus PRs que precisam de correção e os prontos para merge."]
  - ["O GitHub mostra métricas DORA?", "Não como relatório integrado. O GitHub tem os dados de base (deployments, releases, merges), e ferramentas como o Whoships calculam a partir deles as quatro métricas DORA."]
  - ["O GitHub Desktop mostra pull requests?", "O GitHub Desktop lista os pull requests do repositório que tem aberto e avisa-o quando as verificações falham no seu ramo. Não tem widgets nem uma vista de toda a organização."]
---
<p class="answer">As ferramentas do próprio GitHub cobrem muito de graça: o painel Pull requests lista as revisões pedidas a si, os seus pull requests que precisam de correção e os prontos para merge, e as notificações avisam-no quando algo acontece. O que o GitHub não oferece é uma vista na secretária do Mac, uma imagem de toda a organização, os motivos das falhas da CI num relance ou métricas DORA. É essa a lacuna que o Whoships preenche.</p>

<p class="small">Factos sobre o GitHub verificados na GitHub Docs, no changelog do GitHub e na App Store a 20 de novembro de 2026.</p>

## O que o GitHub lhe dá

- **Painel Pull requests** ([github.com/pulls](https://github.com/pulls)): uma caixa de entrada com pedidos de revisão, PRs que precisam de correção (por exemplo, falhas da CI ou novos comentários) e PRs prontos para merge, com filtros como Authored by me e Review requested. Só na web, para os seus próprios pull requests.
- **Notificações**: cada pedido de revisão, menção e execução falhada, filtráveis por motivo, repositório e organização, na web, por e-mail e no GitHub Mobile.
- **GitHub Desktop**: um cliente Git gratuito para macOS e Windows. Lista os pull requests do repositório que tem aberto e avisa-o quando as verificações falham no seu ramo.
- **Insights**: gráficos por repositório e métricas de utilização e desempenho do Actions.

## O que o Whoships acrescenta

<div class="table">

| | GitHub (gratuito) | Whoships |
|---|---|---|
| Revisões pedidas a si e às suas equipas | Sim, na web | Sim, widget e barra de menus, a cada 3 minutos |
| Os seus PRs com CI falhada | Sim | Sim, com o motivo (testes, lint, timeout, disco cheio…) |
| Vive na secretária do Mac | Não | Widgets, barra de menus, painel em toda a secretária |
| CI a vermelho na main, force pushes, merges sem revisão em toda a org | Sem uma vista única | [Atenção](/pt-pt/watchers/red-ci-force-pushes/) |
| Quem está a trabalhar em quê | Não | [Quem faz o quê](/pt-pt/watchers/who-is-working-on-what/) |
| PRs parados, estrangulamentos nas revisões, cycle time | Não | [Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) |
| Métricas DORA | Não | [Entrega (DORA)](/pt-pt/watchers/dora-metrics/) |
| Alertas de segurança em toda a org | Por repositório, ou a security overview | [Segurança](/pt-pt/watchers/security-alerts/) num só cartão |
| Workflows instáveis e mais lentos | Não | [Saúde da CI](/pt-pt/watchers/github-actions-failures/) |
| Preço | Gratuito | 14 dias grátis, depois €19.99 uma vez |

</div>

## Quando o GitHub sozinho chega

Se precisa sobretudo da sua própria fila de revisões e não se importa de manter um separador aberto no navegador, o painel Pull requests é excelente e gratuito. Acrescente uma pesquisa guardada nos marcadores, como `is:pr is:open review-requested:@me org:your-org`, para uma organização. Consulte [como ver todos os PRs à espera da sua revisão](/pt-pt/guides/pull-requests-waiting-for-review-github/).

## Quando o Whoships ajuda

Quando quer tudo isto **sem um separador no navegador**, quando é responsável por **mais do que os seus próprios pull requests**, ou quando quer **a entrega, a segurança e a saúde da CI** sem configurar uma plataforma de métricas. O Whoships lê os mesmos dados do GitHub com a sua própria sessão, a partir do seu Mac, só em modo de leitura.
