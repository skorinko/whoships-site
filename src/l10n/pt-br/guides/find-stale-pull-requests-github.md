---
title: "Como achar pull requests parados em uma org do GitHub"
h1: Encontre pull requests parados na sua organização do GitHub
short: Encontrar pull requests parados
description: "Filtros de busca para achar pull requests parados e sem review em uma organização do GitHub, o que fazer com eles e como manter a lista no seu Mac."
updated: 2026-12-08
order: 8
faqItems:
  - ["O que é um pull request parado?", "Um pull request aberto que ninguém atualiza há algum tempo, muitas vezes esperando um review ou o próprio autor. O Whoships considera um pull request parado depois de 3 dias sem atualização, um limite que você pode alterar."]
  - ["Como busco pull requests antigos no GitHub?", "Use o qualificador updated com uma data: <code>is:pr is:open org:your-org updated:&lt;2026-12-05</code> lista os pull requests abertos sem atualização desde esse dia. Adicione <code>sort:updated-asc</code> para ver os mais antigos primeiro."]
  - ["Pull requests parados devem ser fechados automaticamente?", "Depende do projeto. Bots que fecham pull requests parados mantêm as listas curtas, mas podem frustrar quem contribui. Uma lista que as pessoas veem todo dia costuma funcionar melhor do que fechar coisas em silêncio."]
---
<p class="answer">Para encontrar pull requests parados em uma organização do GitHub, busque por <code>is:pr is:open org:your-org updated:&lt;DATE</code> com uma data de alguns dias atrás, ordenando com <code>sort:updated-asc</code>. Isso lista os pull requests abertos que ninguém mexeu desde então. Para vê-los sem buscar, o monitor Saúde do fluxo do Whoships sinaliza na mesa do seu Mac os pull requests parados há 3 dias e os que estão sem review um dia depois de abertos.</p>

## Filtros de busca que encontram pull requests travados

Troque `your-org` e a data:

<div class="table">

| O que você quer | Busca |
|---|---|
| PRs abertos sem atualização desde uma data | `is:pr is:open org:your-org updated:<2026-12-05 sort:updated-asc` |
| PRs abertos ainda sem review | `is:pr is:open org:your-org review:none draft:false` |
| PRs esperando um novo review | `is:pr is:open org:your-org review:changes_requested` |
| Rascunhos antigos | `is:pr is:open org:your-org draft:true created:<2026-12-01` |

</div>

Elas funcionam na caixa de busca do GitHub e no [painel Pull requests](https://github.com/pulls). São fotografias do momento: você precisa rodá-las de novo para ver o que mudou.

## Por que pull requests ficam parados

- **Nenhum revisor.** Ninguém foi solicitado, ou a solicitação foi para um time e todo mundo achou que outra pessoa ia pegar.
- **Um revisor sobrecarregado.** A mesma pessoa é solicitada em tudo. Veja [gargalos de code review](/pt-br/guides/code-review-bottlenecks-github/).
- **Grande demais para revisar.** Pull requests grandes são os que mais esperam. O Whoships sinaliza pull requests com mais de 1.000 linhas alteradas.
- **Travado no CI ou no autor.** Um check falhando ou alterações solicitadas que o autor ainda não fez.

## O que fazer com um pull request parado

1. Pergunte ao autor se ele ainda é necessário. Se não for, feche-o com um comentário.
2. Se está esperando review, solicite uma pessoa específica em vez de um time.
3. Se é grande demais, peça para dividi-lo.
4. Se está travado no CI, veja [por que a execução falhou](/pt-br/guides/why-github-actions-failed/).

## Mantenha a lista à vista

O [monitor Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) do Whoships lista, a cada 15 minutos:

- pull requests parados: sem atualização há 3 dias (aviso depois de 9);
- pull requests sem review um dia depois de abertos;
- pull requests com mais de 1.000 linhas alteradas e rascunhos com mais de 7 dias;
- revisores com três ou mais solicitações pendentes;
- branches sem commits há 30 dias e sem pull request.

Todos os limites podem ser alterados em Ajustes › Regras. Veja também [pull request parado](/pt-br/glossary/stale-pull-request/) no glossário.
