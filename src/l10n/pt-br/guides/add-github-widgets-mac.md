---
title: "Como adicionar widgets do GitHub na mesa do Mac"
h1: Adicione widgets do GitHub na mesa do seu Mac
short: Widgets do GitHub no Mac
description: "Passo a passo: coloque pull requests, reviews e CI do GitHub na mesa do Mac com widgets, escolha o que cada um mostra e veja três arranjos por função."
layout: article.njk
order: 2
updated: 2026-11-20
faqItems:
  - ["O GitHub tem widget para Mac?", "Não. O app oficial do GitHub para Mac, o GitHub Desktop, é um cliente Git sem widgets. O Whoships adiciona widgets no Mac para uma organização do GitHub."]
  - ["Onde posso colocar os widgets?", "Na mesa ou na Central de Notificações. Desde o macOS Sonoma, os widgets podem ficar direto na mesa."]
  - ["Por que meus widgets parecem apagados?", "O macOS escurece os widgets da mesa enquanto a janela de um app está em primeiro plano. Desative em Ajustes do Sistema › Mesa e Dock › Escurecer widgets na mesa."]
---
<p class="answer">O GitHub não tem widgets para Mac, mas o Whoships tem. Instale o Whoships, entre com o GitHub, clique na mesa com a tecla Control pressionada, escolha Editar Widgets, procure por Whoships e arraste um widget para a mesa. Cada widget mostra um monitor, como os reviews esperando por você ou a saúde do CI, e se atualiza sozinho.</p>

## Passo a passo

1. **Instale o Whoships.** [Baixe o app](/download) (macOS 26 ou posterior), abra a imagem de disco e arraste o Whoships para Aplicativos.
2. **Entre.** Abra o Whoships e clique em **Entrar com o GitHub**, ou escolha **Testar com dados de exemplo** para configurar tudo antes com uma organização fictícia.
3. **Escolha a organização** que você quer acompanhar.
4. **Adicione um widget.** Clique em um espaço vazio da mesa com a tecla Control pressionada e escolha **Editar Widgets**. Procure por **Whoships** e arraste o tamanho que quiser para a mesa.
5. **Escolha o que ele mostra.** Clique no widget com a tecla Control pressionada e escolha **Editar “Whoships”**. Escolha um monitor, ou **Mais urgente**, que acompanha o monitor com o item mais grave.
6. **Mantenha tudo atualizado.** Ative Ajustes › Geral › **Abrir ao iniciar sessão**. Os widgets se atualizam quando o Whoships atualiza.

## Qual tamanho para qual monitor?

<div class="table">

| Tamanho | Ideal para |
|---|---|
| Pequeno | Um número de relance: quantos PRs precisam de você, taxa de sucesso do CI |
| Médio | As primeiras linhas de uma lista, com os números principais |
| Grande | Uma lista completa: até seis linhas com motivos e etiquetas |
| Extragrande | Dois monitores lado a lado, como Precisa de mim e Atenção |

</div>

## Três arranjos que funcionam

**Para quem desenvolve.** Um widget grande de [Precisa de mim](/pt-br/watchers/pull-requests-waiting-for-my-review/) e um médio de [Estou esperando](/pt-br/watchers/my-pull-requests-waiting-on-review/). Você vê os reviews a fazer e quem você está esperando sem trocar de app.

**Para tech leads e staff engineers.** Um widget extragrande com Precisa de mim e [Atenção](/pt-br/watchers/red-ci-force-pushes/), mais um médio de [Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/). Isso cobre a sua própria fila, tudo o que está pegando fogo e onde os reviews estão travados.

**Para CTOs e gerentes de engenharia.** Widgets médios de [Entrega (DORA)](/pt-br/watchers/dora-metrics/), [Segurança](/pt-br/watchers/security-alerts/) e [Saúde do CI](/pt-br/watchers/github-actions-failures/), e um pequeno de **Mais urgente**. Ou dispense os widgets e ative o [painel na mesa](/pt-br/github-dashboard-mac/), que mostra todos os cards de uma vez atrás das suas janelas.

## Usando um widget

- Clique em uma linha para abrir o pull request, a execução ou o alerta no GitHub.
- O botão redondo no canto superior direito troca o widget para o próximo monitor.
- O sino adia um item por um dia.

Saiba mais sobre [widgets do GitHub para Mac](/pt-br/github-widgets-mac/).
