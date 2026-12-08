---
title: "Porque falhou a execução do GitHub Actions? Diagnóstico"
h1: Porque é que a minha execução do GitHub Actions falhou?
short: Porque falhou o GitHub Actions
description: "Encontre depressa o motivo de uma falha no GitHub Actions: leia o passo falhado e o fim do registo, e detete timeouts, disco cheio e testes instáveis."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["Onde está o erro num registo do GitHub Actions?", "Abra a execução falhada, clique no job falhado e expanda o passo com a cruz vermelha. O erro está quase sempre nas últimas 20 a 50 linhas desse passo."]
  - ["Porque é que o meu job falhou sem mensagem de erro?", "Normalmente o runner foi parado: o job atingiu o seu tempo limite, a execução foi cancelada, ou o runner ficou sem memória ou sem disco. O resumo ou as anotações do job dizem qual."]
  - ["Como sei se um teste é instável?", "Volte a executar só os jobs falhados. Se o mesmo commit passa sem alterações, a falha foi instável. O Whoships assinala os workflows em que isto acontece duas ou mais vezes por semana."]
---
<p class="answer">Para saber porque falhou uma execução do GitHub Actions, abra a execução, clique no job falhado e expanda o passo com a cruz vermelha: o motivo está quase sempre nas últimas linhas do registo desse passo. O nome do passo (Test, Lint, Build) diz-lhe o tipo de falha antes de ler o que quer que seja. Mensagens como timeouts, cancelamentos ou “no space left on device” apontam para o runner, não para o seu código.</p>

## Leia a falha em três passos

1. **Veja a conclusão da verificação.** No pull request, uma verificação que diz *Cancelled* ou *Timed out* falhou por um motivo diferente de uma que diz *Failure*. Cancelled significa normalmente que um push mais recente substituiu a execução.
2. **Veja o nome do passo falhado.** Abra o job. O primeiro passo com uma cruz vermelha é o que falhou: `Run tests`, `Lint`, `Build`, `Deploy`, `Migrate database`. Isso já lhe diz de quem é o problema.
3. **Leia o fim do registo desse passo.** Desça até ao fundo do passo falhado. Os executores de testes imprimem aí um resumo das falhas; os compiladores imprimem o primeiro erro um pouco acima. Se o registo for longo, pesquise (na caixa no canto superior direito da vista do registo) `error`, `FAIL` ou `Error:`.

## Causas comuns e o seu aspeto

<div class="table">

| Causa | Linha típica do registo | O que fazer |
|---|---|---|
| Testes a falhar | `FAIL`, `AssertionError`, `1 failed` | Corrija o teste ou o código; volte a executar se for conhecido por ser instável |
| Lint ou tipos | `error  'x' is defined but never used`, `TS2322` | Execute o linter ou a verificação de tipos localmente |
| Erro de build | `error:`, `cannot find module`, `exit code 1` do compilador | Verifique as dependências e o lockfile |
| Timeout | `The job running on runner … has exceeded the maximum execution time` | Aumente `timeout-minutes` ou acelere o job |
| Disco cheio | `No space left on device` | Limpe caches ou imagens Docker, ou use um runner maior |
| Memória esgotada | `Killed`, `exit code 137`, `JavaScript heap out of memory` | Reduza o paralelismo ou aumente os limites de memória |
| Rede | `ETIMEDOUT`, `Could not resolve host`, `429 Too Many Requests` | Tente de novo, coloque as dependências em cache ou verifique o estado do registo de pacotes |
| Permissões | `Resource not accessible by integration`, `403` | Defina `permissions:` para o `GITHUB_TOKEN`, ou verifique os secrets |
| Workflow inválido | `Invalid workflow file` | Corrija o YAML; o GitHub mostra a linha |
| À espera de aprovação | A execução aguarda um ambiente | Um revisor aprova a implementação |

</div>

Consulte também [githubstatus.com](https://www.githubstatus.com): quando o GitHub Actions tem um incidente, muitas execuções falham ao mesmo tempo por motivos que nada têm a ver com o seu código.

## É instável?

Clique em **Re-run jobs › Re-run failed jobs**. Se o mesmo commit passa sem alterações, a falha foi instável. Uma execução instável é ruído. O mesmo workflow a passar só à segunda tentativa várias vezes por semana é um problema que vale a pena corrigir, porque as pessoas habituam-se a ignorar builds a vermelho.

## Veja o motivo sem abrir o registo

O [Whoships](/pt-pt/watchers/github-actions-failures/) lê as falhas por si. Para os seus próprios pull requests, o monitor Precisa de mim mostra o motivo de uma verificação ter falhado diretamente no widget: testes, lint, verificação de tipos, build, análise de segurança, implementação, migrações, timeout, cancelamento, disco cheio, memória esgotada, rede, conflito de merge, acesso negado, workflow inválido, aprovação necessária ou problema no runner. Deduz isto a partir da conclusão da verificação, do nome do passo falhado e do fim do registo do job, lendo cada registo uma única vez.

Para toda a organização, o [monitor Saúde da CI](/pt-pt/watchers/github-actions-failures/) lista os workflows que falham com frequência, os workflows instáveis, os workflows que ficaram 30% mais lentos, o tempo em fila dos runners e os runners alojados pelo próprio que estão offline, e o [monitor Atenção](/pt-pt/watchers/red-ci-force-pushes/) avisa quando a `main` fica a vermelho.
