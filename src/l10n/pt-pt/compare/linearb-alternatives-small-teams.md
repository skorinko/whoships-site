---
title: "Alternativas ao LinearB para equipas pequenas: DORA barato"
h1: Alternativas ao LinearB para equipas pequenas
short: Alternativas ao LinearB
description: "O LinearB começa nos 50 utilizadores. Métricas DORA do GitHub para equipas pequenas: o plano gratuito do Swarmia, o Apache DevLake ou o Whoships."
updated: 2026-12-08
order: 7
faqItems:
  - ["O LinearB tem um plano gratuito?", "Não na sua página de preços a 8 de dezembro de 2026: os planos começam em $29 por utilizador por mês, com faturação anual e um mínimo de 50 utilizadores, após um período experimental gratuito de 45 dias."]
  - ["O Four Keys da Google ainda é uma opção?", "A Google arquivou o projeto Four Keys em janeiro de 2024 e diz que não é mantido. O Apache DevLake é a opção de código aberto em desenvolvimento ativo."]
  - ["Qual é a forma mais barata de obter métricas DORA a partir do GitHub?", "Para uma equipa pequena: o plano gratuito do Swarmia abaixo de 10 programadores, alojar o Apache DevLake por conta própria, ou o Whoships por €19.99 uma vez por pessoa. Cada opção equilibra de forma diferente as funcionalidades com a configuração ou o custo."]
---
<p class="answer">Os planos do LinearB começam nos 50 utilizadores, o que o exclui para muitas equipas pequenas. Alternativas que continuam a dar-lhe métricas DORA a partir do GitHub: o Swarmia, gratuito para empresas com menos de 10 programadores; o Apache DevLake, de código aberto e alojado por si; e o Whoships, uma app para Mac que calcula as quatro métricas DORA a partir do GitHub no seu próprio Mac por €19.99 uma única vez.</p>

<p class="small">Preços e funcionalidades verificados no site de cada fornecedor a 8 de dezembro de 2026. Os preços mudam; confirme antes de comprar.</p>

## Num relance

<div class="table">

| | LinearB | Swarmia | Apache DevLake | Whoships |
|---|---|---|---|---|
| Tipo | Plataforma na nuvem | Plataforma na nuvem | Alojado por si, código aberto | App para Mac |
| Preço de entrada | $29/utilizador/mês, anual, mínimo de 50 utilizadores | Gratuito abaixo de 10 programadores; depois $45/programador/mês, anual | Gratuito (o seu alojamento) | €19.99 uma vez por pessoa |
| Métricas DORA | Sim | Sim | Sim | Sim |
| Configuração | GitHub App por um proprietário ou administrador da org | GitHub App por um proprietário da org | Docker Compose ou Helm, mais as ligações | Inicia sessão com a sua conta |
| Relatórios de equipa e histórico | Sim | Sim | Painéis (Grafana) | Não, uma vista pessoal |
| Dados | Nuvem do fornecedor | Nuvem do fornecedor | Os seus servidores | O seu Mac |
| Vista do trabalho diário | Não | Integração com o Slack | Não | Widgets: revisões, CI a vermelho, alertas |

</div>

## Swarmia

Gratuito para empresas com menos de 10 programadores, com as funcionalidades do plano Standard exceto as integrações de RH e a IA; as métricas DORA estão incluídas. Acima disso, $45 por programador por mês com faturação anual. Uma boa opção se quer uma plataforma a sério e é pequeno o suficiente para o plano gratuito, ou está disposto a pagar por lugar à medida que cresce.

## Apache DevLake

Um projeto de código aberto da Apache que calcula a frequência de implementação, o lead time, a taxa de falha de alterações e o tempo de recuperação a partir do GitHub e de outras ferramentas, com painéis no Grafana. Tem de o executar por sua conta, com Docker Compose ou Helm, e configurar as ligações. Uma boa opção se tem alguém para o alojar e manter. (O projeto Four Keys, mais antigo, da Google foi arquivado em janeiro de 2024.)

## Whoships

Uma app para Mac que lê o GitHub com a sua própria sessão e mostra [métricas DORA](/pt-pt/watchers/dora-metrics/) por repositório e no total, ao lado do que consulta todos os dias: [revisões à sua espera](/pt-pt/watchers/pull-requests-waiting-for-my-review/), [CI a vermelho na main](/pt-pt/watchers/red-ci-force-pushes/), [pull requests parados](/pt-pt/watchers/pull-request-cycle-time/) e [alertas de segurança](/pt-pt/watchers/security-alerts/). Nada a instalar na sua organização, sem servidor, €19.99 uma vez.

## Quando o LinearB continua a ser a melhor escolha

Se tem 50 ou mais engenheiros, precisa de relatórios por equipa para a direção, de automatização de fluxos de trabalho, ou de GitLab, Bitbucket e Azure DevOps a par do GitHub, o LinearB (ou os planos pagos do Swarmia) faz muito mais do que uma ferramenta pessoal. Consulte [Whoships vs plataformas de métricas de engenharia](/pt-pt/compare/whoships-vs-engineering-metrics-platforms/).

## Como o Whoships mede o DORA

As implementações vêm de GitHub Deployments para produção; na falta deles, de releases; na falta destas, de merges para um ramo de produção. Uma implementação conta como falhada quando se segue um hotfix ou um revert nas 24 horas seguintes. Pormenores em [medir as métricas DORA a partir do GitHub](/pt-pt/guides/dora-metrics-github/).
