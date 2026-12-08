---
title: "Taxa de falha de mudanças (change failure rate) DORA"
h1: Taxa de falha de mudanças (change failure rate)
short: Taxa de falha de mudanças
description: "A taxa de falha de mudanças é a parcela dos deploys que precisam de correção, rollback ou hotfix. Como medi-la com dados do GitHub e onde isso falha."
updated: 2026-12-08
order: 3
faqItems:
  - ["O que conta como uma mudança com falha?", "Um deploy que precisou de intervenção imediata, como um rollback, um hotfix ou um patch. Um bug encontrado semanas depois normalmente não conta."]
  - ["Como o GitHub sabe que um deploy falhou?", "Pelo que vem depois dele. Um revert ou hotfix com merge logo após um deploy, ou um deployment que o GitHub informa como falho, marca a falha. Isso não pega incidentes corrigidos fora do GitHub, como a troca de uma feature flag."]
  - ["Uma taxa de falha de mudanças de 0% é boa?", "Em um período longo, normalmente significa que as falhas não estão sendo detectadas ou marcadas. Confira se os hotfixes e reverts seguem os padrões que a sua ferramenta procura."]
---
<p class="answer">A taxa de falha de mudanças (change failure rate) é a porcentagem de deploys em produção que precisam de intervenção imediata, como um rollback ou um hotfix. É uma das métricas DORA de estabilidade da entrega. Leia-a junto com a frequência de deploy: entregar com mais frequência só é progresso se as mudanças não falharem com mais frequência.</p>

## Como ela é calculada?

**Deploys que precisaram de correção ÷ todos os deploys**, em um período.

O GitHub não sabe dos incidentes, mas vê como os times os corrigem. Um deploy conta como falho quando, em uma janela curta depois dele:

- um revert tem merge (um pull request cujo título começa com “Revert”);
- um hotfix tem merge (um branch `hotfix/*` ou uma label como `hotfix`, `incident`, `sev1`, `sev2`);
- ou o próprio GitHub informa que o deployment falhou.

## Como o Whoships mede?

O [monitor Entrega (DORA)](/pt-br/watchers/dora-metrics/) conta um deploy como falho quando um hotfix ou revert chega em até 24 horas depois dele, ou quando o deployment falhou. Os padrões de branch, label e título para hotfixes ficam em Ajustes › Regras, para combinar com os hábitos do seu time. Ele mostra a taxa dos últimos 30 dias por repositório e no total, e lista os deploys com falha recentes com quanto tempo levaram para ser corrigidos.

Faixas do Whoships: **Elite** com 5% ou menos, **Alto** até 10%, **Médio** até 15%, **Baixo** acima disso.

## Onde a estimativa falha

Rollbacks feitos com o redeploy de um build antigo, trocas de feature flag e mudanças de configuração fora do GitHub não aparecem. Se os seus incidentes são registrados em outro lugar, uma plataforma que lê a sua ferramenta de incidentes mede isso com mais precisão; veja [Whoships vs plataformas de métricas de engenharia](/pt-br/compare/whoships-vs-engineering-metrics-platforms/).

## Relacionados

- [Tempo de recuperação](/pt-br/glossary/time-to-restore/)
- [Frequência de deploy](/pt-br/glossary/deployment-frequency/)
