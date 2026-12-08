---
title: "O que é a frequência de implementação? Métrica DORA"
h1: Frequência de implementação (deployment frequency)
short: Frequência de implementação
description: "A frequência de implementação mede quantas vezes uma equipa entrega em produção, uma métrica DORA. Como se conta no GitHub e o que diz a tendência."
updated: 2026-12-08
order: 1
faqItems:
  - ["O que conta como implementação?", "Uma alteração que chega à produção. Com dados do GitHub, é um deployment para um ambiente de produção, uma release publicada ou um merge para um ramo de produção, consoante a forma como o repositório entrega."]
  - ["Implementar mais vezes é sempre melhor?", "Implementações mais frequentes e mais pequenas costumam significar menos risco por implementação e feedback mais rápido. É um sinal sobre o tamanho dos lotes e a saúde do pipeline, não um objetivo a manipular."]
  - ["Por repositório ou por equipa?", "Ambos são úteis. Por repositório mostra que serviços entregam raramente; o total da organização mostra o ritmo geral."]
---
<p class="answer">A frequência de implementação é o número de vezes que uma equipa implementa em produção, contado ao longo de um período, por exemplo implementações por semana. É uma das métricas DORA de débito da entrega de software. As equipas que implementam com frequência tendem a entregar alterações mais pequenas, que são mais fáceis de rever, testar e reverter.</p>

## Como é calculada?

**Número de implementações em produção ÷ duração do período.** O próprio guia do DORA também permite medi-la como o tempo entre implementações.

A parte difícil é decidir o que é uma implementação. Com dados do GitHub:

<div class="table">

| Como o repositório entrega | O que contar |
|---|---|
| Implementa a partir do GitHub Actions com `environment: production` | Deployments para esse ambiente |
| Publica releases no GitHub | Releases |
| Implementação contínua a partir da `main` | Merges para o ramo de produção |

</div>

## Como é que o Whoships a mede?

O [monitor Entrega (DORA)](/pt-pt/watchers/dora-metrics/) verifica cada repositório por essa ordem, primeiro os Deployments, e mostra que fonte usou. Conta as implementações dos últimos 30 dias, por repositório e para a organização, com a variação face ao período anterior. Os nomes do ramo e do ambiente de produção estão em Definições › Regras. Passo a passo em [medir as métricas DORA a partir do GitHub](/pt-pt/guides/dora-metrics-github/).

O Whoships classifica o resultado num nível: **Elite** com 7 ou mais implementações por semana, **Alto** com 1 ou mais, **Médio** com uma a cada quatro semanas ou mais, **Baixo** abaixo disso. Trate o nível como uma referência aproximada e a tendência como o verdadeiro sinal.

## Relacionado

- [Lead time das alterações](/pt-pt/glossary/lead-time-for-changes/)
- [Acompanhar implementações com GitHub Deployments](/pt-pt/guides/github-deployments-production/)
