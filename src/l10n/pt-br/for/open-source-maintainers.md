---
title: "Whoships para mantenedores open source no GitHub"
h1: Whoships para mantenedores open source
short: Para mantenedores open source
description: "Como mantenedores de uma organização open source no GitHub usam o Whoships: solicitações de review, PRs sem review, CI vermelho e alertas do Dependabot."
updated: 2026-12-08
order: 4
faqItems:
  - ["O Whoships funciona com repositórios pessoais?", "Não. Ele acompanha uma organização. Se o seu projeto está na sua conta pessoal, seria preciso movê-lo para uma organização para o Whoships enxergá-lo."]
  - ["Ele acompanha várias organizações open source?", "Uma por vez. Você pode trocar de organização nos Ajustes, o que apaga os dados e atualiza tudo."]
  - ["O Whoships mostra issues?", "Não como lista. O Whoships se concentra em pull requests, reviews, CI, entrega e segurança. Chaves de ticket nos nomes de branch e nos títulos de PR aparecem em Quem faz o quê."]
---
<p class="answer">Quem mantém um projeto open source no GitHub equilibra solicitações de review, pull requests de contribuidores que esperam dias por uma primeira olhada e um CI que quebra na <code>main</code>. Se o projeto está em uma organização do GitHub, o Whoships mostra tudo isso no seu Mac: reviews solicitados a você, pull requests sem review depois de um dia, CI vermelho, workflows instáveis e alertas do Dependabot.</p>

## O que importa para quem mantém um projeto

<div class="table">

| Pergunta | Monitor |
|---|---|
| Quais pull requests pediram para eu revisar? | [Precisa de mim](/pt-br/watchers/pull-requests-waiting-for-my-review/) |
| Quais PRs de contribuidores estão sem review há um dia ou parados? | [Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) |
| A `main` está vermelha, ou alguém fez push direto nela? | [Atenção](/pt-br/watchers/red-ci-force-pushes/) |
| Quais workflows falham aleatoriamente? | [Saúde do CI](/pt-br/watchers/github-actions-failures/) |
| Quais dependências têm vulnerabilidades conhecidas? | [Segurança](/pt-br/watchers/security-alerts/) |

</div>

## Mantenha os primeiros reviews rápidos

O primeiro pull request de um contribuidor é onde os projetos ganham ou perdem pessoas. Saúde do fluxo sinaliza todo pull request sem review um dia depois de aberto e os pull requests sem atualização há 3 dias, para que nada escape. Os limites podem ser alterados em Ajustes › Regras. Veja [como encontrar pull requests parados](/pt-br/guides/find-stale-pull-requests-github/).

## Projetos movimentados e o limite da API

O Whoships se atualiza dentro do limite de 5.000 pontos por hora da API do GitHub, usando cerca de 400 em uma organização típica. No modo “todos os repositórios”, ele para em 100 repositórios e ignora os que estão sem push há 60 dias. Em uma organização grande, escolha os repositórios que você mantém em Ajustes › Repositórios.

## O que o Whoships não faz

Ele lê; nunca comenta, coloca labels, aprova nem faz merge. Ele mostra pull requests e CI em vez da triagem de issues, e ainda não destaca quem está contribuindo pela primeira vez. Para notificações de cada comentário e menção, um cliente de notificações como o [Gitify](/pt-br/compare/whoships-vs-gitify/) funciona bem junto com o Whoships.

[Baixe o Whoships](/download) e teste primeiro com dados de exemplo.
