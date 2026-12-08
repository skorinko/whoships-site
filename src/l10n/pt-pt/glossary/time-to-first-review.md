---
title: "O que é o tempo até à primeira revisão? Métrica de PRs"
h1: Tempo até à primeira revisão (time to first review)
short: Tempo até à primeira revisão
description: "O tempo até à primeira revisão é quanto um pull request espera até alguém que não o autor o rever. Como medi-lo a partir do GitHub e como o melhorar."
updated: 2026-12-08
order: 6
faqItems:
  - ["Os comentários contam como primeira revisão?", "No Whoships, conta uma revisão submetida no GitHub: aprovar, pedir alterações ou comentar como revisão. Os comentários normais da conversa não contam."]
  - ["E as revisões feitas por bots?", "O Whoships conta qualquer revisão submetida por uma conta que não a do autor, por isso um bot que submete revisões conta como primeira revisão. Se a sua equipa usa um, leia o número tendo isso em conta."]
  - ["Como reduzo o tempo até à primeira revisão?", "Peça a revisão a uma pessoa concreta e não só a uma equipa, mantenha os pull requests pequenos, reparta a carga de revisões e torne visíveis os pull requests à espera, por exemplo num widget na secretária."]
---
<p class="answer">O tempo até à primeira revisão é quanto tempo um pull request espera, depois de aberto, até alguém que não o autor o rever. É a parte do cycle time que mais vezes cresce sem ninguém reparar, porque o autor fica bloqueado enquanto ninguém se sente responsável. Use a mediana dos pull requests recentes como medida da equipa.</p>

## Como é calculado?

Para cada pull request: **primeira revisão de alguém que não o autor − momento da abertura**, e depois a mediana ao longo de um período. Os pull requests que ainda não tiveram revisão acompanham-se melhor como lista do que como número: são os que estão à espera neste momento.

## Porque importa

Um pull request à espera da primeira revisão bloqueia o autor, que começa outra coisa e perde o contexto. Tempos longos até à primeira revisão também tornam os pull requests maiores, porque as pessoas juntam alterações para não terem de esperar duas vezes.

## Como é que o Whoships o mede?

O [monitor Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) mostra o tempo mediano até à primeira revisão dos pull requests abertos nos últimos 14 dias nos repositórios acompanhados, e lista os que precisam de atenção agora:

- pull requests sem revisão um dia depois de abertos;
- revisores com três ou mais pedidos de revisão pendentes, o estrangulamento habitual.

Quem está à espera vê o seu lado em [Estou à espera](/pt-pt/watchers/my-pull-requests-waiting-on-review/), com quem está a fazer esperar e há quanto tempo.

## Relacionado

- [Cycle time do pull request](/pt-pt/glossary/pull-request-cycle-time/)
- [Detetar estrangulamentos na revisão de código](/pt-pt/guides/code-review-bottlenecks-github/)
- [Ver todos os pull requests à espera da sua revisão](/pt-pt/guides/pull-requests-waiting-for-review-github/)
