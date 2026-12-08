---
title: "Por que o GitHub Actions falhou? Diagnóstico rápido"
h1: Por que a minha execução do GitHub Actions falhou?
short: Por que o GitHub Actions falhou
description: "Descubra rápido por que uma execução do GitHub Actions falhou: leia o step que falhou e o fim do log, e reconheça timeout, disco cheio e testes instáveis."
layout: article.njk
order: 4
updated: 2026-11-20
faqItems:
  - ["Onde fica o erro em um log do GitHub Actions?", "Abra a execução que falhou, clique no job que falhou e expanda o step com o X vermelho. O erro quase sempre está nas últimas 20 a 50 linhas desse step."]
  - ["Por que o meu job falhou sem nenhuma mensagem de erro?", "Normalmente o runner foi interrompido: o job atingiu o timeout, a execução foi cancelada ou o runner ficou sem memória ou sem disco. O resumo ou as anotações do job dizem qual foi."]
  - ["Como sei se um teste é instável?", "Execute de novo só os jobs que falharam. Se o mesmo commit passar sem mudanças, a falha foi instabilidade. O Whoships sinaliza workflows em que isso acontece duas ou mais vezes em uma semana."]
---
<p class="answer">Para descobrir por que uma execução do GitHub Actions falhou, abra a execução, clique no job que falhou e expanda o step com o X vermelho: o motivo quase sempre está nas últimas linhas do log desse step. O nome do step (Test, Lint, Build) já diz o tipo de falha antes de você ler qualquer coisa. Mensagens como timeouts, cancelamentos ou “no space left on device” apontam para o runner, não para o seu código.</p>

## Entenda a falha em três passos

1. **Veja a conclusão do check.** No pull request, um check que diz *Cancelled* ou *Timed out* falhou por um motivo diferente de um que diz *Failure*. Cancelled geralmente significa que um push mais novo substituiu a execução.
2. **Veja o nome do step que falhou.** Abra o job. O primeiro step com um X vermelho é o que falhou: `Run tests`, `Lint`, `Build`, `Deploy`, `Migrate database`. Isso já diz de quem é o problema.
3. **Leia o final do log desse step.** Role até o fim do step que falhou. Os runners de testes imprimem ali um resumo das falhas; os compiladores imprimem o primeiro erro um pouco acima. Se o log for longo, busque nele (a caixa no canto superior direito da visualização do log) por `error`, `FAIL` ou `Error:`.

## Causas comuns e como elas aparecem

<div class="table">

| Causa | Linha típica no log | O que fazer |
|---|---|---|
| Testes falhando | `FAIL`, `AssertionError`, `1 failed` | Corrija o teste ou o código; execute de novo se ele é conhecido por ser instável |
| Lint ou tipos | `error  'x' is defined but never used`, `TS2322` | Rode o linter ou o verificador de tipos localmente |
| Erro de build | `error:`, `cannot find module`, `exit code 1` do compilador | Confira as dependências e o lockfile |
| Timeout | `The job running on runner … has exceeded the maximum execution time` | Aumente o `timeout-minutes` ou acelere o job |
| Sem espaço em disco | `No space left on device` | Limpe caches ou imagens Docker, ou use um runner maior |
| Sem memória | `Killed`, `exit code 137`, `JavaScript heap out of memory` | Reduza o paralelismo ou aumente os limites de memória |
| Rede | `ETIMEDOUT`, `Could not resolve host`, `429 Too Many Requests` | Tente de novo, faça cache das dependências ou confira o status do registry |
| Permissões | `Resource not accessible by integration`, `403` | Defina `permissions:` para o `GITHUB_TOKEN` ou confira os secrets |
| Workflow inválido | `Invalid workflow file` | Corrija o YAML; o GitHub mostra a linha |
| Esperando aprovação | A execução espera por um ambiente | Um revisor aprova o deployment |

</div>

Confira também o [githubstatus.com](https://www.githubstatus.com): quando o GitHub Actions tem um incidente, muitas execuções falham ao mesmo tempo por motivos que não têm nada a ver com o seu código.

## É instabilidade?

Clique em **Re-run jobs › Re-run failed jobs**. Se o mesmo commit passar sem nenhuma mudança, a falha foi instabilidade. Uma execução instável é ruído. O mesmo workflow só passando ao tentar de novo várias vezes por semana é um problema que vale a pena corrigir, porque as pessoas aprendem a ignorar builds vermelhos.

## Veja o motivo sem abrir o log

O [Whoships](/pt-br/watchers/github-actions-failures/) lê as falhas por você. Para os seus próprios pull requests, o monitor Precisa de mim mostra o motivo da falha de um check direto no widget: testes, lint, verificação de tipos, build, análise de segurança, deploy, migrações, timeout, cancelado, sem espaço em disco, sem memória, rede, conflito de merge, acesso negado, workflow inválido, aguardando aprovação ou problema no runner. Ele descobre isso pela conclusão do check, pelo nome do step que falhou e pelo final do log do job, lendo cada log uma única vez.

Para a organização inteira, o [monitor Saúde do CI](/pt-br/watchers/github-actions-failures/) lista os workflows que falham com frequência, os workflows instáveis, os que ficaram 30% mais lentos, o tempo na fila dos runners e os runners auto-hospedados offline, e o [monitor Atenção](/pt-br/watchers/red-ci-force-pushes/) avisa quando a `main` fica vermelha.
