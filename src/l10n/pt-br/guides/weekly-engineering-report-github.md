---
title: "Relatório semanal de engenharia com dados do GitHub"
h1: Monte um relatório semanal de engenharia a partir do GitHub
short: Relatório semanal com o GitHub
description: "O que colocar em um relatório semanal de engenharia, de onde vem cada número no GitHub e como reunir tudo em minutos em vez de uma hora de buscas."
updated: 2026-12-08
order: 13
faqItems:
  - ["O GitHub tem um resumo semanal da organização?", "Não para a organização inteira. O Insights › Pulse de cada repositório mostra os últimos sete dias por padrão, e o painel Pull requests mostra o seu próprio trabalho."]
  - ["Quais números entram em um relatório semanal?", "Alguns que mostrem fluxo e estabilidade: o que foi entregue, deploys e falhas, pull requests travados em review, saúde do CI e alertas de segurança críticos abertos. Deixe de fora contagens por pessoa."]
  - ["O Whoships pode enviar o relatório por mim?", "Não. O Whoships mostra os números no seu Mac; você copia o que importa para o seu relatório. Ele não tem servidor e não envia nada."]
---
<p class="answer">Um bom relatório semanal de engenharia responde a quatro perguntas: o que foi entregue, como vai a entrega, onde o trabalho está travado e o que está em risco. Tudo isso pode vir do GitHub: pull requests com merge, deployments, pull requests esperando review, resultados do CI e alertas de segurança. O GitHub não tem um resumo semanal da organização inteira, então você reúne tudo repositório por repositório ou usa uma ferramenta que já tem esses dados.</p>

<p class="small">Dados sobre o GitHub verificados no GitHub Docs em 8 de dezembro de 2026.</p>

## O que incluir

<div class="table">

| Seção | Números | No GitHub | No Whoships |
|---|---|---|---|
| Entregue | Pull requests relevantes com merge | `is:pr is:merged org:your-org merged:>=DATE` | [Quem faz o quê](/pt-br/watchers/who-is-working-on-what/), [Repos ativos](/pt-br/watchers/active-repositories/) |
| Entrega | Deploys, lead time, falhas, tempo de recuperação | Página Deployments de cada repositório | [Entrega (DORA)](/pt-br/watchers/dora-metrics/) |
| Fluxo | PRs parados, tempo até o primeiro review, cycle time | Filtros de busca | [Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) |
| Estabilidade | `main` vermelha, hotfixes, workflows instáveis | Aba Actions de cada repositório | [Atenção](/pt-br/watchers/red-ci-force-pushes/), [Saúde do CI](/pt-br/watchers/github-actions-failures/) |
| Risco | Alertas críticos, branches desprotegidos | Aba Security da organização | [Segurança](/pt-br/watchers/security-alerts/) |

</div>

## Onde o GitHub ajuda

- O **Pulse** (Insights › Pulse de um repositório) resume os últimos sete dias: pull requests abertos e com merge, issues e commits. Um repositório por vez.
- O **painel Pull requests** em github.com/pulls cobre os seus próprios pull requests em todas as organizações.
- A **busca** com o qualificador `org:` cobre a organização, uma pergunta por vez.

## Uma rotina de 15 minutos

1. Abra o [painel na mesa](/pt-br/github-dashboard-mac/) na sexta de manhã.
2. Copie os números de Entrega e a tendência deles.
3. Anote os pull requests parados e os gargalos de review de Saúde do fluxo, com uma linha sobre o que você vai fazer a respeito.
4. Liste os builds vermelhos, os hotfixes e os workflows instáveis de Atenção e Saúde do CI.
5. Acrescente os alertas de segurança críticos abertos e as lacunas de proteção de branch.

## Fale do time

Reporte fluxo e estabilidade, não indivíduos. Contagens de pull requests por pessoa não dizem nada sobre valor e mudam o comportamento para o lado errado. O monitor [Pessoas ativas](/pt-br/watchers/team-activity/) do Whoships serve para identificar revisores sobrecarregados, não para relatórios. Mais em [Whoships para gerentes de engenharia](/pt-br/for/engineering-managers/).
