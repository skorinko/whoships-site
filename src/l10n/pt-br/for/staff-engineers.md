---
title: "Whoships para staff engineers: reviews e CI vermelho"
h1: Whoships para staff engineers
short: Para staff engineers
description: "Como staff engineers usam o Whoships: reviews esperando por você, CI vermelho na main e force pushes na org e pull requests travados, na mesa do Mac."
updated: 2026-12-08
order: 1
faqItems:
  - ["O Whoships é útil se eu não gerencio ninguém?", "Sim. Quase tudo o que um staff engineer acompanha não são pessoas, e sim código andando: reviews esperando por você, seus próprios pull requests, CI vermelho na main e pull requests travados em review. Isso é Precisa de mim, Atenção e Saúde do fluxo."]
  - ["Posso acompanhar só os repositórios pelos quais sou responsável?", "Sim. Em Ajustes › Repositórios você escolhe quais repositórios o Whoships acompanha. Os monitores da organização passam a olhar só para eles."]
  - ["Ele vai me notificar de tudo?", "Não. Por padrão, as notificações são para itens novos a partir do nível de aviso, e você pode subir ou baixar esse nível. A primeira atualização depois de abrir o app não repete alertas antigos."]
---
<p class="answer">Staff engineers revisam mais código do que escrevem e são os primeiros a perceber quando a <code>main</code> fica vermelha ou quando entra uma mudança arriscada. O Whoships mantém esses sinais na mesa do seu Mac: cada review solicitado a você ou aos seus times, os seus próprios pull requests e o motivo da falha do CI, e alertas da organização inteira como CI vermelho, force pushes e merges que pularam o review.</p>

## O que um staff engineer precisa ver?

<div class="table">

| Pergunta | Monitor | Atualização |
|---|---|---|
| Quais reviews estão esperando por mim? | [Precisa de mim](/pt-br/watchers/pull-requests-waiting-for-my-review/) | 3 minutos |
| Quais dos meus PRs estão travados, e esperando quem? | [Estou esperando](/pt-br/watchers/my-pull-requests-waiting-on-review/) | 3 minutos |
| Tem algo pegando fogo? `main` vermelha, force pushes, merges sem review | [Atenção](/pt-br/watchers/red-ci-force-pushes/) | 15 minutos |
| Quais pull requests estão travados, e quem é o gargalo? | [Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) | 15 minutos |
| Quais workflows estão instáveis ou ficando mais lentos? | [Saúde do CI](/pt-br/watchers/github-actions-failures/) | 60 minutos |

</div>

## Um arranjo de mesa que funciona

- Um **widget extragrande** com Precisa de mim e Atenção lado a lado: a sua fila à esquerda, os incêndios da organização à direita.
- Um widget **médio de Saúde do fluxo** abaixo dele, para pull requests parados e gargalos de review.
- O contador da **barra de menus** para quando a mesa estiver coberta de janelas. O popover dele mostra Precisa de mim, Estou esperando e Atenção.

Se preferir uma única visão, ative o [painel na mesa](/pt-br/github-dashboard-mac/): todos os monitores como cards atrás das suas janelas, do mais urgente para o menos urgente.

## Por que o motivo da falha do CI importa

Quando os checks do seu pull request falham, o Whoships mostra o motivo, descoberto a partir do step que falhou e do final do log do job: testes, lint, verificação de tipos, build, timeout, falta de espaço em disco, falta de memória, rede, acesso negado e mais. Você sabe de relance se o problema é o seu código ou o runner, sem abrir o log. Mais em [por que a minha execução do GitHub Actions falhou?](/pt-br/guides/why-github-actions-failed/)

## Configure em cinco minutos

1. [Baixe o Whoships](/download) e clique em **Testar com dados de exemplo** para ver todos os monitores com uma organização fictícia.
2. Entre com o GitHub e escolha a organização. Se ela restringe apps OAuth, um owner aprova o Whoships uma vez; veja [como fazer a organização aprovar um app OAuth](/pt-br/guides/github-org-approve-oauth-app/).
3. Em Ajustes › Repositórios, escolha os repositórios que importam para você.
4. Adicione os widgets ([como adicionar widgets do GitHub](/pt-br/guides/add-github-widgets-mac/)) e ative Ajustes › Geral › Abrir ao iniciar sessão.

Acompanhar a sua própria organização é grátis por 14 dias, depois custa €19.99 uma única vez.
