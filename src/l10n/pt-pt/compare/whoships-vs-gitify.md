---
title: "Whoships vs Gitify: o GitHub na barra de menus do Mac"
h1: Whoships vs Gitify
short: Whoships vs Gitify
description: "O Gitify é uma app gratuita para notificações do GitHub em Mac, Windows e Linux. O Whoships mostra PRs, CI e métricas da org em widgets."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["O que faz o Gitify?", "O Gitify mostra as suas notificações do GitHub, e também do GitLab, Gitea, Forgejo, Codeberg e Bitbucket, na barra de menus ou no tabuleiro do sistema, com notificações nativas. É gratuito e de código aberto."]
  - ["O Whoships substitui as notificações do GitHub?", "Não totalmente. O Whoships mostra o estado atual do que precisa de si, não todos os eventos. As menções e os comentários em discussões continuam a chegar como notificações do GitHub."]
  - ["Qual deles funciona no Windows?", "O Gitify funciona em macOS, Windows e Linux. O Whoships é só para Mac."]
---
<p class="answer">O Gitify e o Whoships ficam ambos na barra de menus do Mac, mas o Gitify é um cliente de notificações e o Whoships é um painel da organização. O Gitify mostra as suas notificações do GitHub por ler, gratuitamente e em todas as plataformas de secretária. O Whoships mostra o que ainda está à sua espera numa organização do GitHub, além da CI, do fluxo, do DORA e da segurança de toda a organização, em widgets e na secretária.</p>

<p class="small">Factos sobre o Gitify verificados em gitify.io e no seu repositório do GitHub a 20 de novembro de 2026.</p>

## Num relance

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| O que mostra | As suas notificações (eventos) | Estado atual: o que precisa de si e a saúde da organização |
| Plataformas Git | GitHub (incl. Enterprise Server), GitLab, Gitea, Forgejo, Codeberg, Bitbucket | GitHub.com |
| Contas | Várias ao mesmo tempo | Uma organização de cada vez |
| Sistemas | macOS, Windows, Linux | Mac (macOS 26+) |
| Onde aparece | Barra de menus ou tabuleiro, notificações do sistema | Widgets, barra de menus, painel na secretária, notificações |
| Motivo da falha da CI | Não | Sim |
| Métricas e segurança | Não | Saúde do fluxo, DORA, saúde da CI, alertas de segurança |
| Preço | Gratuito, código aberto (MIT) | 14 dias grátis, depois €19.99 uma vez |

</div>

## Notificações vs estado

Uma notificação regista que algo aconteceu: foi pedida uma revisão, uma verificação falhou, alguém comentou. Fica lá até a marcar como concluída, quer o trabalho esteja terminado ou não. O Whoships lê antes o estado atual: um pedido de revisão sai da lista quando já fez a revisão, uma verificação falhada sai quando a CI passa. Isso faz do Whoships uma lista de tarefas e do Gitify uma caixa de entrada.

## Quando o Gitify é a melhor escolha

- Quer **todas as notificações**, incluindo menções, comentários em issues e discussões.
- Usa **GitLab, Bitbucket ou GitHub Enterprise Server**, várias contas, ou Windows e Linux.
- Quer uma ferramenta **gratuita e de código aberto**.

## Quando o Whoships é a melhor escolha

- Quer **o que ainda está pendente**, não um feed: revisões por fazer, os seus PRs bloqueados pela CI com o motivo, conflitos, PRs prontos para merge.
- Lidera uma equipa e quer **sinais de toda a organização**: `main` a vermelho, force pushes, PRs parados, [métricas DORA](/pt-pt/watchers/dora-metrics/), [alertas de segurança](/pt-pt/watchers/security-alerts/), [workflows instáveis](/pt-pt/watchers/github-actions-failures/).
- Quer **widgets e um painel na secretária**.

Muitas pessoas usam os dois: o Gitify para as conversas, o Whoships para o estado. Consulte também [Whoships vs Trailer](/pt-pt/compare/whoships-vs-trailer/).
