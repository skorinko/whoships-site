---
title: "Acompanhe deploys em produção com GitHub Deployments"
h1: Acompanhe os deploys em produção com GitHub Deployments
short: GitHub Deployments em produção
description: "Como um job do GitHub Actions com environment: production registra deployments, onde vê-los, o que cada plano permite e por que o DORA precisa deles."
updated: 2026-12-08
order: 12
faqItems:
  - ["Como crio um deployment do GitHub a partir de um workflow?", "Adicione <code>environment: production</code> ao job que faz o deploy. O GitHub passa a registrar um deployment para esse ambiente e atualiza o status dele enquanto o job roda."]
  - ["Posso usar ambientes em repositórios privados de graça?", "No GitHub Free, os ambientes só funcionam em repositórios públicos. O GitHub Pro e o Team permitem configurá-los em repositórios privados, mas revisores obrigatórios e timers de espera em repositórios privados exigem o GitHub Enterprise."]
  - ["Preciso de Deployments para ter métricas DORA?", "Não, mas eles as deixam mais precisas. Sem eles, as ferramentas precisam deduzir os deploys a partir de releases ou de merges em um branch de produção, e não enxergam os deploys que falharam."]
---
<p class="answer">Para acompanhar os deploys em produção no GitHub, adicione <code>environment: production</code> ao job do GitHub Actions que faz o deploy. O GitHub passa a registrar um deployment a cada execução do job, com um status que acompanha o job: em andamento, sucesso ou falha. A página Deployments do repositório mostra o histórico, e as ferramentas que medem métricas DORA conseguem contar deploys reais em vez de deduzi-los a partir de merges.</p>

<p class="small">Dados sobre o GitHub verificados no GitHub Docs em 8 de dezembro de 2026.</p>

## Configure

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

A primeira execução cria o ambiente `production` se ele ainda não existir. Você também pode criá-lo em **Settings › Environments** para adicionar regras de proteção e secrets.

## O que o GitHub registra

- Um **deployment** para o ambiente a cada execução do job.
- **Status do deployment** conforme o job avança: queued, in progress, success, failure, error ou inactive.
- O commit, a execução do workflow e a URL do ambiente, se você definir uma.

Eles ficam na página inicial do repositório, em **Deployments**, na barra lateral direita: deployments ativos, uma linha do tempo por ambiente e o histórico completo.

## Proteção de ambientes por plano

<div class="table">

| Recurso | Free | Pro / Team | Enterprise |
|---|---|---|---|
| Ambientes em repositórios privados | Não | Sim | Sim |
| Regras de branch e tag para deployment | Repos públicos | Sim | Sim |
| Secrets e variáveis de ambiente | Repos públicos | Sim | Sim |
| Revisores obrigatórios, timers de espera (repos privados) | Não | Não | Sim |

</div>

## Por que isso importa para as métricas DORA

[Frequência de deploy](/pt-br/glossary/deployment-frequency/), [lead time](/pt-br/glossary/lead-time-for-changes/), [taxa de falha de mudanças](/pt-br/glossary/change-failure-rate/) e [tempo de recuperação](/pt-br/glossary/time-to-restore/) dependem de saber quando a produção mudou. Releases e merges na `main` são suposições; um deployment para `production` é um fato, inclusive quando falhou.

O [monitor Entrega (DORA)](/pt-br/watchers/dora-metrics/) do Whoships usa primeiro os Deployments para um ambiente de produção quando o repositório os tem; se não, releases; se não, merges em um branch de produção, e mostra qual fonte cada repositório usa. Os nomes de ambiente que contam como produção (`production`, `prod`, `live` por padrão) ficam em Ajustes › Regras.
