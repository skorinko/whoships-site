---
title: "Whoships vs Trailer: pull requests do GitHub no Mac"
h1: Whoships vs Trailer
short: Whoships vs Trailer
description: "O Trailer é um app gratuito e open source de barra de menus para seus PRs e issues. O Whoships acompanha a org inteira com widgets, motivos do CI e DORA."
layout: article.njk
order: 1
updated: 2026-11-20
faqItems:
  - ["O Trailer é gratuito?", "Sim. O Trailer é gratuito e open source, sob a licença MIT. O app para macOS é baixado do site dele e se atualiza sozinho."]
  - ["O Trailer tem widgets para Mac?", "A documentação do Trailer não menciona widgets do macOS; ele fica na barra de menus. O app para iOS, o Pocket Trailer, tem uma visualização Hoje e complicações para o Apple Watch."]
  - ["Posso usar o Trailer e o Whoships juntos?", "Sim. Eles leem o GitHub de forma independente. Algumas pessoas usam o Trailer para notificações detalhadas de cada PR e o Whoships para o panorama da organização inteira na mesa."]
---
<p class="answer">O Trailer e o Whoships levam os pull requests do GitHub para a barra de menus do Mac, mas respondem a perguntas diferentes. O Trailer é um cliente gratuito e open source para os pull requests e issues em que você está envolvido, em todos os seus repositórios, com notificações de comentários e mudanças de status. O Whoships acompanha uma organização como um todo, em widgets e na mesa, e acrescenta os motivos das falhas de CI, saúde do fluxo, métricas DORA e alertas de segurança.</p>

<p class="small">Dados sobre o Trailer verificados no site, no repositório do GitHub e na página da App Store dele em 20 de novembro de 2026.</p>

## Em resumo

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| O que acompanha | Seus PRs e issues: mine, participated, mentioned, merged, closed | Uma organização: o que precisa de você, o que você está esperando e a saúde de toda a org |
| Onde aparece | Barra de menus; apps para iPhone, iPad e Watch | Widgets na mesa, barra de menus, painel na mesa inteira |
| Widgets do macOS | Não mencionados | Do pequeno ao extragrande |
| CI | Status por PR | Status mais o motivo da falha de um check |
| Visão da organização inteira | Não | Atenção, Quem faz o quê, Repos ativos e Pessoas ativas |
| Métricas | Nenhuma | Saúde do fluxo, DORA, saúde do CI |
| Alertas de segurança | Não | Dependabot, code scanning e secret scanning, proteção de branch |
| GitHub Enterprise | GitHub Enterprise compatível | github.com (incl. Enterprise Cloud); não o Enterprise Server |
| Login | Token de acesso pessoal | Login do GitHub ou token de acesso pessoal |
| Preço | Grátis, open source (MIT) | 14 dias grátis, depois €19.99 uma vez |

</div>

## Quando o Trailer é a melhor escolha

- Você quer **notificações detalhadas por pull request**: comentários novos, reviews, merges e mudanças de status, com seções que você pode silenciar e adiar.
- Você trabalha com **muitas organizações ou com o GitHub Enterprise Server**.
- Você quer algo **gratuito e open source**, ou precisa dele no iPhone e no Apple Watch.

## Quando o Whoships é a melhor escolha

- Você lidera um time e quer **a organização de relance**: CI vermelho na `main`, force pushes, pull requests parados, gargalos de review, quem está trabalhando em quê.
- Você quer saber **por que o CI falhou** sem abrir o log: o Whoships lê o step que falhou e o fim do log do job e diz “Testes falharam”, “Timeout” ou “Sem espaço em disco”.
- Você quer **métricas DORA, alertas de segurança e saúde do CI** sem uma plataforma de métricas separada.
- Você prefere **widgets e um painel na mesa** a um menu.

## Teste os dois

Os dois leem o GitHub com o seu próprio login e mantêm os dados no seu Mac. O Whoships tem um [modo com dados de exemplo](/pt-br/github-dashboard-mac/) que não exige conta, então dá para comparar sem entrar. Veja também [Whoships vs Gitify](/pt-br/compare/whoships-vs-gitify/) e o comparativo dos [melhores apps do GitHub para Mac](/pt-br/guides/best-github-apps-mac/).
