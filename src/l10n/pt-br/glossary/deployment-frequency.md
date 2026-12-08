---
title: "Frequência de deploy (deployment frequency) DORA"
h1: Frequência de deploy (deployment frequency)
short: Frequência de deploy
description: "A frequência de deploy mostra com que frequência um time entrega em produção, uma das métricas DORA. Como contá-la no GitHub e o que a tendência diz."
updated: 2026-12-08
order: 1
faqItems:
  - ["O que conta como deploy?", "Uma mudança chegando à produção. Com dados do GitHub, isso é um deployment para um ambiente de produção, uma release publicada ou um merge em um branch de produção, dependendo de como o repositório entrega."]
  - ["Fazer deploy com mais frequência é sempre melhor?", "Deploys mais frequentes e menores costumam significar menos risco por deploy e feedback mais rápido. É um sinal sobre o tamanho dos lotes e a saúde do pipeline, não uma meta para manipular."]
  - ["Por repositório ou por time?", "Os dois são úteis. Por repositório mostra quais serviços entregam raramente; o total da organização mostra o ritmo geral."]
---
<p class="answer">A frequência de deploy (deployment frequency) é a frequência com que um time faz deploy em produção, contada em um período, por exemplo em deploys por semana. É uma das métricas DORA de vazão da entrega de software. Times que fazem deploy com frequência tendem a entregar mudanças menores, que são mais fáceis de revisar, testar e reverter.</p>

## Como ela é calculada?

**Número de deploys em produção ÷ duração do período.** O próprio guia do DORA também permite medi-la como o tempo entre deploys.

A parte difícil é decidir o que é um deploy. Com dados do GitHub:

<div class="table">

| Como o repositório entrega | O que contar |
|---|---|
| Deploys pelo GitHub Actions com `environment: production` | Deployments para esse ambiente |
| Publica releases no GitHub | Releases |
| Deploy contínuo a partir da `main` | Merges no branch de produção |

</div>

## Como o Whoships mede?

O [monitor Entrega (DORA)](/pt-br/watchers/dora-metrics/) verifica cada repositório nessa ordem, começando pelos Deployments, e mostra qual fonte usou. Ele conta os deploys dos últimos 30 dias, por repositório e para a organização, com a variação em relação ao período anterior. Os nomes dos branches e ambientes de produção ficam em Ajustes › Regras. O passo a passo está em [como medir métricas DORA a partir do GitHub](/pt-br/guides/dora-metrics-github/).

O Whoships classifica o resultado em uma faixa: **Elite** com 7 ou mais deploys por semana, **Alto** com 1 ou mais, **Médio** com um a cada quatro semanas ou mais, **Baixo** abaixo disso. Use a faixa como guia aproximado e a tendência como o sinal de verdade.

## Relacionados

- [Lead time de mudanças](/pt-br/glossary/lead-time-for-changes/)
- [Acompanhe deploys com GitHub Deployments](/pt-br/guides/github-deployments-production/)
