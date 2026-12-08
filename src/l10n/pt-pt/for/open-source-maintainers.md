---
title: "Whoships para maintainers de código aberto no GitHub"
h1: Whoships para maintainers de código aberto
short: Para maintainers de código aberto
description: "Como os maintainers de uma org de código aberto no GitHub usam o Whoships: pedidos de revisão, PRs de contribuidores sem revisão, CI e Dependabot."
updated: 2026-12-08
order: 4
faqItems:
  - ["O Whoships funciona com repositórios pessoais?", "Não. Acompanha uma organização. Se o seu projeto está na sua conta pessoal, teria de o mudar para uma organização para que o Whoships o visse."]
  - ["Pode acompanhar várias organizações de código aberto?", "Uma de cada vez. Pode mudar de organização nas Definições, o que apaga os dados e atualiza."]
  - ["O Whoships mostra issues?", "Não como lista. O Whoships centra-se em pull requests, revisões, CI, entrega e segurança. As chaves de ticket nos nomes dos ramos e nos títulos dos PRs aparecem em Quem faz o quê."]
---
<p class="answer">Os maintainers de um projeto de código aberto no GitHub fazem malabarismos com pedidos de revisão, pull requests de contribuidores que esperam dias por um primeiro olhar e CI que se parte na <code>main</code>. Se o projeto está numa organização do GitHub, o Whoships mostra-lhe tudo isto no seu Mac: revisões pedidas a si, pull requests sem revisão ao fim de um dia, CI a vermelho, workflows instáveis e alertas do Dependabot.</p>

## O que importa para um maintainer

<div class="table">

| Pergunta | Monitor |
|---|---|
| Que pull requests me pediram para rever? | [Precisa de mim](/pt-pt/watchers/pull-requests-waiting-for-my-review/) |
| Que PRs de contribuidores estão sem revisão há um dia, ou parados? | [Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) |
| A `main` está a vermelho, ou alguém fez push diretamente para ela? | [Atenção](/pt-pt/watchers/red-ci-force-pushes/) |
| Que workflows falham ao acaso? | [Saúde da CI](/pt-pt/watchers/github-actions-failures/) |
| Que dependências têm vulnerabilidades conhecidas? | [Segurança](/pt-pt/watchers/security-alerts/) |

</div>

## Mantenha as primeiras revisões rápidas

O primeiro pull request de um contribuidor é onde os projetos ganham ou perdem pessoas. Saúde do fluxo assinala todos os pull requests sem revisão um dia depois de abertos, e os pull requests sem atualizações há 3 dias, para que nada escape. Os limites podem ser alterados em Definições › Regras. Consulte [encontrar pull requests parados](/pt-pt/guides/find-stale-pull-requests-github/).

## Projetos movimentados e o limite da API

O Whoships atualiza dentro do limite do GitHub de 5000 pontos de API por hora, usando cerca de 400 numa organização típica. No modo “todos os repositórios”, para nos 100 repositórios e ignora os que não têm pushes há 60 dias. Numa organização grande, escolha os repositórios que mantém em Definições › Repositórios.

## O que o Whoships não faz

Lê; nunca comenta, etiqueta, aprova nem faz merge. Mostra pull requests e CI, não a triagem de issues, e ainda não destaca quem contribui pela primeira vez. Para notificações de cada comentário e menção, um cliente de notificações como o [Gitify](/pt-pt/compare/whoships-vs-gitify/) funciona bem a par do Whoships.

[Descarregue o Whoships](/download) e experimente-o primeiro com dados de exemplo.
