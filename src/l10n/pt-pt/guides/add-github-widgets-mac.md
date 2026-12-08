---
title: "Como adicionar widgets do GitHub à secretária do Mac"
h1: Adicione widgets do GitHub à secretária do seu Mac
short: Widgets do GitHub no Mac
description: "Passo a passo: coloque pull requests, revisões e CI do GitHub na secretária do Mac com widgets, escolha o que cada um mostra e três disposições úteis."
layout: article.njk
updated: 2026-11-20
faqItems:
  - ["O GitHub tem um widget para Mac?", "Não. A app oficial do GitHub para Mac, o GitHub Desktop, é um cliente Git sem widgets. O Whoships acrescenta widgets para Mac para uma organização do GitHub."]
  - ["Onde posso colocar os widgets?", "Na secretária ou no Centro de notificações. Desde o macOS Sonoma, os widgets podem ficar diretamente na secretária."]
  - ["Porque é que os meus widgets parecem esbatidos?", "O macOS escurece os widgets da secretária enquanto uma janela de outra app está à frente. Desative isto em Definições do Sistema › Secretária e Dock › Escurecer widgets na secretária."]
---
<p class="answer">O GitHub não tem widgets para o Mac, mas o Whoships acrescenta-os. Instale o Whoships, inicie sessão com o GitHub e, depois, clique na secretária com a tecla Control premida, escolha Editar widgets, procure Whoships e arraste um widget para a secretária. Cada widget mostra um monitor, como as revisões à sua espera ou a saúde da CI, e atualiza-se sozinho.</p>

## Passo a passo

1. **Instale o Whoships.** [Descarregue-o](/download) (macOS 26 ou posterior), abra a imagem de disco e arraste o Whoships para Aplicações.
2. **Inicie sessão.** Abra o Whoships e clique em **Iniciar sessão com o GitHub**, ou escolha **Experimentar com dados de exemplo** para configurar tudo primeiro com uma organização fictícia.
3. **Escolha a organização** que quer acompanhar.
4. **Adicione um widget.** Clique num espaço vazio da secretária com a tecla Control premida e escolha **Editar widgets**. Procure **Whoships** e arraste o tamanho que quiser para a secretária.
5. **Escolha o que mostra.** Clique no widget com a tecla Control premida e escolha **Editar “Whoships”**. Escolha um monitor, ou **Mais urgente**, que segue o monitor com o item mais grave.
6. **Mantenha-o atualizado.** Ative Definições › Geral › **Abrir ao iniciar sessão**. Os widgets atualizam-se quando o Whoships atualiza.

## Que tamanho para cada monitor?

<div class="table">

| Tamanho | Ideal para |
|---|---|
| Pequeno | Um número num relance: quantos PRs precisam de si, taxa de sucesso da CI |
| Médio | As primeiras linhas de uma lista, com os números principais |
| Grande | Uma lista completa: até seis linhas com motivos e etiquetas |
| Extragrande | Dois monitores lado a lado, como Precisa de mim e Atenção |

</div>

## Três disposições que funcionam

**Para um programador.** Um widget grande de [Precisa de mim](/pt-pt/watchers/pull-requests-waiting-for-my-review/) e um médio de [Estou à espera](/pt-pt/watchers/my-pull-requests-waiting-on-review/). Vê as revisões por fazer e de quem está à espera sem mudar de app.

**Para um team lead ou staff engineer.** Um widget extragrande com Precisa de mim e [Atenção](/pt-pt/watchers/red-ci-force-pushes/), mais um médio de [Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/). Isso cobre a sua própria fila, tudo o que está a arder e onde as revisões estão paradas.

**Para um CTO ou engineering manager.** Widgets médios de [Entrega (DORA)](/pt-pt/watchers/dora-metrics/), [Segurança](/pt-pt/watchers/security-alerts/) e [Saúde da CI](/pt-pt/watchers/github-actions-failures/), e um pequeno de **Mais urgente**. Ou dispense os widgets e ative o [painel na secretária](/pt-pt/github-dashboard-mac/), que mostra todos os cartões de uma vez, por trás das suas janelas.

## Trabalhar com um widget

- Clique numa linha para abrir esse pull request, execução ou alerta no GitHub.
- O botão redondo no canto superior direito muda o widget para o monitor seguinte.
- O sino adia um item por um dia.

Mais sobre os [widgets do GitHub para Mac](/pt-pt/github-widgets-mac/).
