---
title: "Whoships vs LinearB e Swarmia para métricas DORA"
h1: Whoships vs plataformas de métricas de engenharia
short: Whoships vs LinearB e Swarmia
description: "LinearB e Swarmia são plataformas na nuvem de métricas DORA e de engenharia, cobradas por dev. Quando valem mais a pena e quando o Whoships basta."
layout: article.njk
order: 4
updated: 2026-11-20
faqItems:
  - ["Quanto custam o LinearB e o Swarmia?", "Em 20 de novembro de 2026, o LinearB cobrava US$29 por usuário por mês (anual, mínimo de 50 usuários), com teste de 45 dias e sem plano gratuito. O Swarmia era grátis para até 9 desenvolvedores e, acima disso, a partir de US$45 por desenvolvedor por mês com cobrança anual."]
  - ["Eles exigem um admin da organização?", "Sim. Os dois são instalados como GitHub App na organização, o que exige permissão de owner ou de admin. O Whoships entra como você e precisa, no máximo, que um owner aprove o app OAuth dele."]
  - ["O Whoships pode substituir uma plataforma de métricas em uma empresa grande?", "Normalmente não. O Whoships é uma visão pessoal de uma organização no Mac. Empresas grandes que reportam métricas por time para a liderança precisam de uma plataforma."]
---
<p class="answer">LinearB e Swarmia são plataformas na nuvem que medem métricas DORA e outras métricas de engenharia para empresas inteiras, com relatórios por time, benchmarks e integrações, cobradas por desenvolvedor por mês. O Whoships é um app para Mac que calcula as quatro métricas DORA, a saúde do fluxo e a saúde do CI de uma organização do GitHub no seu próprio Mac, por €19.99 uma única vez. Para um time pequeno ou um único líder, o Whoships muitas vezes basta; para relatórios de muitos times, uma plataforma é a melhor escolha.</p>

<p class="small">Dados sobre o LinearB e o Swarmia verificados nas páginas de preços e na documentação deles em 20 de novembro de 2026. Os preços mudam; confira nos sites deles.</p>

## Em resumo

<div class="table">

| | LinearB | Swarmia | Whoships |
|---|---|---|---|
| Tipo | Plataforma na nuvem | Plataforma na nuvem | App para Mac, sem servidor |
| Métricas DORA | Frequência de deploy, cycle time, taxa de falha de mudanças, MTTR | Frequência de deploy, lead time de mudanças, tempo até o deploy, taxa de falha de mudanças, MTTR | Frequência de deploy, lead time, taxa de falha de mudanças, tempo de recuperação |
| Preço | US$29 por usuário por mês, anual, mínimo de 50 usuários; Enterprise US$59 | Grátis até 9 desenvolvedores; Standard US$45, Enterprise US$55 por desenvolvedor por mês, anual | €19.99 uma vez por pessoa, depois de 14 dias grátis |
| Configuração | GitHub App instalado por um owner ou admin da org | GitHub App instalado com permissão de admin | Entre como você mesmo; um owner pode precisar aprovar o app OAuth |
| Para onde vão os seus dados | Para a nuvem deles | Para a nuvem deles | Ficam no seu Mac |
| Relatórios por time, benchmarks, pesquisas | Sim | Sim | Não |
| Dados de issues e incidentes | Jira e outras integrações | Integrações e API | Não (só GitHub) |
| Na sua mesa | Não (web) | Não (web, Slack) | Widgets, barra de menus, painel |
| Reviews esperando por você, motivos das falhas de CI | Não | Não | Sim |

</div>

## Quando uma plataforma é a melhor escolha

- Você precisa de **métricas por time** para muitos times, compartilhadas com a liderança, com histórico e benchmarks.
- Você quer falhas e recuperações medidas a partir de **incidentes** (PagerDuty, Jira), e não deduzidas de hotfixes e reverts.
- Você usa **GitLab, Bitbucket ou Azure DevOps** além do GitHub, ou o GitHub Enterprise Server.
- Você quer **automação de workflow, pesquisas com desenvolvedores** ou relatórios de investimento.

## Quando o Whoships basta

- Você é **tech lead, staff engineer ou CTO de uma empresa pequena** e quer ver as tendências de entrega por conta própria, não reportá-las.
- Você não pode ou não quer **instalar um GitHub App** com acesso a toda a organização, nem enviar os metadados do seu código para outra nuvem.
- Você quer os números **ao lado do seu trabalho diário**: os mesmos widgets mostram os reviews esperando por você, CI vermelho na `main` e workflows falhando.

## Como o Whoships mede o DORA

Os deploys vêm de GitHub Deployments para um ambiente de produção; se não houver, de releases; se não, de merges em um branch de produção. Um deploy conta como falho quando um hotfix ou revert chega em até 24 horas. Mais detalhes no [monitor Entrega (DORA)](/pt-br/watchers/dora-metrics/) e no guia de [métricas DORA a partir do GitHub](/pt-br/guides/dora-metrics-github/).
