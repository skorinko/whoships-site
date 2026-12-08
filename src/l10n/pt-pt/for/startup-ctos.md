---
title: "Whoships para CTO de startups: entrega sem plataforma"
h1: Whoships para CTO de startups
short: Para CTO de startups
description: "Como os CTO de startups usam o Whoships para ver a entrega, os alertas de segurança, a CI e quem entrega o quê na org do GitHub, sem plataforma."
updated: 2026-12-08
order: 3
faqItems:
  - ["Preciso de instalar alguma coisa nos nossos repositórios ou na CI?", "Não. O Whoships lê a API do GitHub com a sua própria sessão. Não há GitHub App para instalar, nem webhook, nem alterações aos pipelines."]
  - ["Cada engenheiro precisa de uma licença?", "Só as pessoas que usam o Whoships. Uma licença é pessoal e abrange os Mac que essa pessoa usa. Muitas equipas começam pelo CTO ou pelo tech lead."]
  - ["O Whoships consegue ver os alertas de segurança?", "Sim, se a sua conta conseguir: o GitHub mostra os alertas do Dependabot, de code scanning e de secret scanning a administradores e gestores de segurança, e só onde as funcionalidades estão ativadas. O Whoships indica o que não conseguiu ler."]
---
<p class="answer">O CTO de uma startup quer saber se a equipa está a entregar, se há alguma coisa partida e se existe um problema de segurança, sem pagar por lugar uma plataforma de métricas nem ter de a configurar. O Whoships mostra as três coisas a partir do GitHub no seu Mac: métricas de entrega DORA, CI a vermelho e pushes de risco, e alertas do Dependabot, de code scanning e lacunas na proteção de ramos, por €19.99 uma única vez.</p>

## As três perguntas que um CTO faz todos os dias

<div class="table">

| Pergunta | Monitor |
|---|---|
| Estamos a entregar? Implementações por semana, lead time, falhas | [Entrega (DORA)](/pt-pt/watchers/dora-metrics/) |
| Há alguma coisa partida? `main` a vermelho, force pushes, merges sem revisão, hotfixes | [Atenção](/pt-pt/watchers/red-ci-force-pushes/) |
| Estamos expostos? Alertas críticos, `main` desprotegida, novos colaboradores externos | [Segurança](/pt-pt/watchers/security-alerts/) |

</div>

Acrescente [Saúde da CI](/pt-pt/watchers/github-actions-failures/) se os minutos de CI ou as builds instáveis são um custo, e [Quem faz o quê](/pt-pt/watchers/who-is-working-on-what/) se quer ver o que cada pessoa está a entregar sem perguntar.

## Porque não uma plataforma de métricas, para já?

Plataformas como o LinearB e o Swarmia foram feitas para muitas equipas e para relatórios à direção. Cobram por programador por mês e são instaladas como GitHub App com acesso a toda a organização. Para uma equipa de cinco a trinta pessoas, isso é muitas vezes mais processo do que precisa. O Whoships não precisa de instalação na sua organização, mantém os dados no seu Mac e custa €19.99 uma vez por pessoa. Quando deixar de lhe chegar, a [comparação com plataformas de métricas](/pt-pt/compare/whoships-vs-engineering-metrics-platforms/) explica o que ganharia.

## Configuração

1. [Descarregue o Whoships](/download) e inicie sessão com o GitHub. Se a sua organização restringir apps OAuth, como proprietário pode conceder acesso ao Whoships quando o autoriza.
2. Escolha a organização. No modo “todos os repositórios”, o Whoships acompanha até 100 repositórios e ignora os que não têm pushes há 60 dias.
3. Ative o [painel na secretária](/pt-pt/github-dashboard-mac/) a partir da barra de menus, ou adicione um widget extragrande com Entrega e Segurança.
4. Se o seu ramo ou ambiente de produção não é `main` nem `production`, defina-o em Definições › Regras para que as métricas DORA contem as implementações certas. Consulte [medir as métricas DORA a partir do GitHub](/pt-pt/guides/dora-metrics-github/).
