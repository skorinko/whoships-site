---
title: "O que é a taxa de falha de alterações? Métrica DORA"
h1: Taxa de falha de alterações (change failure rate)
short: Taxa de falha de alterações
description: "A taxa de falha de alterações é a parte das implementações que precisam de correção, rollback ou hotfix. Como se mede no GitHub e os seus limites."
updated: 2026-12-08
order: 3
faqItems:
  - ["O que conta como alteração falhada?", "Uma implementação que precisou de intervenção imediata, como um rollback, um hotfix ou um patch. Um bug encontrado semanas depois normalmente não conta."]
  - ["Como pode o GitHub saber que uma implementação falhou?", "Pelo que vem a seguir. Um revert ou um hotfix com merge pouco depois de uma implementação, ou uma implementação que o GitHub indica como falhada, marcam-na. Isto não apanha incidentes corrigidos fora do GitHub, como a mudança de uma feature flag."]
  - ["Uma taxa de falha de alterações de 0% é boa?", "Durante um período longo, normalmente significa que as falhas não estão a ser detetadas ou etiquetadas. Verifique se os hotfixes e os reverts seguem os padrões que a sua ferramenta procura."]
---
<p class="answer">A taxa de falha de alterações é a percentagem de implementações em produção que precisam de intervenção imediata, como um rollback ou um hotfix. É uma das métricas DORA de estabilidade da entrega. Leia-a em conjunto com a frequência de implementação: entregar mais vezes só é progresso se as alterações não falharem mais vezes.</p>

## Como é calculada?

**Implementações que precisaram de correção ÷ todas as implementações**, durante um período.

O GitHub não sabe de incidentes, mas vê como as equipas os corrigem. Uma implementação conta como falhada quando, numa janela curta depois dela:

- é feito merge de um revert (um pull request cujo título começa por “Revert”);
- é feito merge de um hotfix (um ramo `hotfix/*`, ou uma etiqueta como `hotfix`, `incident`, `sev1`, `sev2`);
- ou o próprio GitHub indica que a implementação falhou.

## Como é que o Whoships a mede?

O [monitor Entrega (DORA)](/pt-pt/watchers/dora-metrics/) considera uma implementação falhada quando chega um hotfix ou um revert nas 24 horas seguintes, ou quando a implementação falhou. Os padrões de ramo, etiqueta e título dos hotfixes estão em Definições › Regras, para que possa ajustá-los aos hábitos da sua equipa. Mostra a taxa dos últimos 30 dias por repositório e no total, e lista as implementações falhadas recentes com o tempo que demoraram a ser corrigidas.

Os níveis do Whoships: **Elite** até 5%, **Alto** até 10%, **Médio** até 15%, **Baixo** acima disso.

## Onde a estimativa fica aquém

Os rollbacks feitos reimplementando uma build antiga, as mudanças de feature flags e as alterações de configuração fora do GitHub não aparecem. Se os seus incidentes são registados noutro sítio, uma plataforma que lê a sua ferramenta de incidentes mede isto com mais precisão; consulte [Whoships vs plataformas de métricas de engenharia](/pt-pt/compare/whoships-vs-engineering-metrics-platforms/).

## Relacionado

- [Tempo de recuperação](/pt-pt/glossary/time-to-restore/)
- [Frequência de implementação](/pt-pt/glossary/deployment-frequency/)
