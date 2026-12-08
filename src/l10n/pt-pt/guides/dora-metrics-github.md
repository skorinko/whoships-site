---
title: "Medir as métricas DORA a partir do GitHub, sem plataforma"
h1: Meça as métricas DORA a partir do GitHub sem uma plataforma de métricas
short: Métricas DORA a partir do GitHub
description: "Como medir a frequência de implementação, o lead time, a taxa de falha de alterações e o tempo de recuperação só com dados do GitHub, e os limites."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["O GitHub mostra as métricas DORA por si só?", "Não como um relatório pronto para as quatro métricas DORA. Os dados existem (Deployments, releases, pull requests e merges), por isso ferramentas e scripts podem calculá-las."]
  - ["O que conta como implementação se não usamos GitHub Deployments?", "Uma release, ou um merge para um ramo de produção como a main. O Whoships usa Deployments quando um repositório os tem, depois releases e depois merges."]
  - ["Como podem os dados do GitHub indicar que uma implementação falhou?", "Pela correção que se segue. O Whoships considera que uma implementação falhou quando chega um hotfix ou um revert nas 24 horas seguintes, e mede o tempo de recuperação até essa correção ser implementada."]
  - ["Estes números servem para comparar equipas?", "Não. As métricas DORA servem para uma equipa ver a sua própria tendência. Os repositórios implementam de formas diferentes, por isso comparar equipas com estes números é enganador."]
---
<p class="answer">Pode medir as quatro métricas DORA só com o GitHub. As implementações vêm de GitHub Deployments, de releases ou de merges para um ramo de produção. O lead time vai do primeiro commit de um pull request até à implementação que o entregou, e um hotfix ou um revert pouco depois de uma implementação marca-a como falhada. O Whoships faz isto no seu Mac para uma organização inteira, sem servidor nem alterações aos pipelines.</p>

## As quatro métricas DORA

O DORA (DevOps Research and Assessment) descreve a entrega de software com quatro medidas:

<div class="table">

| Métrica | Pergunta | A partir dos dados do GitHub |
|---|---|---|
| Frequência de implementação | Com que frequência entregamos em produção? | Contar as implementações em produção por semana |
| Lead time das alterações | Quanto tempo do commit até à produção? | Primeiro commit de um PR com merge → a implementação que o incluiu |
| Taxa de falha de alterações | Com que frequência uma implementação precisa de correção? | Implementações seguidas de hotfix ou revert ÷ todas as implementações |
| Tempo de recuperação | Quanto tempo até uma implementação falhada ser corrigida? | Implementação falhada → a implementação da correção |

</div>

Os relatórios DORA mais recentes chamam à última “failed deployment recovery time”. Mede a mesma coisa.

## Passo 1: decidir o que é uma implementação

Esta é a decisão mais importante. Cada repositório costuma encaixar num de três padrões:

1. **GitHub Deployments.** Se os seus workflows criam deployments para um ambiente chamado `production` (o GitHub Actions fá-lo quando um job define `environment: production`), essas são as suas implementações. É a fonte mais exata.
2. **Releases.** Se entrega publicando uma release no GitHub, cada release é uma implementação.
3. **Merges para um ramo de produção.** Com implementação contínua a partir da `main`, cada merge para a `main` é uma implementação.

O Whoships procura cada fonte por esta ordem, em cada repositório, e o [monitor Entrega](/pt-pt/watchers/dora-metrics/) mostra qual usou. Os nomes dos ramos de produção (`main`, `master`, `production`, `prod`, `release/*`) e dos ambientes (`production`, `prod`, `live`) podem ser alterados em Definições › Regras.

## Passo 2: decidir o que é uma falha

O GitHub não sabe de incidentes, mas vê como as equipas os corrigem. É razoável considerar uma implementação “falhada” quando, no espaço de um dia, a equipa entrega:

- um revert (um PR cujo título começa por “Revert”);
- um ramo de hotfix, como `hotfix/*`;
- um PR com a etiqueta `hotfix`, `incident`, `sev1` ou `sev2`.

O Whoships usa por omissão uma janela de 24 horas e estes padrões. Se a sua equipa etiqueta os incidentes de outra forma, altere os padrões para que a taxa de falha de alterações signifique alguma coisa.

## Passo 3: ler a tendência, não o nível

Cada métrica cai num nível de desempenho DORA, de Baixo a Elite. Os níveis são úteis como referência aproximada, mas é a tendência que diz alguma coisa: o lead time a subir de um dia para quatro, ou as falhas a aumentar depois de uma grande refatorização. O Whoships mostra cada métrica com a variação face ao período anterior, por repositório e para a organização.

## Onde ficam aquém as métricas DORA só com o GitHub

- **Incidentes que não são alterações de código.** Um rollback feito reimplementando uma build antiga, a mudança de uma feature flag ou uma alteração de configuração fora do GitHub não aparecem como falha.
- **Monorepos com muitos serviços.** Os merges para a `main` contam como um único fluxo de implementações, a menos que cada serviço seja implementado no seu próprio ambiente do GitHub.
- **Implementações manuais.** Se as pessoas implementam a partir dos seus portáteis, o GitHub nunca o vê. Criar um GitHub Deployment a partir do seu script de implementação resolve isto.

Se precisa de dados de incidentes do PagerDuty ou do Jira, ou de números por equipa para muitas equipas, uma plataforma dedicada faz isso melhor. Consulte [Whoships vs plataformas de métricas de engenharia](/pt-pt/compare/whoships-vs-engineering-metrics-platforms/).

## Experimente na sua organização

[Descarregue o Whoships](/download), escolha **Experimentar com dados de exemplo** para ver o cartão Entrega com uma organização fictícia e, depois, inicie sessão com o GitHub. Acompanhar a sua própria organização é gratuito durante 14 dias.
