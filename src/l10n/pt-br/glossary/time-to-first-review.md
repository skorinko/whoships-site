---
title: "O que é o tempo até o primeiro review de um PR?"
h1: Tempo até o primeiro review (time to first review)
short: Tempo até o primeiro review
description: "O tempo até o primeiro review é quanto um pull request espera até alguém além do autor revisá-lo. Como medi-lo a partir do GitHub e como melhorá-lo."
updated: 2026-12-08
order: 6
faqItems:
  - ["Comentários contam como primeiro review?", "No Whoships, conta um review enviado no GitHub: aprovar, solicitar alterações ou comentar como review. Comentários comuns na conversa não contam."]
  - ["E os reviews feitos por bots?", "O Whoships conta qualquer review enviado por uma conta que não seja a do autor, então um bot que envia reviews conta como primeiro review. Se o seu time usa um, leia o número levando isso em conta."]
  - ["Como reduzo o tempo até o primeiro review?", "Solicite um revisor específico em vez de só um time, mantenha os pull requests pequenos, distribua a carga de reviews e deixe os pull requests em espera visíveis, por exemplo em um widget na mesa."]
---
<p class="answer">O tempo até o primeiro review (time to first review) é quanto um pull request espera, depois de aberto, até alguém que não seja o autor revisá-lo. É a parte do cycle time que mais cresce sem ninguém perceber, porque o autor fica travado enquanto ninguém se sente responsável. Use a mediana dos pull requests recentes como medida do time.</p>

## Como ele é calculado?

Para cada pull request: **primeiro review de alguém que não seja o autor − momento da abertura**, e depois a mediana em um período. Os pull requests que ainda não receberam review são mais bem acompanhados como lista do que como número: são os que estão esperando agora.

## Por que isso importa

Um pull request esperando o primeiro review trava o autor, que começa outra coisa e perde o contexto. Tempos longos até o primeiro review também deixam os pull requests maiores, porque as pessoas juntam mudanças para não esperar duas vezes.

## Como o Whoships mede?

O [monitor Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) mostra a mediana do tempo até o primeiro review dos pull requests abertos nos últimos 14 dias nos repositórios acompanhados, e lista os que precisam de atenção agora:

- pull requests sem review um dia depois de abertos;
- revisores com três ou mais solicitações de review pendentes, o gargalo de sempre.

Quem está esperando vê o seu lado em [Estou esperando](/pt-br/watchers/my-pull-requests-waiting-on-review/), com quem está esperando e há quanto tempo.

## Relacionados

- [Cycle time de pull request](/pt-br/glossary/pull-request-cycle-time/)
- [Encontre os gargalos de code review](/pt-br/guides/code-review-bottlenecks-github/)
- [Veja todos os pull requests esperando o seu review](/pt-br/guides/pull-requests-waiting-for-review-github/)
