---
title: "Whoships vs LinearB e Swarmia para métricas DORA"
h1: Whoships vs plataformas de métricas de engenharia
short: Whoships vs LinearB e Swarmia
description: "LinearB e Swarmia são plataformas na nuvem de métricas DORA e de engenharia, pagas por programador. Quando são a melhor escolha e quando o Whoships chega."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Quanto custam o LinearB e o Swarmia?", "A 20 de novembro de 2026, o LinearB indicava $29 por utilizador por mês (anual, mínimo de 50 utilizadores), com um período experimental de 45 dias e sem plano gratuito. O Swarmia era gratuito até 9 programadores e, a partir daí, desde $45 por programador por mês, com faturação anual."]
  - ["Precisam de um administrador da organização?", "Sim. Ambos são instalados como GitHub App na organização, o que exige permissão de proprietário ou de administrador. O Whoships inicia sessão com a sua conta e precisa, no máximo, da aprovação da sua app OAuth por um proprietário."]
  - ["O Whoships pode substituir uma plataforma de métricas numa grande empresa?", "Normalmente não. O Whoships é uma vista pessoal de uma organização no Mac. As grandes empresas que reportam métricas por equipa à direção precisam de uma plataforma."]
---
<p class="answer">O LinearB e o Swarmia são plataformas na nuvem que medem as métricas DORA e outras métricas de engenharia para empresas inteiras, com relatórios por equipa, benchmarks e integrações, com preço por programador por mês. O Whoships é uma app para Mac que calcula as quatro métricas DORA, a saúde do fluxo e a saúde da CI de uma organização do GitHub no seu próprio Mac, por €19.99 uma única vez. Para uma equipa pequena ou um único líder, o Whoships muitas vezes chega; para relatórios em muitas equipas, uma plataforma é a melhor escolha.</p>

<p class="small">Factos sobre o LinearB e o Swarmia verificados nas suas páginas de preços e na sua documentação a 20 de novembro de 2026. Os preços mudam; confirme nos respetivos sites.</p>

## Num relance

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| Tipo | Plataforma na nuvem | Plataforma na nuvem | App para Mac, sem servidor |
| Métricas DORA | Frequência de implementação, cycle time, taxa de falha de alterações, MTTR | Frequência de implementação, lead time das alterações, tempo até à implementação, taxa de falha de alterações, MTTR | Frequência de implementação, lead time, taxa de falha de alterações, tempo de recuperação |
| Preço | $29 por utilizador por mês, anual, mínimo de 50 utilizadores; Enterprise $59 | Gratuito até 9 programadores; Standard $45, Enterprise $55 por programador por mês, anual | €19.99 uma vez por pessoa, após 14 dias grátis |
| Configuração | GitHub App instalada por um proprietário ou administrador da org | GitHub App instalada com permissão de administrador | Inicia sessão com a sua conta; um proprietário pode ter de aprovar a app OAuth |
| Para onde vão os seus dados | A nuvem deles | A nuvem deles | Ficam no seu Mac |
| Relatórios de equipa, benchmarks, inquéritos | Sim | Sim | Não |
| Dados de gestão de tarefas e de incidentes | Jira e outras integrações | Integrações e API | Não (só GitHub) |
| Na sua secretária | Não (web) | Não (web, Slack) | Widgets, barra de menus, painel |
| Revisões à sua espera, motivos das falhas da CI | Não | Não | Sim |

</div>

## Quando uma plataforma é a melhor escolha

- Precisa de **métricas por equipa** para muitas equipas, partilhadas com a direção, com histórico e benchmarks.
- Quer falhas e recuperações medidas a partir de **incidentes** (PagerDuty, Jira) em vez de deduzidas de hotfixes e reverts.
- Usa **GitLab, Bitbucket ou Azure DevOps** além do GitHub, ou o GitHub Enterprise Server.
- Quer **automatização de fluxos de trabalho, inquéritos a programadores** ou relatórios de investimento.

## Quando o Whoships chega

- É **team lead, staff engineer ou CTO de uma empresa pequena** e quer ver as tendências de entrega por si, não reportá-las.
- Não pode ou não quer **instalar uma GitHub App** com acesso a toda a organização, nem enviar os metadados do seu código para outra nuvem.
- Quer os números **ao lado do seu trabalho diário**: os mesmos widgets mostram as revisões à sua espera, a CI a vermelho na `main` e os workflows a falhar.

## Como o Whoships mede o DORA

As implementações vêm de GitHub Deployments para um ambiente de produção; na falta deles, de releases; na falta destas, de merges para um ramo de produção. Uma implementação conta como falhada quando chega um hotfix ou um revert nas 24 horas seguintes. Mais no [monitor Entrega (DORA)](/pt-pt/watchers/dora-metrics/) e no guia das [métricas DORA a partir do GitHub](/pt-pt/guides/dora-metrics-github/).
