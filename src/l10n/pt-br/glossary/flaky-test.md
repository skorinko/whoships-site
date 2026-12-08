---
title: "O que é um teste instável (flaky test) e como achá-lo"
h1: Teste instável (flaky test)
short: Teste instável
description: "Um teste instável passa e falha com o mesmo código. Por que isso acontece, como encontrá-los no GitHub Actions e por que custam mais do que parece."
updated: 2026-12-08
order: 7
faqItems:
  - ["Como diferencio um teste instável de uma falha real?", "Execute de novo o job que falhou, no mesmo commit e sem mudanças. Se passar, a falha foi instabilidade. Se falhar do mesmo jeito, provavelmente é real."]
  - ["Devo só repetir os testes instáveis automaticamente?", "As repetições escondem o problema mas não o resolvem, e deixam o CI mais lento. Use-as como paliativo enquanto você corrige o teste ou o coloca em quarentena."]
  - ["Quais são as causas mais comuns?", "Tempo e condições de corrida, testes que dependem da ordem uns dos outros ou de estado compartilhado, chamadas de rede a serviços reais, fusos horários e datas, e runners com pouca memória ou disco."]
---
<p class="answer">Um teste instável (flaky test) é um teste que às vezes passa e às vezes falha com o mesmo código. O sinal mais claro no CI é um commit que falhou e depois passou ao ser executado de novo sem mudanças. Testes instáveis custam mais do que as novas execuções: quando as pessoas aprendem que builds vermelhos muitas vezes são ruído, começam a ignorar falhas reais.</p>

## Causas comuns

- **Tempo.** Esperar um tempo fixo em vez de esperar por uma condição; condições de corrida entre threads ou processos.
- **Ordem e estado compartilhado.** Um teste que só passa depois que outro rodou, ou que deixa dados para trás.
- **O mundo lá fora.** Chamadas de rede reais, serviços de terceiros, a data atual ou o fuso horário.
- **O runner.** Pouca memória ou disco, máquinas lentas, jobs paralelos disputando o mesmo recurso.

## Como encontrar testes instáveis no GitHub Actions

1. Procure execuções em que **Re-run failed jobs** transformou vermelho em verde no mesmo commit.
2. Compare os nomes dos testes que falharam nessas execuções: geralmente os mesmos poucos testes respondem pela maior parte.
3. Veja se as falhas se concentram em certos runners ou horários do dia.

Mais em [testes instáveis no GitHub Actions](/pt-br/guides/flaky-tests-github-actions/).

## Como o Whoships os detecta?

O [monitor Saúde do CI](/pt-br/watchers/github-actions-failures/) do Whoships marca um workflow como instável quando, em uma semana, pelo menos duas execuções só passaram depois de falhar: o mesmo commit falhou e depois passou, ou uma nova tentativa deu certo. Cinco ou mais elevam o item a aviso. O card também mostra quantas execuções só passaram ao tentar de novo em toda a organização.

## Relacionados

- [Por que a minha execução do GitHub Actions falhou?](/pt-br/guides/why-github-actions-failed/)
- [Taxa de falha de mudanças](/pt-br/glossary/change-failure-rate/)
