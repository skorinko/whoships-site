---
title: "Métricas DORA com dados do GitHub, sem plataforma"
h1: Meça as métricas DORA a partir do GitHub, sem uma plataforma de métricas
short: Métricas DORA do GitHub
description: "Como medir frequência de deploy, lead time, taxa de falha de mudanças e tempo de recuperação só com dados do GitHub, e onde essas estimativas falham."
layout: article.njk
order: 3
updated: 2026-11-20
faqItems:
  - ["O GitHub mostra métricas DORA sozinho?", "Não como um relatório pronto das quatro métricas DORA. Os dados estão lá (Deployments, releases, pull requests e merges), então ferramentas e scripts conseguem calculá-las."]
  - ["O que conta como deploy se não usamos GitHub Deployments?", "Uma release, ou um merge em um branch de produção como a main. O Whoships usa Deployments quando o repositório tem; se não, releases; se não, merges."]
  - ["Como os dados do GitHub mostram que um deploy falhou?", "Pela correção que vem depois. O Whoships conta um deploy como falho quando um hotfix ou revert chega em até 24 horas, e mede o tempo de recuperação até essa correção ser entregue."]
  - ["Esses números servem para comparar times?", "Não. As métricas DORA servem para um time ver a própria tendência. Os repositórios fazem deploy de formas diferentes, então comparar times por esses números engana."]
---
<p class="answer">Dá para medir as quatro métricas DORA só com o GitHub. Os deploys vêm de GitHub Deployments, de releases ou de merges em um branch de produção. O lead time vai do primeiro commit de um pull request até o deploy que o entregou, e um hotfix ou revert logo depois de um deploy marca esse deploy como falho. O Whoships faz isso no seu Mac para uma organização inteira, sem servidor e sem mudanças no pipeline.</p>

## As quatro métricas DORA

O DORA (DevOps Research and Assessment) descreve a entrega de software com quatro medidas:

<div class="table">

| Métrica | Pergunta | A partir dos dados do GitHub |
|---|---|---|
| Frequência de deploy | Com que frequência entregamos em produção? | Contar os deploys em produção por semana |
| Lead time de mudanças | Quanto tempo do commit até a produção? | Primeiro commit de um PR com merge → o deploy que o incluiu |
| Taxa de falha de mudanças | Com que frequência um deploy precisa de correção? | Deploys seguidos de um hotfix ou revert ÷ todos os deploys |
| Tempo de recuperação | Quanto tempo até um deploy falho ser corrigido? | Deploy falho → o deploy da correção |

</div>

Os relatórios DORA mais recentes chamam a última de “failed deployment recovery time” (tempo de recuperação de deploys com falha). Ela mede a mesma coisa.

## Passo 1: defina o que é um deploy

Esta é a decisão mais importante. Cada repositório costuma se encaixar em um de três padrões:

1. **GitHub Deployments.** Se os seus workflows criam deployments para um ambiente chamado `production` (o GitHub Actions faz isso quando um job define `environment: production`), esses são os seus deploys. É a fonte mais precisa.
2. **Releases.** Se você entrega publicando uma release no GitHub, cada release é um deploy.
3. **Merges em um branch de produção.** Com deploy contínuo a partir da `main`, cada merge na `main` é um deploy.

O Whoships verifica cada fonte nessa ordem, por repositório, e o [monitor Entrega](/pt-br/watchers/dora-metrics/) mostra qual delas usou. Os nomes dos branches de produção (`main`, `master`, `production`, `prod`, `release/*`) e dos ambientes (`production`, `prod`, `live`) podem ser alterados em Ajustes › Regras.

## Passo 2: defina o que é uma falha

O GitHub não sabe dos incidentes, mas vê como os times os corrigem. Faz sentido considerar um deploy uma “falha” quando, em até um dia, o time entrega:

- um revert (um PR cujo título começa com “Revert”);
- um branch de hotfix, como `hotfix/*`;
- um PR com a label `hotfix`, `incident`, `sev1` ou `sev2`.

O Whoships usa por padrão uma janela de 24 horas e esses padrões. Se o seu time marca incidentes de outro jeito, altere os padrões para que a taxa de falha de mudanças signifique alguma coisa.

## Passo 3: olhe a tendência, não a faixa

Cada métrica cai em uma faixa de desempenho DORA, de Baixo a Elite. As faixas servem como guia aproximado, mas é a tendência que diz alguma coisa: o lead time subindo devagar de um dia para quatro, ou as falhas aumentando depois de uma grande refatoração. O Whoships mostra cada métrica com a variação em relação ao período anterior, por repositório e para a organização.

## Onde as métricas DORA só do GitHub falham

- **Incidentes que não são mudanças de código.** Um rollback feito com o redeploy de um build antigo, a troca de uma feature flag ou uma mudança de configuração fora do GitHub não aparecem como falha.
- **Monorepos com muitos serviços.** Os merges na `main` contam como um único fluxo de deploys, a menos que cada serviço faça deploy no seu próprio ambiente do GitHub.
- **Deploys manuais.** Se as pessoas fazem deploy do próprio notebook, o GitHub nunca fica sabendo. Criar um GitHub Deployment a partir do seu script de deploy resolve isso.

Se você precisa de dados de incidentes do PagerDuty ou do Jira, ou de números por time para muitos times, uma plataforma dedicada faz isso melhor. Veja [Whoships vs plataformas de métricas de engenharia](/pt-br/compare/whoships-vs-engineering-metrics-platforms/).

## Teste na sua organização

[Baixe o Whoships](/download), escolha **Testar com dados de exemplo** para ver o card Entrega com uma organização fictícia e depois entre com o GitHub. Acompanhar a sua própria organização é grátis por 14 dias.
