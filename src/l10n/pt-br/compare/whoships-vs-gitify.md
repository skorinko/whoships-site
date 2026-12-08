---
title: "Whoships vs Gitify: o GitHub na barra de menus do Mac"
h1: Whoships vs Gitify
short: Whoships vs Gitify
description: "O Gitify é um app gratuito de barra de menus para notificações do GitHub no Mac, Windows e Linux. O Whoships mostra PRs, CI e métricas da org em widgets."
layout: article.njk
order: 2
updated: 2026-11-20
faqItems:
  - ["O que o Gitify faz?", "O Gitify mostra as suas notificações do GitHub, e também do GitLab, Gitea, Forgejo, Codeberg e Bitbucket, na barra de menus ou na bandeja do sistema, com notificações nativas. É gratuito e open source."]
  - ["O Whoships substitui as notificações do GitHub?", "Não totalmente. O Whoships mostra o estado atual do que precisa de você, não cada evento. Menções e comentários em discussões continuam chegando como notificações do GitHub."]
  - ["Qual deles funciona no Windows?", "O Gitify roda no macOS, no Windows e no Linux. O Whoships é só para Mac."]
---
<p class="answer">O Gitify e o Whoships ficam os dois na barra de menus do Mac, mas o Gitify é um cliente de notificações e o Whoships é um painel da organização. O Gitify mostra as suas notificações não lidas do GitHub, de graça e em todas as plataformas de desktop. O Whoships mostra o que ainda está esperando por você em uma organização do GitHub, além de CI, fluxo, DORA e segurança de toda a organização, em widgets e na mesa.</p>

<p class="small">Dados sobre o Gitify verificados em gitify.io e no repositório dele no GitHub em 20 de novembro de 2026.</p>

## Em resumo

<div class="table">

| | Gitify | Whoships |
|---|---|---|
| O que mostra | Suas notificações (eventos) | O estado atual: o que precisa de você e a saúde da organização |
| Plataformas Git | GitHub (incl. Enterprise Server), GitLab, Gitea, Forgejo, Codeberg, Bitbucket | GitHub.com |
| Contas | Várias ao mesmo tempo | Uma organização por vez |
| Sistemas | macOS, Windows, Linux | Mac (macOS 26+) |
| Onde aparece | Barra de menus ou bandeja, notificações do sistema | Widgets, barra de menus, painel na mesa, notificações |
| Motivo da falha de CI | Não | Sim |
| Métricas e segurança | Não | Saúde do fluxo, DORA, saúde do CI, alertas de segurança |
| Preço | Grátis, open source (MIT) | 14 dias grátis, depois €19.99 uma vez |

</div>

## Notificações vs estado

Uma notificação registra que algo aconteceu: um review foi solicitado, um check falhou, alguém comentou. Ela fica lá até você marcá-la como concluída, tenha o trabalho terminado ou não. O Whoships lê o estado atual: uma solicitação de review sai da lista quando você revisa, um check com falha sai quando o CI passa. Isso faz do Whoships uma lista de tarefas e do Gitify uma caixa de entrada.

## Quando o Gitify é a melhor escolha

- Você quer **todas as notificações**, incluindo menções, comentários em issues e discussões.
- Você usa **GitLab, Bitbucket ou GitHub Enterprise Server**, várias contas, ou Windows e Linux.
- Você quer uma ferramenta **gratuita e open source**.

## Quando o Whoships é a melhor escolha

- Você quer **o que ainda está esperando**, não um feed: reviews pendentes, seus PRs travados no CI com o motivo, conflitos, PRs prontos para o merge.
- Você lidera um time e quer **sinais de toda a organização**: `main` vermelha, force pushes, PRs parados, [métricas DORA](/pt-br/watchers/dora-metrics/), [alertas de segurança](/pt-br/watchers/security-alerts/), [workflows instáveis](/pt-br/watchers/github-actions-failures/).
- Você quer **widgets e um painel na mesa**.

Muita gente usa os dois: o Gitify para as conversas, o Whoships para o estado. Veja também [Whoships vs Trailer](/pt-br/compare/whoships-vs-trailer/).
