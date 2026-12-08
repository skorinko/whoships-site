---
title: "Encontre e corrija testes instáveis no GitHub Actions"
h1: Testes instáveis no GitHub Actions
short: Testes instáveis no GitHub Actions
description: "Como diferenciar um teste instável de uma falha real no GitHub Actions, achar os que mais falham e corrigi-los ou isolá-los antes que o time ignore o CI."
updated: 2026-12-08
order: 11
faqItems:
  - ["O GitHub Actions detecta testes instáveis?", "Não como recurso: o GitHub Actions não tem um relatório integrado de testes instáveis. Você pode executar de novo os jobs que falharam e comparar, ou usar uma ferramenta que acompanha as execuções ao longo do tempo, como o monitor Saúde do CI do Whoships."]
  - ["Quantas vezes posso executar um workflow de novo?", "Até 50 vezes por execução, em até 30 dias depois da execução original."]
  - ["Devo repetir testes instáveis automaticamente?", "Só como paliativo. As repetições escondem o problema e deixam o CI mais lento. Corrija o teste ou mova-o para um job em quarentena que não bloqueia merges."]
---
<p class="answer">Um teste instável (flaky) no GitHub Actions é aquele que falha e depois passa no mesmo commit, sem nenhuma mudança. Para confirmar, use <strong>Re-run failed jobs</strong>: se a nova execução passar, a falha foi instabilidade. O GitHub não aponta testes instáveis sozinho, então acompanhe quais workflows só passam ao tentar de novo e depois corrija ou coloque em quarentena os testes responsáveis.</p>

<p class="small">Dados sobre o GitHub verificados no GitHub Docs em 8 de dezembro de 2026.</p>

## Confirme que é instabilidade

1. Abra a execução que falhou e clique em **Re-run jobs › Re-run failed jobs** (ou `gh run rerun RUN_ID --failed`).
2. Se passar sem mudanças, anote o teste que falhou da primeira vez.
3. Veja as falhas anteriores do mesmo workflow: geralmente os mesmos poucos testes explicam a maioria delas.

É possível executar de novo até 30 dias depois da execução original, no máximo 50 vezes por execução.

## Causas comuns no CI

- **Tempo:** sleeps fixos, timeouts apertados demais para um runner ocupado, condições de corrida.
- **Estado compartilhado:** testes que dependem da ordem, de um banco de dados compartilhado ou de arquivos deixados para trás.
- **Serviços externos:** chamadas de rede reais, registries de pacotes, limites de requisições.
- **Runners:** pouca memória ou disco nos runners hospedados; vizinhos barulhentos nos auto-hospedados.
- **Datas e fusos horários:** testes que quebram à meia-noite UTC ou no primeiro dia do mês.

## Corrija ou coloque em quarentena

1. **Corrija** se a causa estiver clara: espere pelas condições em vez de usar sleep, isole o estado, simule a rede.
2. **Coloque em quarentena** se não estiver: mova o teste para um job separado que roda mas não bloqueia o merge, e acompanhe-o.
3. **Não deixe as repetições virarem permanentes.** Repetições automáticas deixam o CI mais lento e escondem novas instabilidades.

## Acompanhe os workflows instáveis da organização

O [monitor Saúde do CI](/pt-br/watchers/github-actions-failures/) do Whoships se atualiza a cada hora e marca um workflow como instável quando, em uma semana, pelo menos duas execuções só passaram depois de falhar: o mesmo commit falhou e passou, ou uma nova execução passou. Cinco ou mais elevam o item a aviso. Ele também mostra a taxa de sucesso da organização, as execuções que só passaram ao tentar de novo, os workflows mais lentos e o [tempo na fila dos runners](/pt-br/guides/slow-github-actions-runner-queue/). Veja também [teste instável](/pt-br/glossary/flaky-test/) no glossário.
