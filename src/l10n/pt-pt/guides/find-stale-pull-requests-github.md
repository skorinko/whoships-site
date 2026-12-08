---
title: "Como encontrar pull requests parados numa org do GitHub"
h1: Encontre os pull requests parados na sua organização do GitHub
short: Encontrar pull requests parados
description: "Filtros de pesquisa para encontrar pull requests parados e sem revisão numa organização do GitHub, o que fazer com eles e como ter a lista no seu Mac."
updated: 2026-12-08
order: 8
faqItems:
  - ["O que é um pull request parado?", "Um pull request aberto que ninguém atualiza há algum tempo, muitas vezes à espera de uma revisão ou do autor. O Whoships considera um pull request parado ao fim de 3 dias sem atualizações, um limite que pode alterar."]
  - ["Como procuro pull requests antigos no GitHub?", "Use o qualificador updated com uma data: <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> lista os pull requests abertos sem atualizações desde esse dia. Acrescente <code>sort:updated-asc</code> para ver primeiro os mais antigos."]
  - ["Os pull requests parados devem ser fechados automaticamente?", "Depende do projeto. Os bots que fecham pull requests parados mantêm as listas curtas, mas podem frustrar quem contribui. Uma lista que as pessoas veem todos os dias costuma funcionar melhor do que fechar coisas em silêncio."]
---
<p class="answer">Para encontrar pull requests parados numa organização do GitHub, pesquise <code>is:pr is:open org:your-org updated:&lt;DATE</code> com uma data de há alguns dias, ordenada com <code>sort:updated-asc</code>. Isso lista os pull requests abertos em que ninguém mexeu desde então. Para os ver sem pesquisar, o monitor Saúde do fluxo do Whoships assinala na secretária do seu Mac os pull requests parados há 3 dias e os que estão sem revisão um dia depois de abertos.</p>

## Filtros de pesquisa que encontram pull requests encalhados

Substitua `your-org` e a data:

<div class="table">

| O que quer | Pesquisa |
|---|---|
| PRs abertos sem atualizações desde uma data | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| PRs abertos ainda sem revisão | `is:pr is:open org:your-org review:none draft:false` |
| PRs à espera de nova revisão | `is:pr is:open org:your-org review:changes_requested` |
| Rascunhos antigos | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

Funcionam na caixa de pesquisa do GitHub e no [painel Pull requests](https://github.com/pulls). São fotografias do momento: tem de as executar de novo para ver o que mudou.

## Porque é que os pull requests ficam parados

- **Sem revisor.** Ninguém foi pedido, ou o pedido foi para uma equipa e todos acharam que outra pessoa pegaria nele.
- **Um revisor sobrecarregado.** A mesma pessoa é pedida para tudo. Consulte [estrangulamentos na revisão de código](/pt-pt/guides/code-review-bottlenecks-github/).
- **Demasiado grande para rever.** Os pull requests grandes são os que mais esperam. O Whoships assinala os pull requests com mais de 1000 linhas alteradas.
- **Bloqueado pela CI ou pelo autor.** Uma verificação a falhar ou alterações pedidas a que o autor ainda não respondeu.

## O que fazer com um pull request parado

1. Pergunte ao autor se ainda é necessário. Se não for, feche-o com uma nota.
2. Se está à espera de revisão, peça-a a uma pessoa concreta em vez de a uma equipa.
3. Se é demasiado grande, peça que seja dividido.
4. Se está bloqueado pela CI, veja [porque falhou a execução](/pt-pt/guides/why-github-actions-failed/).

## Mantenha a lista à vista

O [monitor Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) do Whoships lista, a cada 15 minutos:

- pull requests parados: sem atualizações há 3 dias (aviso ao fim de 9);
- pull requests sem revisão um dia depois de abertos;
- pull requests com mais de 1000 linhas alteradas, e rascunhos com mais de 7 dias;
- revisores com três ou mais pedidos pendentes;
- ramos sem commits há 30 dias e sem pull request.

Todos os limites podem ser alterados em Definições › Regras. Consulte também [pull request parado](/pt-pt/glossary/stale-pull-request/) no glossário.
