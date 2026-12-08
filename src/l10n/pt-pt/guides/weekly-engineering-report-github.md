---
title: "Relatório semanal de engenharia com dados do GitHub"
h1: Crie um relatório semanal de engenharia a partir do GitHub
short: Relatório semanal a partir do GitHub
description: "O que pôr num relatório semanal de engenharia, de onde vem cada número no GitHub e como o reunir em minutos em vez de uma hora de pesquisas."
updated: 2026-12-08
order: 13
faqItems:
  - ["O GitHub tem um resumo semanal de uma organização?", "Não para uma organização inteira. O Insights › Pulse de cada repositório mostra por omissão os últimos sete dias, e o painel Pull requests mostra o seu próprio trabalho."]
  - ["Que números devem constar de um relatório semanal?", "Alguns que mostrem o fluxo e a estabilidade: o que foi entregue, implementações e falhas, pull requests parados na revisão, saúde da CI e alertas de segurança críticos em aberto. Deixe de fora as contagens por pessoa."]
  - ["O Whoships pode enviar o relatório por mim?", "Não. O Whoships mostra os números no seu Mac; copia para o seu relatório o que importa. Não tem servidor e não envia nada."]
---
<p class="answer">Um relatório semanal de engenharia útil responde a quatro perguntas: o que foi entregue, como está a correr a entrega, onde o trabalho está parado e o que está em risco. Tudo isto pode vir do GitHub: pull requests com merge, deployments, pull requests à espera de revisão, resultados da CI e alertas de segurança. O GitHub não tem um resumo semanal de toda a organização, por isso ou o reúne repositório a repositório ou usa uma ferramenta que já o tenha.</p>

<p class="small">Factos sobre o GitHub verificados na GitHub Docs a 8 de dezembro de 2026.</p>

## O que incluir

<div class="table">

| Secção | Números | No GitHub | No Whoships |
|---|---|---|---|
| Entregue | Pull requests com merge relevantes | `is:pr is:merged org:your-org merged:>=DATE` | [Quem faz o quê](/pt-pt/watchers/who-is-working-on-what/), [Repos ativos](/pt-pt/watchers/active-repositories/) |
| Entrega | Implementações, lead time, falhas, tempo de recuperação | Página Deployments de cada repositório | [Entrega (DORA)](/pt-pt/watchers/dora-metrics/) |
| Fluxo | PRs parados, tempo até à primeira revisão, cycle time | Filtros de pesquisa | [Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) |
| Estabilidade | `main` a vermelho, hotfixes, workflows instáveis | Separador Actions de cada repositório | [Atenção](/pt-pt/watchers/red-ci-force-pushes/), [Saúde da CI](/pt-pt/watchers/github-actions-failures/) |
| Risco | Alertas críticos, ramos desprotegidos | Separador Security da organização | [Segurança](/pt-pt/watchers/security-alerts/) |

</div>

## Onde o GitHub ajuda

- O **Pulse** (Insights › Pulse de um repositório) resume os últimos sete dias: pull requests abertos e com merge, issues e commits. Um repositório de cada vez.
- O **painel Pull requests** em github.com/pulls abrange os seus próprios pull requests em todas as organizações.
- A **pesquisa** com qualificadores `org:` abrange a organização, uma pergunta de cada vez.

## Uma rotina de 15 minutos

1. Abra o [painel na secretária](/pt-pt/github-dashboard-mac/) na sexta-feira de manhã.
2. Copie os números de Entrega e a sua tendência.
3. Anote os pull requests parados e os estrangulamentos nas revisões de Saúde do fluxo, com uma linha sobre o que vai fazer quanto a eles.
4. Liste as builds a vermelho, os hotfixes e os workflows instáveis de Atenção e Saúde da CI.
5. Acrescente os alertas de segurança críticos em aberto e as lacunas na proteção de ramos.

## Mantenha o foco na equipa

Reporte o fluxo e a estabilidade, não indivíduos. As contagens de pull requests por pessoa não dizem nada sobre o valor e mudam os comportamentos no sentido errado. O monitor [Pessoas ativas](/pt-pt/watchers/team-activity/) do Whoships serve para detetar revisores sobrecarregados, não para relatórios. Mais em [Whoships para engineering managers](/pt-pt/for/engineering-managers/).
