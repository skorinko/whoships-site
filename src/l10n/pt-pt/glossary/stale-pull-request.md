---
title: "O que é um pull request parado (stale)? | Whoships"
h1: Pull request parado (stale pull request)
short: Pull request parado
description: "Um pull request parado é um PR aberto que ninguém atualiza há algum tempo. O que conta como parado, porque importa e como os encontrar numa org do GitHub."
updated: 2026-12-08
order: 8
faqItems:
  - ["Ao fim de quantos dias um pull request fica parado?", "Não há uma norma. O Whoships usa por omissão 3 dias sem atualizações e passa-o a aviso ao fim de 9 dias; pode alterar isto em Definições › Regras. Os bots que fecham pull requests parados usam muitas vezes 30 a 60 dias."]
  - ["Um rascunho conta como parado?", "O Whoships acompanha os rascunhos à parte: um rascunho com mais de 7 dias aparece como rascunho antigo, não como pull request parado."]
  - ["Um pull request parado é sempre um problema?", "Nem sempre. Alguns esperam de propósito, por uma release ou por uma decisão. Mas cada um é trabalho que está a bloquear alguém ou trabalho que devia ser fechado."]
---
<p class="answer">Um pull request parado é um pull request aberto que ninguém atualiza há algum tempo: sem novos commits, revisões ou comentários. Normalmente está à espera de um revisor ou do autor, ou foi esquecido. Os pull requests parados escondem trabalho terminado que não está a ser entregue e tendem a acumular conflitos de merge quanto mais tempo esperam.</p>

## O que conta como parado?

Cada equipa escolhe um limite que se ajuste ao seu ritmo. No Whoships, um pull request aberto que não seja rascunho fica **parado ao fim de 3 dias sem atualizações** e passa a aviso ao fim de 9 dias. Os rascunhos são acompanhados à parte, como rascunhos antigos, ao fim de 7 dias. Ambos os limites estão em Definições › Regras.

## Porque é que os pull requests parados importam

- **Pessoas bloqueadas.** O autor já passou a outra coisa e vai pagar o preço de voltar ao contexto.
- **Conflitos de merge.** Quanto mais tempo um ramo espera, mais a `main` se afasta dele.
- **Trabalho em curso escondido.** Muitos pull requests abertos fazem a equipa parecer mais ocupada do que está e abrandam tudo.

## Como os encontrar

No GitHub, pesquise `is:pr is:open org:your-org updated:<DATE sort:updated-asc`. O [monitor Saúde do fluxo](/pt-pt/watchers/pull-request-cycle-time/) do Whoships mantém a lista na secretária do seu Mac, juntamente com os pull requests sem revisão ao fim de um dia e os pull requests demasiado grandes. Passo a passo em [encontrar pull requests parados](/pt-pt/guides/find-stale-pull-requests-github/).

## Relacionado

- [Tempo até à primeira revisão](/pt-pt/glossary/time-to-first-review/)
- [Cycle time do pull request](/pt-pt/glossary/pull-request-cycle-time/)
