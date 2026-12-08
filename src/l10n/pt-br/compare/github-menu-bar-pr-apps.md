---
title: "Apps de barra de menus para PRs do GitHub no Mac"
h1: Apps de barra de menus para pull requests do GitHub comparados
short: Apps de PRs na barra de menus
description: "PullBar Pro, GitBar, Git Glance, PRs MenuBar, PullRequestMenu e Whoships comparados: o que cada um lista, GitHub Enterprise, contas, privacidade e preço."
updated: 2026-12-08
order: 6
faqItems:
  - ["Qual app de barra de menus é compatível com o GitHub Enterprise?", "O PullBar Pro e o PullRequestMenu dizem funcionar com o GitHub Enterprise. O Whoships funciona com organizações no github.com, incluindo o Enterprise Cloud, mas não com o Enterprise Server."]
  - ["Quais funcionam também com o GitLab?", "GitBar (GitHub, GitLab, Azure DevOps), Git Glance (GitHub e GitLab) e PRs MenuBar (GitHub, GitLab, Gitea e Forgejo)."]
  - ["Algum deles tem widgets na mesa?", "Nenhuma das páginas da App Store menciona widgets. O Whoships tem widgets na mesa do pequeno ao extragrande e um painel que ocupa a mesa inteira."]
---
<p class="answer">Vários apps de barra de menus para Mac listam os seus pull requests do GitHub: PullBar Pro, GitBar, Git Glance, PRs MenuBar e PullRequestMenu, a maioria grátis. Eles se concentram na sua própria fila: os pull requests esperando o seu review e os que você abriu. O Whoships também tem um contador na barra de menus, mas acompanha uma organização inteira e acrescenta widgets, os motivos das falhas de CI e métricas do time.</p>

<p class="small">Dados verificados na página da Mac App Store de cada app em 8 de dezembro de 2026. Versões e preços mudam; confira as páginas.</p>

## Em resumo

<div class="table">

| App | Lista | Plataformas Git | GitHub Enterprise | Preço | Rótulo de privacidade |
|---|---|---|---|---|---|
| PullBar Pro | Seus PRs em abas: review solicitado, atribuídos, criados, mencionados, revisados | GitHub | Sim | Grátis, US$3.99 para desbloquear as abas | Dados não coletados |
| GitBar | PRs com uma aba Needs You, adiar, merge com um clique | GitHub, GitLab, Azure DevOps | Não informado | Grátis | Dados não vinculados a você |
| Git Glance | PRs esperando o seu review e criados por você, coloridos pela idade | GitHub, GitLab | Não informado | Grátis | Dados não coletados |
| PRs MenuBar | Número de PRs esperando o seu review | GitHub, GitLab, Gitea, Forgejo | Não informado | Grátis | Dados não coletados |
| PullRequestMenu | Número dos seus PRs, com links | GitHub | Sim | Grátis | Dados não coletados |
| Whoships | O que precisa de você, o que você está esperando, atenção em toda a org | GitHub.com | Enterprise Cloud, não o Server | 14 dias grátis, depois €19.99 uma vez | Estatísticas de uso anônimas opcionais |

</div>

## O que os apps gratuitos fazem bem

- **Uma fila pessoal e leve.** Um clique mostra os pull requests esperando por você.
- **Várias plataformas Git e contas.** GitBar e PRs MenuBar cobrem o GitLab e outras, com várias contas.
- **GitHub Enterprise Server.** PullBar Pro e PullRequestMenu funcionam com instalações Enterprise.
- **Merge pela barra de menus.** O GitBar faz merge com um clique.

## O que o Whoships acrescenta

- **Por que o CI falhou** nos seus pull requests, a partir do step que falhou e do log do job, não só uma marca vermelha.
- **Solicitações de review ao time** junto com as pessoais, em [Precisa de mim](/pt-br/watchers/pull-requests-waiting-for-my-review/).
- **O estado da organização:** [CI vermelho na main e force pushes](/pt-br/watchers/red-ci-force-pushes/), [pull requests parados e gargalos](/pt-br/watchers/pull-request-cycle-time/), [métricas DORA](/pt-br/watchers/dora-metrics/), [alertas de segurança](/pt-br/watchers/security-alerts/) e [saúde do CI](/pt-br/watchers/github-actions-failures/).
- **Widgets e um painel na mesa,** não só um menu.

Ele só lê: nada de merge nem de comentários pelo Whoships.

## Qual escolher

Se você quer uma lista gratuita dos seus próprios pull requests, qualquer um desses apps é um bom começo; escolha pela plataforma Git e pelo suporte ao Enterprise. Se você é responsável por mais do que a sua própria fila, o Whoships cobre o que eles não cobrem. Veja também [Whoships vs Trailer](/pt-br/compare/whoships-vs-trailer/) e [Whoships vs Gitify](/pt-br/compare/whoships-vs-gitify/).
