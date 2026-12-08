---
title: "Registar implementações em produção com GitHub Deployments"
h1: Registe as implementações em produção com GitHub Deployments
short: GitHub Deployments para produção
description: "Como um job do GitHub Actions com environment: production regista deployments, onde os ver, o que cada plano permite e porque o DORA precisa deles."
updated: 2026-12-08
order: 12
faqItems:
  - ["Como crio um deployment do GitHub a partir de um workflow?", "Acrescente <code>environment: production</code> ao job que faz a implementação. O GitHub regista então um deployment para esse ambiente e atualiza o seu estado à medida que o job corre."]
  - ["Posso usar ambientes em repositórios privados gratuitamente?", "No GitHub Free, os ambientes só funcionam em repositórios públicos. O GitHub Pro e o Team permitem configurá-los em repositórios privados, mas os revisores obrigatórios e os temporizadores de espera em repositórios privados exigem o GitHub Enterprise."]
  - ["Preciso de Deployments para as métricas DORA?", "Não, mas tornam-nas mais exatas. Sem eles, as ferramentas têm de adivinhar as implementações a partir de releases ou de merges para um ramo de produção, e não veem as implementações que falharam."]
---
<p class="answer">Para registar as implementações em produção no GitHub, acrescente <code>environment: production</code> ao job do GitHub Actions que faz a implementação. O GitHub regista então um deployment sempre que o job corre, com um estado que acompanha o job: em curso, sucesso ou falha. A página Deployments do repositório mostra o histórico, e as ferramentas que medem as métricas DORA podem contar implementações reais em vez de as adivinhar a partir dos merges.</p>

<p class="small">Factos sobre o GitHub verificados na GitHub Docs a 8 de dezembro de 2026.</p>

## Configure-o

```yaml
jobs:
  deploy:
    runs-on: ubuntu-latest
    environment: production
    steps:
      - uses: actions/checkout@v4
      - run: ./deploy.sh
```

A primeira execução cria o ambiente `production` se ainda não existir. Também o pode criar em **Settings › Environments** para acrescentar regras de proteção e secrets.

## O que o GitHub regista

- Um **deployment** para o ambiente sempre que o job corre.
- **Estados do deployment** à medida que o job avança: em fila, em curso, sucesso, falha, erro ou inativo.
- O commit, a execução do workflow e o URL do ambiente, se o definir.

Encontra-os na página inicial do repositório, em **Deployments**, na barra lateral direita: implementações ativas, uma cronologia por ambiente e o histórico completo.

## Proteção de ambientes por plano

<div class="table">

| Funcionalidade | Free | Pro / Team | Enterprise |
|---|---|---|---|
| Ambientes em repositórios privados | Não | Sim | Sim |
| Regras de ramos e tags de implementação | Repos públicos | Sim | Sim |
| Secrets e variáveis do ambiente | Repos públicos | Sim | Sim |
| Revisores obrigatórios, temporizadores de espera (repos privados) | Não | Não | Sim |

</div>

## Porque é importante para as métricas DORA

A [frequência de implementação](/pt-pt/glossary/deployment-frequency/), o [lead time](/pt-pt/glossary/lead-time-for-changes/), a [taxa de falha de alterações](/pt-pt/glossary/change-failure-rate/) e o [tempo de recuperação](/pt-pt/glossary/time-to-restore/) dependem todos de saber quando a produção mudou. As releases e os merges para a `main` são suposições; um deployment para `production` é um facto, incluindo quando falhou.

O [monitor Entrega (DORA)](/pt-pt/watchers/dora-metrics/) do Whoships usa primeiro os Deployments para um ambiente de produção quando um repositório os tem, depois as releases e depois os merges para um ramo de produção, e mostra que fonte usa cada repositório. Os nomes de ambiente que contam como produção (`production`, `prod`, `live` por omissão) estão em Definições › Regras.
