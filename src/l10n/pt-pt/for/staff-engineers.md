---
title: "Whoships para staff engineers: revisões e CI a vermelho"
h1: Whoships para staff engineers
short: Para staff engineers
description: "Como os staff engineers usam o Whoships: revisões à sua espera, CI a vermelho na main e force pushes em toda a org, e PRs parados, na secretária do Mac."
updated: 2026-12-08
order: 1
faqItems:
  - ["O Whoships é útil se eu não gerir ninguém?", "Sim. A maior parte do que um staff engineer acompanha não são pessoas, mas código em movimento: revisões à sua espera, os seus próprios pull requests, CI a vermelho na main e pull requests parados na revisão. São os monitores Precisa de mim, Atenção e Saúde do fluxo."]
  - ["Posso acompanhar só os repositórios de que sou responsável?", "Sim. Em Definições › Repositórios escolhe os repositórios que o Whoships acompanha. Os monitores de toda a organização passam a olhar só para esses."]
  - ["Vai notificar-me de tudo?", "Não. Por omissão, as notificações são para itens novos a partir do nível de aviso, e pode subir ou descer esse nível. A primeira atualização após o arranque não repete alertas antigos."]
---
<p class="answer">Os staff engineers reveem mais código do que escrevem, e são os primeiros a reparar quando a <code>main</code> fica a vermelho ou entra uma alteração arriscada. O Whoships mantém esses sinais na secretária do seu Mac: todas as revisões pedidas a si ou às suas equipas, os seus próprios pull requests e o motivo de a CI ter falhado, e alertas de toda a organização como CI a vermelho, force pushes e merges que saltaram a revisão.</p>

## O que precisa de ver um staff engineer?

<div class="table">

| Pergunta | Monitor | Atualização |
|---|---|---|
| Que revisões estão à minha espera? | [Precisa de mim](/pt-pt/watchers/pull-requests-waiting-for-my-review/) | 3 minutos |
| Quais dos meus PRs estão bloqueados, e por quem? | [Estou à espera](/pt-pt/watchers/my-pull-requests-waiting-on-review/) | 3 minutos |
| Há algo a arder? `main` a vermelho, force pushes, merges sem revisão | [Atenção](/pt-pt/watchers/red-ci-force-pushes/) | 15 minutos |
| Que pull requests estão parados, e quem é o estrangulamento? | [Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) | 15 minutos |
| Que workflows são instáveis ou estão a ficar mais lentos? | [Saúde da CI](/pt-pt/watchers/github-actions-failures/) | 60 minutos |

</div>

## Uma disposição da secretária que funciona

- Um **widget extragrande** com Precisa de mim e Atenção lado a lado: a sua fila à esquerda, os incêndios da organização à direita.
- Um widget **médio de Saúde do fluxo** por baixo, para pull requests parados e estrangulamentos nas revisões.
- O número na **barra de menus** para quando a secretária está tapada por janelas. O seu popover mostra Precisa de mim, Estou à espera e Atenção.

Se preferir uma única vista, ative antes o [painel na secretária](/pt-pt/github-dashboard-mac/): todos os monitores como cartões por trás das janelas, com o mais urgente primeiro.

## Porque é que o motivo da falha da CI importa

Quando as verificações do seu pull request falham, o Whoships mostra porquê, deduzido a partir do passo falhado e do fim do registo do job: testes, lint, verificação de tipos, build, timeout, disco cheio, memória esgotada, rede, acesso negado e mais. Percebe num relance se é o seu código ou o runner, sem abrir o registo. Mais em [porque é que a minha execução do GitHub Actions falhou?](/pt-pt/guides/why-github-actions-failed/)

## Configure-o em cinco minutos

1. [Descarregue o Whoships](/download) e clique em **Experimentar com dados de exemplo** para ver todos os monitores com uma organização fictícia.
2. Inicie sessão com o GitHub e escolha a organização. Se ela restringir apps OAuth, um proprietário aprova o Whoships uma vez; consulte [fazer a organização aprovar uma app OAuth](/pt-pt/guides/github-org-approve-oauth-app/).
3. Em Definições › Repositórios, escolha os repositórios que lhe interessam.
4. Adicione os widgets ([como adicionar widgets do GitHub](/pt-pt/guides/add-github-widgets-mac/)) e ative Definições › Geral › Abrir ao iniciar sessão.

Acompanhar a sua própria organização é gratuito durante 14 dias e, depois, custa €19.99 uma vez.
