---
title: "O que é cycle time de pull request? Definição | Whoships"
h1: Cycle time de pull request
short: Cycle time de pull request
description: "O cycle time de pull request é quanto um PR leva da abertura ao merge. Como é calculado, o que é um bom valor e como medi-lo a partir do GitHub."
updated: 2026-12-08
order: 5
faqItems:
  - ["O cycle time de PR é a mesma coisa que o lead time de mudanças?", "Não. O cycle time para no merge. O lead time de mudanças, uma métrica DORA, vai do primeiro commit até a mudança estar rodando em produção, então também inclui o tempo antes do pull request e o tempo até o deploy."]
  - ["Por que usar a mediana e não a média?", "Um único pull request esquecido aberto por semanas puxa a média para cima com força. A mediana mostra o que acontece com um pull request típico."]
  - ["Rascunhos devem contar?", "Normalmente não enquanto são rascunhos. O Whoships mede os pull requests com merge a partir da abertura; muitos times preferem começar a contar quando um rascunho é marcado como pronto para review."]
---
<p class="answer">O cycle time de pull request é o tempo entre abrir um pull request e fazer o merge. Ele mostra com que rapidez o código passa pelo review; como métrica de time, use a mediana dos pull requests com merge recente para que um pull request esquecido não distorça o resultado. Um cycle time subindo normalmente significa que os reviews estão virando o gargalo.</p>

## Como ele é calculado?

Para cada pull request com merge: **momento do merge − momento da abertura**. Depois, tire a mediana em um período, como as últimas duas semanas.

Alguns times o dividem em partes para ver para onde vai o tempo:

<div class="table">

| Parte | De | Até |
|---|---|---|
| Tempo até o primeiro review | Abertura | Primeiro review de alguém que não seja o autor |
| Tempo de review | Primeiro review | Aprovação |
| Tempo até o merge | Aprovação | Merge |

</div>

## O que é um bom cycle time?

Não existe um número universal; depende do tamanho do time, dos fusos horários e do tamanho dos pull requests. Muitos times buscam fazer merge da maioria dos pull requests em um ou dois dias. A tendência importa mais do que o valor: se a mediana continua subindo, olhe primeiro o [tempo até o primeiro review](/pt-br/glossary/time-to-first-review/) e o tamanho dos pull requests.

## Como o Whoships mede?

O [monitor Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) do Whoships mostra a mediana do cycle time dos pull requests com merge nos últimos 14 dias nos repositórios acompanhados, junto com a mediana do tempo até o primeiro review, a parcela de pull requests que receberam review e os pull requests travados agora: [parados](/pt-br/glossary/stale-pull-request/), sem review depois de um dia ou com mais de 1.000 linhas alteradas. Tudo é calculado no seu Mac a partir da API do GitHub.

## Relacionados

- [Lead time de mudanças](/pt-br/glossary/lead-time-for-changes/)
- [Gargalos de code review](/pt-br/guides/code-review-bottlenecks-github/)
