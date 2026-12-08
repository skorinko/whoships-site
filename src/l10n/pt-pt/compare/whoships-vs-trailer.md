---
title: "Whoships vs Trailer: pull requests do GitHub no Mac"
h1: Whoships vs Trailer
short: Whoships vs Trailer
description: "O Trailer é uma app gratuita e de código aberto para os seus PRs e issues do GitHub. O Whoships acompanha uma org inteira com widgets, CI e DORA."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["O Trailer é gratuito?", "Sim. O Trailer é gratuito e de código aberto sob a licença MIT. A sua app para macOS descarrega-se do respetivo site e atualiza-se sozinha."]
  - ["O Trailer tem widgets para Mac?", "A documentação do Trailer não menciona widgets para macOS; vive na barra de menus. A sua app para iOS, o Pocket Trailer, tem uma vista Hoje e complicações para o Apple Watch."]
  - ["Posso usar o Trailer e o Whoships em conjunto?", "Sim. Leem o GitHub de forma independente. Há quem use o Trailer para notificações detalhadas por PR e o Whoships para a imagem de toda a organização na secretária."]
---
<p class="answer">O Trailer e o Whoships levam ambos os pull requests do GitHub para a barra de menus do Mac, mas respondem a perguntas diferentes. O Trailer é um cliente gratuito e de código aberto para os pull requests e issues em que está envolvido, em todos os seus repositórios, com notificações de comentários e mudanças de estado. O Whoships acompanha uma organização como um todo, em widgets e na secretária, e acrescenta os motivos das falhas da CI, a saúde do fluxo, métricas DORA e alertas de segurança.</p>

<p class="small">Factos sobre o Trailer verificados no seu site, no seu repositório do GitHub e na sua página da App Store a 20 de novembro de 2026.</p>

## Num relance

<div class="table">

| | Trailer | Whoships |
|---|---|---|
| O que acompanha | Os seus PRs e issues: mine, participated, mentioned, merged, closed | Uma organização: o que precisa de si, de que está à espera e a saúde de toda a org |
| Onde aparece | Barra de menus; apps para iPhone, iPad e Watch | Widgets na secretária, barra de menus, painel em toda a secretária |
| Widgets para macOS | Não mencionados | De pequeno a extragrande |
| CI | Estado por PR | Estado mais o motivo da falha de uma verificação |
| Vista de toda a organização | Não | Atenção, Quem faz o quê, Repos ativos e Pessoas ativas |
| Métricas | Nenhuma | Saúde do fluxo, DORA, saúde da CI |
| Alertas de segurança | Não | Dependabot, code scanning e secret scanning, proteção de ramos |
| GitHub Enterprise | GitHub Enterprise suportado | github.com (incl. Enterprise Cloud); não o Enterprise Server |
| Início de sessão | Token de acesso pessoal | Sessão do GitHub ou token de acesso pessoal |
| Preço | Gratuito, código aberto (MIT) | 14 dias grátis, depois €19.99 uma vez |

</div>

## Quando o Trailer é a melhor escolha

- Quer **notificações detalhadas por pull request**: novos comentários, revisões, merges e mudanças de estado, com secções que pode silenciar e adiar.
- Trabalha em **muitas organizações ou no GitHub Enterprise Server**.
- Quer algo **gratuito e de código aberto**, ou precisa dele no iPhone e no Apple Watch.

## Quando o Whoships é a melhor escolha

- Lidera uma equipa e quer **a organização num relance**: CI a vermelho na `main`, force pushes, pull requests parados, estrangulamentos nas revisões, quem está a trabalhar em quê.
- Quer saber **porque é que a CI falhou** sem abrir o registo: o Whoships lê o passo falhado e o fim do registo do job e diz “Testes falharam”, “Tempo esgotado” ou “Disco cheio”.
- Quer **métricas DORA, alertas de segurança e saúde da CI** sem uma plataforma de métricas à parte.
- Prefere **widgets e um painel na secretária** a um menu.

## Experimente os dois

Ambos leem o GitHub com a sua própria sessão e mantêm os dados no seu Mac. O Whoships tem um [modo com dados de exemplo](/pt-pt/github-dashboard-mac/) que não precisa de conta, para que possa comparar sem iniciar sessão. Consulte também [Whoships vs Gitify](/pt-pt/compare/whoships-vs-gitify/) e a análise das [melhores apps do GitHub para Mac](/pt-pt/guides/best-github-apps-mac/).
