---
title: "O que é um pull request parado (stale)? | Whoships"
h1: Pull request parado (stale)
short: Pull request parado
description: "Um pull request parado é um PR aberto que ninguém atualiza há algum tempo. O que conta como parado, por que importa e como achá-los em uma org do GitHub."
updated: 2026-12-08
order: 8
faqItems:
  - ["Em quantos dias um pull request fica parado?", "Não há um padrão. O Whoships usa por padrão 3 dias sem atualização e eleva o item a aviso depois de 9 dias; você pode alterar isso em Ajustes › Regras. Bots que fecham pull requests parados costumam usar de 30 a 60 dias."]
  - ["Um rascunho conta como parado?", "O Whoships acompanha os rascunhos à parte: um rascunho com mais de 7 dias aparece como rascunho antigo, não como pull request parado."]
  - ["Um pull request parado é sempre um problema?", "Nem sempre. Alguns esperam de propósito, por uma release ou uma decisão. Mas cada um é ou um trabalho que está travando alguém ou um trabalho que deveria ser fechado."]
---
<p class="answer">Um pull request parado (stale) é um pull request aberto que ninguém atualiza há algum tempo: sem novos commits, reviews ou comentários. Normalmente ele está esperando um revisor ou o próprio autor, ou foi esquecido. Pull requests parados escondem trabalho pronto que não está sendo entregue e acumulam conflitos de merge quanto mais esperam.</p>

## O que conta como parado?

Cada time escolhe um limite que combine com o seu ritmo. No Whoships, um pull request aberto que não é rascunho fica **parado depois de 3 dias sem atualização** e vira aviso depois de 9 dias. Os rascunhos são acompanhados à parte, como rascunhos antigos, depois de 7 dias. Os dois limites ficam em Ajustes › Regras.

## Por que pull requests parados importam

- **Pessoas travadas.** O autor já passou para outra coisa e vai pagar para retomar o contexto.
- **Conflitos de merge.** Quanto mais um branch espera, mais a `main` se distancia dele.
- **Trabalho em andamento escondido.** Muitos pull requests abertos fazem o time parecer mais ocupado do que está e deixam tudo mais lento.

## Como encontrá-los

No GitHub, busque `is:pr is:open org:your-org updated:<DATE sort:updated-asc`. O [monitor Saúde do fluxo](/pt-br/watchers/pull-request-cycle-time/) do Whoships mantém a lista na mesa do seu Mac, junto com os pull requests sem review depois de um dia e os pull requests grandes demais. O passo a passo está em [como encontrar pull requests parados](/pt-br/guides/find-stale-pull-requests-github/).

## Relacionados

- [Tempo até o primeiro review](/pt-br/glossary/time-to-first-review/)
- [Cycle time de pull request](/pt-br/glossary/pull-request-cycle-time/)
