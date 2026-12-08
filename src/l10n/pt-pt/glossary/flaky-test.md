---
title: "O que é um teste instável (flaky)? Definição e deteção"
h1: Teste instável (flaky test)
short: Teste instável
description: "Um teste instável passa e falha com o mesmo código. Porque acontece, como detetar testes instáveis no GitHub Actions e porque custam mais do que parece."
updated: 2026-12-08
order: 7
faqItems:
  - ["Como distingo um teste instável de uma falha real?", "Volte a executar o job falhado no mesmo commit, sem alterações. Se passar, a falha foi instável. Se voltar a falhar da mesma forma, provavelmente é real."]
  - ["Devo simplesmente repetir os testes instáveis automaticamente?", "As repetições escondem o problema mas não o resolvem, e tornam a CI mais lenta. Use-as como remedeio enquanto corrige ou isola o teste."]
  - ["Quais são as causas mais comuns?", "Questões de tempo e race conditions, testes que dependem da ordem uns dos outros ou de estado partilhado, chamadas de rede a serviços reais, fusos horários e datas, e runners com pouca memória ou pouco disco."]
---
<p class="answer">Um teste instável é um teste que umas vezes passa e outras falha com o mesmo código. O sinal mais claro na CI é um commit que falhou e depois passou ao ser executado de novo sem alterações. Os testes instáveis custam mais do que as novas execuções: quando as pessoas percebem que as builds a vermelho são muitas vezes ruído, começam a ignorar falhas reais.</p>

## Causas comuns

- **Tempo.** Esperar um tempo fixo em vez de esperar por uma condição; race conditions entre threads ou processos.
- **Ordem e estado partilhado.** Um teste que só passa depois de outro ter corrido, ou que deixa dados para trás.
- **O mundo exterior.** Chamadas de rede reais, serviços de terceiros, a data atual ou o fuso horário.
- **O runner.** Pouca memória ou pouco disco, máquinas lentas, jobs em paralelo a disputar o mesmo recurso.

## Como detetar testes instáveis no GitHub Actions

1. Procure execuções em que **Re-run failed jobs** passou de vermelho a verde no mesmo commit.
2. Compare os nomes dos testes que falham nessas execuções: normalmente, os mesmos poucos testes explicam quase tudo.
3. Verifique se as falhas se concentram em certos runners ou a certas horas do dia.

Mais em [testes instáveis no GitHub Actions](/pt-pt/guides/flaky-tests-github-actions/).

## Como é que o Whoships os deteta?

O [monitor Saúde da CI](/pt-pt/watchers/github-actions-failures/) do Whoships marca um workflow como instável quando, numa semana, pelo menos duas execuções só passaram depois de falhar: o mesmo commit falhou e depois passou, ou uma nova tentativa de execução foi bem-sucedida. Cinco ou mais elevam-no a aviso. O cartão mostra também quantas execuções só passaram à segunda tentativa em toda a organização.

## Relacionado

- [Porque é que a minha execução do GitHub Actions falhou?](/pt-pt/guides/why-github-actions-failed/)
- [Taxa de falha de alterações](/pt-pt/glossary/change-failure-rate/)
