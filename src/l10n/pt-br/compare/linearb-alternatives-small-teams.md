---
title: "Alternativas ao LinearB para times pequenos: DORA barato"
h1: Alternativas ao LinearB para times pequenos
short: Alternativas ao LinearB
description: "O LinearB começa em 50 usuários. Métricas DORA do GitHub para times pequenos: o plano grátis do Swarmia, o Apache DevLake ou o Whoships por €19.99 único."
updated: 2026-12-08
order: 7
faqItems:
  - ["O LinearB tem plano gratuito?", "Não na página de preços em 8 de dezembro de 2026: os planos começam em US$29 por usuário por mês, com cobrança anual e mínimo de 50 usuários, depois de um teste gratuito de 45 dias."]
  - ["O Four Keys do Google ainda é uma opção?", "O Google arquivou o projeto Four Keys em janeiro de 2024 e diz que ele não é mais mantido. O Apache DevLake é a opção open source em desenvolvimento ativo."]
  - ["Qual é a forma mais barata de ter métricas DORA do GitHub?", "Para um time pequeno: o plano gratuito do Swarmia para menos de 10 desenvolvedores, hospedar o Apache DevLake por conta própria ou o Whoships por €19.99 uma vez por pessoa. Cada um equilibra recursos, configuração e custo de um jeito diferente."]
---
<p class="answer">Os planos do LinearB começam em 50 usuários, o que o descarta para muitos times pequenos. Alternativas que ainda entregam métricas DORA a partir do GitHub: o Swarmia, grátis para empresas com menos de 10 desenvolvedores; o Apache DevLake, open source e auto-hospedado; e o Whoships, um app para Mac que calcula as quatro métricas DORA a partir do GitHub no seu próprio Mac, por €19.99 uma vez.</p>

<p class="small">Preços e recursos verificados no site de cada fornecedor em 8 de dezembro de 2026. Os preços mudam; confira antes de comprar.</p>

## Em resumo

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| Tipo | Plataforma na nuvem | Plataforma na nuvem | Auto-hospedado, open source | App para Mac |
| Preço de entrada | US$29/usuário/mês, anual, mínimo de 50 usuários | Grátis abaixo de 10 desenvolvedores; depois US$45/desenvolvedor/mês, anual | Grátis (a hospedagem é sua) | €19.99 uma vez por pessoa |
| Métricas DORA | Sim | Sim | Sim | Sim |
| Configuração | GitHub App instalado por um owner ou admin da org | GitHub App instalado por um owner da org | Docker Compose ou Helm, mais as conexões | Entre como você mesmo |
| Relatórios por time e histórico | Sim | Sim | Dashboards (Grafana) | Não, uma visão pessoal |
| Dados | Nuvem do fornecedor | Nuvem do fornecedor | Seus servidores | Seu Mac |
| Visão do dia a dia | Não | Integração com o Slack | Não | Widgets: reviews, CI vermelho, alertas |

</div>

## Swarmia

Grátis para empresas com menos de 10 desenvolvedores, com os recursos do Standard exceto as integrações de RH e a IA; as métricas DORA estão incluídas. Acima disso, US$45 por desenvolvedor por mês com cobrança anual. Uma boa opção se você quer uma plataforma de verdade e é pequeno o bastante para o plano gratuito, ou está disposto a pagar por usuário à medida que cresce.

## Apache DevLake

Um projeto open source da Apache que calcula frequência de deploy, lead time, taxa de falha de mudanças e tempo de recuperação a partir do GitHub e de outras ferramentas, com dashboards no Grafana. Você mesmo roda com Docker Compose ou Helm e configura as conexões. Uma boa opção se você tem alguém para hospedar e manter. (O antigo projeto Four Keys do Google foi arquivado em janeiro de 2024.)

## Whoships

Um app para Mac que lê o GitHub com o seu próprio login e mostra [métricas DORA](/pt-br/watchers/dora-metrics/) por repositório e no total, ao lado do que você confere todo dia: [reviews esperando por você](/pt-br/watchers/pull-requests-waiting-for-my-review/), [CI vermelho na main](/pt-br/watchers/red-ci-force-pushes/), [pull requests parados](/pt-br/watchers/pull-request-cycle-time/) e [alertas de segurança](/pt-br/watchers/security-alerts/). Nada para instalar na sua organização, sem servidor, €19.99 uma vez.

## Quando o LinearB ainda é a melhor escolha

Se você tem 50 engenheiros ou mais, precisa de relatórios por time para a liderança, de automação de workflow, ou de GitLab, Bitbucket e Azure DevOps junto com o GitHub, o LinearB (ou os planos pagos do Swarmia) faz muito mais do que uma ferramenta pessoal. Veja [Whoships vs plataformas de métricas de engenharia](/pt-br/compare/whoships-vs-engineering-metrics-platforms/).

## Como o Whoships mede o DORA

Os deploys vêm de GitHub Deployments para produção; se não houver, de releases; se não, de merges em um branch de produção. Um deploy conta como falho quando um hotfix ou revert vem em até 24 horas. Detalhes em [como medir métricas DORA a partir do GitHub](/pt-br/guides/dora-metrics-github/).
