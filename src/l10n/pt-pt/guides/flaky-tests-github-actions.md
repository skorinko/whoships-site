---
title: "Encontrar e corrigir testes instáveis no GitHub Actions"
h1: Testes instáveis no GitHub Actions
short: Testes instáveis no GitHub Actions
description: "Como distinguir um teste instável de uma falha real no GitHub Actions, encontrar os piores e corrigi-los ou isolá-los antes que se ignore o vermelho."
updated: 2026-12-08
order: 11
faqItems:
  - ["O GitHub Actions deteta testes instáveis?", "Não como funcionalidade: o GitHub Actions não tem um relatório de testes instáveis integrado. Pode voltar a executar os jobs falhados e comparar, ou usar uma ferramenta que acompanhe as execuções ao longo do tempo, como o monitor Saúde da CI do Whoships."]
  - ["Quantas vezes posso voltar a executar um workflow?", "Até 50 vezes por execução, nos 30 dias seguintes à execução original."]
  - ["Devo repetir automaticamente os testes instáveis?", "Só como remendo temporário. As repetições escondem o problema e tornam a CI mais lenta. Corrija o teste ou passe-o para um job em quarentena que não bloqueie os merges."]
---
<p class="answer">Um teste instável no GitHub Actions é um teste que falha e depois passa no mesmo commit, sem qualquer alteração. Para o confirmar, use <strong>Re-run failed jobs</strong>: se a nova execução passar, a falha foi instável. O GitHub não reporta testes instáveis por si só, por isso acompanhe que workflows só passam à segunda tentativa e, depois, corrija ou ponha em quarentena os testes responsáveis.</p>

<p class="small">Factos sobre o GitHub verificados na GitHub Docs a 8 de dezembro de 2026.</p>

## Confirme que é instável

1. Abra a execução falhada e clique em **Re-run jobs › Re-run failed jobs** (ou `gh run rerun RUN_ID --failed`).
2. Se passar sem alterações, anote o teste que falhou da primeira vez.
3. Veja as falhas anteriores do mesmo workflow: normalmente, os mesmos poucos testes explicam a maioria delas.

É possível voltar a executar até 30 dias depois da execução original, no máximo 50 vezes por execução.

## Causas comuns na CI

- **Tempos:** esperas fixas, timeouts demasiado curtos para um runner ocupado, condições de corrida.
- **Estado partilhado:** testes que dependem da ordem, de uma base de dados partilhada ou de ficheiros deixados para trás.
- **Serviços externos:** chamadas de rede reais, registos de pacotes, limites de pedidos.
- **Runners:** pouca memória ou pouco disco nos runners alojados pelo GitHub; vizinhos barulhentos nos alojados pelo próprio.
- **Datas e fusos horários:** testes que falham à meia-noite UTC ou no primeiro dia do mês.

## Corrigir ou pôr em quarentena

1. **Corrija-o** se a causa for clara: espere por condições em vez de usar esperas fixas, isole o estado, simule a rede.
2. **Ponha-o em quarentena** se não for: passe o teste para um job separado que é executado mas não bloqueia o merge, e acompanhe-o.
3. **Não deixe que as repetições se tornem permanentes.** As repetições automáticas tornam a CI mais lenta e escondem novas instabilidades.

## Acompanhe os workflows instáveis em toda a organização

O [monitor Saúde da CI](/pt-pt/watchers/github-actions-failures/) do Whoships atualiza-se a cada hora e marca um workflow como instável quando, numa semana, pelo menos duas execuções só passaram depois de falhar: o mesmo commit falhou e passou, ou uma nova execução passou. Cinco ou mais elevam-no a aviso. Também mostra a taxa de sucesso da organização, as execuções que só passaram à segunda tentativa, os workflows mais lentos e o [tempo em fila dos runners](/pt-pt/guides/slow-github-actions-runner-queue/). Consulte também [teste instável](/pt-pt/glossary/flaky-test/) no glossário.
