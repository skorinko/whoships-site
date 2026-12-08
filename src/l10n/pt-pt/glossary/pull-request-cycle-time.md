---
title: "O que é o cycle time de um pull request? | Whoships"
h1: Cycle time do pull request
short: Cycle time do pull request
description: "O cycle time de um pull request é o tempo de um PR desde a abertura até ao merge. Como se calcula, o que é um bom valor e como medi-lo a partir do GitHub."
updated: 2026-12-08
order: 5
faqItems:
  - ["O cycle time de um PR é o mesmo que o lead time das alterações?", "Não. O cycle time para no merge. O lead time das alterações, uma métrica DORA, vai do primeiro commit até a alteração estar a funcionar em produção, por isso inclui também o tempo antes do pull request e o tempo até à implementação."]
  - ["Porquê usar a mediana em vez da média?", "Um único pull request esquecido durante semanas faz subir muito a média. A mediana mostra o que acontece a um pull request típico."]
  - ["Os rascunhos devem contar?", "Normalmente não, enquanto são rascunhos. O Whoships mede os pull requests com merge a partir do momento em que foram abertos; muitas equipas preferem começar a contar quando um rascunho é marcado como pronto para revisão."]
---
<p class="answer">O cycle time de um pull request é o tempo que vai da abertura de um pull request até ao seu merge. Mostra a rapidez com que o código passa pela revisão; como métrica de equipa, use a mediana dos pull requests com merge recente, para que um pull request esquecido não a distorça. Um cycle time a subir costuma significar que as revisões se estão a tornar o estrangulamento.</p>

## Como é calculado?

Para cada pull request com merge: **momento do merge − momento da abertura**. Depois, tire a mediana ao longo de um período, como as últimas duas semanas.

Algumas equipas dividem-no em partes para ver para onde vai o tempo:

<div class="table">

| Parte | Desde | Até |
|---|---|---|
| Tempo até à primeira revisão | Abertura | Primeira revisão de alguém que não o autor |
| Tempo de revisão | Primeira revisão | Aprovação |
| Tempo até ao merge | Aprovação | Merge |

</div>

## O que é um bom cycle time?

Não há um número universal; depende do tamanho da equipa, dos fusos horários e do tamanho dos pull requests. Muitas equipas procuram fazer merge da maioria dos pull requests em um ou dois dias. A tendência importa mais do que o valor: se a mediana continua a subir, olhe primeiro para o [tempo até à primeira revisão](/pt-pt/glossary/time-to-first-review/) e para o tamanho dos pull requests.

## Como é que o Whoships o mede?

O [monitor Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) do Whoships mostra o cycle time mediano dos pull requests com merge nos últimos 14 dias nos repositórios acompanhados, juntamente com o tempo mediano até à primeira revisão, a parte dos pull requests que tiveram revisão e os pull requests que estão parados neste momento: [parados](/pt-pt/glossary/stale-pull-request/), sem revisão ao fim de um dia, ou com mais de 1000 linhas alteradas. É calculado no seu Mac a partir da API do GitHub.

## Relacionado

- [Lead time das alterações](/pt-pt/glossary/lead-time-for-changes/)
- [Estrangulamentos na revisão de código](/pt-pt/guides/code-review-bottlenecks-github/)
