---
title: "Whoships para CTOs de startup: entrega sem plataforma"
h1: Whoships para CTOs de startup
short: Para CTOs de startup
description: "Como CTOs de startup usam o Whoships para ver entrega, alertas de segurança, CI e quem entrega o quê na org do GitHub, sem uma plataforma de métricas."
updated: 2026-12-08
order: 3
faqItems:
  - ["Preciso instalar algo nos nossos repositórios ou no CI?", "Não. O Whoships lê a API do GitHub com o seu próprio login. Não há GitHub App para instalar, nem webhook, nem mudança no pipeline."]
  - ["Cada engenheiro precisa de uma licença?", "Só as pessoas que usam o Whoships. A licença é pessoal e cobre os Macs que a pessoa usa. Muitos times começam com o CTO ou o tech lead."]
  - ["O Whoships vê os alertas de segurança?", "Sim, se a sua conta puder vê-los: o GitHub mostra os alertas do Dependabot, de code scanning e de secret scanning a admins e security managers, e só onde os recursos estão ativados. O Whoships lista o que não conseguiu ler."]
---
<p class="answer">Um CTO de startup quer saber se o time está entregando, se tem alguma coisa quebrada e se existe um problema de segurança, sem pagar por usuário por uma plataforma de métricas nem ter que configurá-la. O Whoships mostra as três coisas a partir do GitHub no seu Mac: métricas de entrega DORA, CI vermelho e pushes arriscados, e alertas do Dependabot, de code scanning e lacunas de proteção de branch, por €19.99 uma única vez.</p>

## As três perguntas que um CTO faz todo dia

<div class="table">

| Pergunta | Monitor |
|---|---|
| Estamos entregando? Deploys por semana, lead time, falhas | [Entrega (DORA)](/pt-br/watchers/dora-metrics/) |
| Tem algo quebrado? `main` vermelha, force pushes, merges sem review, hotfixes | [Atenção](/pt-br/watchers/red-ci-force-pushes/) |
| Estamos expostos? Alertas críticos, `main` desprotegida, novos colaboradores externos | [Segurança](/pt-br/watchers/security-alerts/) |

</div>

Acrescente [Saúde do CI](/pt-br/watchers/github-actions-failures/) se os minutos de CI ou os builds instáveis pesam no custo, e [Quem faz o quê](/pt-br/watchers/who-is-working-on-what/) se você quer ver o que cada pessoa está entregando sem perguntar.

## Por que ainda não uma plataforma de métricas?

Plataformas como LinearB e Swarmia são feitas para muitos times e para relatórios à liderança. Elas cobram por desenvolvedor por mês e são instaladas como GitHub App com acesso a toda a organização. Para um time de cinco a trinta pessoas, muitas vezes é mais processo do que você precisa. O Whoships não exige instalação na sua organização, mantém os dados no seu Mac e custa €19.99 uma vez por pessoa. Quando ele ficar pequeno para vocês, a [comparação com plataformas de métricas](/pt-br/compare/whoships-vs-engineering-metrics-platforms/) explica o que vocês ganhariam.

## Configuração

1. [Baixe o Whoships](/download) e entre com o GitHub. Se a sua organização restringe apps OAuth, como owner você mesmo pode liberar o acesso do Whoships ao autorizá-lo.
2. Escolha a organização. No modo “todos os repositórios”, o Whoships acompanha até 100 repositórios e ignora os que estão sem push há 60 dias.
3. Ative o [painel na mesa](/pt-br/github-dashboard-mac/) pela barra de menus, ou adicione um widget extragrande com Entrega e Segurança.
4. Se o seu branch ou ambiente de produção não é `main` ou `production`, configure-o em Ajustes › Regras para que as métricas DORA contem os deploys certos. Veja [como medir métricas DORA a partir do GitHub](/pt-br/guides/dora-metrics-github/).
